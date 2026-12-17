import type { Metadata } from "next";
import { redirect } from "next/navigation";
import { Suspense } from "react";
import { LoginForm } from "@/components/admin/LoginForm";
import { Logo } from "@/components/Logo";
import { adminConfigured, isAdmin } from "@/lib/auth";

export const metadata: Metadata = { title: "Giriş" };

export default function LoginPage() {
  return (
    <main className="flex flex-1 flex-col items-center justify-center px-5 py-12">
      <div className="w-full max-w-sm">
        <div className="mb-8 flex flex-col items-center text-forest-800">
          <Logo className="h-14 w-40" />
          <h1 className="mt-5 font-display text-3xl">Yönetim Paneli</h1>
        </div>
        <div className="rounded-2xl bg-white p-5 shadow-card ring-1 ring-forest-800/10">
          <Suspense fallback={<div className="h-[9.5rem]" />}>
            <Gate />
          </Suspense>
        </div>
      </div>
    </main>
  );
}

async function Gate() {
  if (await isAdmin()) redirect("/admin");
  if (!adminConfigured())
    return (
      <div className="space-y-2 text-[15px] leading-relaxed text-ink-700">
        <p className="font-semibold text-ink-900">
          Panel şifresi henüz tanımlanmamış.
        </p>
        <p>
          Vercel&rsquo;de proje ayarlarından{" "}
          <code className="font-mono text-[13px]">ADMIN_PASSWORD</code>{" "}
          değişkenini en az 8 karakterlik bir şifreyle ekleyin ve siteyi yeniden
          yayınlayın.
        </p>
      </div>
    );
  return <LoginForm />;
}
