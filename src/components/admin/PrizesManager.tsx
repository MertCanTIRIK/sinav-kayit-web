"use client";

import { Pencil, Plus, Trash2 } from "lucide-react";
import { useState } from "react";
import type { Odul } from "@/lib/db";
import { PRIZE_ICONS, prizeIcon } from "@/lib/icons";
import { api } from "./api";
import { Modal } from "./Modal";

type Form = { id?: number; tur: "derece" | "katilim"; ad: string; aciklama: string; ikon: string; sira: number };

export function PrizesManager({ tur, oduller, reload }: { tur: "derece" | "katilim"; oduller: Odul[]; reload: () => void }) {
  const list = oduller.filter((o) => o.tur === tur);
  const [form, setForm] = useState<Form | null>(null);
  const [error, setError] = useState("");
  const [saving, setSaving] = useState(false);
  const label = tur === "derece" ? "derece ödülü" : "katılım ödülü";

  const save = async () => {
    if (!form) return;
    setSaving(true);
    setError("");
    try {
      await api(form.id ? `/api/admin/oduller/${form.id}` : "/api/admin/oduller", {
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

  const remove = async (o: Odul) => {
    if (!confirm(`"${o.ad}" silinsin mi?`)) return;
    try {
      await api(`/api/admin/oduller/${o.id}`, { method: "DELETE" });
      reload();
    } catch (e) {
      alert((e as Error).message);
    }
  };

  const nextOrder = list.reduce((m, o) => Math.max(m, o.sira), 0) + 1;

  return (
    <div>
      <div className="flex items-center justify-between gap-3">
        <p className="text-sm text-muted">
          {tur === "derece" ? "Sıra numarası ödülün kaçıncıya verildiğini belirler (1 = birincilik ödülü)." : "Ödüller sıra numarasına göre listelenir."}
        </p>
        <button
          type="button"
          onClick={() => {
            setError("");
            setForm({ tur, ad: "", aciklama: "", ikon: "gift", sira: nextOrder });
          }}
          className="inline-flex shrink-0 items-center gap-2 rounded-xl bg-brand px-4 py-2.5 font-bold text-white hover:bg-brand-2 dark:text-[#1e0b44]"
        >
          <Plus className="size-4" /> Ödül ekle
        </button>
      </div>

      <div className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
        {list.map((o) => {
          const Icon = prizeIcon(o.ikon);
          return (
            <div key={o.id} className="card flex items-center gap-3 p-4">
              <div className={`grid size-12 shrink-0 place-items-center rounded-xl ${tur === "derece" ? "bg-brand-soft text-brand" : "bg-gold-soft text-gold"}`}>
                <Icon className="size-6" />
              </div>
              <div className="min-w-0 flex-1">
                <div className="truncate font-bold">{o.ad}</div>
                <div className="truncate text-xs text-muted">Sıra {o.sira}{o.aciklama ? ` • ${o.aciklama}` : ""}</div>
              </div>
              <button type="button" aria-label="Düzenle" onClick={() => { setError(""); setForm({ ...o }); }} className="grid size-9 place-items-center rounded-lg text-brand hover:bg-brand-soft">
                <Pencil className="size-4" />
              </button>
              <button type="button" aria-label="Sil" onClick={() => remove(o)} className="grid size-9 place-items-center rounded-lg text-danger hover:bg-danger/10">
                <Trash2 className="size-4" />
              </button>
            </div>
          );
        })}
        {!list.length && <p className="card p-8 text-center text-muted sm:col-span-2 lg:col-span-3">Henüz {label} eklenmedi.</p>}
      </div>

      <Modal open={!!form} onClose={() => setForm(null)} title={form?.id ? "Ödülü düzenle" : `Yeni ${label}`}>
        {form && (
          <div className="space-y-4">
            <label className="block">
              <span className="mb-1.5 block text-sm font-bold">Ödül adı</span>
              <input className="input" value={form.ad} onChange={(e) => setForm({ ...form, ad: e.target.value })} placeholder="Akıllı Saat" />
            </label>
            <div className="grid grid-cols-[1fr_6rem] gap-3">
              <label className="block">
                <span className="mb-1.5 block text-sm font-bold">Açıklama (isteğe bağlı)</span>
                <input className="input" value={form.aciklama} onChange={(e) => setForm({ ...form, aciklama: e.target.value })} placeholder="Türkiye 1.'sine" />
              </label>
              <label className="block">
                <span className="mb-1.5 block text-sm font-bold">Sıra</span>
                <input className="input" type="number" min={0} value={form.sira} onChange={(e) => setForm({ ...form, sira: Number(e.target.value) })} />
              </label>
            </div>
            <div>
              <span className="mb-1.5 block text-sm font-bold">İkon</span>
              <div className="grid grid-cols-6 gap-2 sm:grid-cols-8">
                {Object.entries(PRIZE_ICONS).map(([key, { icon: Icon, label: l }]) => (
                  <button
                    key={key}
                    type="button"
                    title={l}
                    aria-label={l}
                    aria-pressed={form.ikon === key}
                    onClick={() => setForm({ ...form, ikon: key })}
                    className={`grid aspect-square place-items-center rounded-xl border-2 transition ${
                      form.ikon === key ? "border-brand bg-brand-soft text-brand" : "border-line text-muted hover:border-brand/50"
                    }`}
                  >
                    <Icon className="size-5" />
                  </button>
                ))}
              </div>
            </div>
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
