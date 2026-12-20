import "server-only";
import { randomUUID } from "node:crypto";
import { MAX_APPLICATIONS, type Application } from "@/content/applications";
import { isGone, sendPush } from "./push";
import { updateVault, vaultAvailable } from "./vault";

export type NewApplication = Omit<Application, "id" | "at" | "read">;

/**
 * Keeps a franchise application for the panel and notifies the devices that
 * asked for it. Resolves to false when there is nowhere to keep it.
 */
export async function receiveApplication(
  data: NewApplication,
): Promise<boolean> {
  if (!vaultAvailable()) return false;
  const application: Application = {
    ...data,
    id: randomUUID(),
    at: new Date().toISOString(),
    read: false,
  };
  const vault = await updateVault((v) => ({
    ...v,
    applications: [application, ...v.applications].slice(0, MAX_APPLICATIONS),
  }));

  // The application is safe by now; a notification that fails must not fail the form.
  try {
    const results = await Promise.all(
      vault.pushTargets.map(async (target) => ({
        endpoint: target.endpoint,
        status: await sendPush(target, {
          title: "Yeni franchise başvurusu",
          body: `${application.name} · ${application.city}`,
          url: "/admin/basvurular",
          tag: `basvuru-${application.id}`,
        }),
      })),
    );
    const gone = new Set(
      results.filter((r) => isGone(r.status)).map((r) => r.endpoint),
    );
    if (gone.size > 0)
      await updateVault((v) => ({
        ...v,
        pushTargets: v.pushTargets.filter((t) => !gone.has(t.endpoint)),
      }));
  } catch (err) {
    console.error("[franchise] notifying the panel failed", err);
  }
  return true;
}
