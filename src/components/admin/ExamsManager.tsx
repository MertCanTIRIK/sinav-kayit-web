"use client";

import { Clock, MapPin, Pencil, Plus, Trash2 } from "lucide-react";
import { useState } from "react";
import type { Sinav } from "@/lib/db";
import { formatExamDate } from "@/lib/format";
import { api } from "./api";
import { Modal } from "./Modal";

type Form = { id?: number; baslik: string; tarih: string; oturumlar: string; yer: string; aktif: boolean };
const empty: Form = { baslik: "", tarih: "", oturumlar: "10:00, 14:00", yer: "", aktif: true };

export function ExamsManager({ sinavlar, counts, reload }: { sinavlar: Sinav[]; counts: Record<number, number>; reload: () => void }) {
  const [form, setForm] = useState<Form | null>(null);
  const [error, setError] = useState("");
  const [saving, setSaving] = useState(false);

  const save = async () => {
    if (!form) return;
    setSaving(true);
    setError("");
    try {
      await api(form.id ? `/api/admin/sinavlar/${form.id}` : "/api/admin/sinavlar", {
        method: form.id ? "PUT" : "POST",
        body: JSON.stringify(form),
      });
      setForm(null);
      reload();
    } catch (e) {
      setError((e as Error).message);
    } finally {
      setSaving(false);
    }
  };

  const remove = async (s: Sinav) => {
    if (!confirm(`"${s.baslik}" silinsin mi?`)) return;
    try {
      await api(`/api/admin/sinavlar/${s.id}`, { method: "DELETE" });
      reload();
    } catch (e) {
      alert((e as Error).message);
    }
  };

  return (
    <div>
      <div className="flex items-center justify-between gap-3">
        <p className="text-sm text-muted">Pasif sınavlar ana sayfada ve kayıt formunda görünmez. Geçmiş tarihli sınavlar başvuruya kapanır.</p>
        <button
          type="button"
          onClick={() => {
            setError("");
            setForm(empty);
          }}
          className="inline-flex shrink-0 items-center gap-2 rounded-xl bg-brand px-4 py-2.5 font-bold text-white hover:bg-brand-2 dark:text-[#1e0b44]"
        >
          <Plus className="size-4" /> Sınav ekle
        </button>
      </div>

      <div className="mt-4 grid gap-3">
        {sinavlar.map((s) => (
          <div key={s.id} className="card flex flex-col gap-3 p-4 sm:flex-row sm:items-center">
            <div className="flex-1">
              <div className="flex flex-wrap items-center gap-2">
                <h3 className="font-display text-lg font-semibold">{s.baslik}</h3>
                <span className={`rounded-full px-2.5 py-0.5 text-xs font-bold ${s.aktif ? "bg-success/15 text-success" : "bg-line text-muted"}`}>
                  {s.aktif ? "Aktif" : "Pasif"}
                </span>
                <span className="rounded-full bg-brand-soft px-2.5 py-0.5 text-xs font-bold text-brand-ink">{counts[s.id] ?? 0} başvuru</span>
              </div>
              <p className="mt-1 text-sm text-muted">{formatExamDate(s.tarih)}</p>
              <div className="mt-1 flex flex-wrap gap-3 text-sm text-muted">
                <span className="inline-flex items-center gap-1"><Clock className="size-3.5" /> {s.oturumlar.join(", ")}</span>
                {s.yer && <span className="inline-flex items-center gap-1"><MapPin className="size-3.5" /> {s.yer}</span>}
              </div>
            </div>
            <div className="flex gap-1">
              <button
                type="button"
                onClick={() => {
                  setError("");
                  setForm({ id: s.id, baslik: s.baslik, tarih: s.tarih, oturumlar: s.oturumlar.join(", "), yer: s.yer, aktif: s.aktif });
                }}
                className="inline-flex items-center gap-1.5 rounded-lg px-3 py-2 text-sm font-bold text-brand hover:bg-brand-soft"
              >
                <Pencil className="size-4" /> Düzenle
              </button>
              <button type="button" onClick={() => remove(s)} className="inline-flex items-center gap-1.5 rounded-lg px-3 py-2 text-sm font-bold text-danger hover:bg-danger/10">
                <Trash2 className="size-4" /> Sil
              </button>
            </div>
          </div>
        ))}
        {!sinavlar.length && <p className="card p-8 text-center text-muted">Henüz sınav eklenmedi.</p>}
      </div>

      <Modal open={!!form} onClose={() => setForm(null)} title={form?.id ? "Sınavı düzenle" : "Yeni sınav"}>
        {form && (
          <div className="space-y-4">
            <label className="block">
              <span className="mb-1.5 block text-sm font-bold">Başlık</span>
              <input className="input" value={form.baslik} onChange={(e) => setForm({ ...form, baslik: e.target.value })} placeholder="Kasım Ödüllü Deneme Sınavı" />
            </label>
            <label className="block">
              <span className="mb-1.5 block text-sm font-bold">Tarih</span>
              <input className="input" type="date" value={form.tarih} onChange={(e) => setForm({ ...form, tarih: e.target.value })} />
            </label>
            <label className="block">
              <span className="mb-1.5 block text-sm font-bold">Oturum saatleri (virgülle ayırın)</span>
              <input className="input" value={form.oturumlar} onChange={(e) => setForm({ ...form, oturumlar: e.target.value })} placeholder="10:00, 14:00" />
            </label>
            <label className="block">
              <span className="mb-1.5 block text-sm font-bold">Yer (isteğe bağlı)</span>
              <input className="input" value={form.yer} onChange={(e) => setForm({ ...form, yer: e.target.value })} placeholder="Merkez Kampüs" />
            </label>
            <label className="flex cursor-pointer items-center gap-3">
              <input type="checkbox" className="size-5 accent-[var(--brand)]" checked={form.aktif} onChange={(e) => setForm({ ...form, aktif: e.target.checked })} />
              <span className="font-bold">Aktif (sitede göster ve başvuru al)</span>
            </label>
            {error && <p className="text-sm font-bold text-danger">{error}</p>}
            <div className="flex justify-end gap-2 pt-2">
              <button type="button" onClick={() => setForm(null)} className="rounded-xl border border-line px-4 py-2.5 font-bold">Vazgeç</button>
              <button type="button" onClick={save} className="rounded-xl bg-brand px-5 py-2.5 font-bold text-white dark:text-[#1e0b44]">
                {saving ? "Kaydediliyor…" : "Kaydet"}
              </button>
            </div>
          </div>
        )}
      </Modal>
    </div>
  );
}
