import "server-only";
import { connection } from "next/server";
import type { Content } from "@/content/schema";
import { requireAdmin } from "./auth";
import { loadContentFresh } from "./content";

/**
 * Loads the latest content for an editor. When the store cannot be read the
 * editor is not shown at all: saving from stale defaults would overwrite what
 * is really there.
 */
export async function loadForPanel(): Promise<
  { content: Content } | { content: null; notice: React.ReactNode }
> {
  await requireAdmin();
  await connection();
  try {
    return { content: await loadContentFresh() };
  } catch (err) {
    console.error("[admin] could not load content", err);
    return {
      content: null,
      notice: (
        <div
          role="alert"
          className="mt-4 rounded-2xl bg-white p-5 shadow-card ring-1 ring-berry-500/30"
        >
          <h1 className="font-display text-2xl text-forest-800">
            İçerik yüklenemedi
          </h1>
          <p className="mt-2 text-[15px] leading-relaxed text-ink-700">
            Depoya ulaşılamadı. GitHub anahtarının geçerli olduğundan ve depoya
            erişebildiğinden emin olun, ardından sayfayı yenileyin.
          </p>
        </div>
      ),
    };
  }
}
