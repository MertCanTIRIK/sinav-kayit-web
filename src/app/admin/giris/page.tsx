"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { motion } from "motion/react";
import { Loader2, Lock } from "lucide-react";
import { useState } from "react";
import { Logo } from "@/components/Logo";
import { ThemeToggle } from "@/components/ThemeToggle";

export default function AdminLogin() {
  const router = useRouter();
  const [sifre, setSifre] = useState("");
  const [hata, setHata] = useState("");
  const [loading, setLoading] = useState(false);

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!sifre) {
      setHata("Şifrenizi girin");
      return;
    }
    setLoading(true);
    setHata("");
    const res = await fetch("/api/admin/giris", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ sifre }),
    });
    setLoading(false);
    if (res.ok) router.replace("/admin");
    else setHata((await res.json()).hata ?? "Giriş başarısız");
  };

  return (
    <main className="hero-bg relative grid min-h-screen place-items-center px-4">
      <ThemeToggle className="absolute right-4 top-4 text-white hover:bg-white/15" />
      <motion.form
        onSubmit={submit}
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        className="card w-full max-w-sm p-8 shadow-2xl"
      >
        <div className="flex justify-center">
          <Logo />
        </div>
        <h1 className="mt-6 flex items-center justify-center gap-2 font-display text-2xl font-semibold">
          <Lock className="size-5 text-brand" /> Yönetim Paneli
        </h1>
        <label className="mt-6 block">
          <span className="mb-1.5 block text-sm font-bold">Şifre</span>
          <input
            type="password"
            className="input"
            value={sifre}
            onChange={(e) => {
              setSifre(e.target.value);
              setHata("");
            }}
            autoFocus
            autoComplete="current-password"
            aria-invalid={!!hata}
          />
        </label>
        {hata && <p className="mt-2 text-sm font-bold text-danger">{hata}</p>}
        <button
          type="submit"
          className="mt-6 flex w-full items-center justify-center gap-2 rounded-full bg-brand py-3 font-extrabold text-white transition hover:bg-brand-2 dark:text-[#1e0b44]"
        >
          {loading && <Loader2 className="size-4 animate-spin" />} Giriş yap
        </button>
        <Link href="/" className="mt-4 block text-center text-sm text-muted hover:text-brand">
          Siteye dön
        </Link>
      </motion.form>
    </main>
  );
}
