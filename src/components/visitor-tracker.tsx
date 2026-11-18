"use client";

import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";

type Consent = "unknown" | "yes" | "no";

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

  useEffect(() => {
    const saved = window.localStorage.getItem("ayt-analytics-consent");
    setConsent(saved === "yes" ? "yes" : saved === "no" ? "no" : "unknown");
  }, []);

  useEffect(() => {
    if (consent !== "yes" || !pathname) return;

    const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://ayt-edebiyat.netlify.app";
    let productionHost = "";
    try {
      productionHost = new URL(siteUrl).hostname;
    } catch {
      return;
    }
    if (window.location.hostname !== productionHost) return;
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
    window.localStorage.setItem("ayt-analytics-consent", value);
    setConsent(value);
  }

  if (consent !== "unknown") {
    return (
      <button
        type="button"
        onClick={() => setConsent("unknown")}
        className="fixed bottom-3 left-3 z-[55] rounded-full border border-border bg-background/90 px-3 py-2 text-xs font-medium text-muted-foreground shadow-lg backdrop-blur transition hover:bg-accent"
      >
        Gizlilik tercihi
      </button>
    );
  }

  return (
    <aside
      aria-label="Ziyaretçi ölçümü tercihi"
      className="fixed inset-x-3 bottom-3 z-[60] mx-auto max-w-2xl rounded-2xl border border-border bg-background/95 p-4 shadow-2xl backdrop-blur"
    >
      <p className="text-sm font-semibold text-foreground">Gizlilik tercihin</p>
      <p className="mt-1 text-xs leading-5 text-muted-foreground">
        AYT Edebiyat'ın kendi istatistiklerinde IP adresi yerine rastgele tarayıcı kimliği kullanılır. Barındırma sağlayıcısı güvenlik ve hizmet sunumu için ayrıca teknik erişim kayıtları tutabilir.
        Kabul edersen ziyaret edilen sayfalar ve yaklaşık tekil tarayıcı sayısı ölçülür; reddedersen bu istatistiklere eklenmez.
      </p>
      <div className="mt-3 flex flex-wrap justify-end gap-2">
        <button
          type="button"
          onClick={() => chooseConsent("no")}
          className="rounded-xl border px-4 py-2 text-sm font-medium text-foreground transition hover:bg-accent"
        >
          Reddet
        </button>
        <button
          type="button"
          onClick={() => chooseConsent("yes")}
          className="rounded-xl bg-primary px-4 py-2 text-sm font-semibold text-primary-foreground transition hover:opacity-90"
        >
          Kabul et
        </button>
      </div>
    </aside>
  );
}
