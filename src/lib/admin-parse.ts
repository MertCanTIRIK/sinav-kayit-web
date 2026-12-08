import { PRIZE_ICONS } from "./icons";

export type SinavBody = { baslik: string; tarih: string; oturumlar: string; yer: string; aktif: boolean };

export function parseSinav(b: Record<string, unknown>): { data?: SinavBody; hata?: string } {
  const baslik = String(b.baslik ?? "").trim();
  const tarih = String(b.tarih ?? "").trim();
  const oturumlar = String(b.oturumlar ?? "")
    .split(",")
    .map((s) => s.trim())
    .filter(Boolean);
  if (baslik.length < 3) return { hata: "Başlık en az 3 karakter olmalı" };
  if (!/^\d{4}-\d{2}-\d{2}$/.test(tarih)) return { hata: "Geçerli bir tarih girin" };
  if (!oturumlar.length || oturumlar.some((o) => !/^([01]\d|2[0-3]):[0-5]\d$/.test(o))) {
    return { hata: "Oturum saatlerini 10:00, 14:00 biçiminde girin" };
  }
  return {
    data: { baslik, tarih, oturumlar: oturumlar.join(", "), yer: String(b.yer ?? "").trim(), aktif: b.aktif !== false },
  };
}

export type OdulBody = { tur: "derece" | "katilim"; ad: string; aciklama: string; ikon: string; sira: number };

export function parseOdul(b: Record<string, unknown>): { data?: OdulBody; hata?: string } {
  const tur = b.tur === "derece" ? "derece" : b.tur === "katilim" ? "katilim" : null;
  const ad = String(b.ad ?? "").trim();
  const ikon = String(b.ikon ?? "gift");
  if (!tur) return { hata: "Ödül türü seçin" };
  if (ad.length < 2) return { hata: "Ödül adı en az 2 karakter olmalı" };
  if (!(ikon in PRIZE_ICONS)) return { hata: "Geçersiz ikon" };
  return {
    data: { tur, ad, aciklama: String(b.aciklama ?? "").trim(), ikon, sira: Math.max(0, Math.round(Number(b.sira) || 0)) },
  };
}
