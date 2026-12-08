import type { Metadata } from "next";
import Link from "next/link";
import { LegalPage, Taslak } from "@/components/LegalPage";
import { site } from "@/lib/site";

export const metadata: Metadata = { title: "Kullanıcı Sözleşmesi" };

export default function SozlesmePage() {
  return (
    <LegalPage title="Kullanıcı Sözleşmesi">
      <Taslak />

      <h2>1. Taraflar ve konu</h2>
      <p>
        Bu sözleşme, {site.legalName} (&quot;Kurum&quot;) ile internet sitesi üzerinden {site.examName}na başvuru yapan veli / yasal temsilci
        (&quot;Başvuran&quot;) arasında, başvurunun ve sınava katılımın koşullarını düzenler. Başvuru formundaki onay kutusunun işaretlenmesiyle bu
        sözleşme kurulmuş sayılır.
      </p>

      <h2>2. Başvuru ve bilgilerin doğruluğu</h2>
      <ul>
        <li>Başvuru, öğrencinin velisi veya yasal temsilcisi tarafından yapılır. Başvuran bu sıfata sahip olduğunu beyan eder.</li>
        <li>
          Başvuran; öğrenci ve veliye ait <strong>T.C. kimlik numarası</strong>, kimlik, iletişim, adres ve okul bilgilerini doğru, güncel ve eksiksiz
          verdiğini kabul eder. Yanlış veya başkasına ait bilgi verilmesinden doğan tüm sorumluluk Başvurana aittir.
        </li>
        <li>Aynı öğrenci aynı sınava yalnızca bir kez başvurabilir. Mükerrer veya hatalı başvurular Kurum tarafından iptal edilebilir.</li>
        <li>Başvuru sırasında verilen tüm onaylar, tarih ve saat bilgisiyle kayıt altına alınır.</li>
      </ul>

      <h2>3. Kişisel veriler</h2>
      <p>
        Başvuru sırasında paylaşılan kişisel veriler (T.C. kimlik numarası dahil) <Link href="/kvkk" className="font-bold text-brand underline">KVKK Aydınlatma Metni</Link>{" "}
        ve <Link href="/acik-riza" className="font-bold text-brand underline">Açık Rıza Metni</Link> kapsamında işlenir ve saklanır. Başvuran bu metinleri
        okuduğunu ve anladığını kabul eder.
      </p>

      <h2>4. Sınav ve oturumlar</h2>
      <ul>
        <li>Sınav, başvuru sırasında seçilen tarih ve oturumda yapılır. Öğrencinin sınava geçerli bir kimlik belgesiyle gelmesi gerekir.</li>
        <li>
          Kurum; zorunlu hallerde (doğal afet, salgın, resmi tatil, yeterli katılım sağlanamaması vb.) sınav tarihini, saatini veya yerini değiştirme
          ya da sınavı iptal etme hakkını saklı tutar. Değişiklikler Başvurana telefon veya e-posta ile bildirilir.
        </li>
        <li>Sınav kurallarına uymayan, kopya çeken veya sınav düzenini bozan öğrencinin sınavı geçersiz sayılabilir ve ödül hakkı düşer.</li>
      </ul>

      <h2>5. Ödüller</h2>
      <ul>
        <li>Derece ve katılım ödülleri internet sitesinde ilan edilir. Kurum, ödülleri eşdeğer ürünlerle değiştirme hakkını saklı tutar.</li>
        <li>Ödüller, detaylı sınav analiz karnesi ile birlikte <strong>veliye</strong> teslim edilir.</li>
        <li>Ödüller nakde çevrilemez, devredilemez. Dereceye ilişkin sıralama Kurumun değerlendirmesine göre kesinleşir.</li>
        <li>İlan edilen teslim süresi içinde teslim alınmayan ödüllerin hakkı düşebilir.</li>
      </ul>

      <h2>6. Ücret</h2>
      <p>[Sınav ücretsizdir. / Sınav ücreti ... TL&apos;dir ve iade koşulları ...] (Kurum tarafından doldurulacaktır.)</p>

      <h2>7. Sorumluluğun sınırlandırılması</h2>
      <p>
        Kurum; Başvuranın verdiği yanlış bilgilerden, iletişim bilgilerinin hatalı olması nedeniyle ulaşılamamasından ve Kurumun kontrolü dışındaki
        teknik aksaklıklardan sorumlu tutulamaz.
      </p>

      <h2>8. Fikri mülkiyet</h2>
      <p>Sınav soruları, analiz karneleri ve sitedeki tüm içerikler Kuruma aittir; izinsiz çoğaltılamaz ve paylaşılamaz.</p>

      <h2>9. Değişiklikler ve yürürlük</h2>
      <p>
        Kurum bu sözleşmeyi güncelleyebilir. Güncel metin sitede yayımlandığı tarihte yürürlüğe girer; mevcut başvurulara başvuru tarihindeki sürüm
        uygulanır. Uyuşmazlıklarda Türkiye Cumhuriyeti hukuku uygulanır ve [ilgili il] mahkemeleri ile icra daireleri yetkilidir.
      </p>

      <h2>10. İletişim</h2>
      <p>
        {site.legalName} • {site.address} • {site.email} • {site.phone}
      </p>
    </LegalPage>
  );
}
