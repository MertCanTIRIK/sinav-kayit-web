"use client";

import { AnimatePresence, motion } from "motion/react";
import { ChevronLeft, ChevronRight, Quote } from "lucide-react";
import { useEffect, useState } from "react";
import { Reveal } from "../Reveal";

// Örnek yorumlar: yayından önce gerçek ve izinli yorumlarla değiştirilmeli
const ITEMS = [
  { text: "Denemeye girerek hem akıllı saat kazandım hem de Türkiye genelinde kendimi görmüş oldum.", who: "Ahmet Y.", role: "6. Sınıf Öğrencisi" },
  { text: "Analiz karnesi sayesinde eksik konularımı öğrendim, etütlerle hepsini kapattım.", who: "Selin K.", role: "8. Sınıf Öğrencisi" },
  { text: "Kızım için LGS'nin gerçek bir provası oldu. Organizasyon çok düzenliydi.", who: "Murat D.", role: "Öğrenci Velisi" },
];

export function Testimonials() {
  const [i, setI] = useState(0);
  const go = (d: number) => setI((p) => (p + d + ITEMS.length) % ITEMS.length);

  useEffect(() => {
    const id = setInterval(() => setI((p) => (p + 1) % ITEMS.length), 6000);
    return () => clearInterval(id);
  }, [i]);

  const item = ITEMS[i];

  return (
    <section id="yorumlar" className="bg-bg-alt py-16">
      <div className="mx-auto max-w-3xl px-4 text-center">
        <Reveal>
          <h2 className="font-display text-4xl font-bold text-brand sm:text-5xl">Onlar Kazandı, Peki Ya Sen?</h2>
        </Reveal>
        <div className="relative mt-10">
          <div className="card relative min-h-56 overflow-hidden px-6 py-10 sm:px-14">
            <Quote className="absolute left-5 top-5 size-10 text-brand-soft" />
            <AnimatePresence mode="wait">
              <motion.figure
                key={i}
                initial={{ opacity: 0, x: 40 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -40 }}
                transition={{ duration: 0.35 }}
              >
                <blockquote className="text-lg font-semibold leading-relaxed sm:text-xl">“{item.text}”</blockquote>
                <figcaption className="mt-5 text-sm text-muted">
                  <span className="font-extrabold text-brand">{item.who}</span> • {item.role}
                </figcaption>
              </motion.figure>
            </AnimatePresence>
          </div>
          <div className="mt-5 flex items-center justify-center gap-3">
            <button type="button" onClick={() => go(-1)} aria-label="Önceki yorum" className="grid size-10 place-items-center rounded-full border border-line bg-surface hover:border-brand">
              <ChevronLeft className="size-5" />
            </button>
            {ITEMS.map((_, k) => (
              <button
                key={k}
                type="button"
                onClick={() => setI(k)}
                aria-label={`${k + 1}. yorum`}
                className={`h-2.5 rounded-full transition-all ${k === i ? "w-8 bg-brand" : "w-2.5 bg-line"}`}
              />
            ))}
            <button type="button" onClick={() => go(1)} aria-label="Sonraki yorum" className="grid size-10 place-items-center rounded-full border border-line bg-surface hover:border-brand">
              <ChevronRight className="size-5" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
