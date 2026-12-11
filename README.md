# Ödüllü Deneme Sınavı – Kayıt Sitesi

[Türkçe](#türkçe) | [English](#english)

![Next.js](https://img.shields.io/badge/Next.js-16-000000?logo=nextdotjs&logoColor=white)
![React](https://img.shields.io/badge/React-19-61DAFB?logo=react&logoColor=black)
![TypeScript](https://img.shields.io/badge/TypeScript-3178C6?logo=typescript&logoColor=white)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-4-06B6D4?logo=tailwindcss&logoColor=white)
![Turso](https://img.shields.io/badge/Turso_(SQLite)-4FF8D2?logo=turso&logoColor=black)

![Ana sayfa](docs/ekran-goruntuleri/01-ana-sayfa.png)

| | | |
|---|---|---|
| ![Kayıt formu](docs/ekran-goruntuleri/02-kayit-formu.png) | ![Yönetim paneli](docs/ekran-goruntuleri/03-yonetim-paneli.png) | <img src="docs/ekran-goruntuleri/04-mobil.png" alt="Telefon görünümü" width="200"> |
| Üç adımlı başvuru formu | Yönetim paneli (örnek verilerle) | Telefon görünümü |

---

## Türkçe

### Hakkında
Kurumların ödüllü deneme sınavlarına öğrenci başvurusu toplaması için hazırlanmış bir web sitesidir. Ziyaretçi ana sayfada sınavı, ödülleri ve takvimi görür, üç adımda başvurur. Kurum başvuruları yönetim panelinden takip eder ve dışa aktarır.

### Sayfalar

| Adres | İçerik |
|---|---|
| `/` | Ana sayfa: geri sayım, derece ve katılım ödülleri, sınav takvimi, avantajlar, yorumlar |
| `/kayit` | Üç adımlı başvuru formu (öğrenci, veli, sınav ve onaylar) |
| `/kvkk`, `/acik-riza`, `/kullanici-sozlesmesi` | Hukuki metinler (taslak, avukata gösterilmeli) |
| `/admin` | Yönetim paneli: başvurular, PDF/Excel dışa aktarma, sınav, ödül, kurum adı ve logo yönetimi |

### Öne çıkanlar
- Açık ve koyu tema, telefona tam uyumlu tasarım, Motion ile animasyonlar
- Kayıt sayfası güvenliği: sayfa doğrudan açılırsa ana sayfaya döner, 1 dakika hareketsiz kalınırsa form temizlenir
- Başvuru listesini **PDF** ve **Excel** olarak indirme
- Kurum adı ve logosu panelden değiştirilebilir
- Admin girişi imzalı oturum çerezi ile korunur

### Kullanılan teknolojiler
- **Next.js 16** (App Router), **React 19**, **TypeScript**
- **Tailwind CSS 4**, **Motion**, **lucide-react** ikonları, **next-themes**
- **Turso / libSQL** (SQLite) veritabanı
- **jsPDF** + **jspdf-autotable** (PDF), **SheetJS xlsx** (Excel)

### Veritabanı
Yerelde `local.db` dosyası, yayında Turso kullanılır. Tablolar ilk istekte otomatik oluşturulur ve örnek verilerle doldurulur.

| Tablo | İçerik |
|---|---|
| `sinavlar` | Sınav başlığı, tarihi, oturumları, yeri, aktiflik |
| `oduller` | Derece ve katılım ödülleri |
| `basvurular` | Öğrenci, veli ve sınav bilgileri, onaylar |
| `ayarlar` | Kurum adı, logo gibi ayarlar |

> ⚠️ **Önemli:** Projede kullanılan Next.js sürümünde (16.4.3) bilinen bir güvenlik açığı bulunmaktadır ve bu sürümle `npm run build` çalışmaz. Projeyi kullanmadan önce Next.js'i güncel sürüme yükseltmenizi öneririz:
> ```bash
> npm install next@latest eslint-config-next@latest
> ```

### Yerelde çalıştırma

```bash
npm install
cp .env.example .env.local   # içindeki şifre ve anahtarı değiştirin
npm run dev
```

Site http://localhost:3000 adresinde açılır. Admin şifresi `.env.local` içindeki `ADMIN_PASSWORD` değeridir.
Veritabanını sıfırlamak için sunucuyu durdurup `local.db` dosyasını silmeniz yeterli.

### Kendinize uyarlama
- Admin paneli → **Kurum ayarları:** kurum adını ve logosunu girin.
- `src/lib/site.ts`: kurum adı, sınav adı, slogan, hukuki unvan, adres, e-posta, telefon.
- `src/components/home/Testimonials.tsx`: örnek yorumları gerçek ve izinli yorumlarla değiştirin.
- Hukuki metinleri bir avukata kontrol ettirin, köşeli parantezli alanları doldurun.
- Admin panelinden örnek başvuruları silin, gerçek sınav tarihlerini ve ödülleri girin.
- Renkler ve yazı tipleri: `src/app/globals.css` ve `src/app/layout.tsx`.

### Ücretsiz yayınlama (Vercel + Turso)

1. Turso'da hesap açıp bir veritabanı oluşturun, veritabanı adresini (`libsql://...`) ve token'ı alın.
2. Projeyi GitHub'a yükleyin ve Vercel'de "Import Project" ile içeri alın.
3. Vercel → Settings → Environment Variables bölümüne şunları ekleyin:
   - `TURSO_DATABASE_URL`, `TURSO_AUTH_TOKEN`
   - `ADMIN_PASSWORD` (güçlü bir şifre)
   - `SESSION_SECRET` (en az 32 karakterlik rastgele metin)
4. Deploy edin. Tablolar ilk istekte otomatik oluşturulur.

### İleride
- SMTP ile e-posta doğrulama kodu: `basvurular` tablosunda `eposta_dogrulandi` alanı hazır.

---

## English

### About
A registration website for prize-based mock exams. Visitors see the exam, prizes and schedule on the home page and apply in three steps. The institution manages and exports applications from an admin panel.

### Pages
- `/` – home page with countdown, prizes, exam schedule, benefits and testimonials
- `/kayit` – three-step application form (student, parent, exam and consents)
- `/kvkk`, `/acik-riza`, `/kullanici-sozlesmesi` – legal texts (drafts)
- `/admin` – admin panel: applications, PDF/Excel export, exams, prizes, institution name and logo

### Tech stack
Next.js 16 (App Router), React 19, TypeScript, Tailwind CSS 4, Motion, Turso/libSQL (SQLite), jsPDF and SheetJS.

### Database
`local.db` locally and Turso in production. Tables (`sinavlar` exams, `oduller` prizes, `basvurular` applications, `ayarlar` settings) are created and seeded automatically on the first request.

> ⚠️ **Important:** The Next.js version used in this project (16.4.3) has a known security vulnerability, and `npm run build` does not run with it. We recommend upgrading Next.js to the latest version before using the project:
> ```bash
> npm install next@latest eslint-config-next@latest
> ```

### Getting started
```bash
npm install
cp .env.example .env.local   # set your own password and secret
npm run dev
```
Open http://localhost:3000. The admin password is `ADMIN_PASSWORD` in `.env.local`.

### Customizing
- Set the institution name and logo in Admin → institution settings.
- Edit `src/lib/site.ts` for names, legal title and contact details.
- Replace sample testimonials in `src/components/home/Testimonials.tsx`.
- Have the legal texts reviewed and fill in the bracketed fields.

### Deploying (Vercel + Turso)
Create a Turso database, import the repository into Vercel and set `TURSO_DATABASE_URL`, `TURSO_AUTH_TOKEN`, `ADMIN_PASSWORD` and `SESSION_SECRET` as environment variables.

---

**Geliştirici / Developer:** Mert Can Tırık

Tüm hakları saklıdır. Bu depo portföy amacıyla paylaşılmıştır. / All rights reserved. Shared for portfolio purposes.
