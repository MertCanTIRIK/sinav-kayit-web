import { isAdmin, unauthorized } from "@/lib/auth";
import { db } from "@/lib/db";

export async function DELETE(_req: Request, ctx: RouteContext<"/api/admin/basvurular/[id]">) {
  if (!(await isAdmin())) return unauthorized();
  const { id } = await ctx.params;
  const c = await db();
  await c.execute({ sql: "DELETE FROM basvurular WHERE id = ?", args: [Number(id)] });
  return Response.json({ ok: true });
}
