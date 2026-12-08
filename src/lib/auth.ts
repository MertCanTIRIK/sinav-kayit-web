import "server-only";
import { createHmac, timingSafeEqual } from "node:crypto";
import { cookies } from "next/headers";

export const SESSION_COOKIE = "admin_oturum";
const SESSION_HOURS = 8;

function secret(): string {
  const s = process.env.SESSION_SECRET;
  if (!s || s.length < 16) throw new Error("SESSION_SECRET ortam değişkeni en az 16 karakter olmalı");
  return s;
}

function sign(payload: string): string {
  return createHmac("sha256", secret()).update(payload).digest("base64url");
}

function safeEqual(a: string, b: string): boolean {
  const ab = Buffer.from(a);
  const bb = Buffer.from(b);
  return ab.length === bb.length && timingSafeEqual(ab, bb);
}

export function checkPassword(input: string): boolean {
  const expected = process.env.ADMIN_PASSWORD;
  if (!expected) return false;
  // Uzunluk bilgisini sızdırmamak için iki tarafın da özetini karşılaştır
  return safeEqual(sign(input), sign(expected));
}

export function createSessionToken(): { token: string; maxAge: number } {
  const maxAge = SESSION_HOURS * 3600;
  const exp = String(Date.now() + maxAge * 1000);
  return { token: `${exp}.${sign(exp)}`, maxAge };
}

export function isValidToken(token: string | undefined): boolean {
  if (!token) return false;
  const [exp, sig] = token.split(".");
  if (!exp || !sig || !safeEqual(sig, sign(exp))) return false;
  return Number(exp) > Date.now();
}

export async function isAdmin(): Promise<boolean> {
  const store = await cookies();
  return isValidToken(store.get(SESSION_COOKIE)?.value);
}

export function unauthorized() {
  return Response.json({ hata: "Oturum gerekli" }, { status: 401 });
}
