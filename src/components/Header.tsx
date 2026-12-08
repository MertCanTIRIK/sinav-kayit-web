"use client";

import Link from "next/link";
import { Menu, X } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { useEffect, useState } from "react";
import { Logo } from "./Logo";
import { ThemeToggle } from "./ThemeToggle";

const NAV = [
  { href: "/#oduller", label: "Ödüller" },
  { href: "/#takvim", label: "Sınav Takvimi" },
  { href: "/#avantajlar", label: "Avantajlar" },
  { href: "/#yorumlar", label: "Yorumlar" },
];

export function Header() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 10);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`sticky top-0 z-40 border-b backdrop-blur-md transition-colors ${
        scrolled ? "border-line bg-surface/85 shadow-sm" : "border-transparent bg-bg/70"
      }`}
    >
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-4 px-4">
        <Link href="/" aria-label="Ana sayfa" onClick={() => setOpen(false)}>
          <Logo />
        </Link>

        <nav className="hidden items-center gap-1 md:flex">
          {NAV.map((n) => (
            <a key={n.href} href={n.href} className="rounded-full px-3 py-2 text-sm font-bold text-muted transition hover:bg-brand-soft hover:text-brand-ink">
              {n.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-1">
          <ThemeToggle className="text-muted hover:bg-brand-soft hover:text-brand-ink" />
          <Link
            href="/kayit"
            className="hidden rounded-full bg-gold px-5 py-2.5 text-sm font-extrabold text-[#3b2200] shadow-md shadow-gold/30 transition hover:-translate-y-0.5 hover:shadow-lg sm:inline-block"
          >
            Hemen Başvur
          </Link>
          <button
            type="button"
            className="grid size-10 place-items-center rounded-full text-muted hover:bg-brand-soft md:hidden"
            onClick={() => setOpen((o) => !o)}
            aria-label={open ? "Menüyü kapat" : "Menüyü aç"}
            aria-expanded={open}
          >
            {open ? <X className="size-6" /> : <Menu className="size-6" />}
          </button>
        </div>
      </div>

      <AnimatePresence>
        {open && (
          <motion.nav
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            className="overflow-hidden border-t border-line bg-surface md:hidden"
          >
            <div className="flex flex-col gap-1 px-4 py-3">
              {NAV.map((n) => (
                <a key={n.href} href={n.href} onClick={() => setOpen(false)} className="rounded-xl px-3 py-3 font-bold text-text hover:bg-brand-soft">
                  {n.label}
                </a>
              ))}
              <Link href="/kayit" onClick={() => setOpen(false)} className="mt-2 rounded-xl bg-gold px-3 py-3 text-center font-extrabold text-[#3b2200]">
                Hemen Başvur
              </Link>
            </div>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
}
