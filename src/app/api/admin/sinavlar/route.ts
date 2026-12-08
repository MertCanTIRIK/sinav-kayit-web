import { isAdmin, unauthorized } from "@/lib/auth";
import { db, getSinavlar } from "@/lib/db";
import { parseSinav } from "@/lib/admin-parse";

export async function GET() {
  if (!(await isAdmin())) return unauthorized();
  return Response.json(await getSinavlar());
}

export async function POST(req: Request) {
  if (!(await isAdmin())) return unauthorized();
  const { data, hata } = parseSinav(await req.json());
  if (!data) return Response.json({ hata }, { status: 422 });
  const c = await db();
  await c.execute({
    sql: "INSERT INTO sinavlar (baslik, tarih, oturumlar, yer, aktif) VALUES (?, ?, ?, ?, ?)",
    args: [data.baslik, data.tarih, data.oturumlar, data.yer, data.aktif ? 1 : 0],
  });
  return Response.json({ ok: true }, { status: 201 });
}
