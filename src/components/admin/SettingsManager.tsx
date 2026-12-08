"use client";

import { useRouter } from "next/navigation";
import { ImageUp, Loader2, Save, Trash2 } from "lucide-react";
import { useRef, useState } from "react";
import { Logo } from "../Logo";
import { useSettings } from "../SettingsProvider";
import { api } from "./api";

const MAX_KB = 300;

export function SettingsManager() {
  const router = useRouter();
  const settings = useSettings();
  const [name, setName] = useState(settings.name);
  const [file, setFile] = useState<File | null>(null);
  const [preview, setPreview] = useState<string | null>(null);
  const [busy, setBusy] = useState<"" | "name" | "logo" | "remove">("");
  const [message, setMessage] = useState<{ ok: boolean; text: string } | null>(null);
  const input = useRef<HTMLInputElement>(null);

  const done = (text: string) => {
    setMessage({ ok: true, text });
    router.refresh();
  };
  const fail = (e: unknown) => setMessage({ ok: false, text: (e as Error).message });

  const saveName = async () => {
    if (name.trim().length < 2) {
      setMessage({ ok: false, text: "Kurum adı en az 2 karakter olmalı" });
      return;
    }
    setBusy("name");
    try {
      await api("/api/admin/ayarlar", { method: "PUT", body: JSON.stringify({ name }) });
      done("Kurum adı güncellendi");
    } catch (e) {
      fail(e);
    } finally {
      setBusy("");
    }
  };

  const pick = (f: File | undefined) => {
    setMessage(null);
    if (!f) return;
    if (!["image/png", "image/jpeg", "image/webp"].includes(f.type)) {
      setMessage({ ok: false, text: "Yalnızca PNG, JPG veya WEBP yükleyebilirsiniz" });
      return;
    }
    if (f.size > MAX_KB * 1024) {
      setMessage({ ok: false, text: `Logo en fazla ${MAX_KB} KB olabilir (seçilen: ${Math.round(f.size / 1024)} KB)` });
      return;
    }
    if (preview) URL.revokeObjectURL(preview);
    setFile(f);
    setPreview(URL.createObjectURL(f));
  };

  const uploadLogo = async () => {
    if (!file) {
      setMessage({ ok: false, text: "Önce bir logo seçin" });
      return;
    }
    setBusy("logo");
    try {
      const body = new FormData();
      body.append("logo", file);
      const res = await fetch("/api/admin/ayarlar", { method: "POST", body });
      if (res.status === 401) window.location.replace("/admin/giris");
      const data = await res.json();
      if (!res.ok) throw new Error(data.hata ?? "Yükleme başarısız");
      setFile(null);
      setPreview(null);
      if (input.current) input.current.value = "";
      done("Logo güncellendi");
    } catch (e) {
      fail(e);
    } finally {
      setBusy("");
    }
  };

  const removeLogo = async () => {
    if (!confirm("Logo kaldırılsın ve varsayılan logoya dönülsün mü?")) return;
    setBusy("remove");
    try {
      await api("/api/admin/ayarlar", { method: "DELETE" });
      done("Logo kaldırıldı");
    } catch (e) {
      fail(e);
    } finally {
      setBusy("");
    }
  };

  return (
    <div className="grid gap-4 lg:grid-cols-2">
      <div className="card p-5">
        <h3 className="font-display text-lg font-semibold">Kurum adı</h3>
        <p className="mt-1 text-sm text-muted">Sitenin üst kısmında, alt bilgide, sekme başlığında ve PDF çıktılarında görünür.</p>
        <input className="input mt-4" value={name} maxLength={60} onChange={(e) => setName(e.target.value)} />
        <button
          type="button"
          onClick={saveName}
          className="mt-3 inline-flex items-center gap-2 rounded-xl bg-brand px-4 py-2.5 font-bold text-white dark:text-[#1e0b44]"
        >
          {busy === "name" ? <Loader2 className="size-4 animate-spin" /> : <Save className="size-4" />} Kaydet
        </button>
      </div>

      <div className="card p-5">
        <h3 className="font-display text-lg font-semibold">Kurum logosu</h3>
        <p className="mt-1 text-sm text-muted">PNG, JPG veya WEBP, en fazla {MAX_KB} KB. Kare ve şeffaf arka planlı logolar en iyi görünür.</p>

        <div className="mt-4 flex flex-wrap items-center gap-4">
          <div className="rounded-xl border border-line bg-bg-alt px-4 py-3">
            <p className="mb-2 text-xs font-bold text-muted">Şu anki</p>
            <Logo />
          </div>
          {preview && (
            <div className="rounded-xl border-2 border-dashed border-brand px-4 py-3">
              <p className="mb-2 text-xs font-bold text-brand">Yeni (kaydedilmedi)</p>
              {/* eslint-disable-next-line @next/next/no-img-element -- yerel önizleme */}
              <img src={preview} alt="Yeni logo önizlemesi" className="size-9 rounded-xl object-contain" />
            </div>
          )}
        </div>

        <input ref={input} type="file" accept="image/png,image/jpeg,image/webp" className="sr-only" id="logo-input" onChange={(e) => pick(e.target.files?.[0])} />
        <div className="mt-4 flex flex-wrap gap-2">
          <label htmlFor="logo-input" className="inline-flex cursor-pointer items-center gap-2 rounded-xl border border-line px-4 py-2.5 font-bold hover:border-brand">
            <ImageUp className="size-4" /> Logo seç
          </label>
          {file && (
            <button type="button" onClick={uploadLogo} className="inline-flex items-center gap-2 rounded-xl bg-brand px-4 py-2.5 font-bold text-white dark:text-[#1e0b44]">
              {busy === "logo" ? <Loader2 className="size-4 animate-spin" /> : <Save className="size-4" />} Logoyu kaydet
            </button>
          )}
          {settings.logoUrl && (
            <button type="button" onClick={removeLogo} className="inline-flex items-center gap-2 rounded-xl px-4 py-2.5 font-bold text-danger hover:bg-danger/10">
              {busy === "remove" ? <Loader2 className="size-4 animate-spin" /> : <Trash2 className="size-4" />} Logoyu kaldır
            </button>
          )}
        </div>
      </div>

      {message && (
        <p role="status" className={`rounded-xl px-4 py-3 text-sm font-bold lg:col-span-2 ${message.ok ? "bg-success/15 text-success" : "bg-danger/10 text-danger"}`}>
          {message.text}
        </p>
      )}
    </div>
  );
}
