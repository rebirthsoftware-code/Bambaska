"use client";

import { useActionState } from "react";
import { login, type LoginState } from "@/app/admin/actions";
import { inputCls } from "./ui";

const initial: LoginState = {};

export function LoginForm() {
  const [state, action, pending] = useActionState(login, initial);
  return (
    <form action={action} className="space-y-4">
      <label className="block">
        <span className="mb-1.5 block text-[13px] font-semibold text-ink-700">
          Şifre
        </span>
        <input
          type="password"
          name="password"
          required
          autoFocus
          autoComplete="current-password"
          aria-invalid={state.error ? true : undefined}
          aria-describedby={state.error ? "giris-hata" : undefined}
          className={inputCls}
        />
      </label>
      {state.error && (
        <p
          id="giris-hata"
          role="alert"
          className="text-sm font-medium text-berry-500"
        >
          {state.error}
        </p>
      )}
      <button
        type="submit"
        disabled={pending}
        className="min-h-12 w-full rounded-xl bg-forest-800 px-5 text-sm font-bold text-gold-300 transition-colors hover:bg-forest-700 disabled:opacity-60"
      >
        {pending ? "Giriş yapılıyor…" : "Giriş yap"}
      </button>
    </form>
  );
}
