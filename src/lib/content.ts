import "server-only";
import {
  mkdir,
  readFile as fsRead,
  writeFile as fsWrite,
} from "node:fs/promises";
import path from "node:path";
import { domainToASCII } from "node:url";
import { cacheLife, cacheTag } from "next/cache";
import {
  defaultContent,
  defaultMedia,
  defaultTexts,
  type Content,
  type Season,
  themeSettings,
  type ThemeSetting,
  type Photo,
  type SiteInfo,
} from "@/content/schema";
import type { Category, Product } from "@/data/menu";
import { nav, site as staticSite } from "@/data/site";
import {
  CONTENT_FILE,
  CONTENT_REPO,
  MAX_UPLOAD_BYTES,
  MEDIA_DIR,
} from "./config";
import { cdnUrl, githubToken, readFile, writeFile } from "./github";

export const CONTENT_TAG = "content";

/* ───────────── Where content lives ───────────── */

export type StoreKind = "github" | "file" | "none";

/**
 * github: the content branch of the repository (production).
 * file:   a local folder, for development and tests (CONTENT_STORE=file).
 * none:   nothing configured; the site runs on the defaults bundled in the code.
 */
export function storeKind(): StoreKind {
  if (githubToken()) return "github";
  if (
    process.env.CONTENT_STORE === "file" ||
    process.env.NODE_ENV !== "production"
  )
    return "file";
  return "none";
}

const dataDir = () => path.join(process.cwd(), ".data");

async function loadRaw(): Promise<unknown> {
  const kind = storeKind();
  if (kind === "github") {
    const file = await readFile(CONTENT_FILE);
    return file ? JSON.parse(file.text) : null;
  }
  if (kind === "file") {
    try {
      return JSON.parse(
        await fsRead(path.join(dataDir(), CONTENT_FILE), "utf8"),
      );
    } catch {
      return null;
    }
  }
  return null;
}

/* ───────────── Cleaning what comes in ───────────── */

const text = (v: unknown, max = 600) =>
  typeof v === "string"
    ? v
        .replace(/\u0000/g, "")
        .replace(/\r\n/g, "\n")
        .trim()
        .slice(0, max)
    : "";

export function slugify(value: string) {
  return (
    value
      .toLocaleLowerCase("tr-TR")
      .replace(/ç/g, "c")
      .replace(/ğ/g, "g")
      .replace(/ı/g, "i")
      .replace(/ö/g, "o")
      .replace(/ş/g, "s")
      .replace(/ü/g, "u")
      .replace(/â/g, "a")
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/^-+|-+$/g, "")
      .slice(0, 60) || "urun"
  );
}

/** Media may only point at the site itself or at this repository on the CDN. */
export function isAllowedMedia(url: unknown): url is string {
  if (typeof url !== "string" || url.length > 400) return false;
  if (url.startsWith("/") && !url.startsWith("//")) return true;
  return url.startsWith(`https://cdn.jsdelivr.net/gh/${CONTENT_REPO}@`);
}

const httpsLink = (v: unknown, fallback: string) => {
  const s = text(v, 1200);
  return s.startsWith("https://") ? s : fallback;
};

function unique(base: string, used: Set<string>) {
  let candidate = base;
  for (let n = 2; used.has(candidate); n++) candidate = `${base}-${n}`;
  used.add(candidate);
  return candidate;
}

function cleanMenu(raw: unknown): Category[] {
  if (!Array.isArray(raw)) return defaultContent.menu;
  const categoryIds = new Set<string>();
  const productSlugs = new Set<string>();
  return raw.slice(0, 40).flatMap((c): Category[] => {
    if (!c || typeof c !== "object") return [];
    const cat = c as Record<string, unknown>;
    const title = text(cat.title, 80);
    if (!title) return [];
    const items = (Array.isArray(cat.items) ? cat.items : [])
      .slice(0, 200)
      .flatMap((p): Product[] => {
        if (!p || typeof p !== "object") return [];
        const item = p as Record<string, unknown>;
        const name = text(item.name, 80);
        if (!name) return [];
        const price = Math.round(Number(item.price) * 100) / 100;
        const allergens = (Array.isArray(item.allergens) ? item.allergens : [])
          .map((a) => text(a, 30))
          .filter(Boolean)
          .slice(0, 10);
        const product: Product = {
          slug: unique(slugify(text(item.slug, 60) || name), productSlugs),
          name,
          price:
            Number.isFinite(price) && price >= 0 && price < 1_000_000
              ? price
              : 0,
        };
        const description = text(item.description, 400);
        if (description) product.description = description;
        if (allergens.length) product.allergens = allergens;
        if (isAllowedMedia(item.image)) product.image = item.image;
        const tag = text(item.tag, 24);
        if (tag) product.tag = tag;
        for (const flag of [
          "featured",
          "lead",
          "bestseller",
          "hidden",
        ] as const) {
          if (item[flag] === true) product[flag] = true;
        }
        return [product];
      });
    const category: Category = {
      id: unique(slugify(text(cat.id, 60) || title), categoryIds),
      title,
      subtitle: text(cat.subtitle, 160),
      kind: cat.kind === "drinks" ? "drinks" : "food",
      items,
    };
    if (isAllowedMedia(cat.image)) category.image = cat.image;
    return [category];
  });
}

function cleanPhotos(raw: unknown, fallback: Photo[]): Photo[] {
  if (!Array.isArray(raw)) return fallback;
  return raw
    .slice(0, 24)
    .flatMap((p): Photo[] =>
      p && typeof p === "object" && isAllowedMedia((p as Photo).src)
        ? [{ src: (p as Photo).src, alt: text((p as Photo).alt, 120) }]
        : [],
    );
}

/**
 * The New Year look runs from 1 December to 5 January (Istanbul time) on
 * "auto", and can be forced on or off from the panel.
 */
export function seasonFor(theme: ThemeSetting, now = new Date()): Season {
  const parts = new Intl.DateTimeFormat("en-CA", {
    timeZone: "Europe/Istanbul",
    year: "numeric",
    month: "numeric",
    day: "numeric",
  }).formatToParts(now);
  const part = (type: string) =>
    Number(parts.find((p) => p.type === type)?.value);
  const [year, month, day] = [part("year"), part("month"), part("day")];
  const inSeason = month === 12 || (month === 1 && day <= 5);
  return {
    festive: theme === "yilbasi" || (theme === "auto" && inSeason),
    // The year being welcomed: next year in the second half, this year in the first.
    year: month >= 7 ? year + 1 : year,
  };
}

/** Fills gaps with defaults and drops anything that is not a known, valid field. */
export function normalizeContent(raw: unknown): Content {
  const src =
    raw && typeof raw === "object" ? (raw as Record<string, unknown>) : {};
  const rawSite = (
    src.site && typeof src.site === "object" ? src.site : {}
  ) as Record<string, unknown>;
  const d = defaultContent.site;
  const year = Number(rawSite.foundedYear);
  const site: SiteInfo = {
    description: text(rawSite.description, 400) || d.description,
    phone: text(rawSite.phone, 40) || d.phone,
    email: text(rawSite.email, 120) || d.email,
    address: text(rawSite.address, 200) || d.address,
    addressShort: text(rawSite.addressShort, 120) || d.addressShort,
    instagram: httpsLink(rawSite.instagram, d.instagram),
    instagramHandle: text(rawSite.instagramHandle, 60) || d.instagramHandle,
    mapsLink: httpsLink(rawSite.mapsLink, d.mapsLink),
    mapsEmbed: httpsLink(rawSite.mapsEmbed, d.mapsEmbed),
    foundedYear:
      Number.isInteger(year) && year > 1900 && year < 2100
        ? year
        : d.foundedYear,
  };

  const rawTexts = (
    src.texts && typeof src.texts === "object" ? src.texts : {}
  ) as Record<string, unknown>;
  const texts = Object.fromEntries(
    Object.entries(defaultTexts).map(([key, fallback]) => [
      key,
      typeof rawTexts[key] === "string"
        ? text(rawTexts[key], 2000) || fallback
        : fallback,
    ]),
  );

  const rawMedia = (
    src.media && typeof src.media === "object" ? src.media : {}
  ) as Record<string, unknown>;
  const media = Object.fromEntries(
    Object.entries(defaultMedia).map(([key, fallback]) => [
      key,
      isAllowedMedia(rawMedia[key]) ? rawMedia[key] : fallback,
    ]),
  );

  const theme = themeSettings.includes(src.theme as ThemeSetting)
    ? (src.theme as ThemeSetting)
    : "auto";

  return {
    theme,
    season: seasonFor(theme),
    site,
    menu: src.menu === undefined ? defaultContent.menu : cleanMenu(src.menu),
    texts,
    media,
    gallery: cleanPhotos(src.gallery, defaultContent.gallery),
    instagram: cleanPhotos(src.instagram, defaultContent.instagram),
    updatedAt:
      typeof src.updatedAt === "string" ? src.updatedAt.slice(0, 40) : null,
  };
}

/* ───────────── Reading ───────────── */

/** Straight from the store. The panel uses this so it always edits the latest version. */
export async function loadContentFresh(): Promise<Content> {
  return normalizeContent(await loadRaw());
}

/**
 * What the public pages render. Cached and tagged; a save in the panel
 * invalidates the tag, and the five-minute revalidation is the safety net.
 */
export async function getContent(): Promise<Content> {
  "use cache";
  cacheTag(CONTENT_TAG);
  cacheLife({ stale: 300, revalidate: 300, expire: 86400 });
  try {
    return normalizeContent(await loadRaw());
  } catch (err) {
    console.error("[content] could not load, using bundled defaults", err);
    return { ...defaultContent, season: seasonFor(defaultContent.theme) };
  }
}

/* ───────────── Writing ───────────── */

export async function saveContent(
  patch: Partial<Content>,
  message: string,
): Promise<Content> {
  const kind = storeKind();
  if (kind === "none") throw new Error("İçerik deposu bağlı değil.");
  const next = normalizeContent({
    ...(await loadContentFresh()),
    ...patch,
    updatedAt: new Date().toISOString(),
  });
  const body = Buffer.from(
    // The season is worked out on every read, so it is not stored.
    JSON.stringify({ ...next, season: undefined }, null, 2) + "\n",
    "utf8",
  );
  if (kind === "github") {
    await writeFile(CONTENT_FILE, body, message);
  } else {
    await mkdir(dataDir(), { recursive: true });
    await fsWrite(path.join(dataDir(), CONTENT_FILE), body);
  }
  return next;
}

const UPLOAD_TYPES: Record<string, string> = {
  "image/webp": "webp",
  "image/jpeg": "jpg",
  "image/png": "png",
  "image/avif": "avif",
  "video/mp4": "mp4",
  "video/webm": "webm",
};

/** Checks the first bytes so a file is what its type says it is. */
function looksLike(ext: string, b: Buffer) {
  const ascii = (from: number, to: number) =>
    b.subarray(from, to).toString("latin1");
  switch (ext) {
    case "webp":
      return ascii(0, 4) === "RIFF" && ascii(8, 12) === "WEBP";
    case "jpg":
      return b[0] === 0xff && b[1] === 0xd8 && b[2] === 0xff;
    case "png":
      return b[0] === 0x89 && ascii(1, 4) === "PNG";
    case "avif":
    case "mp4":
      return ascii(4, 8) === "ftyp";
    case "webm":
      return b[0] === 0x1a && b[1] === 0x45 && b[2] === 0xdf && b[3] === 0xa3;
    default:
      return false;
  }
}

/** Stores an uploaded file and returns the link to put in the content. */
export async function storeMedia(file: {
  type: string;
  bytes: Buffer;
}): Promise<string> {
  const kind = storeKind();
  if (kind === "none") throw new Error("İçerik deposu bağlı değil.");
  const ext = UPLOAD_TYPES[file.type];
  if (!ext)
    throw new Error(
      "Bu dosya türü desteklenmiyor. Görsel (JPG, PNG, WebP) ya da MP4 video yükleyin.",
    );
  if (file.bytes.length === 0) throw new Error("Dosya boş.");
  if (file.bytes.length > MAX_UPLOAD_BYTES)
    throw new Error("Dosya 4 MB sınırını aşıyor.");
  if (!looksLike(ext, file.bytes))
    throw new Error("Dosyanın içeriği türüyle uyuşmuyor.");
  const name = `${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 8)}.${ext}`;
  if (kind === "github") {
    const filePath = `${MEDIA_DIR}/${name}`;
    const commit = await writeFile(filePath, file.bytes, `Medya ekle: ${name}`);
    return cdnUrl(commit, filePath);
  }
  await mkdir(path.join(dataDir(), MEDIA_DIR), { recursive: true });
  await fsWrite(path.join(dataDir(), MEDIA_DIR, name), file.bytes);
  return `/api/dev-media/${name}`;
}

export const devMediaPath = (name: string) =>
  path.join(dataDir(), MEDIA_DIR, path.basename(name));

/* ───────────── Shapes the components use ───────────── */

export type ResolvedSite = SiteInfo & {
  name: string;
  tagline: string;
  phoneHref: string;
  emailHref: string;
  nav: readonly { href: string; label: string }[];
};

export function resolveSite(info: SiteInfo): ResolvedSite {
  const [local, domain] = info.email.split("@");
  return {
    ...info,
    name: staticSite.name,
    tagline: staticSite.tagline,
    phoneHref: `tel:${info.phone.replace(/[^\d+]/g, "")}`,
    emailHref: domain
      ? `mailto:${local}@${domainToASCII(domain) || domain}`
      : `mailto:${info.email}`,
    nav,
  };
}

/** Categories and products as visitors should see them. */
export function visibleMenu(menu: Category[]): Category[] {
  return menu
    .map((c) => ({ ...c, items: c.items.filter((p) => !p.hidden) }))
    .filter((c) => c.items.length > 0);
}
