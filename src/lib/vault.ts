import "server-only";
import {
  createCipheriv,
  createDecipheriv,
  hkdfSync,
  randomBytes,
} from "node:crypto";
import {
  mkdir,
  readFile as fsRead,
  writeFile as fsWrite,
} from "node:fs/promises";
import path from "node:path";
import { gunzipSync, gzipSync } from "node:zlib";
import {
  MAX_APPLICATIONS,
  MAX_PUSH_TARGETS,
  type Application,
  type PushTarget,
} from "@/content/applications";
import { storeKind } from "./content";
import { githubToken, readFile, updateFile } from "./github";

/**
 * Private data of the panel: franchise applications and the devices to notify.
 *
 * It lives next to the content, on the content branch of the repository. That
 * repository is public, so the file is sealed (AES-256-GCM) before it leaves
 * the server and nothing readable is ever committed, commit messages included.
 */
export type Vault = { applications: Application[]; pushTargets: PushTarget[] };

const VAULT_FILE = "private.enc";

/* ───────────── Keys ───────────── */

/**
 * The secrets the vault may be sealed with, preferred first. PANEL_SECRET is
 * the lasting one; without it the GitHub token stands in, which works out of
 * the box but ties the data to that token. Data is always sealed with the
 * first and opened with whichever fits, so adding PANEL_SECRET later moves
 * existing data over on the next save.
 */
function secrets(): string[] {
  const list: string[] = [];
  const own = (process.env.PANEL_SECRET ?? "").trim();
  if (own.length >= 32) list.push(own);
  if (githubToken()) list.push(githubToken());
  else if (storeKind() === "file")
    list.push(`local:${process.env.ADMIN_PASSWORD ?? ""}`);
  return list;
}

/** True when the lasting secret is set, so renewing the GitHub token loses nothing. */
export const hasLastingSecret = () =>
  (process.env.PANEL_SECRET ?? "").trim().length >= 32;

export const vaultAvailable = () =>
  storeKind() !== "none" && secrets().length > 0;

/** A key for one purpose, derived from the preferred secret (or the one given). */
export function deriveKey(purpose: string, length = 32, secret = secrets()[0]) {
  if (!secret) throw new Error("No secret to derive a key from");
  return Buffer.from(
    hkdfSync("sha256", secret, "bambaska-panel-v1", purpose, length),
  );
}

/* ───────────── Sealing ───────────── */

type Sealed = { v: 1; iv: string; tag: string; data: string };

function seal(value: unknown): string {
  const iv = randomBytes(12);
  const cipher = createCipheriv("aes-256-gcm", deriveKey("vault"), iv);
  const data = Buffer.concat([
    cipher.update(gzipSync(Buffer.from(JSON.stringify(value), "utf8"))),
    cipher.final(),
  ]);
  const sealed: Sealed = {
    v: 1,
    iv: iv.toString("base64"),
    tag: cipher.getAuthTag().toString("base64"),
    data: data.toString("base64"),
  };
  return JSON.stringify(sealed) + "\n";
}

/** Null when none of the secrets opens it. */
function unseal(text: string): unknown | null {
  let sealed: Sealed;
  try {
    sealed = JSON.parse(text);
  } catch {
    return null;
  }
  if (sealed?.v !== 1) return null;
  for (const secret of secrets()) {
    try {
      const decipher = createDecipheriv(
        "aes-256-gcm",
        deriveKey("vault", 32, secret),
        Buffer.from(sealed.iv, "base64"),
      );
      decipher.setAuthTag(Buffer.from(sealed.tag, "base64"));
      const plain = Buffer.concat([
        decipher.update(Buffer.from(sealed.data, "base64")),
        decipher.final(),
      ]);
      return JSON.parse(gunzipSync(plain).toString("utf8"));
    } catch {
      // Not this secret; try the next.
    }
  }
  return null;
}

/* ───────────── Shape ───────────── */

const str = (v: unknown, max: number) =>
  typeof v === "string" ? v.slice(0, max) : "";

function clean(raw: unknown): Vault {
  const source = (raw && typeof raw === "object" ? raw : {}) as Record<
    string,
    unknown
  >;
  const applications = (
    Array.isArray(source.applications) ? source.applications : []
  )
    .flatMap((a): Application[] => {
      if (!a || typeof a !== "object") return [];
      const item = a as Record<string, unknown>;
      const id = str(item.id, 64);
      if (!id) return [];
      return [
        {
          id,
          at: str(item.at, 40),
          name: str(item.name, 120),
          phone: str(item.phone, 40),
          city: str(item.city, 60),
          email: str(item.email, 160),
          indoorArea: str(item.indoorArea, 8),
          outdoorArea: str(item.outdoorArea, 8),
          message: str(item.message, 2000),
          read: item.read === true,
        },
      ];
    })
    .slice(0, MAX_APPLICATIONS);
  const pushTargets = (
    Array.isArray(source.pushTargets) ? source.pushTargets : []
  )
    .flatMap((t): PushTarget[] => {
      const target = t as PushTarget;
      return target &&
        typeof target.endpoint === "string" &&
        typeof target.keys?.p256dh === "string" &&
        typeof target.keys?.auth === "string"
        ? [
            {
              endpoint: target.endpoint,
              keys: { p256dh: target.keys.p256dh, auth: target.keys.auth },
            },
          ]
        : [];
    })
    .slice(0, MAX_PUSH_TARGETS);
  return { applications, pushTargets };
}

/* ───────────── Reading and writing ───────────── */

const localFile = () => path.join(process.cwd(), ".data", VAULT_FILE);

async function readLocal(): Promise<string | null> {
  try {
    return await fsRead(localFile(), "utf8");
  } catch {
    return null;
  }
}

function open(text: string | null): { vault: Vault; unreadable: boolean } {
  if (text === null) return { vault: clean(null), unreadable: false };
  const raw = unseal(text);
  // Sealed with a secret that is gone: start afresh, the old file stays in the branch history.
  if (raw === null) return { vault: clean(null), unreadable: true };
  return { vault: clean(raw), unreadable: false };
}

export async function readVault(): Promise<{
  vault: Vault;
  /** True when a vault exists but was sealed with a secret that is no longer set. */
  unreadable: boolean;
}> {
  if (!vaultAvailable()) return { vault: clean(null), unreadable: false };
  const text =
    storeKind() === "github"
      ? ((await readFile(VAULT_FILE))?.text ?? null)
      : await readLocal();
  return open(text);
}

/**
 * Reads the vault, applies the change and writes it back. Returning null from
 * `change` leaves the file as it is. A save that lands in between is picked up
 * and the change is applied again on top of it.
 */
export async function updateVault(
  change: (vault: Vault) => Vault | null,
): Promise<Vault> {
  if (!vaultAvailable()) throw new Error("Vault is not available");
  let result: Vault = clean(null);
  const apply = (text: string | null) => {
    const { vault } = open(text);
    const next = change(vault);
    result = next ? clean(next) : vault;
    return next ? seal(result) : null;
  };
  if (storeKind() === "github") {
    await updateFile(VAULT_FILE, apply, "Panel verisini güncelle");
  } else {
    const sealed = apply(await readLocal());
    if (sealed !== null) {
      await mkdir(path.dirname(localFile()), { recursive: true });
      await fsWrite(localFile(), sealed);
    }
  }
  return result;
}
