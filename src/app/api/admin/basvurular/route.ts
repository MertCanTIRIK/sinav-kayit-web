import { isAdmin, unauthorized } from "@/lib/auth";
import { db } from "@/lib/db";

export async function GET() {
  if (!(await isAdmin())) return unauthorized();
  const c = await db();
  const { rows } = await c.execute(
    `SELECT b.*, s.baslik AS sinav_baslik, s.tarih AS sinav_tarih
     FROM basvurular b LEFT JOIN sinavlar s ON s.id = b.sinav_id
     ORDER BY b.olusturma DESC`,
  );
  return Response.json(rows.map((r) => ({ ...r })));
}
