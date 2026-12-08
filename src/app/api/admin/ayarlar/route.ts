import { isAdmin, unauthorized } from "@/lib/auth";
import { getSettings, LOGO_MAX_BYTES, LOGO_TYPES, refreshSettings, setSetting } from "@/lib/settings";

export async function GET() {
  if (!(await isAdmin())) return unauthorized();
  return Response.json(await getSettings());
}

// Kurum adını günceller
export async function PUT(req: Request) {
  if (!(await isAdmin())) return unauthorized();
  const { name } = (await req.json().catch(() => ({}))) as { name?: unknown };
  const value = typeof name === "string" ? name.trim().replace(/\s+/g, " ") : "";
  if (value.length < 2 || value.length > 60) {
    return Response.json({ hata: "Kurum adı 2-60 karakter olmalı" }, { status: 422 });
  }
  await setSetting("kurum_adi", value);
  refreshSettings();
  return Response.json({ ok: true });
}

// Logoyu yükler (multipart: "logo" alanı)
export async function POST(req: Request) {
  if (!(await isAdmin())) return unauthorized();
  const form = await req.formData().catch(() => null);
  const file = form?.get("logo");
  if (!(file instanceof File)) return Response.json({ hata: "Logo dosyası seçin" }, { status: 422 });
  if (!LOGO_TYPES.includes(file.type)) {
    return Response.json({ hata: "Yalnızca PNG, JPG veya WEBP yükleyebilirsiniz" }, { status: 422 });
  }
  if (file.size > LOGO_MAX_BYTES) {
    return Response.json({ hata: `Logo en fazla ${LOGO_MAX_BYTES / 1024} KB olabilir` }, { status: 422 });
  }
  const bytes = Buffer.from(await file.arrayBuffer());
  // Dosya uzantısına değil içeriğe bak: gerçekten resim mi?
  const isImage =
    bytes.subarray(0, 8).equals(Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a])) ||
    bytes.subarray(0, 3).equals(Buffer.from([0xff, 0xd8, 0xff])) ||
    (bytes.subarray(0, 4).toString() === "RIFF" && bytes.subarray(8, 12).toString() === "WEBP");
  if (!isImage) return Response.json({ hata: "Dosya geçerli bir resim değil" }, { status: 422 });
  const data = bytes.toString("base64");
  await setSetting("logo", `${file.type};${data}`);
  await setSetting("logo_surum", String(Date.now()));
  refreshSettings();
  return Response.json({ ok: true });
}

// Logoyu kaldırır, varsayılan logoya döner
export async function DELETE() {
  if (!(await isAdmin())) return unauthorized();
  await setSetting("logo", null);
  await setSetting("logo_surum", null);
  refreshSettings();
  return Response.json({ ok: true });
}
