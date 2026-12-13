import type { Metadata } from "next";
import Link from "next/link";
import { LegalPage, Taslak } from "@/components/LegalPage";
import { site } from "@/lib/site";

export const metadata: Metadata = { title: "Açık Rıza Metni" };

export default function AcikRizaPage() {
  return (
    <LegalPage title="Açık Rıza Metni">
      <Taslak />
      <p>
        {site.legalName} tarafından hazırlanan{" "}
        <Link href="/kvkk" className="font-bold text-brand underline">KVKK Aydınlatma Metni</Link>&apos;ni okudum ve anladım. Bu kapsamda, öğrencinin
        velisi / yasal temsilcisi sıfatıyla, kendi adıma ve velisi bulunduğum öğrenci adına;
      </p>
      <ul>
        <li>
          Ad, soyad, <strong>T.C. kimlik numarası</strong>, doğum tarihi, cep telefonu, e-posta, açık adres, okul ve sınıf bilgilerinin {site.examName}{" "}
          başvurusunun alınması, sınavın düzenlenmesi, sonuç ve analizlerin bildirilmesi ile ödüllerin teslimi amaçlarıyla işlenmesine,
        </li>
        <li>Bu verilerin, aydınlatma metninde belirtilen saklama süresi boyunca elektronik ortamda saklanmasına,</li>
        <li>
          Bu verilerin, sitenin barındırıldığı ve verilerin saklandığı <strong>Türkiye dışında bulunan</strong> bulut hizmet sağlayıcılarının sunucularına
          aktarılmasına ve orada saklanmasına,
        </li>
        <li>Sınav, sonuç, ödül ve etüt hizmetleri hakkında telefon, SMS ve e-posta yoluyla benimle iletişime geçilmesine</li>
      </ul>
      <p>
        <strong>özgür irademle, bilgilendirilmiş olarak açık rıza veriyorum.</strong>
      </p>
      <p>
        Açık rızamı dilediğim zaman {site.email} adresine bildirerek geri alabileceğimi biliyorum. Rızanın geri alınması, geri alma tarihine kadar
        yapılan işlemleri etkilemez; ancak sınav başvurusunun yürütülmesi için zorunlu verilerin işlenememesi halinde başvurunun iptal edilebileceğini
        kabul ediyorum.
      </p>
      <p>
        Başvuru formundaki ilgili kutucuğu işaretleyerek verdiğim onay, tarih ve saat bilgisiyle birlikte kayıt altına alınır ve bu metni kabul ettiğimin
        delili niteliğindedir.
      </p>
    </LegalPage>
  );
}
