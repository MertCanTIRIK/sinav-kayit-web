# Ödüllü Deneme Sınavı – Kayıt Sitesi

[Türkçe](#türkçe) | [English](#english)

![Next.js](https://img.shields.io/badge/Next.js-16-000000?logo=nextdotjs&logoColor=white)
![React](https://img.shields.io/badge/React-19-61DAFB?logo=react&logoColor=black)
![TypeScript](https://img.shields.io/badge/TypeScript-3178C6?logo=typescript&logoColor=white)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-4-06B6D4?logo=tailwindcss&logoColor=white)
![Turso](https://img.shields.io/badge/Turso_(SQLite)-4FF8D2?logo=turso&logoColor=black)

![Kısa tanıtım videosu / Short demo](docs/ekran-goruntuleri/tanitim.gif)

| | |
|---|---|
| ![Ana sayfa](docs/ekran-goruntuleri/01-ana-sayfa.png) Ana sayfa / Home | ![Kayıt formu](docs/ekran-goruntuleri/02-kayit-formu.png) Başvuru formu / Application form |
| ![Başvuru alındı](docs/ekran-goruntuleri/05-basvuru-alindi.png) Başvuru alındı / Application received | ![Yönetim paneli](docs/ekran-goruntuleri/03-yonetim-paneli.png) Yönetim paneli / Admin panel |
| ![Sınav tarihleri](docs/ekran-goruntuleri/06-sinav-tarihleri.png) Sınav tarihleri / Exam dates | <img src="docs/ekran-goruntuleri/04-mobil.png" alt="Telefon görünümü / Phone view" width="200"> Telefon görünümü / Phone view |

<sub>Kurum adı ve başvurular uydurma örneklerdir. / The institution name and applications are fictional examples.</sub>

---

## Türkçe

### Bu proje ne işe yarar?
Bir kurumun ödüllü deneme sınavı düzenlerken öğrenci başvurularını internetten toplaması için hazırlanmış bir web sitesidir. Veliler telefonla aramak ya da kâğıt form doldurmak yerine siteden birkaç dakikada başvurur. Kurum bütün başvuruları tek bir yönetim panelinde görür.

### Nasıl kullanılır?
**Başvuru yapan kişi:**
1. Ana sayfada sınava kalan süreyi, ödülleri ve sınav tarihlerini görür.
2. **Hemen Başvur** düğmesine basar.
3. Üç adımı doldurur: öğrenci bilgileri, veli bilgileri, sınav seçimi ve onaylar.
4. Başvuru numarasını ekranda görür.

**Kurum yetkilisi:**
1. `/admin` adresinden şifreyle giriş yapar.
2. Başvuruları listeler, arar, detayına bakar, **PDF** veya **Excel** olarak indirir.
3. Sınav tarihlerini, ödülleri, kurum adını ve logosunu kod bilmeden değiştirir.

### Sayfalar
| Adres | İçerik |
|---|---|
| `/` | Ana sayfa: geri sayım, ödüller, sınav takvimi, avantajlar, yorumlar |
| `/kayit` | Üç adımlı başvuru formu |
| `/kvkk`, `/acik-riza`, `/kullanici-sozlesmesi` | Hukuki metinler (**örnektir**, kullanmadan önce bir avukata gösterin) |
| `/admin` | Yönetim paneli |

### Özellikler
- Telefona tam uyumlu tasarım, açık ve koyu tema, animasyonlar
- Hatalı bilgileri anında gösteren form. TC kimlik numarasının geçerliliği de kontrol edilir.
- Ortak bilgisayarlarda güvenlik: 1 dakika hareketsiz kalınırsa form temizlenir.
- Başvuruları PDF ve Excel olarak indirme
- Yönetim paneli şifreyle ve imzalı oturum çereziyle korunur.

### Kullanılan teknolojiler
| Teknoloji | Ne için kullanıldı? |
|---|---|
| **Next.js 16** ve **React 19** | Sitenin sayfaları ve sunucu tarafı |
| **TypeScript** | Kodlama dili |
| **Tailwind CSS 4** | Tasarım |
| **Motion**, **lucide-react**, **next-themes** | Animasyon, simgeler, koyu tema |
| **Turso / libSQL** (SQLite) | Veritabanı |
| **jsPDF** ve **SheetJS** | PDF ve Excel dosyası oluşturma |

### Veritabanı
Kendi bilgisayarınızda denerken bilgiler proje klasöründeki `local.db` dosyasında durur, ayrıca bir şey kurmanız gerekmez. Siteyi internette yayınladığınızda aynı yapıyı bulutta tutan **Turso** kullanılır. Tablolar ilk açılışta kendiliğinden oluşur ve örnek verilerle dolar.

| Tablo | İçinde ne var? |
|---|---|
| `sinavlar` | Sınav adı, tarihi, oturum saatleri, yeri, aktif olup olmadığı |
| `oduller` | Derece ve katılım ödülleri |
| `basvurular` | Öğrenci, veli ve sınav bilgileri, verilen onaylar |
| `ayarlar` | Kurum adı ve logo gibi ayarlar |

### Kurulum
> ⚠️ **Önemli:** Projede kullanılan Next.js sürümünde (16.4.3) bilinen bir güvenlik açığı bulunmaktadır ve bu sürümle `npm run build` çalışmaz. Projeyi kullanmadan önce Next.js'i güncel sürüme yükseltmenizi öneririz:
> ```bash
> npm install next@latest eslint-config-next@latest
> ```

**1. Projeyi indirin.** İki yoldan biri yeterlidir:

- **Kolay yol:** Bu sayfanın üstündeki yeşil **Code** düğmesine basın, **Download ZIP** seçin ve inen dosyayı klasöre çıkarın.
- **Git ile:**
  ```bash
  git clone https://github.com/MertCanTIRIK/sinav-kayit-web.git
  cd sinav-kayit-web
  ```

**2. [Node.js](https://nodejs.org/) kurun** (20.9 veya üstü).

**3. Paketleri kurun:**
```bash
npm install
```

**4. Ayar dosyasını oluşturun.** `.env.example` dosyasını `.env.local` adıyla kopyalayın:
```bash
cp .env.example .env.local
```
Windows komut satırında `cp` yerine `copy` yazın. Sonra `.env.local` dosyasını açıp şunları değiştirin:

| Ayar | Anlamı |
|---|---|
| `ADMIN_PASSWORD` | Yönetim paneline giriş şifresi |
| `SESSION_SECRET` | En az 32 karakterlik rastgele bir metin |
| `TURSO_DATABASE_URL` | Kendi bilgisayarınızda `file:local.db` olarak kalabilir |
| `TURSO_AUTH_TOKEN` | Kendi bilgisayarınızda boş kalabilir |

**5. Siteyi başlatın:**
```bash
npm run dev
```

**6. Kontrol edin.** Tarayıcıda http://localhost:3000 adresini, yönetim paneli için http://localhost:3000/admin adresini açın.

### Sık karşılaşılan sorunlar
| Sorun | Çözüm |
|---|---|
| Panel şifreyi kabul etmiyor | `.env.local` dosyasındaki `ADMIN_PASSWORD` değerini kontrol edin ve sunucuyu yeniden başlatın. |
| "Başvuru kaydedilemedi" | Sunucu açıkken `local.db` silinmiş olabilir. Sunucuyu durdurup yeniden başlatın. |
| Örnek verilere dönmek istiyorum | Sunucuyu durdurun, `local.db` dosyasını silin, yeniden başlatın. |

### İnternette yayınlama (Vercel + Turso)
1. [Turso](https://turso.tech/)'da ücretsiz hesap açıp bir veritabanı oluşturun, adresini (`libsql://...`) ve token'ını (erişim anahtarı) alın.
2. Projeyi kendi GitHub hesabınıza yükleyin ve [Vercel](https://vercel.com/)'de **Import Project** ile seçin.
3. Vercel'de **Settings → Environment Variables** bölümüne `TURSO_DATABASE_URL`, `TURSO_AUTH_TOKEN`, `ADMIN_PASSWORD` ve `SESSION_SECRET` değerlerini ekleyin.
4. **Deploy** düğmesine basın.

### Kendinize uyarlama
- **Kurum adı ve logo:** Yönetim paneli → **Kurum ayarları**
- **Slogan, adres, e-posta, telefon:** `src/lib/site.ts`
- **Yorumlar:** `src/components/home/Testimonials.tsx`. Örnek yorumları gerçek ve izinli yorumlarla değiştirin.
- **Hukuki metinler:** Köşeli parantezli yerleri doldurun ve bir avukata kontrol ettirin.
- **Renkler ve yazı tipleri:** `src/app/globals.css` ve `src/app/layout.tsx`

---

## English

### What does this project do?
It is a website that lets an institution collect student applications online for a mock exam with prizes. Instead of calling or filling in paper forms, parents apply on the site in a few minutes. The institution sees every application in a single admin panel.

### How do you use it?
**The applicant:**
1. Sees the countdown, prizes and exam dates on the home page.
2. Presses **Hemen Başvur** (Apply now).
3. Completes three steps: student details, parent details, exam choice and consents.
4. Sees the application number on screen.

**The institution:**
1. Logs in at `/admin` with a password.
2. Lists, searches and opens applications and downloads them as **PDF** or **Excel**.
3. Changes exam dates, prizes, the institution name and the logo without touching the code.

### Pages
| Address | Contents |
|---|---|
| `/` | Home: countdown, prizes, exam schedule, benefits, testimonials |
| `/kayit` | Three-step application form |
| `/kvkk`, `/acik-riza`, `/kullanici-sozlesmesi` | Legal texts (**samples**, have them reviewed by a lawyer before use) |
| `/admin` | Admin panel |

### Features
- Fully responsive design, light and dark theme, animations
- A form that shows mistakes right away and also checks the national ID number
- Safe on shared computers: the form is cleared after 1 minute without activity
- Applications can be downloaded as PDF and Excel
- The admin panel is protected by a password and a signed session cookie

The interface is in Turkish.

### Tech stack
| Technology | Used for |
|---|---|
| **Next.js 16** and **React 19** | Pages and server side |
| **TypeScript** | Programming language |
| **Tailwind CSS 4** | Design |
| **Motion**, **lucide-react**, **next-themes** | Animations, icons, dark theme |
| **Turso / libSQL** (SQLite) | Database |
| **jsPDF** and **SheetJS** | Creating PDF and Excel files |

### Database
On your own computer the data is kept in the `local.db` file in the project folder, so there is nothing extra to install. When the site is published, **Turso** keeps the same structure in the cloud. Tables are created and filled with sample data on the first request.

| Table | Contents |
|---|---|
| `sinavlar` (exams) | Name, date, sessions, place, active flag |
| `oduller` (prizes) | Ranking and participation prizes |
| `basvurular` (applications) | Student, parent and exam details, given consents |
| `ayarlar` (settings) | Institution name, logo and similar settings |

### Installation
> ⚠️ **Important:** The Next.js version used in this project (16.4.3) has a known security vulnerability, and `npm run build` does not run with it. We recommend upgrading Next.js to the latest version before using the project:
> ```bash
> npm install next@latest eslint-config-next@latest
> ```

**1. Download the project.** Either way works:

- **Easy way:** press the green **Code** button at the top of this page, choose **Download ZIP** and extract the file.
- **With Git:**
  ```bash
  git clone https://github.com/MertCanTIRIK/sinav-kayit-web.git
  cd sinav-kayit-web
  ```

**2. Install [Node.js](https://nodejs.org/)** (20.9 or newer).

**3. Install the packages:**
```bash
npm install
```

**4. Create the settings file** by copying `.env.example` to `.env.local`:
```bash
cp .env.example .env.local
```
In the Windows command prompt use `copy` instead of `cp`. Then open `.env.local` and change these:

| Setting | Meaning |
|---|---|
| `ADMIN_PASSWORD` | Password for the admin panel |
| `SESSION_SECRET` | A random text of at least 32 characters |
| `TURSO_DATABASE_URL` | Can stay `file:local.db` on your own computer |
| `TURSO_AUTH_TOKEN` | Can stay empty on your own computer |

**5. Start the site:**
```bash
npm run dev
```

**6. Check it.** Open http://localhost:3000 in your browser, and http://localhost:3000/admin for the admin panel.

### Common problems
| Problem | Solution |
|---|---|
| The panel does not accept the password | Check `ADMIN_PASSWORD` in `.env.local` and restart the server. |
| "Başvuru kaydedilemedi" (application could not be saved) | `local.db` may have been deleted while the server was running. Stop and restart the server. |
| I want the sample data back | Stop the server, delete `local.db` and start again. |

### Publishing (Vercel + Turso)
1. Create a free database on [Turso](https://turso.tech/) and copy its address (`libsql://...`) and token.
2. Upload the project to your own GitHub account and choose it with **Import Project** on [Vercel](https://vercel.com/).
3. Add `TURSO_DATABASE_URL`, `TURSO_AUTH_TOKEN`, `ADMIN_PASSWORD` and `SESSION_SECRET` under **Settings → Environment Variables**.
4. Press **Deploy**.

### Customizing
- **Institution name and logo:** admin panel → **Kurum ayarları** (Institution settings)
- **Slogan, address, email, phone:** `src/lib/site.ts`
- **Testimonials:** `src/components/home/Testimonials.tsx`. Replace the samples with real ones you have permission to use.
- **Legal texts:** fill in the bracketed fields and have them reviewed by a lawyer.
- **Colors and fonts:** `src/app/globals.css` and `src/app/layout.tsx`

---

**Geliştirici / Developer:** Mert Can Tırık

Tüm hakları saklıdır. Bu depo portföy amacıyla paylaşılmıştır. / All rights reserved. Shared for portfolio purposes.
