"use client";

import { useSettings } from "./SettingsProvider";

// Kurum logosu ve adı admin panelinden değiştirilebilir; logo yoksa varsayılan kupa ikonu gösterilir
export function Logo({ light = false }: { light?: boolean }) {
  const { name, logoUrl } = useSettings();
  return (
    <span className="flex items-center gap-2">
      {logoUrl ? (
        // eslint-disable-next-line @next/next/no-img-element -- veritabanından gelen küçük logo
        <img src={logoUrl} alt="" className="size-9 shrink-0 rounded-xl object-contain" />
      ) : (
        <svg viewBox="0 0 40 40" className="size-9 shrink-0" aria-hidden="true">
          <rect width="40" height="40" rx="12" fill="#7c3aed" />
          <path d="M13 11h14v5a7 7 0 0 1-14 0v-5Z" fill="#fbbf24" />
          <path d="M13 13H9.5a3.5 3.5 0 0 0 3.8 4.2M27 13h3.5a3.5 3.5 0 0 1-3.8 4.2" stroke="#fbbf24" strokeWidth="2" fill="none" />
          <path d="M18 23h4v4h-4zM14 28h12v3H14z" fill="#fbbf24" />
          <path d="m20 13.2.9 1.9 2 .3-1.5 1.4.4 2-1.8-1-1.8 1 .4-2-1.5-1.4 2-.3z" fill="#7c3aed" />
        </svg>
      )}
      <span className={`font-display text-xl font-semibold leading-none ${light ? "text-white" : "text-text"}`}>{name}</span>
    </span>
  );
}
