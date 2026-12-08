# Ödüllü Deneme Sınavı – Kayıt Sitesi

Next.js 16 + Tailwind CSS + Motion + Turso (SQLite) ile yazılmış sınav kayıt sitesi.

## Sayfalar

| Adres | İçerik |
|---|---|
| `/` | Ana sayfa: geri sayım, derece ve katılım ödülleri, sınav takvimi, avantajlar, yorumlar |
| `/kayit` | Üç adımlı başvuru formu (öğrenci, veli, sınav ve onaylar) |
| `/kvkk`, `/acik-riza`, `/kullanici-sozlesmesi` | Hukuki metinler (taslak, avukata gösterilmeli) |
| `/admin` | Yönetim paneli: başvurular, PDF/Excel dışa aktarma, sınav, ödül, kurum adı ve logo yönetimi |

## Yerelde çalıştırma

```bash
npm install
npm run dev
```

Site http://localhost:3000 adresinde açılır. Ayarlar `.env.local` dosyasındadır (örnek için `.env.example`).
Admin şifresi `.env.local` içindeki `ADMIN_PASSWORD` değeridir.

Yerelde veritabanı `local.db` dosyasıdır ve ilk açılışta örnek verilerle otomatik oluşturulur.
Sıfırlamak için sunucuyu durdurup `local.db` dosyasını silmeniz yeterli.

## Yayından önce yapılacaklar

- Admin paneli → Kurum ayarları: kurum adını ve logosunu girin
- `src/lib/site.ts`: hukuki unvan, adres, e-posta, telefon
- `src/components/home/Testimonials.tsx`: örnek yorumları gerçek ve izinli yorumlarla değiştirin
- Hukuki metinleri bir avukata kontrol ettirin, köşeli parantezli alanları doldurun
- Admin panelinden örnek başvuruları silin, gerçek sınav tarihlerini ve ödülleri girin

## Ücretsiz yayınlama (Vercel + Turso)

1. Turso'da hesap açıp bir veritabanı oluşturun, veritabanı adresini (`libsql://...`) ve token'ı alın.
2. Projeyi GitHub'a yükleyin ve Vercel'de "Import Project" ile içeri alın.
3. Vercel → Settings → Environment Variables bölümüne şunları ekleyin:
   - `TURSO_DATABASE_URL`, `TURSO_AUTH_TOKEN`
   - `ADMIN_PASSWORD` (güçlü bir şifre)
   - `SESSION_SECRET` (en az 32 karakterlik rastgele metin)
4. Deploy edin. Tablolar ilk istekte otomatik oluşturulur.

## İleride

- SMTP ile e-posta doğrulama kodu: `basvurular` tablosunda `eposta_dogrulandi` alanı hazır.
