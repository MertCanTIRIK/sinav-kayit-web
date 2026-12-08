import Link from "next/link";
import { Suspense } from "react";
import { connection } from "next/server";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { Hero } from "@/components/home/Hero";
import { Prizes } from "@/components/home/Prizes";
import { Calendar } from "@/components/home/Calendar";
import { Features } from "@/components/home/Features";
import { Testimonials } from "@/components/home/Testimonials";
import { Reveal } from "@/components/Reveal";
import { getOduller, getSinavlar } from "@/lib/db";
import { todayIso } from "@/lib/format";

export default function Home() {
  return (
    <>
      <Header />
      <main>
        <Suspense fallback={<HomeLoading />}>
          <HomeContent />
        </Suspense>
      </main>
      <Footer />
    </>
  );
}

async function HomeContent() {
  await connection();
  const [sinavlar, oduller] = await Promise.all([getSinavlar(true), getOduller()]);
  const today = todayIso();
  const upcoming = sinavlar.filter((s) => s.tarih >= today);

  return (
    <>
      <Hero nextExam={upcoming[0] ?? null} />
      <Prizes oduller={oduller} />
      <Calendar sinavlar={upcoming} />
      <Features />
      <Testimonials />
      <section className="mx-auto max-w-6xl px-4 py-16">
        <Reveal>
          <div className="hero-bg relative overflow-hidden rounded-[2rem] px-6 py-12 text-center text-white sm:px-12">
            <h2 className="font-display text-3xl font-bold sm:text-4xl">Yerini şimdiden ayırt!</h2>
            <p className="mx-auto mt-3 max-w-xl text-white/85">Kontenjan sınırlı. Başvurunu birkaç dakikada tamamla, ödül yarışına sen de katıl.</p>
            <Link
              href="/kayit"
              className="mt-7 inline-block rounded-full bg-gold px-8 py-3.5 text-lg font-extrabold text-[#3b2200] shadow-lg transition hover:-translate-y-1"
            >
              Hemen Başvur
            </Link>
          </div>
        </Reveal>
      </section>
    </>
  );
}

function HomeLoading() {
  return (
    <div className="hero-bg grid min-h-[70vh] place-items-center text-white">
      <div className="flex flex-col items-center gap-4">
        <div className="size-12 animate-spin rounded-full border-4 border-white/30 border-t-gold" />
        <p className="font-display text-xl">Yükleniyor…</p>
      </div>
    </div>
  );
}
