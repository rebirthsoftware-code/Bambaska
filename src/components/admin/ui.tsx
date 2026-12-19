"use client";

import { useEffect, useMemo, useState, useTransition } from "react";
import { CheckIcon } from "@/components/icons";

/* ───────────── Shared styles ───────────── */

export const inputCls =
  "w-full rounded-xl border border-forest-800/20 bg-white px-3.5 py-3 text-base text-ink-900 outline-none transition-colors placeholder:text-ink-500/60 focus:border-forest-800 focus:ring-4 focus:ring-forest-800/10";
export const cardCls =
  "rounded-2xl bg-white shadow-card ring-1 ring-forest-800/10";
export const ghostBtn =
  "inline-flex min-h-11 items-center justify-center gap-2 rounded-xl border border-forest-800/20 bg-white px-3.5 text-sm font-semibold text-forest-800 transition-colors hover:border-forest-800 active:bg-cream-200 disabled:opacity-50";
export const dangerBtn =
  "inline-flex min-h-11 items-center justify-center gap-2 rounded-xl border border-berry-500/30 bg-white px-3.5 text-sm font-semibold text-berry-500 transition-colors hover:border-berry-500 active:bg-berry-500/10";
export const iconBtn =
  "inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-forest-800/20 bg-white text-forest-800 transition-colors hover:border-forest-800 active:bg-cream-200 disabled:opacity-35";

export function Field({
  label,
  hint,
  children,
  className = "",
}: {
  label: string;
  hint?: React.ReactNode;
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <label className={`block ${className}`}>
      <span className="mb-1.5 block text-[13px] font-semibold text-ink-700">
        {label}
      </span>
      {children}
      {hint && (
        <span className="mt-1.5 block text-[13px] leading-snug text-ink-500">
          {hint}
        </span>
      )}
    </label>
  );
}

export function Toggle({
  label,
  hint,
  checked,
  onChange,
}: {
  label: string;
  hint?: string;
  checked: boolean;
  onChange: (next: boolean) => void;
}) {
  return (
    <label className="flex min-h-11 cursor-pointer items-start gap-3 py-1.5">
      <input
        type="checkbox"
        checked={checked}
        onChange={(e) => onChange(e.target.checked)}
        className="mt-0.5 h-5 w-5 shrink-0 accent-forest-800"
      />
      <span>
        <span className="block text-[15px] font-medium text-ink-900">
          {label}
        </span>
        {hint && (
          <span className="block text-[13px] leading-snug text-ink-500">
            {hint}
          </span>
        )}
      </span>
    </label>
  );
}

/** Horizontal, scrollable group selector. */
export function Chips<T extends string>({
  options,
  value,
  onChange,
  label,
}: {
  options: readonly T[];
  value: T;
  onChange: (next: T) => void;
  label: string;
}) {
  return (
    <div
      role="tablist"
      aria-label={label}
      className="no-scrollbar -mx-4 flex gap-2 overflow-x-auto px-4 pb-1"
    >
      {options.map((option) => (
        <button
          key={option}
          type="button"
          role="tab"
          aria-selected={option === value}
          onClick={() => onChange(option)}
          className={`min-h-11 shrink-0 rounded-full px-4 text-sm font-semibold transition-colors ${
            option === value
              ? "bg-forest-800 text-gold-300"
              : "bg-white text-forest-800 ring-1 ring-forest-800/15"
          }`}
        >
          {option}
        </button>
      ))}
    </div>
  );
}

/* ───────────── Draft state ───────────── */

/** True while any editor on screen holds unsaved changes; the tab bar asks before leaving. */
export const unsaved = { current: false };

export type SaveOutcome<T> =
  | { ok: true; value: T; savedAt: string }
  | { ok: false; error: string };
type Status =
  | { kind: "idle" }
  | { kind: "saved" }
  | { kind: "error"; message: string };

export function useDraft<T>(
  initial: T,
  save: (value: T) => Promise<SaveOutcome<T>>,
) {
  const [base, setBase] = useState(initial);
  const [value, setValue] = useState(initial);
  const [status, setStatus] = useState<Status>({ kind: "idle" });
  const [pending, start] = useTransition();
  const dirty = useMemo(
    () => JSON.stringify(base) !== JSON.stringify(value),
    [base, value],
  );

  useEffect(() => {
    unsaved.current = dirty;
    if (!dirty) return;
    const warn = (e: BeforeUnloadEvent) => e.preventDefault();
    window.addEventListener("beforeunload", warn);
    return () => {
      unsaved.current = false;
      window.removeEventListener("beforeunload", warn);
    };
  }, [dirty]);

  // The confirmation steps aside on its own; an error stays until the next edit.
  useEffect(() => {
    if (status.kind !== "saved") return;
    const timer = window.setTimeout(() => setStatus({ kind: "idle" }), 2600);
    return () => window.clearTimeout(timer);
  }, [status]);

  const set = (next: T | ((current: T) => T)) => {
    setStatus({ kind: "idle" });
    setValue(next);
  };

  const submit = () =>
    start(async () => {
      try {
        const result = await save(value);
        if (result.ok) {
          setBase(result.value);
          setValue(result.value);
          setStatus({ kind: "saved" });
        } else {
          setStatus({ kind: "error", message: result.error });
        }
      } catch {
        setStatus({
          kind: "error",
          message:
            "Bağlantı kurulamadı. İnternetinizi kontrol edip tekrar deneyin.",
        });
      }
    });

  const reset = () => {
    setStatus({ kind: "idle" });
    setValue(base);
  };

  return { base, value, set, dirty, pending, status, submit, reset };
}

/** Sticks above the tab bar: shows what state the draft is in and saves it. */
export function SaveBar({
  dirty,
  pending,
  status,
  onSave,
  onReset,
  note,
}: {
  dirty: boolean;
  pending: boolean;
  status: Status;
  onSave: () => void;
  onReset: () => void;
  note?: string;
}) {
  const visible = dirty || pending || status.kind !== "idle";
  return (
    <div
      className={`pointer-events-none fixed inset-x-0 bottom-[calc(4.75rem+env(safe-area-inset-bottom))] z-30 px-3 transition-[opacity,transform] duration-200 ease-out ${
        visible ? "translate-y-0 opacity-100" : "translate-y-3 opacity-0"
      }`}
      aria-hidden={!visible}
    >
      <div
        className={`pointer-events-auto mx-auto flex max-w-xl items-center gap-3 rounded-2xl px-4 py-3 shadow-soft ${
          status.kind === "error"
            ? "bg-berry-500 text-white"
            : "bg-forest-800 text-cream-100"
        }`}
      >
        <p
          role="status"
          className="min-w-0 flex-1 text-sm font-medium leading-snug"
        >
          {pending ? (
            "Kaydediliyor…"
          ) : status.kind === "error" ? (
            status.message
          ) : dirty ? (
            (note ?? "Kaydedilmemiş değişiklikler var.")
          ) : status.kind === "saved" ? (
            <span className="inline-flex items-center gap-2">
              <CheckIcon className="h-4 w-4 text-gold-300" />
              Kaydedildi. Site güncellendi.
            </span>
          ) : null}
        </p>
        {dirty && (
          <>
            <button
              type="button"
              onClick={onReset}
              disabled={pending || !visible}
              className="min-h-11 shrink-0 rounded-xl px-3 text-sm font-semibold text-cream-100/80 hover:text-white disabled:opacity-50"
            >
              Vazgeç
            </button>
            <button
              type="button"
              onClick={onSave}
              disabled={pending || !visible}
              className="min-h-11 shrink-0 rounded-xl bg-gold-400 px-5 text-sm font-bold text-forest-900 transition-colors hover:bg-gold-300 disabled:opacity-60"
            >
              Kaydet
            </button>
          </>
        )}
      </div>
    </div>
  );
}

/* ───────────── Small inputs ───────────── */

const parsePrice = (text: string) => {
  const n = Number(text.replace(/\s/g, "").replace(",", "."));
  return Number.isFinite(n) && n >= 0 ? Math.round(n * 100) / 100 : null;
};

/** Price in lira. Keeps what is being typed until the field is left, so "12," does not jump. */
export function PriceInput({
  value,
  onChange,
  changed,
  label,
}: {
  value: number;
  onChange: (next: number) => void;
  changed?: boolean;
  label: string;
}) {
  const [text, setText] = useState<string | null>(null);
  return (
    <span className="relative block w-[6.5rem] shrink-0">
      <input
        type="text"
        inputMode="decimal"
        autoComplete="off"
        aria-label={label}
        value={text ?? String(value).replace(".", ",")}
        onFocus={(e) => {
          setText(String(value).replace(".", ","));
          e.currentTarget.select();
        }}
        onChange={(e) => {
          setText(e.target.value);
          const parsed = parsePrice(e.target.value);
          if (parsed !== null) onChange(parsed);
        }}
        onBlur={() => setText(null)}
        className={`h-12 w-full rounded-xl border bg-white pl-3 pr-8 text-right text-[17px] font-bold tabular-nums text-forest-800 outline-none transition-colors focus:border-forest-800 focus:ring-4 focus:ring-forest-800/10 ${
          changed
            ? "border-gold-500 bg-honey-50 ring-2 ring-gold-400/40"
            : "border-forest-800/20"
        }`}
      />
      <span className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-sm font-bold text-ink-500">
        ₺
      </span>
    </span>
  );
}

/** Comma-separated list edited as plain text. */
export function ListInput({
  value,
  onChange,
  placeholder,
}: {
  value: string[];
  onChange: (next: string[]) => void;
  placeholder?: string;
}) {
  const [text, setText] = useState<string | null>(null);
  return (
    <input
      type="text"
      className={inputCls}
      placeholder={placeholder}
      value={text ?? value.join(", ")}
      onFocus={() => setText(value.join(", "))}
      onChange={(e) => {
        setText(e.target.value);
        onChange(
          e.target.value
            .split(",")
            .map((part) => part.trim())
            .filter(Boolean),
        );
      }}
      onBlur={() => setText(null)}
    />
  );
}
