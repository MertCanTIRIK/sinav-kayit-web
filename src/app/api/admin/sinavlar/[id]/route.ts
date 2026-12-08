import { isAdmin, unauthorized } from "@/lib/auth";
import { db } from "@/lib/db";
import { parseSinav } from "@/lib/admin-parse";

export async function PUT(req: Request, ctx: RouteContext<"/api/admin/sinavlar/[id]">) {
  if (!(await isAdmin())) return unauthorized();
  const { id } = await ctx.params;
  const { data, hata } = parseSinav(await req.json());
  if (!data) return Response.json({ hata }, { status: 422 });
  const c = await db();
  await c.execute({
    sql: "UPDATE sinavlar SET baslik = ?, tarih = ?, oturumlar = ?, yer = ?, aktif = ? WHERE id = ?",
    args: [data.baslik, data.tarih, data.oturumlar, data.yer, data.aktif ? 1 : 0, Number(id)],
  });
  return Response.json({ ok: true });
}

export async function DELETE(_req: Request, ctx: RouteContext<"/api/admin/sinavlar/[id]">) {
  if (!(await isAdmin())) return unauthorized();
  const { id } = await ctx.params;
  const c = await db();
  const { rows } = await c.execute({ sql: "SELECT COUNT(*) AS n FROM basvurular WHERE sinav_id = ?", args: [Number(id)] });
  const n = Number(rows[0].n);
  if (n > 0) {
    return Response.json(
      { hata: `Bu sınava ${n} başvuru var. Silmek yerine pasif yapabilir veya önce başvuruları silebilirsiniz.` },
      { status: 409 },
    );
  }
  await c.execute({ sql: "DELETE FROM sinavlar WHERE id = ?", args: [Number(id)] });
  return Response.json({ ok: true });
}
