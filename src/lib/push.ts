import "server-only";
import {
  createCipheriv,
  createECDH,
  createPrivateKey,
  hkdfSync,
  randomBytes,
  sign,
} from "node:crypto";
import type { PushTarget } from "@/content/applications";
import { SITE_URL } from "./config";
import { deriveKey } from "./vault";

/**
 * Web Push, sent straight from the server with Node's own crypto: the message
 * is encrypted for the one device (RFC 8291, aes128gcm) and the request is
 * signed with the site's VAPID key (RFC 8292). No push account is needed; the
 * browser makers' push services deliver it.
 */

const b64u = (data: Buffer) => data.toString("base64url");
const hkdf = (ikm: Buffer, salt: Buffer, info: Buffer, length: number) =>
  Buffer.from(hkdfSync("sha256", ikm, salt, info, length));

/* ───────────── The site's signing key ───────────── */

/**
 * The VAPID key pair is derived from the panel's secret instead of being
 * stored, so it needs no setup. A device's subscription is tied to it; when
 * the secret changes, the panel subscribes the device again on its next visit.
 */
function vapid() {
  for (let n = 0; ; n++) {
    const ecdh = createECDH("prime256v1");
    try {
      ecdh.setPrivateKey(deriveKey(`vapid-p256-${n}`));
    } catch {
      continue; // Not a valid scalar (about one in four billion); derive the next.
    }
    const pub = ecdh.getPublicKey();
    const key = createPrivateKey({
      format: "jwk",
      key: {
        kty: "EC",
        crv: "P-256",
        d: b64u(ecdh.getPrivateKey()),
        x: b64u(pub.subarray(1, 33)),
        y: b64u(pub.subarray(33)),
      },
    });
    return { key, publicKey: b64u(pub) };
  }
}

/** What the browser needs to subscribe (the applicationServerKey). */
export const pushPublicKey = () => vapid().publicKey;

function authorization(endpoint: string) {
  const { key, publicKey } = vapid();
  const part = (value: object) => b64u(Buffer.from(JSON.stringify(value)));
  const unsigned = `${part({ typ: "JWT", alg: "ES256" })}.${part({
    aud: new URL(endpoint).origin,
    exp: Math.floor(Date.now() / 1000) + 12 * 60 * 60,
    sub: SITE_URL,
  })}`;
  const signature = sign("sha256", Buffer.from(unsigned), {
    key,
    dsaEncoding: "ieee-p1363",
  });
  return `vapid t=${unsigned}.${b64u(signature)}, k=${publicKey}`;
}

/* ───────────── Encrypting for one device ───────────── */

function encrypt(target: PushTarget, plaintext: Buffer) {
  const clientKey = Buffer.from(target.keys.p256dh, "base64url");
  const authSecret = Buffer.from(target.keys.auth, "base64url");
  const ecdh = createECDH("prime256v1");
  const serverKey = ecdh.generateKeys();
  const shared = ecdh.computeSecret(clientKey);
  const ikm = hkdf(
    shared,
    authSecret,
    Buffer.concat([Buffer.from("WebPush: info\0"), clientKey, serverKey]),
    32,
  );
  const salt = randomBytes(16);
  const contentKey = hkdf(
    ikm,
    salt,
    Buffer.from("Content-Encoding: aes128gcm\0"),
    16,
  );
  const nonce = hkdf(ikm, salt, Buffer.from("Content-Encoding: nonce\0"), 12);
  const cipher = createCipheriv("aes-128-gcm", contentKey, nonce);
  // A single record: the message, then the 0x02 that marks the last record.
  const body = Buffer.concat([
    cipher.update(Buffer.concat([plaintext, Buffer.from([2])])),
    cipher.final(),
    cipher.getAuthTag(),
  ]);
  const header = Buffer.alloc(21);
  salt.copy(header, 0);
  header.writeUInt32BE(4096, 16);
  header.writeUInt8(serverKey.length, 20);
  return Buffer.concat([header, serverKey, body]);
}

/* ───────────── Sending ───────────── */

/** Only the browser makers' push services are ever contacted. */
const PUSH_HOSTS = [
  /^fcm\.googleapis\.com$/,
  /(^|\.)push\.apple\.com$/,
  /(^|\.)push\.services\.mozilla\.com$/,
  /(^|\.)notify\.windows\.com$/,
];

export function isPushEndpoint(endpoint: unknown): endpoint is string {
  if (typeof endpoint !== "string" || endpoint.length > 1000) return false;
  let url: URL;
  try {
    url = new URL(endpoint);
  } catch {
    return false;
  }
  // A stand-in push service for tests, the same way GITHUB_API_URL stands in for GitHub.
  if (
    process.env.PUSH_TEST_ORIGIN &&
    url.origin === process.env.PUSH_TEST_ORIGIN
  )
    return true;
  return (
    url.protocol === "https:" && PUSH_HOSTS.some((h) => h.test(url.hostname))
  );
}

export type PushMessage = {
  title: string;
  body: string;
  /** Where a tap on the notification leads. */
  url: string;
  /** Notifications with the same tag replace one another. */
  tag?: string;
};

/** Sends one notification; resolves to the push service's HTTP status (0 when unreachable). */
export async function sendPush(
  target: PushTarget,
  message: PushMessage,
): Promise<number> {
  if (!isPushEndpoint(target.endpoint)) return 0;
  try {
    const res = await fetch(target.endpoint, {
      method: "POST",
      headers: {
        authorization: authorization(target.endpoint),
        "content-encoding": "aes128gcm",
        "content-type": "application/octet-stream",
        ttl: "86400",
        urgency: "high",
      },
      body: encrypt(target, Buffer.from(JSON.stringify(message), "utf8")),
      signal: AbortSignal.timeout(6000),
      cache: "no-store",
    });
    return res.status;
  } catch (err) {
    console.error("[push] delivery failed", err);
    return 0;
  }
}

/** A device that unsubscribed or was reset answers 404 or 410; it can be forgotten. */
export const isGone = (status: number) => status === 404 || status === 410;
