import { db } from "@/lib/db";

// Yüklenen kurum logosunu sunar. Adres sürüm içerdiği için uzun süre önbelleğe alınabilir.
export async function GET() {
  const c = await db();
  const { rows } = await c.execute("SELECT deger FROM ayarlar WHERE anahtar = 'logo'");
  if (!rows[0]) return new Response("Logo yok", { status: 404 });
  const value = String(rows[0].deger);
  const sep = value.indexOf(";");
  const type = value.slice(0, sep);
  const body = Buffer.from(value.slice(sep + 1), "base64");
  return new Response(body, {
    headers: {
      "Content-Type": type,
      "Cache-Control": "public, max-age=31536000, immutable",
      "X-Content-Type-Options": "nosniff",
    },
  });
}
