import "server-only";
import { cacheTag, revalidateTag } from "next/cache";
import { db } from "./db";
import { site } from "./site";

export const SETTINGS_TAG = "ayarlar";
export const LOGO_TYPES = ["image/png", "image/jpeg", "image/webp"];
export const LOGO_MAX_BYTES = 300 * 1024;

export type Settings = {
  name: string;
  // Logo yüklenmediyse null; varsa önbelleği kırmak için sürüm içeren adres
  logoUrl: string | null;
};

// Kurum adı ve logosu: tüm sayfalarda kullanılır, değişene kadar önbellekte tutulur
export async function getSettings(): Promise<Settings> {
  "use cache";
  cacheTag(SETTINGS_TAG);
  const c = await db();
  const { rows } = await c.execute("SELECT anahtar, deger FROM ayarlar WHERE anahtar IN ('kurum_adi', 'logo_surum')");
  const map = Object.fromEntries(rows.map((r) => [String(r.anahtar), String(r.deger)]));
  return {
    name: map.kurum_adi || site.name,
    logoUrl: map.logo_surum ? `/api/logo?v=${map.logo_surum}` : null,
  };
}

export async function setSetting(key: string, value: string | null) {
  const c = await db();
  if (value === null) {
    await c.execute({ sql: "DELETE FROM ayarlar WHERE anahtar = ?", args: [key] });
  } else {
    await c.execute({
      sql: "INSERT INTO ayarlar (anahtar, deger) VALUES (?, ?) ON CONFLICT(anahtar) DO UPDATE SET deger = excluded.deger",
      args: [key, value],
    });
  }
}

export function refreshSettings() {
  // Değişiklik bir sonraki istekte hemen görünsün
  revalidateTag(SETTINGS_TAG, { expire: 0 });
}
