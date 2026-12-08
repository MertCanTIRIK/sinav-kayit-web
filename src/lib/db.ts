import "server-only";
import { createClient, type Client } from "@libsql/client";

const globalForDb = globalThis as unknown as { db?: Client; dbReady?: Promise<void> };

function client(): Client {
  if (!globalForDb.db) {
    globalForDb.db = createClient({
      url: process.env.TURSO_DATABASE_URL || "file:local.db",
      authToken: process.env.TURSO_AUTH_TOKEN || undefined,
    });
  }
  return globalForDb.db;
}

const SCHEMA = [
  `CREATE TABLE IF NOT EXISTS sinavlar (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    baslik TEXT NOT NULL,
    tarih TEXT NOT NULL,
    oturumlar TEXT NOT NULL,
    yer TEXT NOT NULL DEFAULT '',
    aktif INTEGER NOT NULL DEFAULT 1
  )`,
  `CREATE TABLE IF NOT EXISTS oduller (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    tur TEXT NOT NULL CHECK (tur IN ('derece', 'katilim')),
    ad TEXT NOT NULL,
    aciklama TEXT NOT NULL DEFAULT '',
    ikon TEXT NOT NULL DEFAULT 'gift',
    sira INTEGER NOT NULL DEFAULT 0
  )`,
  `CREATE TABLE IF NOT EXISTS basvurular (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    olusturma TEXT NOT NULL,
    ogr_ad TEXT NOT NULL, ogr_soyad TEXT NOT NULL, ogr_tc TEXT NOT NULL,
    ogr_dogum TEXT NOT NULL, ogr_tel TEXT NOT NULL, ogr_eposta TEXT NOT NULL, ogr_adres TEXT NOT NULL,
    sinif TEXT NOT NULL, okul TEXT NOT NULL,
    veli_ad TEXT NOT NULL, veli_soyad TEXT NOT NULL, veli_tc TEXT NOT NULL,
    veli_dogum TEXT NOT NULL, veli_tel TEXT NOT NULL, veli_eposta TEXT NOT NULL, veli_adres TEXT NOT NULL,
    sinav_id INTEGER NOT NULL REFERENCES sinavlar(id),
    oturum TEXT NOT NULL,
    kvkk_onay TEXT NOT NULL,
    riza_onay TEXT NOT NULL,
    sozlesme_onay TEXT NOT NULL,
    veli_onay TEXT NOT NULL,
    metin_surumu TEXT NOT NULL,
    eposta_dogrulandi INTEGER NOT NULL DEFAULT 0,
    UNIQUE (ogr_tc, sinav_id)
  )`,
  `CREATE TABLE IF NOT EXISTS ayarlar (
    anahtar TEXT PRIMARY KEY,
    deger TEXT NOT NULL
  )`,
];

export function db(): Promise<Client> {
  if (!globalForDb.dbReady) {
    globalForDb.dbReady = (async () => {
      const c = client();
      await c.batch(SCHEMA, "write");
      const { rows } = await c.execute("SELECT COUNT(*) AS n FROM sinavlar");
      if (Number(rows[0].n) === 0) {
        const { seed } = await import("./seed");
        await seed(c);
      }
    })().catch((err) => {
      globalForDb.dbReady = undefined;
      throw err;
    });
  }
  return globalForDb.dbReady.then(() => client());
}

export type Sinav = {
  id: number;
  baslik: string;
  tarih: string;
  oturumlar: string[];
  yer: string;
  aktif: boolean;
};

export type Odul = {
  id: number;
  tur: "derece" | "katilim";
  ad: string;
  aciklama: string;
  ikon: string;
  sira: number;
};

export function toSinav(r: Record<string, unknown>): Sinav {
  return {
    id: Number(r.id),
    baslik: String(r.baslik),
    tarih: String(r.tarih),
    oturumlar: String(r.oturumlar).split(",").map((s) => s.trim()).filter(Boolean),
    yer: String(r.yer ?? ""),
    aktif: Number(r.aktif) === 1,
  };
}

export function toOdul(r: Record<string, unknown>): Odul {
  return {
    id: Number(r.id),
    tur: r.tur === "derece" ? "derece" : "katilim",
    ad: String(r.ad),
    aciklama: String(r.aciklama ?? ""),
    ikon: String(r.ikon),
    sira: Number(r.sira),
  };
}

export async function getSinavlar(onlyActive = false): Promise<Sinav[]> {
  const c = await db();
  const { rows } = await c.execute(
    `SELECT * FROM sinavlar ${onlyActive ? "WHERE aktif = 1" : ""} ORDER BY tarih ASC`,
  );
  return rows.map((r) => toSinav(r as Record<string, unknown>));
}

export async function getOduller(): Promise<Odul[]> {
  const c = await db();
  const { rows } = await c.execute("SELECT * FROM oduller ORDER BY tur, sira, id");
  return rows.map((r) => toOdul(r as Record<string, unknown>));
}
