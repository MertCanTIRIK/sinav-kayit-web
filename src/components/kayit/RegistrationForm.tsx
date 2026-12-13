"use client";

import Link from "next/link";
import { AnimatePresence, motion } from "motion/react";
import { ArrowLeft, ArrowRight, Check, Clock, GraduationCap, Loader2, PartyPopper, ShieldCheck, Timer, Users } from "lucide-react";
import { useEffect, useState } from "react";
import type { Sinav } from "@/lib/db";
import { useRegistrationGuard } from "./useRegistrationGuard";
import { formatExamDate, todayIso } from "@/lib/format";
import {
  GRADES, validatePerson, validateSchool, type Errors, type PersonInput,
} from "@/lib/validation";

const emptyPerson: PersonInput = { ad: "", soyad: "", tc: "", dogum: "", tel: "", eposta: "", adres: "" };

const STEPS = [
  { title: "Öğrenci", icon: GraduationCap },
  { title: "Veli", icon: Users },
  { title: "Sınav ve onay", icon: ShieldCheck },
];

type Consents = { kvkk: boolean; riza: boolean; sozlesme: boolean; veli: boolean };

function Field({
  label, error, children, className = "",
}: { label: string; error?: string; children: React.ReactNode; className?: string }) {
  return (
    <label className={`block ${className}`}>
      <span className="mb-1.5 block text-sm font-bold">{label}</span>
      {children}
      {error && <span className="mt-1 block text-xs font-bold text-danger">{error}</span>}
    </label>
  );
}

function PersonFields({
  value, onChange, errors, prefix, kind, clear,
}: {
  value: PersonInput;
  onChange: (v: PersonInput) => void;
  clear: (key: string) => void;
  errors: Errors;
  prefix: string;
  kind: "ogrenci" | "veli";
}) {
  const set = (k: keyof PersonInput) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    let v = e.target.value;
    if (k === "tc") v = v.replace(/\D/g, "").slice(0, 11);
    if (k === "tel") v = v.replace(/\D/g, "").replace(/^0/, "").slice(0, 10);
    onChange({ ...value, [k]: v });
    clear(`${prefix}.${k}`);
  };
  const err = (k: string) => errors[`${prefix}.${k}`];
  const today = todayIso();

  return (
    <div className="grid gap-4 sm:grid-cols-2">
      <Field label="Ad" error={err("ad")}>
        <input className="input" value={value.ad} onChange={set("ad")} autoComplete="given-name" aria-invalid={!!err("ad")} />
      </Field>
      <Field label="Soyad" error={err("soyad")}>
        <input className="input" value={value.soyad} onChange={set("soyad")} autoComplete="family-name" aria-invalid={!!err("soyad")} />
      </Field>
      <Field label="T.C. Kimlik No" error={err("tc")}>
        <input className="input tracking-wider" inputMode="numeric" value={value.tc} onChange={set("tc")} placeholder="11 haneli" aria-invalid={!!err("tc")} />
      </Field>
      <Field label="Doğum tarihi" error={err("dogum")}>
        <input className="input" type="date" max={today} value={value.dogum} onChange={set("dogum")} aria-invalid={!!err("dogum")} />
      </Field>
      <Field label={kind === "ogrenci" ? "Telefon (öğrenci veya veli)" : "Cep telefonu"} error={err("tel")}>
        <div className="flex">
          <span className="grid place-items-center rounded-l-xl border border-r-0 border-line bg-bg-alt px-3 font-bold text-muted">0</span>
          <input
            className="input rounded-l-none"
            inputMode="tel"
            value={value.tel}
            onChange={set("tel")}
            placeholder="5XX XXX XX XX"
            autoComplete="tel-national"
            aria-invalid={!!err("tel")}
          />
        </div>
      </Field>
      <Field label="E-posta" error={err("eposta")}>
        <input className="input" type="email" value={value.eposta} onChange={set("eposta")} placeholder="ornek@mail.com" autoComplete="email" aria-invalid={!!err("eposta")} />
      </Field>
      <Field label="Açık adres" error={err("adres")} className="sm:col-span-2">
        <textarea className="input min-h-20 resize-y" value={value.adres} onChange={set("adres")} autoComplete="street-address" aria-invalid={!!err("adres")} />
      </Field>
    </div>
  );
}

type FormProps = { sinavlar: Sinav[]; initialSinavId: number };

export function RegistrationForm(props: FormProps) {
  const { secondsLeft, resetIdle } = useRegistrationGuard();
  // Sayfaya her gelişte boş form: önceki ziyaretin verileri gösterilmez
  const [visit, setVisit] = useState(0);
  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect -- sayfa görünür olduğunda formu sıfırla
    setVisit((v) => v + 1);
  }, []);

  return (
    <>
      <FormSteps key={visit} {...props} />
      <AnimatePresence>
        {secondsLeft !== null && (
          <motion.div
            role="alertdialog"
            aria-live="assertive"
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 40 }}
            className="fixed inset-x-4 bottom-4 z-50 mx-auto flex max-w-md items-center gap-4 rounded-2xl border border-gold bg-surface p-4 shadow-2xl"
          >
            <div className="grid size-12 shrink-0 place-items-center rounded-full bg-gold-soft font-display text-xl font-bold text-gold-ink">
              {secondsLeft}
            </div>
            <div className="flex-1 text-sm">
              <p className="flex items-center gap-1.5 font-extrabold"><Timer className="size-4 text-gold" /> Hâlâ orada mısın?</p>
              <p className="text-muted">Güvenliğin için {secondsLeft} saniye içinde form temizlenip ana sayfaya dönülecek.</p>
            </div>
            <button type="button" onClick={resetIdle} className="rounded-full bg-brand px-4 py-2 text-sm font-extrabold text-white dark:text-[#1e0b44]">
              Devam et
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}

function FormSteps({ sinavlar, initialSinavId }: FormProps) {
  const [step, setStep] = useState(0);
  const [dir, setDir] = useState(1);
  const [ogrenci, setOgrenci] = useState<PersonInput>(emptyPerson);
  const [veli, setVeli] = useState<PersonInput>(emptyPerson);
  const [sinif, setSinif] = useState("");
  const [okul, setOkul] = useState("");
  const [sinavId, setSinavId] = useState(sinavlar.some((s) => s.id === initialSinavId) ? initialSinavId : sinavlar[0]?.id ?? 0);
  const [oturum, setOturum] = useState("");
  const [onay, setOnay] = useState<Consents>({ kvkk: false, riza: false, sozlesme: false, veli: false });
  const [errors, setErrors] = useState<Errors>({});
  const [formError, setFormError] = useState("");
  const [sending, setSending] = useState(false);
  const [done, setDone] = useState<number | null>(null);

  const clear = (key: string) =>
    setErrors((e) => {
      if (!(key in e)) return e;
      const rest = { ...e };
      delete rest[key];
      return rest;
    });

  const sinav = sinavlar.find((s) => s.id === sinavId);
  const allConsents = onay.kvkk && onay.riza && onay.sozlesme && onay.veli;

  const goTo = (n: number) => {
    setDir(n > step ? 1 : -1);
    setStep(n);
    setFormError("");
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const next = () => {
    const e =
      step === 0
        ? { ...validatePerson(ogrenci, "ogrenci", "ogrenci"), ...validateSchool(sinif, okul) }
        : validatePerson(veli, "veli", "veli");
    if (step === 1 && veli.tc && veli.tc === ogrenci.tc) e["veli.tc"] = "Veli T.C. numarası öğrenciyle aynı olamaz";
    setErrors(e);
    if (Object.keys(e).length) {
      setFormError("Lütfen işaretli alanları kontrol edin.");
      return;
    }
    goTo(step + 1);
  };

  const submit = async () => {
    const e: Errors = {};
    if (!sinavId) e.sinavId = "Sınav tarihi seçin";
    if (!oturum) e.oturum = "Oturum seçin";
    if (!onay.kvkk) e["onay.kvkk"] = "Bu onay zorunludur";
    if (!onay.riza) e["onay.riza"] = "Bu onay zorunludur";
    if (!onay.sozlesme) e["onay.sozlesme"] = "Bu onay zorunludur";
    if (!onay.veli) e["onay.veli"] = "Bu onay zorunludur";
    setErrors(e);
    if (Object.keys(e).length) {
      setFormError("Başvurunun tamamlanması için tüm onay kutularını işaretlemelisiniz.");
      return;
    }

    setSending(true);
    setFormError("");
    try {
      const res = await fetch("/api/basvuru", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ogrenci, veli, sinif, okul, sinavId, oturum, onaylar: onay }),
      });
      const data = await res.json();
      if (!res.ok) {
        setErrors(data.alanlar ?? {});
        setFormError(data.hata ?? "Bir hata oluştu");
        const fields = Object.keys(data.alanlar ?? {});
        if (fields.some((f) => f.startsWith("ogrenci.") || f === "sinif" || f === "okul")) goTo(0);
        else if (fields.some((f) => f.startsWith("veli."))) goTo(1);
        return;
      }
      setDone(data.basvuruNo);
      window.scrollTo({ top: 0, behavior: "smooth" });
    } catch {
      setFormError("Bağlantı hatası. Lütfen tekrar deneyin.");
    } finally {
      setSending(false);
    }
  };

  if (done !== null) {
    return (
      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        className="card relative overflow-hidden p-8 text-center shadow-xl sm:p-12"
      >
        {Array.from({ length: 18 }).map((_, i) => (
          <motion.span
            key={i}
            aria-hidden
            className="absolute size-2.5 rounded-sm"
            style={{ left: `${(i * 37) % 100}%`, top: -10, background: i % 3 ? "var(--brand)" : "var(--gold)" }}
            animate={{ y: [0, 420], rotate: [0, 360 + i * 20], opacity: [1, 0] }}
            transition={{ duration: 2.2 + (i % 5) * 0.3, delay: (i % 6) * 0.12, ease: "easeIn" }}
          />
        ))}
        <motion.div
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ type: "spring", stiffness: 200, damping: 12, delay: 0.15 }}
          className="mx-auto grid size-20 place-items-center rounded-full bg-success/15 text-success"
        >
          <PartyPopper className="size-10" />
        </motion.div>
        <h2 className="mt-6 font-display text-3xl font-bold">Başvurun alındı!</h2>
        <p className="mt-3 text-muted">
          Başvuru numaran: <span className="font-extrabold text-brand">#{done}</span>
        </p>
        {sinav && (
          <p className="mt-1 text-muted">
            {formatExamDate(sinav.tarih)} • {oturum} oturumu
          </p>
        )}
        <p className="mx-auto mt-4 max-w-md text-sm text-muted">Sınav giriş bilgileri ve hatırlatmalar veli telefonuna ve e-posta adresine gönderilecektir.</p>
        <Link href="/" className="mt-8 inline-block rounded-full bg-brand px-7 py-3 font-extrabold text-white dark:text-[#1e0b44]">
          Ana sayfaya dön
        </Link>
      </motion.div>
    );
  }

  if (sinavlar.length === 0) {
    return (
      <div className="card p-8 text-center shadow-xl">
        <h2 className="font-display text-2xl font-bold">Şu an başvuruya açık sınav yok</h2>
        <p className="mt-2 text-muted">Yeni sınav tarihleri açıklandığında buradan başvurabilirsin.</p>
      </div>
    );
  }

  return (
    <div className="card overflow-hidden shadow-xl shadow-brand/5">
      <ol className="flex border-b border-line">
        {STEPS.map((s, i) => (
          <li key={s.title} className="relative flex flex-1 flex-col items-center gap-1 px-2 py-4 text-center">
            <span
              className={`grid size-10 place-items-center rounded-full border-2 transition-colors ${
                i < step ? "border-success bg-success text-white" : i === step ? "border-brand bg-brand text-white dark:text-[#1e0b44]" : "border-line text-muted"
              }`}
            >
              {i < step ? <Check className="size-5" /> : <s.icon className="size-5" />}
            </span>
            <span className={`text-xs font-bold sm:text-sm ${i === step ? "text-brand" : "text-muted"}`}>{s.title}</span>
          </li>
        ))}
      </ol>
      <div className="h-1 bg-line">
        <motion.div className="h-full bg-gradient-to-r from-brand to-gold" animate={{ width: `${((step + 1) / STEPS.length) * 100}%` }} />
      </div>

      <div className="p-5 sm:p-8">
        <AnimatePresence mode="wait" custom={dir}>
          <motion.div
            key={step}
            custom={dir}
            initial={{ opacity: 0, x: dir * 40 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: dir * -40 }}
            transition={{ duration: 0.25 }}
          >
            {step === 0 && (
              <>
                <h2 className="mb-5 font-display text-2xl font-semibold">Öğrenci bilgileri</h2>
                <PersonFields value={ogrenci} onChange={setOgrenci} errors={errors} clear={clear} prefix="ogrenci" kind="ogrenci" />
                <div className="mt-4 grid gap-4 sm:grid-cols-2">
                  <Field label="Sınıf seviyesi" error={errors.sinif}>
                    <select className="input" value={sinif} onChange={(e) => { setSinif(e.target.value); clear("sinif"); }} aria-invalid={!!errors.sinif}>
                      <option value="">Seçin</option>
                      {GRADES.map((g) => (
                        <option key={g}>{g}</option>
                      ))}
                    </select>
                  </Field>
                  <Field label="Okul adı" error={errors.okul}>
                    <input className="input" value={okul} onChange={(e) => { setOkul(e.target.value); clear("okul"); }} aria-invalid={!!errors.okul} />
                  </Field>
                </div>
              </>
            )}

            {step === 1 && (
              <>
                <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
                  <h2 className="font-display text-2xl font-semibold">Veli bilgileri</h2>
                  <button
                    type="button"
                    onClick={() => setVeli({ ...veli, adres: ogrenci.adres })}
                    className="rounded-full border border-line px-4 py-1.5 text-sm font-bold text-brand hover:border-brand"
                  >
                    Öğrenci adresini kullan
                  </button>
                </div>
                <PersonFields value={veli} onChange={setVeli} errors={errors} clear={clear} prefix="veli" kind="veli" />
              </>
            )}

            {step === 2 && (
              <>
                <h2 className="mb-5 font-display text-2xl font-semibold">Sınav seçimi</h2>
                <div className="grid gap-3">
                  {sinavlar.map((s) => (
                    <button
                      key={s.id}
                      type="button"
                      onClick={() => {
                        setSinavId(s.id);
                        setOturum("");
                      }}
                      className={`rounded-2xl border-2 p-4 text-left transition ${
                        sinavId === s.id ? "border-brand bg-brand-soft" : "border-line hover:border-brand/50"
                      }`}
                    >
                      <span className="block font-display text-lg font-semibold">{s.baslik}</span>
                      <span className="text-sm text-muted">{formatExamDate(s.tarih)}{s.yer ? ` • ${s.yer}` : ""}</span>
                    </button>
                  ))}
                </div>
                {errors.sinavId && <p className="mt-1 text-xs font-bold text-danger">{errors.sinavId}</p>}

                {sinav && (
                  <div className="mt-5">
                    <p className="mb-2 text-sm font-bold">Oturum</p>
                    <div className="flex flex-wrap gap-2">
                      {sinav.oturumlar.map((o) => (
                        <button
                          key={o}
                          type="button"
                          onClick={() => { setOturum(o); clear("oturum"); }}
                          className={`inline-flex items-center gap-2 rounded-full border-2 px-5 py-2 font-bold transition ${
                            oturum === o ? "border-brand bg-brand text-white dark:text-[#1e0b44]" : "border-line hover:border-brand/50"
                          }`}
                        >
                          <Clock className="size-4" /> {o}
                        </button>
                      ))}
                    </div>
                    {errors.oturum && <p className="mt-1 text-xs font-bold text-danger">{errors.oturum}</p>}
                  </div>
                )}

                <div className="mt-8 rounded-2xl border border-line bg-bg-alt p-4 sm:p-5">
                  <h3 className="mb-3 flex items-center gap-2 font-display text-lg font-semibold">
                    <ShieldCheck className="size-5 text-brand" /> Onaylar
                  </h3>
                  <div className="space-y-3 text-sm">
                    <Consent
                      checked={onay.kvkk}
                      onChange={(v) => { setOnay({ ...onay, kvkk: v }); clear("onay.kvkk"); }}
                      error={errors["onay.kvkk"]}
                    >
                      <Link href="/kvkk" target="_blank" className="font-bold text-brand underline">KVKK Aydınlatma Metni</Link>&apos;ni okudum ve anladım.
                    </Consent>
                    <Consent checked={onay.riza} onChange={(v) => { setOnay({ ...onay, riza: v }); clear("onay.riza"); }} error={errors["onay.riza"]}>
                      Öğrencinin ve velinin <strong>T.C. kimlik numarası</strong>, kimlik, iletişim ve adres bilgilerinin{" "}
                      <Link href="/acik-riza" target="_blank" className="font-bold text-brand underline">Açık Rıza Metni</Link>&apos;nde belirtilen şekilde
                      işlenmesine, saklanmasına ve Türkiye dışındaki sunucularda barındırılmasına açık rıza veriyorum.
                    </Consent>
                    <Consent checked={onay.sozlesme} onChange={(v) => { setOnay({ ...onay, sozlesme: v }); clear("onay.sozlesme"); }} error={errors["onay.sozlesme"]}>
                      <Link href="/kullanici-sozlesmesi" target="_blank" className="font-bold text-brand underline">Kullanıcı Sözleşmesi</Link>&apos;ni okudum ve kabul ediyorum.
                    </Consent>
                    <Consent checked={onay.veli} onChange={(v) => { setOnay({ ...onay, veli: v }); clear("onay.veli"); }} error={errors["onay.veli"]}>
                      Öğrencinin velisi / yasal temsilcisi olarak bu başvuruyu onaylıyorum ve verdiğim bilgilerin doğru olduğunu beyan ederim.
                    </Consent>
                  </div>
                </div>
              </>
            )}
          </motion.div>
        </AnimatePresence>

        {formError && (
          <motion.p
            initial={{ opacity: 0, y: -5 }}
            animate={{ opacity: 1, y: 0 }}
            role="alert"
            className="mt-6 rounded-xl bg-danger/10 px-4 py-3 text-sm font-bold text-danger"
          >
            {formError}
          </motion.p>
        )}

        <div className="mt-8 flex items-center justify-between gap-3">
          {step > 0 ? (
            <button type="button" onClick={() => goTo(step - 1)} className="inline-flex items-center gap-2 rounded-full border border-line px-5 py-3 font-bold hover:border-brand">
              <ArrowLeft className="size-4" /> Geri
            </button>
          ) : (
            <span />
          )}
          {step < 2 ? (
            <button
              type="button"
              onClick={next}
              className="inline-flex items-center gap-2 rounded-full bg-brand px-7 py-3 font-extrabold text-white transition hover:-translate-y-0.5 hover:bg-brand-2 dark:text-[#1e0b44]"
            >
              Devam <ArrowRight className="size-4" />
            </button>
          ) : (
            <button
              type="button"
              onClick={submit}
              aria-disabled={!allConsents || sending}
              className={`inline-flex items-center gap-2 rounded-full px-7 py-3 font-extrabold transition ${
                allConsents
                  ? "bg-gold text-[#3b2200] shadow-lg shadow-gold/30 hover:-translate-y-0.5"
                  : "cursor-not-allowed bg-line text-muted"
              }`}
            >
              {sending ? <Loader2 className="size-4 animate-spin" /> : <Check className="size-4" />}
              Başvuruyu Tamamla
            </button>
          )}
        </div>
        {step === 2 && !allConsents && (
          <p className="mt-3 text-right text-xs text-muted">Başvuruyu tamamlamak için tüm onay kutularını işaretleyin.</p>
        )}
      </div>
    </div>
  );
}

function Consent({
  checked, onChange, error, children,
}: { checked: boolean; onChange: (v: boolean) => void; error?: string; children: React.ReactNode }) {
  return (
    <div>
      <label className="flex cursor-pointer items-start gap-3">
        <input
          type="checkbox"
          checked={checked}
          onChange={(e) => onChange(e.target.checked)}
          className="mt-0.5 size-5 shrink-0 cursor-pointer accent-[var(--brand)]"
          aria-invalid={!!error}
        />
        <span className="leading-relaxed">{children}</span>
      </label>
      {error && <p className="ml-8 mt-1 text-xs font-bold text-danger">{error}</p>}
    </div>
  );
}
