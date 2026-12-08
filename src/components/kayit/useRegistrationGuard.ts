"use client";

import { useCallback, useEffect, useRef, useState } from "react";

export const IDLE_MS = 60_000;
const WARN_MS = 15_000;
const ACTIVITY_EVENTS = ["pointerdown", "pointermove", "keydown", "scroll", "touchstart", "input"] as const;

// Belge başına bir kez kontrol edilir; ana sayfaya döndükten sonra
// site içinden tekrar kayıt sayfasına gelinince yeniden yönlendirmemek için.
let initialLoadChecked = false;

/**
 * Kayıt sayfası güvenliği:
 * - Sayfa tarayıcıda doğrudan açılırsa (F5, adres çubuğu, tarayıcıyı kapatıp açma) ana sayfaya döner.
 * - Geri/ileri önbelleğinden geri gelinirse ana sayfaya döner.
 * - 1 dakika hareketsiz kalınırsa form temizlenip ana sayfaya dönülür; son 15 saniyede uyarı gösterilir.
 */
export function useRegistrationGuard() {
  const [secondsLeft, setSecondsLeft] = useState<number | null>(null);
  const lastActivity = useRef(0);

  useEffect(() => {
    if (!initialLoadChecked) {
      initialLoadChecked = true;
      const nav = performance.getEntriesByType("navigation")[0] as PerformanceNavigationTiming | undefined;
      if (nav && new URL(nav.name).pathname === window.location.pathname) {
        window.location.replace("/");
        return;
      }
    }
    const onPageShow = (e: PageTransitionEvent) => {
      if (e.persisted) window.location.replace("/");
    };
    window.addEventListener("pageshow", onPageShow);
    return () => window.removeEventListener("pageshow", onPageShow);
  }, []);

  const resetIdle = useCallback(() => {
    lastActivity.current = Date.now();
    setSecondsLeft(null);
  }, []);

  useEffect(() => {
    lastActivity.current = Date.now();
    const onActivity = () => {
      lastActivity.current = Date.now();
    };
    ACTIVITY_EVENTS.forEach((ev) => window.addEventListener(ev, onActivity, { passive: true }));

    const id = setInterval(() => {
      const left = IDLE_MS - (Date.now() - lastActivity.current);
      if (left <= 0) {
        clearInterval(id);
        // Tam sayfa yönlendirme: formdaki kişisel veriler bellekte kalmasın
        window.location.replace("/");
      } else {
        setSecondsLeft(left <= WARN_MS ? Math.ceil(left / 1000) : null);
      }
    }, 500);

    return () => {
      clearInterval(id);
      ACTIVITY_EVENTS.forEach((ev) => window.removeEventListener(ev, onActivity));
    };
  }, []);

  return { secondsLeft, resetIdle };
}
