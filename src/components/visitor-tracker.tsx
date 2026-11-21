"use client";

import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";

type Consent = "unknown" | "yes" | "no";
const OPEN_PRIVACY_EVENT = "ayt:open-privacy-preferences";

function getOrCreateId(key: string, storage: Storage) {
  let value = storage.getItem(key);
  if (!value) {
    value = typeof crypto !== "undefined" && "randomUUID" in crypto
      ? crypto.randomUUID()
      : "xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx".replace(/[xy]/g, (char) => {
          const random = Math.random() * 16 | 0;
          return (char === "x" ? random : (random & 0x3 | 0x8)).toString(16);
        });
    storage.setItem(key, value);
  }
  return value;
}

export function VisitorTracker() {
  const pathname = usePathname();
  const [consent, setConsent] = useState<Consent>("unknown");
  const [ready, setReady] = useState(false);
  const [preferencesOpen, setPreferencesOpen] = useState(false);

  useEffect(() => {
    const saved = window.localStorage.getItem("ayt-analytics-consent");
    const nextConsent: Consent = saved === "yes" ? "yes" : saved === "no" ? "no" : "unknown";
    setConsent(nextConsent);
    setPreferencesOpen(nextConsent === "unknown");
    setReady(true);
  }, []);

  useEffect(() => {
    const openPreferences = () => setPreferencesOpen(true);
    window.addEventListener(OPEN_PRIVACY_EVENT, openPreferences);
    return () => window.removeEventListener(OPEN_PRIVACY_EVENT, openPreferences);
  }, []);

  useEffect(() => {
    if (consent !== "yes" || !pathname) return;
    if (
      pathname === "/admin" || pathname.startsWith("/admin/") ||
      pathname === "/panel" || pathname.startsWith("/panel/") ||
      pathname === "/ayarlar" || pathname.startsWith("/ayarlar/") ||
      pathname === "/giris" || pathname.startsWith("/giris/") ||
      pathname === "/kayit" || pathname.startsWith("/kayit/")
    ) return;

    try {
      const visitorId = getOrCreateId("ayt-visitor-id", window.localStorage);
      const sessionId = getOrCreateId("ayt-session-id", window.sessionStorage);
      void fetch("/api/analytics/visit", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ visitorId, sessionId, path: pathname }),
        keepalive: true
      }).catch(() => {});
    } catch {
      // If browser storage is unavailable, do not create a less reliable fallback identity.
    }
  }, [consent, pathname]);

  function chooseConsent(value: "yes" | "no") {
    try {
      window.localStorage.setItem("ayt-analytics-consent", value);
    } finally {
      setConsent(value);
      setPreferencesOpen(false);
    }
  }

  if (!ready || !preferencesOpen) return null;

  return (
    <div className="fixed inset-x-3 bottom-[calc(env(safe-area-inset-bottom)+5.5rem)] z-[80] mx-auto max-h-[min(65vh,420px)] max-w-xl overflow-y-auto rounded-2xl border border-violet-200 bg-white/98 p-4 shadow-2xl backdrop-blur-xl dark:border-violet-400/20 dark:bg-slate-950/98 sm:bottom-4 sm:p-5">
      <p className="text-sm font-extrabold text-foreground">Gizlilik tercihin</p>
      <p className="mt-1 text-xs leading-5 text-muted-foreground">
        Siteyi geliştirmek için ziyaret edilen sayfaları, IP adresini kaydetmeden ve rastgele bir tarayıcı kimliğiyle ölçebiliriz.
        Kabul edersen günlük tekil tarayıcı tahminleri oluşturulur. Reddedersen ziyaretin bu istatistiklere eklenmez.
      </p>
      {consent !== "unknown" && (
        <button type="button" onClick={() => setPreferencesOpen(false)} className="mt-3 text-xs font-semibold text-violet-700 underline underline-offset-4 dark:text-violet-300">
          Kapat
        </button>
      )}
      <div className="mt-3 flex flex-wrap justify-end gap-2">
        <button
          type="button"
          onClick={() => chooseConsent("no")}
          className="min-h-10 rounded-xl border px-4 py-2 text-sm font-semibold text-foreground transition hover:bg-accent"
        >
          Reddet
        </button>
        <button
          type="button"
          onClick={() => chooseConsent("yes")}
          className="min-h-10 rounded-xl bg-primary px-4 py-2 text-sm font-extrabold text-primary-foreground transition hover:opacity-90"
        >
          Kabul et
        </button>
      </div>
    </div>
  );
}
