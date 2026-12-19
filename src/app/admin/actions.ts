"use server";

import { updateTag } from "next/cache";
import { redirect } from "next/navigation";
import {
  themeSettings,
  type Content,
  type Photo,
  type SiteInfo,
  type ThemeSetting,
} from "@/content/schema";
import type { Category } from "@/data/menu";
import {
  adminConfigured,
  endSession,
  isAdmin,
  passwordMatches,
  startSession,
} from "@/lib/auth";
import { CONTENT_TAG, saveContent } from "@/lib/content";
import { GitHubError } from "@/lib/github";

/* ───────────── Session ───────────── */

export type LoginState = { error?: string };

export async function login(
  _: LoginState,
  form: FormData,
): Promise<LoginState> {
  if (!adminConfigured())
    return { error: "Panel şifresi henüz tanımlanmamış." };
  if (!passwordMatches(String(form.get("password") ?? ""))) {
    // Slows down guessing; the password itself is the real protection.
    await new Promise((resolve) => setTimeout(resolve, 900));
    return { error: "Şifre hatalı." };
  }
  await startSession();
  redirect("/admin");
}

export async function logout() {
  await endSession();
  redirect("/admin/giris");
}

/* ───────────── Saving ───────────── */

export type SaveResult<T> =
  | { ok: true; value: T; savedAt: string }
  | { ok: false; error: string };

async function save<T>(
  patch: Partial<Content>,
  message: string,
  pick: (c: Content) => T,
): Promise<SaveResult<T>> {
  if (!(await isAdmin()))
    return {
      ok: false,
      error: "Oturumunuz sona ermiş. Sayfayı yenileyip yeniden giriş yapın.",
    };
  try {
    const next = await saveContent(patch, message);
    updateTag(CONTENT_TAG);
    return { ok: true, value: pick(next), savedAt: next.updatedAt ?? "" };
  } catch (err) {
    console.error("[admin] save failed", err);
    if (err instanceof GitHubError) {
      if (err.status === 401 || err.status === 403 || err.status === 404)
        return {
          ok: false,
          error: "GitHub anahtarı geçersiz ya da bu depoya yazma yetkisi yok.",
        };
      return {
        ok: false,
        error: "GitHub şu anda yanıt vermiyor. Birazdan tekrar deneyin.",
      };
    }
    return {
      ok: false,
      error:
        err instanceof Error && err.message ? err.message : "Kaydedilemedi.",
    };
  }
}

export async function saveMenu(menu: Category[]) {
  return save({ menu }, "Menüyü güncelle", (c) => c.menu);
}

export async function saveSite(site: SiteInfo) {
  return save({ site }, "Site bilgilerini güncelle", (c) => c.site);
}

export async function saveTexts(texts: Record<string, string>) {
  return save({ texts }, "Metinleri güncelle", (c) => c.texts);
}

export type MediaBundle = {
  media: Record<string, string>;
  gallery: Photo[];
  instagram: Photo[];
};

export async function saveMedia(bundle: MediaBundle) {
  return save<MediaBundle>(
    {
      media: bundle.media,
      gallery: bundle.gallery,
      instagram: bundle.instagram,
    },
    "Görselleri güncelle",
    (c) => ({ media: c.media, gallery: c.gallery, instagram: c.instagram }),
  );
}

export async function saveTheme(theme: ThemeSetting) {
  if (!themeSettings.includes(theme))
    return { ok: false as const, error: "Geçersiz tema." };
  return save({ theme }, "Site temasını değiştir", (c) => ({
    theme: c.theme,
    season: c.season,
  }));
}
