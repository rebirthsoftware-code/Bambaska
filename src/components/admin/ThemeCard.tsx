"use client";

import { useState, useTransition } from "react";
import { saveTheme } from "@/app/admin/actions";
import type { Season, ThemeSetting } from "@/content/schema";
import { CheckIcon } from "@/components/icons";
import { cardCls } from "./ui";

const options: { value: ThemeSetting; label: string; hint: string }[] = [
  {
    value: "auto",
    label: "Otomatik",
    hint: "Yılbaşı görünümü 1 Aralık'ta kendiliğinden açılır, 5 Ocak'tan sonra normale döner.",
  },
  {
    value: "yilbasi",
    label: "Yılbaşı",
    hint: "Tarih ne olursa olsun yılbaşı görünümü açık kalır.",
  },
  {
    value: "normal",
    label: "Normal",
    hint: "Yılbaşı görünümü kapalı, site her zamanki hâlinde.",
  },
];

/** Switches the site between its regular look and the New Year look. Applies as soon as it is tapped. */
export function ThemeCard({
  initial,
  season,
}: {
  initial: ThemeSetting;
  season: Season;
}) {
  const [state, setState] = useState({ theme: initial, season });
  const [error, setError] = useState("");
  const [pending, start] = useTransition();

  const choose = (theme: ThemeSetting) => {
    if (theme === state.theme || pending) return;
    setError("");
    start(async () => {
      try {
        const result = await saveTheme(theme);
        if (result.ok) setState(result.value);
        else setError(result.error);
      } catch {
        setError("Bağlantı kurulamadı. Tekrar deneyin.");
      }
    });
  };

  return (
    <section className={`${cardCls} p-4`}>
      <h2 className="font-display text-xl text-forest-800">Site teması</h2>
      <p
        role="status"
        className="mt-1 text-[15px] leading-relaxed text-ink-700"
      >
        {pending
          ? "Değiştiriliyor…"
          : state.season.festive
            ? "Site şu an yılbaşı görünümünde."
            : "Site şu an normal görünümünde."}
      </p>
      <div
        role="radiogroup"
        aria-label="Site teması"
        className="mt-3 space-y-2"
      >
        {options.map((option) => {
          const selected = option.value === state.theme;
          return (
            <button
              key={option.value}
              type="button"
              role="radio"
              aria-checked={selected}
              disabled={pending}
              onClick={() => choose(option.value)}
              className={`flex w-full items-start gap-3 rounded-xl border px-3.5 py-3 text-left transition-colors disabled:opacity-60 ${
                selected
                  ? "border-forest-800 bg-honey-50"
                  : "border-forest-800/20 bg-white hover:border-forest-800/50"
              }`}
            >
              <span
                className={`mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full border ${
                  selected
                    ? "border-forest-800 bg-forest-800 text-gold-300"
                    : "border-forest-800/30"
                }`}
              >
                {selected && <CheckIcon className="h-3 w-3" />}
              </span>
              <span>
                <span className="block text-[15px] font-semibold text-ink-900">
                  {option.label}
                </span>
                <span className="block text-[13px] leading-snug text-ink-500">
                  {option.hint}
                </span>
              </span>
            </button>
          );
        })}
      </div>
      {error && (
        <p role="alert" className="mt-2 text-sm font-medium text-berry-500">
          {error}
        </p>
      )}
    </section>
  );
}
