// Admin API çağrıları: oturum düşerse giriş sayfasına yönlendirir
export async function api<T = unknown>(url: string, init?: RequestInit): Promise<T> {
  const res = await fetch(url, {
    ...init,
    headers: { "Content-Type": "application/json", ...init?.headers },
  });
  if (res.status === 401) {
    // React dışında olduğumuz için tam sayfa yönlendirme
    window.location.replace("/admin/giris");
    throw new Error("Oturum gerekli");
  }
  const data = await res.json().catch(() => ({}));
  if (!res.ok) throw new Error(data.hata ?? "İşlem başarısız");
  return data as T;
}

export type Basvuru = {
  id: number;
  olusturma: string;
  ogr_ad: string; ogr_soyad: string; ogr_tc: string; ogr_dogum: string; ogr_tel: string; ogr_eposta: string; ogr_adres: string;
  sinif: string; okul: string;
  veli_ad: string; veli_soyad: string; veli_tc: string; veli_dogum: string; veli_tel: string; veli_eposta: string; veli_adres: string;
  sinav_id: number; oturum: string; sinav_baslik: string | null; sinav_tarih: string | null;
  kvkk_onay: string; riza_onay: string; sozlesme_onay: string; veli_onay: string; metin_surumu: string;
  eposta_dogrulandi: number;
};
