import "server-only";
import { createHmac, timingSafeEqual } from "node:crypto";
import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { connection } from "next/server";

const COOKIE = "bw_admin";
const MAX_AGE = 60 * 60 * 24 * 30; // 30 days

export const adminPassword = () => process.env.ADMIN_PASSWORD || "";
export const adminConfigured = () => adminPassword().length >= 8;

/** Signing key derived from the password, so changing the password ends every session. */
const key = () =>
  createHmac("sha256", adminPassword()).update("bw-admin-session-v1").digest();
const sign = (payload: string) =>
  createHmac("sha256", key()).update(payload).digest("hex");

function safeEqual(a: string, b: string) {
  const x = Buffer.from(a);
  const y = Buffer.from(b);
  return x.length === y.length && timingSafeEqual(x, y);
}

export function passwordMatches(candidate: string) {
  if (!adminConfigured()) return false;
  const digest = (s: string) =>
    createHmac("sha256", "bw-compare").update(s).digest("hex");
  return safeEqual(digest(candidate), digest(adminPassword()));
}

export async function startSession() {
  const payload = `v1.${Math.floor(Date.now() / 1000) + MAX_AGE}`;
  (await cookies()).set(COOKIE, `${payload}.${sign(payload)}`, {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    path: "/",
    maxAge: MAX_AGE,
  });
}

export async function endSession() {
  (await cookies()).delete(COOKIE);
}

export async function isAdmin(): Promise<boolean> {
  // A session is only ever judged for a live request, never while a page shell is being prerendered.
  await connection();
  if (!adminConfigured()) return false;
  const value = (await cookies()).get(COOKIE)?.value;
  if (!value) return false;
  const [version, exp, signature] = value.split(".");
  if (version !== "v1" || !exp || !signature) return false;
  if (!safeEqual(signature, sign(`${version}.${exp}`))) return false;
  return Number(exp) > Date.now() / 1000;
}

/** For pages: sends anyone without a session to the login screen. */
export async function requireAdmin() {
  if (!(await isAdmin())) redirect("/admin/giris");
}

/** For actions and route handlers: throws instead of redirecting. */
export async function assertAdmin() {
  if (!(await isAdmin())) throw new Error("Oturum gerekli");
}
