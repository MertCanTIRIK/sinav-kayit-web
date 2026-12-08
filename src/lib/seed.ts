import type { Client } from "@libsql/client";

// Boş veritabanına örnek içerik ekler. Başvurular tamamen uydurmadır.

function addDays(days: number): string {
  const d = new Date(Date.now() + days * 86400000);
  return d.toLocaleDateString("sv-SE", { timeZone: "Europe/Istanbul" });
}

// Algoritmaya uyan sahte bir T.C. numarası üretir
function fakeTc(seed: number): string {
  const base = String(10000000 + ((seed * 7919) % 89999999)).padStart(9, "1").slice(0, 9);
  const d = base.split("").map(Number);
  if (d[0] === 0) d[0] = 1;
  const odd = d[0] + d[2] + d[4] + d[6] + d[8];
  const even = d[1] + d[3] + d[5] + d[7];
  d.push((((odd * 7 - even) % 10) + 10) % 10);
  d.push(d.reduce((a, b) => a + b, 0) % 10);
  return d.join("");
}

const ascii = (s: string) =>
  s.toLocaleLowerCase("tr").replace(/ç/g, "c").replace(/ğ/g, "g").replace(/ı/g, "i").replace(/ö/g, "o").replace(/ş/g, "s").replace(/ü/g, "u");

const PEOPLE = [
  ["Elif", "Yılmaz", "Ayşe", "6. Sınıf", "Atatürk Ortaokulu", "Kadıköy / İstanbul"],
  ["Mehmet", "Kaya", "Ali", "7. Sınıf", "Cumhuriyet Ortaokulu", "Çankaya / Ankara"],
  ["Zeynep", "Demir", "Fatma", "8. Sınıf", "Mimar Sinan Ortaokulu", "Bornova / İzmir"],
  ["Yusuf", "Çelik", "Hasan", "5. Sınıf", "Fatih Ortaokulu", "Nilüfer / Bursa"],
  ["Defne", "Şahin", "Emine", "6. Sınıf", "Gazi Ortaokulu", "Muratpaşa / Antalya"],
  ["Ömer", "Aydın", "Mustafa", "7. Sınıf", "Yunus Emre Ortaokulu", "Selçuklu / Konya"],
  ["Ecrin", "Öztürk", "Hatice", "8. Sınıf", "Barbaros Ortaokulu", "Seyhan / Adana"],
  ["Kerem", "Arslan", "İbrahim", "4. Sınıf", "Kanuni İlkokulu", "Odunpazarı / Eskişehir"],
];

export async function seed(c: Client) {
  const now = new Date().toISOString();
  await c.batch(
    [
      {
        sql: "INSERT INTO sinavlar (baslik, tarih, oturumlar, yer, aktif) VALUES (?, ?, ?, ?, 1)",
        args: ["Kasım Ödüllü Deneme Sınavı", addDays(24), "10:00, 14:00", "Zirve Akademi Merkez Kampüs"],
      },
      {
        sql: "INSERT INTO sinavlar (baslik, tarih, oturumlar, yer, aktif) VALUES (?, ?, ?, ?, 1)",
        args: ["Aralık Ödüllü Deneme Sınavı", addDays(52), "10:00, 14:00", "Zirve Akademi Merkez Kampüs"],
      },
      ...(
        [
          ["derece", "Tablet", "Türkiye 1.'sine", "tablet", 1],
          ["derece", "Akıllı Saat", "Türkiye 2.'sine", "watch", 2],
          ["derece", "Bluetooth Kulaklık", "Türkiye 3.'süne", "headphones", 3],
          ["derece", "Kumandalı Araba", "İl birincilerine", "car", 4],
          ["derece", "Eğitim Destek Seti", "İlk 100'e giren herkese", "library", 5],
          ["katilim", "Zeka Küpü", "", "box", 1],
          ["katilim", "Kalem Seti", "", "pencil", 2],
          ["katilim", "Boyama Seti", "", "palette", 3],
          ["katilim", "Puzzle", "", "puzzle", 4],
          ["katilim", "Kalemlik", "", "backpack", 5],
          ["katilim", "Not Defteri", "", "notebook", 6],
          ["katilim", "Madalya", "", "medal", 7],
          ["katilim", "Hesap Makinesi", "", "calculator", 8],
        ] as const
      ).map(([tur, ad, aciklama, ikon, sira]) => ({
        sql: "INSERT INTO oduller (tur, ad, aciklama, ikon, sira) VALUES (?, ?, ?, ?, ?)",
        args: [tur, ad, aciklama, ikon, sira],
      })),
      ...PEOPLE.map(([ad, soyad, veliAd, sinif, okul, ilce], i) => ({
        sql: `INSERT INTO basvurular (olusturma, ogr_ad, ogr_soyad, ogr_tc, ogr_dogum, ogr_tel, ogr_eposta, ogr_adres,
          sinif, okul, veli_ad, veli_soyad, veli_tc, veli_dogum, veli_tel, veli_eposta, veli_adres,
          sinav_id, oturum, kvkk_onay, riza_onay, sozlesme_onay, veli_onay, metin_surumu)
          VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
        args: [
          new Date(Date.now() - (i + 1) * 9 * 3600 * 1000).toISOString(),
          ad, soyad, fakeTc(i * 2 + 11), `${2014 - (i % 4)}-0${(i % 9) + 1}-1${i % 9}`,
          `5${String(301234567 + i * 1111).slice(0, 9)}`, `${ascii(ad)}.ornek@example.com`,
          `Örnek Mah. ${i + 1}. Sok. No:${i + 3} ${ilce}`,
          sinif, okul,
          veliAd, soyad, fakeTc(i * 2 + 12), `${1980 + i}-1${i % 3}-0${(i % 8) + 1}`,
          `5${String(421234567 + i * 2222).slice(0, 9)}`, `${ascii(veliAd)}.veli@example.com`,
          `Örnek Mah. ${i + 1}. Sok. No:${i + 3} ${ilce}`,
          (i % 2) + 1, i % 3 === 0 ? "14:00" : "10:00",
          now, now, now, now, "örnek veri",
        ],
      })),
    ],
    "write",
  );
}
