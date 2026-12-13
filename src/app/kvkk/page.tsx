import type { Metadata } from "next";
import { LegalPage, Taslak } from "@/components/LegalPage";
import { site } from "@/lib/site";
import { getSettings } from "@/lib/settings";

export const metadata: Metadata = { title: "KVKK Aydınlatma Metni" };

export default async function KvkkPage() {
  const { name } = await getSettings();
  return (
    <LegalPage title="KVKK Aydınlatma Metni">
      <Taslak />
      <p>
        {site.legalName} (&quot;{name}&quot; veya &quot;Kurum&quot;) olarak, 6698 sayılı Kişisel Verilerin Korunması Kanunu (&quot;KVKK&quot;)
        kapsamında <strong>veri sorumlusu</strong> sıfatıyla, {site.examName} başvurusu sırasında paylaştığınız kişisel verilerin hangi amaçla
        işlendiği, kimlere aktarıldığı, toplanma yöntemi, hukuki sebebi ve haklarınız konusunda sizi bilgilendirmek isteriz.
      </p>

      <h2>1. Veri sorumlusu</h2>
      <ul>
        <li>Unvan: {site.legalName}</li>
        <li>Adres: {site.address}</li>
        <li>E-posta: {site.email}</li>
        <li>Telefon: {site.phone}</li>
        <li>MERSİS / Vergi No: {site.mersis}</li>
      </ul>

      <h2>2. İşlenen kişisel veriler</h2>
      <p>Başvuru formu aracılığıyla <strong>öğrenciye ve veliye ait</strong> aşağıdaki veriler toplanmaktadır:</p>
      <ul>
        <li><strong>Kimlik bilgileri:</strong> ad, soyad, <strong>T.C. kimlik numarası</strong>, doğum tarihi</li>
        <li><strong>İletişim bilgileri:</strong> cep telefonu numarası, e-posta adresi, açık adres</li>
        <li><strong>Eğitim bilgileri:</strong> öğrencinin okulu ve sınıf seviyesi</li>
        <li><strong>Sınav bilgileri:</strong> seçilen sınav tarihi ve oturumu, sınav sonuçları ve sıralama</li>
        <li><strong>İşlem güvenliği bilgileri:</strong> başvuru ve onay tarih/saat kayıtları</li>
      </ul>
      <p>Başvuru formunda özel nitelikli kişisel veri (sağlık, din, biyometrik veri vb.) talep edilmemektedir.</p>

      <h2>3. Kişisel verilerin işlenme amaçları</h2>
      <ul>
        <li>Sınav başvurusunun alınması, kimlik doğrulaması ve mükerrer başvuruların önlenmesi</li>
        <li>Sınav giriş bilgilerinin, hatırlatmaların ve sınav sonuçlarının bildirilmesi</li>
        <li>Sınav sonuçlarının değerlendirilmesi, sıralamanın ve detaylı analiz karnesinin hazırlanması</li>
        <li>Derece ve katılım ödüllerinin belirlenmesi ve veliye teslim edilmesi</li>
        <li>Etüt desteği gibi sınavla bağlantılı hizmetlerin sunulması</li>
        <li>Yasal yükümlülüklerin yerine getirilmesi ve olası uyuşmazlıklarda delil olarak kullanılması</li>
      </ul>

      <h2>4. Hukuki sebepler</h2>
      <p>Kişisel verileriniz KVKK&apos;nın 5. maddesinde yer alan aşağıdaki hukuki sebeplere dayanılarak işlenmektedir:</p>
      <ul>
        <li>Başvurunuzla kurulan hizmet ilişkisinin kurulması ve ifası için gerekli olması (m.5/2-c)</li>
        <li>Kurumun hukuki yükümlülüğünü yerine getirebilmesi için zorunlu olması (m.5/2-ç)</li>
        <li>Bir hakkın tesisi, kullanılması veya korunması için zorunlu olması (m.5/2-e)</li>
        <li>Temel hak ve özgürlüklerinize zarar vermemek kaydıyla Kurumun meşru menfaati (m.5/2-f)</li>
        <li>Yukarıdakilerin kapsamı dışında kalan işlemler ve Türkiye dışına aktarım için <strong>açık rızanız</strong> (m.5/1, m.9)</li>
      </ul>

      <h2>5. Toplanma yöntemi</h2>
      <p>Kişisel verileriniz, internet sitemizdeki başvuru formunu doldurmanız yoluyla elektronik ortamda, otomatik yollarla toplanmaktadır.</p>

      <h2>6. Aktarım</h2>
      <p>Kişisel verileriniz yukarıdaki amaçlarla sınırlı olarak;</p>
      <ul>
        <li>Yetkili kamu kurum ve kuruluşlarına, talep halinde ve mevzuatın izin verdiği ölçüde,</li>
        <li>Ödül teslimi için kargo/lojistik firmalarına (yalnızca ad, soyad, telefon ve adres),</li>
        <li>Sitenin barındırıldığı ve verilerin saklandığı bulut hizmet sağlayıcılarına (ör. Vercel Inc., Turso / ChiselStrike Inc.)</li>
      </ul>
      <p>
        aktarılabilecektir. Bu hizmet sağlayıcıların sunucuları <strong>Türkiye dışında</strong> bulunabileceğinden, Türkiye dışına aktarım KVKK&apos;nın
        9. maddesi uyarınca açık rızanıza dayanılarak gerçekleştirilmektedir. Verileriniz reklam veya pazarlama amacıyla üçüncü kişilere satılmaz ve
        paylaşılmaz.
      </p>

      <h2>7. Saklama süresi</h2>
      <p>
        Kişisel verileriniz, ilgili sınavın sonuçlanmasından ve ödüllerin tesliminden itibaren <strong>[2 (iki) yıl]</strong> süreyle, mevzuatta daha
        uzun bir süre öngörülmüşse o süre boyunca saklanır. Sürenin sonunda verileriniz silinir, yok edilir veya anonim hale getirilir.
      </p>

      <h2>8. KVKK 11. madde kapsamındaki haklarınız</h2>
      <ul>
        <li>Kişisel verilerinizin işlenip işlenmediğini öğrenme ve işlenmişse buna ilişkin bilgi talep etme,</li>
        <li>İşlenme amacını ve amacına uygun kullanılıp kullanılmadığını öğrenme,</li>
        <li>Türkiye&apos;de veya Türkiye dışında aktarıldığı üçüncü kişileri bilme,</li>
        <li>Eksik veya yanlış işlenmişse düzeltilmesini isteme,</li>
        <li>KVKK&apos;nın 7. maddesindeki şartlar çerçevesinde silinmesini veya yok edilmesini isteme,</li>
        <li>Düzeltme ve silme işlemlerinin, verilerin aktarıldığı üçüncü kişilere bildirilmesini isteme,</li>
        <li>Otomatik sistemlerle analiz edilmesi sonucunda aleyhinize bir sonuç çıkmasına itiraz etme,</li>
        <li>Kanuna aykırı işleme sebebiyle zarara uğramanız halinde zararın giderilmesini talep etme.</li>
      </ul>
      <p>
        Bu haklarınızı kullanmak için taleplerinizi kimliğinizi doğrulayan bilgilerle birlikte {site.email} adresine e-posta ile veya {site.address}{" "}
        adresine yazılı olarak iletebilirsiniz. Talepleriniz en geç <strong>30 gün</strong> içinde ücretsiz olarak sonuçlandırılır.
      </p>

      <h2>9. Reşit olmayanlar</h2>
      <p>
        Başvurular 18 yaşından küçük öğrenciler adına <strong>veli veya yasal temsilci</strong> tarafından yapılır. Öğrenciye ait verilerin
        işlenmesine ilişkin bilgilendirme ve onaylar veli/yasal temsilci tarafından verilir.
      </p>
    </LegalPage>
  );
}
