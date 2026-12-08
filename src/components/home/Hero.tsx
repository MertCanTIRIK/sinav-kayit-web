"use client";

import Link from "next/link";
import { motion } from "motion/react";
import { CalendarDays, Sparkles, Star, Trophy } from "lucide-react";
import { useEffect, useState } from "react";
import type { Sinav } from "@/lib/db";
import { formatExamDate } from "@/lib/format";

function useCountdown(target: string | null) {
  const [left, setLeft] = useState<number | null>(null);
  useEffect(() => {
    if (!target) return;
    const end = new Date(target + "T10:00:00").getTime();
    const tick = () => setLeft(Math.max(0, end - Date.now()));
    tick();
    const id = setInterval(tick, 1000);
    return () => clearInterval(id);
  }, [target]);
  if (left === null) return null;
  const s = Math.floor(left / 1000);
  return { gün: Math.floor(s / 86400), saat: Math.floor((s % 86400) / 3600), dakika: Math.floor((s % 3600) / 60), saniye: s % 60 };
}

const SPARKS = [
  { top: "8%", left: "12%", size: 18, delay: 0 },
  { top: "18%", left: "82%", size: 24, delay: 0.6 },
  { top: "70%", left: "6%", size: 14, delay: 1.2 },
  { top: "78%", left: "88%", size: 20, delay: 0.3 },
  { top: "45%", left: "94%", size: 12, delay: 0.9 },
];

export function Hero({ nextExam }: { nextExam: Sinav | null }) {
  const countdown = useCountdown(nextExam?.tarih ?? null);

  return (
    <section className="hero-bg relative overflow-hidden text-white">
      {SPARKS.map((s, i) => (
        <motion.span
          key={i}
          aria-hidden
          className="absolute text-gold"
          style={{ top: s.top, left: s.left }}
          animate={{ y: [0, -12, 0], rotate: [0, 20, 0], opacity: [0.5, 1, 0.5] }}
          transition={{ duration: 3.5, repeat: Infinity, delay: s.delay }}
        >
          <Star style={{ width: s.size, height: s.size }} fill="currentColor" />
        </motion.span>
      ))}

      <div className="relative mx-auto grid max-w-6xl items-center gap-10 px-4 py-14 md:grid-cols-[1.2fr_1fr] md:py-24">
        <div>
          <motion.span
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            className="inline-flex items-center gap-2 rounded-full bg-white/15 px-4 py-1.5 text-sm font-bold backdrop-blur"
          >
            <Sparkles className="size-4 text-gold" /> Türkiye geneli
          </motion.span>

          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1, duration: 0.6 }}
            className="mt-4 font-display text-5xl font-bold leading-[1.05] sm:text-6xl lg:text-7xl"
          >
            Ödüllü <span className="text-gold">Deneme</span> Sınavı
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2, duration: 0.6 }}
            className="mt-5 max-w-lg text-lg text-white/85"
          >
            Binlerce öğrenci arasında kaçıncı olduğunu gör, detaylı analizini al ve birbirinden güzel ödüller kazan.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3, duration: 0.6 }}
            className="mt-8 flex flex-wrap gap-3"
          >
            <Link
              href="/kayit"
              className="rounded-full bg-gold px-7 py-3.5 text-lg font-extrabold text-[#3b2200] shadow-lg shadow-black/20 transition hover:-translate-y-1 hover:shadow-xl"
            >
              Hemen Başvur
            </Link>
            <a href="#oduller" className="rounded-full border-2 border-white/40 px-7 py-3.5 text-lg font-bold transition hover:bg-white/10">
              Ödülleri Gör
            </a>
          </motion.div>

          {nextExam && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.5 }}
              className="mt-10"
            >
              <p className="flex items-center gap-2 text-sm font-bold text-white/80">
                <CalendarDays className="size-4" /> {formatExamDate(nextExam.tarih)} • sınava kalan süre
              </p>
              <div className="mt-3 flex gap-2 sm:gap-3">
                {(["gün", "saat", "dakika", "saniye"] as const).map((k) => (
                  <div key={k} className="min-w-16 rounded-2xl bg-white/15 px-3 py-2 text-center backdrop-blur sm:min-w-20">
                    <div className="font-display text-2xl font-bold tabular-nums sm:text-3xl">
                      {countdown ? String(countdown[k]).padStart(2, "0") : "--"}
                    </div>
                    <div className="text-xs font-bold uppercase text-white/70">{k}</div>
                  </div>
                ))}
              </div>
            </motion.div>
          )}
        </div>

        <motion.div
          initial={{ opacity: 0, scale: 0.8, rotate: -6 }}
          animate={{ opacity: 1, scale: 1, rotate: 0 }}
          transition={{ type: "spring", stiffness: 90, damping: 12, delay: 0.2 }}
          className="relative mx-auto hidden aspect-square w-full max-w-sm md:block"
        >
          <div className="absolute inset-6 rounded-full bg-gold/30 blur-3xl" />
          <motion.div
            animate={{ y: [0, -14, 0] }}
            transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
            className="relative grid h-full place-items-center rounded-[3rem] border border-white/20 bg-white/10 backdrop-blur"
          >
            <Trophy className="size-48 text-gold drop-shadow-[0_10px_25px_rgba(0,0,0,0.35)]" strokeWidth={1.4} />
            <span className="absolute bottom-8 rounded-full bg-white px-5 py-2 font-display text-lg font-semibold text-brand-ink shadow-lg dark:bg-surface">
              Sıra sende!
            </span>
          </motion.div>
        </motion.div>
      </div>

      <svg className="block w-full text-bg" viewBox="0 0 1440 60" preserveAspectRatio="none" aria-hidden>
        <path d="M0 60V20c240 30 480 40 720 20s480-40 720-10v30H0Z" fill="currentColor" />
      </svg>
    </section>
  );
}
