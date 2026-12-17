"use client";

import { useSyncExternalStore } from "react";
import { canInstall, install, subscribeInstall } from "./install";
import { cardCls } from "./ui";

const standaloneQuery = "(display-mode: standalone)";
const subscribeStandalone = (fn: () => void) => {
  const media = window.matchMedia(standaloneQuery);
  media.addEventListener("change", fn);
  return () => media.removeEventListener("change", fn);
};

/** How to put the panel on the phone's home screen; hidden once it runs as an app. */
export function InstallCard() {
  const installable = useSyncExternalStore(
    subscribeInstall,
    canInstall,
    () => false,
  );
  const standalone = useSyncExternalStore(
    subscribeStandalone,
    () => window.matchMedia(standaloneQuery).matches,
    () => false,
  );
  if (standalone) return null;

  return (
    <section className={`${cardCls} p-4`}>
      <h2 className="font-display text-xl text-forest-800">Ana ekrana ekle</h2>
      <p className="mt-1 text-[15px] leading-relaxed text-ink-700">
        Paneli telefonunuza uygulama gibi ekleyin; fiyat değiştirmek için tek
        dokunuş yeter.
      </p>
      {installable ? (
        <button
          type="button"
          onClick={install}
          className="mt-4 min-h-12 w-full rounded-xl bg-forest-800 px-5 text-sm font-bold text-gold-300 transition-colors hover:bg-forest-700"
        >
          Uygulamayı yükle
        </button>
      ) : (
        <dl className="mt-4 space-y-3 text-[15px] leading-relaxed text-ink-700">
          <div>
            <dt className="font-semibold text-ink-900">iPhone</dt>
            <dd>
              Safari&rsquo;de Paylaş düğmesine, ardından &ldquo;Ana Ekrana
              Ekle&rdquo;ye dokunun.
            </dd>
          </div>
          <div>
            <dt className="font-semibold text-ink-900">Android</dt>
            <dd>
              Chrome&rsquo;da üç nokta menüsünden &ldquo;Ana ekrana
              ekle&rdquo;yi seçin.
            </dd>
          </div>
        </dl>
      )}
    </section>
  );
}
