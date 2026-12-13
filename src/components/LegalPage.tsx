import { Header } from "./Header";
import { Footer } from "./Footer";
import { site } from "@/lib/site";

export function LegalPage({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <>
      <Header />
      <main className="flex-1">
        <section className="hero-bg px-4 py-12 text-center text-white">
          <h1 className="font-display text-3xl font-bold sm:text-4xl">{title}</h1>
          <p className="mt-2 text-sm text-white/80">Sürüm {site.legalVersion}</p>
        </section>
        <article className="mx-auto max-w-3xl px-4 py-10">
          <div className="card space-y-5 p-6 leading-relaxed sm:p-10 [&_h2]:mt-8 [&_h2]:font-display [&_h2]:text-xl [&_h2]:font-semibold [&_h2]:text-brand [&_li]:ml-5 [&_li]:list-disc [&_ul]:space-y-1.5">
            {/* Yasal metinlerin başında ve sonunda örnek metin uyarısı */}
            <OrnekMetinUyarisi />
            {children}
            <OrnekMetinUyarisi />
          </div>
        </article>
      </main>
      <Footer />
    </>
  );
}

// Bu projedeki sözleşme, KVKK ve açık rıza metinleri gerçek hukuki metin değildir
export function OrnekMetinUyarisi() {
  return (
    <p className="rounded-xl bg-gold-soft px-4 py-3 text-sm font-bold text-gold-ink">
      ÖRNEK METİNDİR: Bu sayfadaki metin yalnızca projenin nasıl çalıştığını göstermek için hazırlanmış bir örnektir. Hiçbir
      hukuki bağlayıcılığı yoktur ve herhangi bir kişi ya da kurum adına taahhüt ifade etmez. Gerçek kullanımda bir hukukçuya
      hazırlatılmalıdır.
    </p>
  );
}

export function Taslak() {
  return (
    <p className="rounded-xl bg-gold-soft px-4 py-3 text-sm font-bold text-gold-ink">
      Bu metin bir taslaktır. Yayından önce bir hukukçu tarafından gözden geçirilmeli ve köşeli parantez içindeki alanlar doldurulmalıdır.
    </p>
  );
}
