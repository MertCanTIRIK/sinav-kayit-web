import { db, toSinav } from "@/lib/db";
import { site } from "@/lib/site";
import { todayIso } from "@/lib/format";
import { normalizePhone, validateApplication, type ApplicationInput } from "@/lib/validation";

const str = (v: unknown) => (typeof v === "string" ? v.trim() : "");

function person(p: unknown) {
  const o = (p ?? {}) as Record<string, unknown>;
  return {
    ad: str(o.ad), soyad: str(o.soyad), tc: str(o.tc), dogum: str(o.dogum),
    tel: normalizePhone(str(o.tel)), eposta: str(o.eposta).toLowerCase(), adres: str(o.adres),
  };
}

export async function POST(req: Request) {
  let body: Record<string, unknown>;
  try {
    body = await req.json();
  } catch {
    return Response.json({ hata: "Geçersiz istek" }, { status: 400 });
  }

  const onay = (body.onaylar ?? {}) as Record<string, unknown>;
  const input: ApplicationInput = {
    ogrenci: person(body.ogrenci),
    veli: person(body.veli),
    sinif: str(body.sinif),
    okul: str(body.okul),
    sinavId: Number(body.sinavId) || 0,
    oturum: str(body.oturum),
    // Onaylar sunucuda da zorunlu: işaretlenmemişse kayıt alınmaz
    onaylar: { kvkk: onay.kvkk === true, riza: onay.riza === true, sozlesme: onay.sozlesme === true, veli: onay.veli === true },
  };

  const errors = validateApplication(input);
  if (Object.keys(errors).length) {
    return Response.json({ hata: "Lütfen işaretli alanları kontrol edin", alanlar: errors }, { status: 422 });
  }

  const c = await db();
  const { rows } = await c.execute({ sql: "SELECT * FROM sinavlar WHERE id = ? AND aktif = 1", args: [input.sinavId] });
  const sinav = rows[0] ? toSinav(rows[0] as Record<string, unknown>) : null;
  if (!sinav || sinav.tarih < todayIso()) {
    return Response.json({ hata: "Seçilen sınav başvuruya açık değil", alanlar: { sinavId: "Başka bir sınav seçin" } }, { status: 422 });
  }
  if (!sinav.oturumlar.includes(input.oturum)) {
    return Response.json({ hata: "Geçersiz oturum", alanlar: { oturum: "Oturum seçin" } }, { status: 422 });
  }

  const now = new Date().toISOString();
  const { ogrenci: o, veli: v } = input;
  try {
    const res = await c.execute({
      sql: `INSERT INTO basvurular (olusturma, ogr_ad, ogr_soyad, ogr_tc, ogr_dogum, ogr_tel, ogr_eposta, ogr_adres,
        sinif, okul, veli_ad, veli_soyad, veli_tc, veli_dogum, veli_tel, veli_eposta, veli_adres,
        sinav_id, oturum, kvkk_onay, riza_onay, sozlesme_onay, veli_onay, metin_surumu)
        VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
      args: [
        now, o.ad, o.soyad, o.tc, o.dogum, o.tel, o.eposta, o.adres,
        input.sinif, input.okul, v.ad, v.soyad, v.tc, v.dogum, v.tel, v.eposta, v.adres,
        sinav.id, input.oturum, now, now, now, now, site.legalVersion,
      ],
    });
    return Response.json({ ok: true, basvuruNo: Number(res.lastInsertRowid) }, { status: 201 });
  } catch (err) {
    if (String(err).includes("UNIQUE")) {
      return Response.json(
        { hata: "Bu öğrenci bu sınava zaten kayıtlı", alanlar: { "ogrenci.tc": "Bu T.C. ile bu sınava başvuru yapılmış" } },
        { status: 409 },
      );
    }
    console.error(err);
    return Response.json({ hata: "Başvuru kaydedilemedi, lütfen tekrar deneyin" }, { status: 500 });
  }
}
