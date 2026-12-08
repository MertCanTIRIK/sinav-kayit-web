"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { motion } from "motion/react";
import { Award, Building2, CalendarDays, ExternalLink, Gift, LogOut, Users } from "lucide-react";
import { useCallback, useEffect, useMemo, useState } from "react";
import { Logo } from "@/components/Logo";
import { ThemeToggle } from "@/components/ThemeToggle";
import { api, type Basvuru } from "@/components/admin/api";
import { Applications } from "@/components/admin/Applications";
import { ExamsManager } from "@/components/admin/ExamsManager";
import { PrizesManager } from "@/components/admin/PrizesManager";
import { SettingsManager } from "@/components/admin/SettingsManager";
import type { Odul, Sinav } from "@/lib/db";
import { todayIso } from "@/lib/format";

const TABS = [
  { id: "basvurular", label: "Başvurular", icon: Users },
  { id: "sinavlar", label: "Sınav tarihleri", icon: CalendarDays },
  { id: "derece", label: "Derece ödülleri", icon: Award },
  { id: "katilim", label: "Katılım ödülleri", icon: Gift },
  { id: "kurum", label: "Kurum ayarları", icon: Building2 },
] as const;

type Tab = (typeof TABS)[number]["id"];

export default function AdminPage() {
  const router = useRouter();
  const [tab, setTab] = useState<Tab>("basvurular");
  const [basvurular, setBasvurular] = useState<Basvuru[]>([]);
  const [sinavlar, setSinavlar] = useState<Sinav[]>([]);
  const [oduller, setOduller] = useState<Odul[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [today, setToday] = useState("");

  const load = useCallback(async () => {
    try {
      const [b, s, o] = await Promise.all([
        api<Basvuru[]>("/api/admin/basvurular"),
        api<Sinav[]>("/api/admin/sinavlar"),
        api<Odul[]>("/api/admin/oduller"),
      ]);
      setBasvurular(b);
      setSinavlar(s);
      setOduller(o);
      setToday(todayIso());
      setError("");
    } catch (e) {
      setError((e as Error).message);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect -- ilk veri yüklemesi
    load();
  }, [load]);

  const counts = useMemo(() => {
    const c: Record<number, number> = {};
    for (const b of basvurular) c[b.sinav_id] = (c[b.sinav_id] ?? 0) + 1;
    return c;
  }, [basvurular]);

  const stats = [
    { label: "Toplam başvuru", value: basvurular.length },
    { label: "Bugünkü başvuru", value: basvurular.filter((b) => new Date(b.olusturma).toLocaleDateString("sv-SE", { timeZone: "Europe/Istanbul" }) === today).length },
    { label: "Aktif sınav", value: sinavlar.filter((s) => s.aktif && s.tarih >= today).length },
    { label: "Ödül", value: oduller.length },
  ];

  const logout = async () => {
    await fetch("/api/admin/giris", { method: "DELETE" });
    router.replace("/admin/giris");
  };

  return (
    <div className="min-h-screen bg-bg">
      <header className="sticky top-0 z-30 border-b border-line bg-surface/90 backdrop-blur">
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-3 px-4">
          <div className="flex items-center gap-3">
            <Logo />
            <span className="hidden rounded-full bg-brand-soft px-3 py-1 text-xs font-extrabold text-brand-ink sm:inline">Yönetim</span>
          </div>
          <div className="flex items-center gap-1">
            <Link href="/" target="_blank" className="hidden items-center gap-1.5 rounded-full px-3 py-2 text-sm font-bold text-muted hover:bg-brand-soft sm:inline-flex">
              <ExternalLink className="size-4" /> Siteyi gör
            </Link>
            <ThemeToggle className="text-muted hover:bg-brand-soft" />
            <button type="button" onClick={logout} className="inline-flex items-center gap-1.5 rounded-full px-3 py-2 text-sm font-bold text-danger hover:bg-danger/10">
              <LogOut className="size-4" /> Çıkış
            </button>
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-7xl px-4 py-6">
        <div className="grid grid-cols-2 gap-3 lg:grid-cols-4">
          {stats.map((s, i) => (
            <motion.div
              key={s.label}
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.06 }}
              className="card p-4"
            >
              <div className="text-sm text-muted">{s.label}</div>
              <div className="mt-1 font-display text-3xl font-bold text-brand">{loading ? "…" : s.value}</div>
            </motion.div>
          ))}
        </div>

        <nav className="mt-6 flex gap-1 overflow-x-auto rounded-2xl border border-line bg-surface p-1">
          {TABS.map((t) => (
            <button
              key={t.id}
              type="button"
              onClick={() => setTab(t.id)}
              className={`relative inline-flex shrink-0 items-center gap-2 rounded-xl px-4 py-2.5 text-sm font-bold transition ${
                tab === t.id ? "text-white dark:text-[#1e0b44]" : "text-muted hover:text-text"
              }`}
            >
              {tab === t.id && <motion.span layoutId="tab-bg" className="absolute inset-0 rounded-xl bg-brand" transition={{ type: "spring", stiffness: 400, damping: 32 }} />}
              <t.icon className="relative size-4" />
              <span className="relative">{t.label}</span>
            </button>
          ))}
        </nav>

        {error && <p className="mt-4 rounded-xl bg-danger/10 px-4 py-3 text-sm font-bold text-danger">{error}</p>}

        <motion.section key={tab} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="mt-6">
          {loading ? (
            <div className="card h-64 animate-pulse" />
          ) : tab === "basvurular" ? (
            <Applications rows={basvurular} sinavlar={sinavlar} reload={load} />
          ) : tab === "sinavlar" ? (
            <ExamsManager sinavlar={sinavlar} counts={counts} reload={load} />
          ) : tab === "kurum" ? (
            <SettingsManager />
          ) : (
            <PrizesManager key={tab} tur={tab} oduller={oduller} reload={load} />
          )}
        </motion.section>
      </main>
    </div>
  );
}
