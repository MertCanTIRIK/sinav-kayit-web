"use client";

import { motion } from "motion/react";
import type { Odul } from "@/lib/db";
import { prizeIcon } from "@/lib/icons";
import { Reveal } from "../Reveal";

const RANK_STYLES = [
  "from-amber-300 to-yellow-500 text-[#3b2200]",
  "from-slate-200 to-slate-400 text-slate-800",
  "from-orange-300 to-amber-700 text-[#3b1600]",
];

export function Prizes({ oduller }: { oduller: Odul[] }) {
  const derece = oduller.filter((o) => o.tur === "derece");
  const katilim = oduller.filter((o) => o.tur === "katilim");

  return (
    <section id="oduller" className="mx-auto max-w-6xl px-4 py-16">
      <Reveal className="text-center">
        <h2 className="font-display text-4xl font-bold text-brand sm:text-5xl">Derece Ödülleri</h2>
        <p className="mt-3 text-muted">Dereceye giren öğrencilerimizi büyük ödüller bekliyor.</p>
      </Reveal>

      <div className="mt-10 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-5">
        {derece.map((o, i) => {
          const Icon = prizeIcon(o.ikon);
          return (
            <motion.div
              key={o.id}
              initial={{ opacity: 0, y: 30, scale: 0.9 }}
              whileInView={{ opacity: 1, y: 0, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.08, type: "spring", stiffness: 120, damping: 14 }}
              whileHover={{ y: -8 }}
              className="card relative flex flex-col items-center p-5 text-center shadow-sm transition-shadow hover:shadow-xl hover:shadow-brand/10"
            >
              <span
                className={`absolute -top-3 left-1/2 -translate-x-1/2 rounded-full bg-gradient-to-br px-3 py-0.5 text-xs font-extrabold shadow ${
                  RANK_STYLES[i] ?? "from-brand to-brand-2 text-white"
                }`}
              >
                {i + 1}. ödül
              </span>
              <div className="mt-3 grid size-20 place-items-center rounded-2xl bg-brand-soft text-brand">
                <Icon className="size-10" strokeWidth={1.6} />
              </div>
              <h3 className="mt-4 font-display text-lg font-semibold leading-tight">{o.ad}</h3>
              {o.aciklama && <p className="mt-1 text-sm text-muted">{o.aciklama}</p>}
            </motion.div>
          );
        })}
      </div>

      <Reveal className="mt-20 text-center">
        <h2 className="font-display text-4xl font-bold text-brand sm:text-5xl">Katılım Ödülleri</h2>
        <p className="mt-3 text-muted">Sınava katılan her öğrenciye sürpriz bir hediye!</p>
      </Reveal>

      <div className="mt-10 grid grid-cols-3 gap-3 sm:grid-cols-4 lg:grid-cols-6">
        {katilim.map((o, i) => {
          const Icon = prizeIcon(o.ikon);
          return (
            <motion.div
              key={o.id}
              initial={{ opacity: 0, scale: 0.6 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.05, type: "spring", stiffness: 160, damping: 15 }}
              whileHover={{ scale: 1.08, rotate: i % 2 ? 3 : -3 }}
              className="card flex flex-col items-center gap-2 p-4 text-center"
            >
              <div className="grid size-14 place-items-center rounded-2xl bg-gold-soft text-gold">
                <Icon className="size-7" strokeWidth={1.8} />
              </div>
              <span className="text-sm font-bold leading-tight">{o.ad}</span>
            </motion.div>
          );
        })}
      </div>
    </section>
  );
}
