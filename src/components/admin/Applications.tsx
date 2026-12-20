"use client";

import { useEffect, useState, useTransition } from "react";
import {
  deleteApplication,
  markApplicationsRead,
} from "@/app/admin/inbox-actions";
import { MailIcon, PhoneIcon, TrashIcon } from "@/components/icons";
import type { Application } from "@/content/applications";
import { cardCls, dangerBtn, ghostBtn } from "./ui";

const when = new Intl.DateTimeFormat("tr-TR", {
  dateStyle: "long",
  timeStyle: "short",
  timeZone: "Europe/Istanbul",
});

/** Digits for a wa.me link: Turkish numbers typed as 05xx… or 5xx… get the country code. */
function whatsappNumber(phone: string) {
  const digits = phone.replace(/\D/g, "");
  if (digits.startsWith("90")) return digits;
  if (digits.startsWith("0")) return `9${digits}`;
  return digits.length === 10 ? `90${digits}` : digits;
}

/** The applications, newest first. Opening the list is what marks them as seen. */
export function Applications({ initial }: { initial: Application[] }) {
  const [items, setItems] = useState(initial);
  const [error, setError] = useState("");
  const [pending, start] = useTransition();

  // "Yeni" stays on screen for this visit; the next one starts clean.
  useEffect(() => {
    const unread = initial.filter((a) => !a.read).map((a) => a.id);
    if (unread.length > 0) void markApplicationsRead(unread);
  }, [initial]);

  const remove = (application: Application) => {
    if (
      !window.confirm(
        `${application.name} adlı kişinin başvurusu silinsin mi? Bu geri alınamaz.`,
      )
    )
      return;
    setError("");
    start(async () => {
      const result = await deleteApplication(application.id).catch(() => null);
      if (result?.ok)
        setItems((list) => list.filter((a) => a.id !== application.id));
      else setError(result?.error ?? "Silinemedi. Bağlantınızı kontrol edin.");
    });
  };

  if (items.length === 0)
    return (
      <section className={`${cardCls} px-4 py-10 text-center`}>
        <h2 className="font-display text-xl text-forest-800">
          Henüz başvuru yok
        </h2>
        <p className="mx-auto mt-1 max-w-sm text-[15px] leading-relaxed text-ink-700">
          Sitedeki franchise formu doldurulduğunda başvuru burada görünür.
        </p>
      </section>
    );

  return (
    <>
      {error && (
        <p
          role="alert"
          className="rounded-2xl bg-berry-500 px-4 py-3 text-sm font-medium text-white"
        >
          {error}
        </p>
      )}
      <ul className="space-y-3">
        {items.map((a) => (
          <li key={a.id} className={`${cardCls} p-4`}>
            <div className="flex items-start justify-between gap-3">
              <div className="min-w-0">
                <h2 className="font-display text-xl leading-snug text-forest-800 [overflow-wrap:anywhere]">
                  {a.name}
                </h2>
                <p className="mt-0.5 text-[13px] text-ink-500">
                  {a.city}
                  {a.at && ` · ${when.format(new Date(a.at))}`}
                </p>
              </div>
              {!a.read && (
                <span className="shrink-0 rounded-full bg-berry-500 px-2.5 py-1 text-[11px] font-bold uppercase tracking-[0.12em] text-white">
                  Yeni
                </span>
              )}
            </div>

            <dl className="mt-3 divide-y divide-forest-800/10 text-[15px]">
              <div className="flex justify-between gap-4 py-2">
                <dt className="text-ink-500">Telefon</dt>
                <dd className="text-right font-medium tabular-nums text-ink-900">
                  {a.phone}
                </dd>
              </div>
              <div className="flex justify-between gap-4 py-2">
                <dt className="text-ink-500">E-posta</dt>
                <dd className="text-right font-medium text-ink-900 [overflow-wrap:anywhere]">
                  {a.email}
                </dd>
              </div>
              <div className="flex justify-between gap-4 py-2">
                <dt className="text-ink-500">İç / dış alan</dt>
                <dd className="text-right font-medium tabular-nums text-ink-900">
                  {a.indoorArea} m² / {a.outdoorArea} m²
                </dd>
              </div>
            </dl>

            {a.message && (
              <p className="mt-2 whitespace-pre-line rounded-xl bg-cream-100 px-3.5 py-3 text-[15px] leading-relaxed text-ink-700 [overflow-wrap:anywhere]">
                {a.message}
              </p>
            )}

            <div className="mt-3 flex flex-wrap gap-2">
              <a
                href={`tel:${a.phone.replace(/[^\d+]/g, "")}`}
                className={`${ghostBtn} flex-1`}
              >
                <PhoneIcon className="h-4 w-4" />
                Ara
              </a>
              <a
                href={`https://wa.me/${whatsappNumber(a.phone)}`}
                target="_blank"
                rel="noreferrer"
                className={`${ghostBtn} flex-1`}
              >
                WhatsApp
              </a>
              <a href={`mailto:${a.email}`} className={`${ghostBtn} flex-1`}>
                <MailIcon className="h-4 w-4" />
                E-posta
              </a>
              <button
                type="button"
                onClick={() => remove(a)}
                disabled={pending}
                aria-label={`${a.name} başvurusunu sil`}
                className={`${dangerBtn} disabled:opacity-50`}
              >
                <TrashIcon className="h-4 w-4" />
              </button>
            </div>
          </li>
        ))}
      </ul>
    </>
  );
}
