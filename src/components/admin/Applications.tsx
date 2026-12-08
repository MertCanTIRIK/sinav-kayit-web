"use client";

import { Eye, FileSpreadsheet, FileText, Loader2, Search, Trash2 } from "lucide-react";
import { useMemo, useState } from "react";
import type { Sinav } from "@/lib/db";
import { formatBirth, formatDateTime, formatExamDate } from "@/lib/format";
import { formatPhone } from "@/lib/validation";
import { api, type Basvuru } from "./api";
import { Modal } from "./Modal";
import { useSettings } from "../SettingsProvider";

const lower = (s: string) => s.toLocaleLowerCase("tr");

export function Applications({ rows, sinavlar, reload }: { rows: Basvuru[]; sinavlar: Sinav[]; reload: () => void }) {
  const { name } = useSettings();
  const [q, setQ] = useState("");
  const [sinavId, setSinavId] = useState(0);
  const [detail, setDetail] = useState<Basvuru | null>(null);
  const [busy, setBusy] = useState<"" | "pdf" | "excel">("");
  const [error, setError] = useState("");

  const filtered = useMemo(() => {
    const term = lower(q.trim());
    return rows.filter((b) => {
      if (sinavId && b.sinav_id !== sinavId) return false;
      if (!term) return true;
      return [b.ogr_ad, b.ogr_soyad, b.ogr_tc, b.ogr_tel, b.veli_ad, b.veli_soyad, b.veli_tc, b.veli_tel, b.okul, String(b.id)]
        .some((v) => lower(v).includes(term));
    });
  }, [rows, q, sinavId]);

  const doExport = async (kind: "pdf" | "excel") => {
    if (!filtered.length) {
      setError("Dışa aktarılacak başvuru yok.");
      return;
    }
    setBusy(kind);
    setError("");
    try {
      const m = await import("./export");
      await (kind === "pdf" ? m.exportPdf(filtered, name) : m.exportExcel(filtered));
    } catch (e) {
      setError(`Dışa aktarma başarısız: ${(e as Error).message}`);
    } finally {
      setBusy("");
    }
  };

  const remove = async (b: Basvuru) => {
    if (!confirm(`#${b.id} – ${b.ogr_ad} ${b.ogr_soyad} başvurusu kalıcı olarak silinsin mi?`)) return;
    try {
      await api(`/api/admin/basvurular/${b.id}`, { method: "DELETE" });
      setDetail(null);
      reload();
    } catch (e) {
      setError((e as Error).message);
    }
  };

  return (
    <div>
      <div className="flex flex-col gap-3 lg:flex-row lg:items-center">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted" />
          <input className="input pl-9" placeholder="Ad, T.C., telefon, okul veya başvuru no ara" value={q} onChange={(e) => setQ(e.target.value)} />
        </div>
        <select className="input lg:w-64" value={sinavId} onChange={(e) => setSinavId(Number(e.target.value))}>
          <option value={0}>Tüm sınavlar</option>
          {sinavlar.map((s) => (
            <option key={s.id} value={s.id}>{s.baslik}</option>
          ))}
        </select>
        <div className="flex gap-2">
          <button type="button" onClick={() => doExport("excel")} className="inline-flex flex-1 items-center justify-center gap-2 rounded-xl bg-success/15 px-4 py-2.5 font-bold text-success hover:bg-success/25">
            {busy === "excel" ? <Loader2 className="size-4 animate-spin" /> : <FileSpreadsheet className="size-4" />} Excel
          </button>
          <button type="button" onClick={() => doExport("pdf")} className="inline-flex flex-1 items-center justify-center gap-2 rounded-xl bg-danger/15 px-4 py-2.5 font-bold text-danger hover:bg-danger/25">
            {busy === "pdf" ? <Loader2 className="size-4 animate-spin" /> : <FileText className="size-4" />} PDF
          </button>
        </div>
      </div>
      <p className="mt-3 text-sm text-muted">
        {filtered.length} başvuru gösteriliyor{filtered.length !== rows.length ? ` (toplam ${rows.length})` : ""}. Dışa aktarma, filtrelenmiş listeyi indirir.
      </p>
      {error && <p className="mt-2 text-sm font-bold text-danger">{error}</p>}

      <div className="card mt-4 overflow-x-auto">
        <table className="w-full min-w-[760px] text-left text-sm">
          <thead className="bg-bg-alt text-xs uppercase text-muted">
            <tr>
              <th className="px-4 py-3">No</th>
              <th className="px-4 py-3">Öğrenci</th>
              <th className="px-4 py-3">Sınıf / Okul</th>
              <th className="px-4 py-3">Veli</th>
              <th className="px-4 py-3">Sınav</th>
              <th className="px-4 py-3">Başvuru</th>
              <th className="px-4 py-3" />
            </tr>
          </thead>
          <tbody>
            {filtered.map((b) => (
              <tr key={b.id} className="border-t border-line hover:bg-brand-soft/40">
                <td className="px-4 py-3 font-bold text-brand">#{b.id}</td>
                <td className="px-4 py-3">
                  <div className="font-bold">{b.ogr_ad} {b.ogr_soyad}</div>
                  <div className="text-xs text-muted">{b.ogr_tc}</div>
                </td>
                <td className="px-4 py-3">
                  <div>{b.sinif}</div>
                  <div className="text-xs text-muted">{b.okul}</div>
                </td>
                <td className="px-4 py-3">
                  <div>{b.veli_ad} {b.veli_soyad}</div>
                  <div className="text-xs text-muted">{formatPhone(b.veli_tel)}</div>
                </td>
                <td className="px-4 py-3">
                  <div>{b.sinav_tarih ? formatExamDate(b.sinav_tarih, false) : "-"}</div>
                  <div className="text-xs text-muted">{b.oturum}</div>
                </td>
                <td className="px-4 py-3 text-xs text-muted">{formatDateTime(b.olusturma)}</td>
                <td className="px-4 py-3">
                  <div className="flex justify-end gap-1">
                    <button type="button" onClick={() => setDetail(b)} aria-label="Detay" className="grid size-9 place-items-center rounded-lg text-brand hover:bg-brand-soft">
                      <Eye className="size-4" />
                    </button>
                    <button type="button" onClick={() => remove(b)} aria-label="Sil" className="grid size-9 place-items-center rounded-lg text-danger hover:bg-danger/10">
                      <Trash2 className="size-4" />
                    </button>
                  </div>
                </td>
              </tr>
            ))}
            {!filtered.length && (
              <tr>
                <td colSpan={7} className="px-4 py-10 text-center text-muted">Başvuru bulunamadı.</td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      <Modal open={!!detail} onClose={() => setDetail(null)} title={detail ? `Başvuru #${detail.id}` : ""} wide>
        {detail && (
          <div className="space-y-5 text-sm">
            <div className="grid gap-5 sm:grid-cols-2">
              <Person title="Öğrenci" p={{ ad: `${detail.ogr_ad} ${detail.ogr_soyad}`, tc: detail.ogr_tc, dogum: detail.ogr_dogum, tel: detail.ogr_tel, eposta: detail.ogr_eposta, adres: detail.ogr_adres }} extra={[["Sınıf", detail.sinif], ["Okul", detail.okul]]} />
              <Person title="Veli" p={{ ad: `${detail.veli_ad} ${detail.veli_soyad}`, tc: detail.veli_tc, dogum: detail.veli_dogum, tel: detail.veli_tel, eposta: detail.veli_eposta, adres: detail.veli_adres }} />
            </div>
            <div className="rounded-xl bg-bg-alt p-4">
              <h3 className="mb-2 font-bold text-brand">Sınav ve onaylar</h3>
              <Rows
                items={[
                  ["Sınav", `${detail.sinav_baslik ?? "-"} • ${detail.sinav_tarih ? formatExamDate(detail.sinav_tarih) : ""} • ${detail.oturum}`],
                  ["Başvuru", formatDateTime(detail.olusturma)],
                  ["KVKK onayı", formatDateTime(detail.kvkk_onay)],
                  ["Açık rıza", formatDateTime(detail.riza_onay)],
                  ["Sözleşme", formatDateTime(detail.sozlesme_onay)],
                  ["Veli onayı", formatDateTime(detail.veli_onay)],
                  ["Metin sürümü", detail.metin_surumu],
                ]}
              />
            </div>
            <button type="button" onClick={() => remove(detail)} className="inline-flex items-center gap-2 rounded-xl bg-danger/10 px-4 py-2 font-bold text-danger hover:bg-danger/20">
              <Trash2 className="size-4" /> Başvuruyu sil
            </button>
          </div>
        )}
      </Modal>
    </div>
  );
}

function Rows({ items }: { items: [string, string][] }) {
  return (
    <dl className="grid grid-cols-[auto_1fr] gap-x-4 gap-y-1.5">
      {items.map(([k, v]) => (
        <div key={k} className="contents">
          <dt className="text-muted">{k}</dt>
          <dd className="break-words font-semibold">{v}</dd>
        </div>
      ))}
    </dl>
  );
}

function Person({
  title, p, extra = [],
}: {
  title: string;
  p: { ad: string; tc: string; dogum: string; tel: string; eposta: string; adres: string };
  extra?: [string, string][];
}) {
  return (
    <div className="rounded-xl border border-line p-4">
      <h3 className="mb-2 font-bold text-brand">{title}</h3>
      <Rows
        items={[
          ["Ad soyad", p.ad],
          ["T.C.", p.tc],
          ["Doğum", formatBirth(p.dogum)],
          ["Telefon", formatPhone(p.tel)],
          ["E-posta", p.eposta],
          ...extra,
          ["Adres", p.adres],
        ]}
      />
    </div>
  );
}
