import type { Metadata } from "next";
import { connection } from "next/server";
import { Applications } from "@/components/admin/Applications";
import { PushCard } from "@/components/admin/PushCard";
import { requireAdmin } from "@/lib/auth";
import { pushPublicKey } from "@/lib/push";
import { hasLastingSecret, readVault, vaultAvailable } from "@/lib/vault";

export const metadata: Metadata = { title: "Başvurular" };

const noticeCls =
  "rounded-2xl bg-white p-4 text-[15px] leading-relaxed text-ink-700 shadow-card ring-1";

export default async function ApplicationsPage() {
  await requireAdmin();
  await connection();

  if (!vaultAvailable())
    return (
      <div role="alert" className={`${noticeCls} mt-4 ring-berry-500/30`}>
        <h1 className="font-display text-2xl text-forest-800">Başvurular</h1>
        <p className="mt-2">
          İçerik deposu bağlı olmadığı için başvurular saklanamıyor.
          Vercel&rsquo;de GITHUB_TOKEN değişkenini ekleyip siteyi yeniden
          yayınlayın.
        </p>
      </div>
    );

  let state: Awaited<ReturnType<typeof readVault>>;
  try {
    state = await readVault();
  } catch (err) {
    console.error("[admin] could not load applications", err);
    return (
      <div role="alert" className={`${noticeCls} mt-4 ring-berry-500/30`}>
        <h1 className="font-display text-2xl text-forest-800">
          Başvurular yüklenemedi
        </h1>
        <p className="mt-2">
          Depoya ulaşılamadı. GitHub anahtarının geçerli olduğundan emin olun,
          ardından sayfayı yenileyin.
        </p>
      </div>
    );
  }

  return (
    <div className="space-y-4 pt-3">
      <h1 className="px-1 font-display text-2xl text-forest-800">
        Franchise başvuruları
      </h1>

      <PushCard publicKey={pushPublicKey()} />

      {state.unreadable && (
        <p role="alert" className={`${noticeCls} ring-berry-500/30`}>
          Daha önce gelen başvurular açılamadı: saklandıkları anahtar değişmiş.
          Yeni başvurular sorunsuz gelmeye devam eder.
        </p>
      )}

      <Applications initial={state.vault.applications} />

      {!hasLastingSecret() && (
        <section className={`${noticeCls} ring-forest-800/10`}>
          <h2 className="font-display text-xl text-forest-800">
            Kalıcı anahtar önerisi
          </h2>
          <p className="mt-1">
            Başvurular şifreli saklanır ve şu an şifre GitHub anahtarına bağlı.
            O anahtarı yenilerseniz eski başvurular açılamaz. Bunu önlemek için
            Vercel&rsquo;de <strong>PANEL_SECRET</strong> adında bir değişken
            ekleyin (en az 32 karakterlik rastgele bir metin) ve siteyi yeniden
            yayınlayın. Mevcut başvurular kendiliğinden yeni anahtara taşınır.
          </p>
        </section>
      )}
    </div>
  );
}
