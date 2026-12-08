import { BarChart3, BookOpenCheck, Gift, Medal } from "lucide-react";
import { Reveal } from "../Reveal";

const FEATURES = [
  { icon: BarChart3, title: "Detaylı analiz", text: "Her derste hangi konularda hata yaptığını ve binlerce öğrenci arasında kaçıncı olduğunu gör." },
  { icon: BookOpenCheck, title: "Ücretsiz etüt desteği", text: "Analiz sonucunda eksik olduğun konularda 3 hafta boyunca ücretsiz etüt desteği." },
  { icon: Medal, title: "Türkiye geneli sıralama", text: "Gerçek sınav provası yap, il ve Türkiye genelindeki yerini öğren." },
  { icon: Gift, title: "Herkese ödül", text: "Dereceye girenlere büyük ödüller, katılan herkese sürpriz hediyeler." },
];

export function Features() {
  return (
    <section id="avantajlar" className="mx-auto max-w-6xl px-4 py-16">
      <Reveal className="text-center">
        <h2 className="font-display text-4xl font-bold text-brand sm:text-5xl">Neden Katılmalısın?</h2>
        <p className="mt-3 text-muted">Sadece bir sınav değil, gelişimin için bir yol haritası.</p>
      </Reveal>
      <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {FEATURES.map((f, i) => (
          <Reveal key={f.title} delay={i * 0.1}>
            <div className="card group h-full p-6 transition hover:-translate-y-1 hover:border-brand hover:shadow-xl hover:shadow-brand/10">
              <div className="grid size-14 place-items-center rounded-2xl bg-gradient-to-br from-brand to-brand-2 text-white transition group-hover:rotate-6 group-hover:scale-110 dark:text-[#1e0b44]">
                <f.icon className="size-7" />
              </div>
              <h3 className="mt-5 font-display text-xl font-semibold">{f.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted">{f.text}</p>
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
