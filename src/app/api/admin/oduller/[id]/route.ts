import { isAdmin, unauthorized } from "@/lib/auth";
import { db } from "@/lib/db";
import { parseOdul } from "@/lib/admin-parse";

export async function PUT(req: Request, ctx: RouteContext<"/api/admin/oduller/[id]">) {
  if (!(await isAdmin())) return unauthorized();
  const { id } = await ctx.params;
  const { data, hata } = parseOdul(await req.json());
  if (!data) return Response.json({ hata }, { status: 422 });
  const c = await db();
  await c.execute({
    sql: "UPDATE oduller SET tur = ?, ad = ?, aciklama = ?, ikon = ?, sira = ? WHERE id = ?",
    args: [data.tur, data.ad, data.aciklama, data.ikon, data.sira, Number(id)],
  });
  return Response.json({ ok: true });
}

export async function DELETE(_req: Request, ctx: RouteContext<"/api/admin/oduller/[id]">) {
  if (!(await isAdmin())) return unauthorized();
  const { id } = await ctx.params;
  const c = await db();
  await c.execute({ sql: "DELETE FROM oduller WHERE id = ?", args: [Number(id)] });
  return Response.json({ ok: true });
}
