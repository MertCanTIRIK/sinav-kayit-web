import Link from "next/link";
import { Clock, MapPin } from "lucide-react";
import type { Sinav } from "@/lib/db";
import { formatExamDate } from "@/lib/format";
import { Reveal } from "../Reveal";

const MONTHS = ["OCA", "ŞUB", "MAR", "NİS", "MAY", "HAZ", "TEM", "AĞU", "EYL", "EKİ", "KAS", "ARA"];

export function Calendar({ sinavlar }: { sinavlar: Sinav[] }) {
  return (
    <section id="takvim" className="bg-bg-alt py-16">
      <div className="mx-auto max-w-6xl px-4">
        <Reveal className="text-center">
          <h2 className="font-display text-4xl font-bold text-brand sm:text-5xl">Sınav Takvimi</h2>
          <p className="mt-3 text-muted">Hazırlığını yap, başvuruya geç kalma!</p>
        </Reveal>

        {sinavlar.length === 0 ? (
          <p className="card mx-auto mt-10 max-w-md p-6 text-center text-muted">Yeni sınav tarihleri çok yakında açıklanacak.</p>
        ) : (
          <div className="mx-auto mt-10 grid max-w-4xl gap-4">
            {sinavlar.map((s, i) => {
              const [, m, d] = s.tarih.split("-").map(Number);
              return (
                <Reveal key={s.id} delay={i * 0.1}>
                  <div className="card flex flex-col gap-5 p-5 transition hover:border-brand sm:flex-row sm:items-center">
                    <div className="flex w-20 shrink-0 flex-col items-center overflow-hidden rounded-2xl border border-line text-center">
                      <span className="w-full bg-brand py-1 text-xs font-extrabold text-white">{MONTHS[m - 1]}</span>
                      <span className="py-2 font-display text-3xl font-bold">{d}</span>
                    </div>
                    <div className="flex-1">
                      <h3 className="font-display text-xl font-semibold">{s.baslik}</h3>
                      <p className="text-muted">{formatExamDate(s.tarih)}</p>
                      <div className="mt-2 flex flex-wrap gap-2 text-sm">
                        {s.oturumlar.map((o) => (
                          <span key={o} className="inline-flex items-center gap-1 rounded-full bg-brand-soft px-3 py-1 font-bold text-brand-ink">
                            <Clock className="size-3.5" /> {o}
                          </span>
                        ))}
                        {s.yer && (
                          <span className="inline-flex items-center gap-1 px-1 py-1 text-muted">
                            <MapPin className="size-3.5" /> {s.yer}
                          </span>
                        )}
                      </div>
                    </div>
                    <Link
                      href={`/kayit?sinav=${s.id}`}
                      className="rounded-full bg-brand px-6 py-3 text-center font-extrabold text-white transition hover:-translate-y-0.5 hover:bg-brand-2 dark:text-[#1e0b44]"
                    >
                      Başvur
                    </Link>
                  </div>
                </Reveal>
              );
            })}
          </div>
        )}
      </div>
    </section>
  );
}
