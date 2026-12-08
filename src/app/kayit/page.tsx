import type { Metadata } from "next";
import { Suspense } from "react";
import { connection } from "next/server";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { RegistrationForm } from "@/components/kayit/RegistrationForm";
import { getSinavlar } from "@/lib/db";
import { todayIso } from "@/lib/format";

export const metadata: Metadata = { title: "Sınav Başvurusu" };

export default function KayitPage({ searchParams }: PageProps<"/kayit">) {
  return (
    <>
      <Header />
      <main className="flex-1">
        <section className="hero-bg px-4 pb-24 pt-12 text-center text-white">
          <h1 className="font-display text-4xl font-bold sm:text-5xl">Sınav Başvurusu</h1>
          <p className="mx-auto mt-3 max-w-xl text-white/85">Üç kısa adımda başvurunu tamamla. Tüm alanlar zorunludur.</p>
        </section>
        <div className="mx-auto -mt-16 max-w-3xl px-4 pb-16">
          <Suspense fallback={<div className="card h-96 animate-pulse" />}>
            <FormLoader searchParams={searchParams} />
          </Suspense>
        </div>
      </main>
      <Footer />
    </>
  );
}

async function FormLoader({ searchParams }: { searchParams: PageProps<"/kayit">["searchParams"] }) {
  await connection();
  const [{ sinav }, sinavlar] = await Promise.all([searchParams, getSinavlar(true)]);
  const today = todayIso();
  const open = sinavlar.filter((s) => s.tarih >= today);
  return <RegistrationForm sinavlar={open} initialSinavId={Number(sinav) || open[0]?.id || 0} />;
}
