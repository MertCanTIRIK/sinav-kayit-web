"use client";

import Link from "next/link";
import { Logo } from "./Logo";
import { site } from "@/lib/site";
import { useSettings } from "./SettingsProvider";

export function Footer() {
  const { name } = useSettings();
  return (
    <footer className="mt-auto border-t border-line bg-surface">
      <div className="mx-auto grid max-w-6xl gap-8 px-4 py-10 sm:grid-cols-3">
        <div className="space-y-3">
          <Logo />
          <p className="text-sm text-muted">{site.tagline}</p>
        </div>
        <div>
          <h3 className="mb-3 font-display text-lg font-semibold">Bağlantılar</h3>
          <ul className="space-y-2 text-sm text-muted">
            <li><Link className="hover:text-brand" href="/kayit">Sınava başvur</Link></li>
            <li><Link className="hover:text-brand" href="/kvkk">KVKK Aydınlatma Metni</Link></li>
            <li><Link className="hover:text-brand" href="/acik-riza">Açık Rıza Metni</Link></li>
            <li><Link className="hover:text-brand" href="/kullanici-sozlesmesi">Kullanıcı Sözleşmesi</Link></li>
          </ul>
        </div>
        <div>
          <h3 className="mb-3 font-display text-lg font-semibold">İletişim</h3>
          <ul className="space-y-2 text-sm text-muted">
            <li>{site.address}</li>
            <li>{site.phone}</li>
            <li>{site.email}</li>
          </ul>
        </div>
      </div>
      <p className="border-t border-line py-4 text-center text-xs text-muted">
        © {name}. Tüm hakları saklıdır.
      </p>
    </footer>
  );
}
