import { isAdmin, unauthorized } from "@/lib/auth";
import { db, getOduller } from "@/lib/db";
import { parseOdul } from "@/lib/admin-parse";

export async function GET() {
  if (!(await isAdmin())) return unauthorized();
  return Response.json(await getOduller());
}

export async function POST(req: Request) {
  if (!(await isAdmin())) return unauthorized();
  const { data, hata } = parseOdul(await req.json());
  if (!data) return Response.json({ hata }, { status: 422 });
  const c = await db();
  await c.execute({
    sql: "INSERT INTO oduller (tur, ad, aciklama, ikon, sira) VALUES (?, ?, ?, ?, ?)",
    args: [data.tur, data.ad, data.aciklama, data.ikon, data.sira],
  });
  return Response.json({ ok: true }, { status: 201 });
}
