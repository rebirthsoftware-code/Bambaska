"use server";

import { revalidatePath } from "next/cache";
import { MAX_PUSH_TARGETS, type PushTarget } from "@/content/applications";
import { isAdmin } from "@/lib/auth";
import { isGone, isPushEndpoint, sendPush } from "@/lib/push";
import { updateVault } from "@/lib/vault";

export type InboxResult = { ok: true } | { ok: false; error: string };

const SIGNED_OUT: InboxResult = {
  ok: false,
  error: "Oturumunuz sona ermiş. Sayfayı yenileyip yeniden giriş yapın.",
};
const FAILED: InboxResult = {
  ok: false,
  error: "Şu anda kaydedilemedi. Birazdan tekrar deneyin.",
};

/** The tab bar's "new" count lives in the panel layout. */
const refreshPanel = () => revalidatePath("/admin", "layout");

async function change(
  apply: Parameters<typeof updateVault>[0],
): Promise<InboxResult> {
  if (!(await isAdmin())) return SIGNED_OUT;
  try {
    await updateVault(apply);
    return { ok: true };
  } catch (err) {
    console.error("[admin] inbox change failed", err);
    return FAILED;
  }
}

/* ───────────── Applications ───────────── */

export async function markApplicationsRead(ids: string[]) {
  const seen = new Set(ids.filter((id) => typeof id === "string"));
  const result = await change((v) =>
    v.applications.some((a) => !a.read && seen.has(a.id))
      ? {
          ...v,
          applications: v.applications.map((a) =>
            seen.has(a.id) ? { ...a, read: true } : a,
          ),
        }
      : null,
  );
  if (result.ok) refreshPanel();
  return result;
}

export async function deleteApplication(id: string) {
  const result = await change((v) =>
    v.applications.some((a) => a.id === id)
      ? { ...v, applications: v.applications.filter((a) => a.id !== id) }
      : null,
  );
  if (result.ok) refreshPanel();
  return result;
}

/* ───────────── Notifications ───────────── */

function readTarget(raw: unknown): PushTarget | null {
  const t = raw as PushTarget;
  const key = (v: unknown, min: number) =>
    typeof v === "string" && v.length >= min && v.length <= 200;
  return t &&
    isPushEndpoint(t.endpoint) &&
    key(t.keys?.p256dh, 80) &&
    key(t.keys?.auth, 16)
    ? {
        endpoint: t.endpoint,
        keys: { p256dh: t.keys.p256dh, auth: t.keys.auth },
      }
    : null;
}

/** Remembers this device. Calling it again with the same device changes nothing. */
export async function savePushTarget(raw: unknown): Promise<InboxResult> {
  const target = readTarget(raw);
  if (!target)
    return { ok: false, error: "Bu cihazın bildirim adresi tanınmadı." };
  return change((v) =>
    v.pushTargets.some(
      (t) =>
        t.endpoint === target.endpoint && t.keys.p256dh === target.keys.p256dh,
    )
      ? null
      : {
          ...v,
          // Newest first; the oldest devices drop off beyond the limit.
          pushTargets: [
            target,
            ...v.pushTargets.filter((t) => t.endpoint !== target.endpoint),
          ].slice(0, MAX_PUSH_TARGETS),
        },
  );
}

export async function removePushTarget(endpoint: string) {
  return change((v) =>
    v.pushTargets.some((t) => t.endpoint === endpoint)
      ? {
          ...v,
          pushTargets: v.pushTargets.filter((t) => t.endpoint !== endpoint),
        }
      : null,
  );
}

/** Sends a sample notification to this device, so the owner sees it works. */
export async function sendTestPush(raw: unknown): Promise<InboxResult> {
  if (!(await isAdmin())) return SIGNED_OUT;
  const target = readTarget(raw);
  if (!target)
    return { ok: false, error: "Bu cihazın bildirim adresi tanınmadı." };
  const status = await sendPush(target, {
    title: "Bildirimler açık",
    body: "Yeni bir franchise başvurusu geldiğinde böyle haber vereceğiz.",
    url: "/admin/basvurular",
    tag: "deneme",
  });
  if (status >= 200 && status < 300) return { ok: true };
  if (isGone(status)) {
    await removePushTarget(target.endpoint);
    return {
      ok: false,
      error: "Bu cihazın bildirim kaydı geçersiz olmuş. Kapatıp yeniden açın.",
    };
  }
  return {
    ok: false,
    error: "Bildirim gönderilemedi. Birazdan tekrar deneyin.",
  };
}
