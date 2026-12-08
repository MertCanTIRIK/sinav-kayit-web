// İstemci ve sunucu tarafında ortak kullanılan doğrulama kuralları.

export const GRADES = [
  "1. Sınıf", "2. Sınıf", "3. Sınıf", "4. Sınıf", "5. Sınıf", "6. Sınıf",
  "7. Sınıf", "8. Sınıf", "9. Sınıf", "10. Sınıf", "11. Sınıf", "12. Sınıf", "Mezun",
];

export function isValidTc(tc: string): boolean {
  if (!/^[1-9]\d{10}$/.test(tc)) return false;
  const d = tc.split("").map(Number);
  const odd = d[0] + d[2] + d[4] + d[6] + d[8];
  const even = d[1] + d[3] + d[5] + d[7];
  const d10 = (((odd * 7 - even) % 10) + 10) % 10;
  if (d10 !== d[9]) return false;
  const d11 = d.slice(0, 10).reduce((a, b) => a + b, 0) % 10;
  return d11 === d[10];
}

// 5 ile başlayan 10 haneli cep numarası (baştaki 0 olmadan saklanır)
export function normalizePhone(v: string): string {
  let digits = v.replace(/\D/g, "");
  if (digits.startsWith("90")) digits = digits.slice(2);
  if (digits.startsWith("0")) digits = digits.slice(1);
  return digits;
}

export function isValidPhone(v: string): boolean {
  return /^5\d{9}$/.test(normalizePhone(v));
}

export function formatPhone(v: string): string {
  const d = normalizePhone(v);
  if (d.length !== 10) return v;
  return `0 (${d.slice(0, 3)}) ${d.slice(3, 6)} ${d.slice(6, 8)} ${d.slice(8)}`;
}

export function isValidEmail(v: string): boolean {
  return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v.trim());
}

export function isValidDate(v: string, minAge: number, maxAge: number): boolean {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(v)) return false;
  const date = new Date(v + "T00:00:00");
  if (Number.isNaN(date.getTime())) return false;
  const now = new Date();
  const age = (now.getTime() - date.getTime()) / (365.25 * 24 * 3600 * 1000);
  return age >= minAge && age <= maxAge;
}

export type PersonInput = {
  ad: string;
  soyad: string;
  tc: string;
  dogum: string;
  tel: string;
  eposta: string;
  adres: string;
};

export type ApplicationInput = {
  ogrenci: PersonInput;
  veli: PersonInput;
  sinif: string;
  okul: string;
  sinavId: number;
  oturum: string;
  onaylar: { kvkk: boolean; riza: boolean; sozlesme: boolean; veli: boolean };
};

export type Errors = Record<string, string>;

const nameOk = (v: string) => /^[\p{L}\s.'-]{2,50}$/u.test(v.trim());

export function validatePerson(p: PersonInput, prefix: string, kind: "ogrenci" | "veli"): Errors {
  const e: Errors = {};
  if (!nameOk(p.ad)) e[`${prefix}.ad`] = "Geçerli bir ad girin";
  if (!nameOk(p.soyad)) e[`${prefix}.soyad`] = "Geçerli bir soyad girin";
  if (!isValidTc(p.tc)) e[`${prefix}.tc`] = "Geçerli bir T.C. kimlik numarası girin";
  const [min, max] = kind === "ogrenci" ? [5, 25] : [18, 100];
  if (!isValidDate(p.dogum, min, max)) e[`${prefix}.dogum`] = "Geçerli bir doğum tarihi girin";
  if (!isValidPhone(p.tel)) e[`${prefix}.tel`] = "5 ile başlayan 10 haneli numara girin";
  if (!isValidEmail(p.eposta)) e[`${prefix}.eposta`] = "Geçerli bir e-posta girin";
  if (p.adres.trim().length < 10) e[`${prefix}.adres`] = "Açık adresinizi girin (en az 10 karakter)";
  return e;
}

export function validateSchool(sinif: string, okul: string): Errors {
  const e: Errors = {};
  if (!GRADES.includes(sinif)) e.sinif = "Sınıf seviyesi seçin";
  if (okul.trim().length < 3) e.okul = "Okul adını girin";
  return e;
}

export function validateApplication(a: ApplicationInput): Errors {
  const e: Errors = {
    ...validatePerson(a.ogrenci, "ogrenci", "ogrenci"),
    ...validateSchool(a.sinif, a.okul),
    ...validatePerson(a.veli, "veli", "veli"),
  };
  if (a.ogrenci.tc && a.ogrenci.tc === a.veli.tc) e["veli.tc"] = "Veli T.C. numarası öğrenciyle aynı olamaz";
  if (!a.sinavId) e.sinavId = "Sınav tarihi seçin";
  if (!a.oturum) e.oturum = "Oturum seçin";
  if (!a.onaylar?.kvkk) e["onay.kvkk"] = "Aydınlatma metnini onaylamanız gerekir";
  if (!a.onaylar?.riza) e["onay.riza"] = "Açık rıza vermeniz gerekir";
  if (!a.onaylar?.sozlesme) e["onay.sozlesme"] = "Kullanıcı sözleşmesini kabul etmeniz gerekir";
  if (!a.onaylar?.veli) e["onay.veli"] = "Veli onayı gerekir";
  return e;
}
