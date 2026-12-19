import type { Metadata } from "next";
import { logout } from "@/app/admin/actions";
import { InstallCard } from "@/components/admin/InstallCard";
import { SiteEditor } from "@/components/admin/SiteEditor";
import { ThemeCard } from "@/components/admin/ThemeCard";
import { CONTENT_BRANCH, CONTENT_REPO } from "@/lib/config";
import { storeKind } from "@/lib/content";
import { loadForPanel } from "@/lib/panel";

export const metadata: Metadata = { title: "Bilgiler" };

const when = new Intl.DateTimeFormat("tr-TR", {
  dateStyle: "long",
  timeStyle: "short",
  timeZone: "Europe/Istanbul",
});

export default async function SiteAdminPage() {
  const state = await loadForPanel();
  if (!state.content) return state.notice;
  const kind = storeKind();
  const updatedAt = state.content.updatedAt;

  return (
    <div className="space-y-6 pt-3">
      <section>
        <h1 className="px-1 pb-2.5 font-display text-2xl text-forest-800">
          İletişim bilgileri
        </h1>
        <SiteEditor initial={state.content.site} />
      </section>

      <ThemeCard initial={state.content.theme} season={state.content.season} />

      <InstallCard />

      <section className="rounded-2xl bg-white p-4 shadow-card ring-1 ring-forest-800/10">
        <h2 className="font-display text-xl text-forest-800">Durum</h2>
        <dl className="mt-3 divide-y divide-forest-800/10 text-[15px]">
          <div className="flex justify-between gap-4 py-2.5">
            <dt className="text-ink-500">İçerik deposu</dt>
            <dd className="text-right font-medium text-ink-900 [overflow-wrap:anywhere]">
              {kind === "github"
                ? `GitHub · ${CONTENT_REPO} (${CONTENT_BRANCH})`
                : kind === "file"
                  ? "Bu bilgisayar (geliştirme)"
                  : "Bağlı değil"}
            </dd>
          </div>
          <div className="flex justify-between gap-4 py-2.5">
            <dt className="text-ink-500">Son kayıt</dt>
            <dd className="text-right font-medium text-ink-900">
              {updatedAt ? when.format(new Date(updatedAt)) : "Henüz kayıt yok"}
            </dd>
          </div>
        </dl>
        <form action={logout} className="mt-3">
          <button
            type="submit"
            className="min-h-12 w-full rounded-xl border border-forest-800/20 px-5 text-sm font-bold text-forest-800 transition-colors hover:border-forest-800"
          >
            Çıkış yap
          </button>
        </form>
      </section>
    </div>
  );
}
