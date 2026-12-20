import Link from "next/link";
import { Suspense } from "react";
import { PanelNav } from "@/components/admin/PanelNav";
import { Logo } from "@/components/Logo";
import { requireAdmin } from "@/lib/auth";
import { storeKind } from "@/lib/content";
import { readVault } from "@/lib/vault";

/** Everything here waits for the session check, so these pages cannot be instant. */
export const instant = false;

export default function PanelLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <>
      <header className="sticky top-0 z-30 flex h-14 items-center justify-between bg-forest-800 px-4 text-cream-100">
        <span className="flex items-center gap-3">
          <Logo className="h-7 w-[4.5rem] text-gold-300" />
          <span className="text-[11px] font-bold uppercase tracking-[0.2em] text-cream-100/70">
            Panel
          </span>
        </span>
        <Link
          href="/"
          target="_blank"
          className="flex min-h-11 items-center text-sm font-semibold text-gold-300 underline-offset-4 hover:underline"
        >
          Siteyi aç
        </Link>
      </header>
      <Suspense fallback={<Loading />}>
        <Shell>{children}</Shell>
      </Suspense>
    </>
  );
}

async function Shell({ children }: { children: React.ReactNode }) {
  await requireAdmin();
  // The tab bar shows how many applications are waiting; a failed read just shows none.
  const newApplications = await readVault()
    .then(({ vault }) => vault.applications.filter((a) => !a.read).length)
    .catch(() => 0);
  return (
    <>
      <main className="mx-auto w-full max-w-3xl flex-1 px-4 pb-40 pt-2">
        {storeKind() === "none" && (
          <p
            role="alert"
            className="mb-3 mt-2 rounded-2xl bg-berry-500 px-4 py-3 text-sm font-medium leading-snug text-white"
          >
            İçerik deposu bağlı değil, değişiklikler kaydedilemez.
            Vercel&rsquo;de GITHUB_TOKEN değişkenini ekleyip siteyi yeniden
            yayınlayın.
          </p>
        )}
        {children}
      </main>
      <PanelNav newApplications={newApplications} />
    </>
  );
}

function Loading() {
  return (
    <div
      className="mx-auto w-full max-w-3xl flex-1 space-y-3 px-4 pt-4"
      aria-busy="true"
      aria-label="Yükleniyor"
    >
      {[0, 1, 2, 3].map((i) => (
        <div key={i} className="h-16 animate-pulse rounded-2xl bg-cream-200" />
      ))}
    </div>
  );
}
