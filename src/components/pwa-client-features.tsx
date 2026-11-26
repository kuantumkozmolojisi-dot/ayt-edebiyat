"use client";

import { useEffect, useState } from "react";
import { Download, WifiOff, X } from "lucide-react";

type InstallPromptEvent = Event & {
  prompt: () => Promise<void>;
  userChoice: Promise<{ outcome: "accepted" | "dismissed"; platform: string }>;
};

export function PwaClientFeatures() {
  const [online, setOnline] = useState(true);
  const [ios, setIos] = useState(false);
  const [safari, setSafari] = useState(false);
  const [installAvailable, setInstallAvailable] = useState(false);
  const [installed, setInstalled] = useState(false);
  const [installPrompt, setInstallPrompt] = useState<InstallPromptEvent | null>(null);
  const [showGuide, setShowGuide] = useState(false);

  useEffect(() => {
    setOnline(navigator.onLine);

    const userAgent = window.navigator.userAgent.toLowerCase();
    const isAppleMobile = /iphone|ipad|ipod/.test(userAgent) ||
      (navigator.platform === "MacIntel" && navigator.maxTouchPoints > 1);
    const isSafariBrowser = /safari/.test(userAgent) &&
      !/(chrome|crios|android|fxios|edgios|opr)/.test(userAgent);
    setIos(isAppleMobile);
    setSafari(isSafariBrowser);

    const secureServiceWorkerContext = window.isSecureContext && "serviceWorker" in navigator;
    setInstallAvailable(secureServiceWorkerContext);

    const standalone = window.matchMedia("(display-mode: standalone)").matches ||
      (navigator as Navigator & { standalone?: boolean }).standalone === true;
    setInstalled(standalone);

    const updateOnline = () => setOnline(true);
    const updateOffline = () => setOnline(false);
    window.addEventListener("online", updateOnline);
    window.addEventListener("offline", updateOffline);

    const captureInstallPrompt = (event: Event) => {
      event.preventDefault();
      setInstallPrompt(event as InstallPromptEvent);
      setShowGuide(false);
    };
    const onInstalled = () => {
      setInstalled(true);
      setInstallPrompt(null);
      setShowGuide(false);
    };
    window.addEventListener("beforeinstallprompt", captureInstallPrompt);
    window.addEventListener("appinstalled", onInstalled);

    if (secureServiceWorkerContext) {
      navigator.serviceWorker.register("/sw.js", { scope: "/" }).catch((error) => {
        console.warn("Çevrimdışı kullanım hazırlanamadı:", error);
      });
    }

    return () => {
      window.removeEventListener("online", updateOnline);
      window.removeEventListener("offline", updateOffline);
      window.removeEventListener("beforeinstallprompt", captureInstallPrompt);
      window.removeEventListener("appinstalled", onInstalled);
    };
  }, []);

  async function installApp() {
    if (!installPrompt) {
      setShowGuide((value) => !value);
      return;
    }

    try {
      await installPrompt.prompt();
      const choice = await installPrompt.userChoice;
      setInstallPrompt(null);
      if (choice.outcome === "accepted") setInstalled(true);
    } catch {
      setShowGuide(true);
    }
  }

  // Do not wait for beforeinstallprompt: some browsers expose the install
  // command in their own menu and never dispatch that event to the page.
  const canOfferInstall = installAvailable && !installed;

  return (
    <>
      {!online && (
        <div role="status" className="fixed inset-x-3 top-[4.5rem] z-[80] mx-auto flex max-w-lg items-center gap-2 rounded-2xl border border-amber-200 bg-amber-50 px-4 py-3 text-xs font-bold text-amber-950 shadow-lg dark:border-amber-400/20 dark:bg-amber-950/90 dark:text-amber-100">
          <WifiOff className="h-4 w-4 shrink-0" />
          Çevrimdışısın. Kaydettiğin kartlara ve notlarına erişebilirsin.
        </div>
      )}

      {canOfferInstall && (
        <div className="fixed bottom-[calc(5.75rem+env(safe-area-inset-bottom))] right-3 z-[65] sm:bottom-4">
          <button
            type="button"
            onClick={installApp}
            aria-expanded={showGuide}
            aria-controls="pwa-install-guide"
            className="inline-flex min-h-11 items-center gap-2 rounded-full border border-violet-300/60 bg-violet-700 px-4 text-xs font-extrabold text-white shadow-xl shadow-violet-950/20 transition hover:bg-violet-800 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-400 focus-visible:ring-offset-2"
          >
            <Download className="h-4 w-4" />
            Uygulamayı yükle
          </button>

          {showGuide && (
            <div id="pwa-install-guide" role="dialog" aria-label="Uygulamayı ana ekrana ekleme" className="absolute bottom-14 right-0 w-[min(88vw,340px)] rounded-2xl border border-violet-200 bg-white p-4 text-sm text-slate-800 shadow-2xl dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100">
              <div className="flex items-start justify-between gap-3">
                <div>
                  <p className="font-black">Uygulamayı cihazına ekle</p>
                  {ios ? (
                    <ol className="mt-2 list-decimal space-y-1 pl-5 text-xs leading-5 text-muted-foreground">
                      <li>Bu sayfayı Safari'de aç.</li>
                      <li>Paylaş simgesine dokun.</li>
                      <li>“Ana Ekrana Ekle” seçeneğini seçip “Ekle”ye dokun.</li>
                    </ol>
                  ) : safari ? (
                    <p className="mt-2 text-xs leading-5 text-muted-foreground">
                      Safari menüsünde Dosya → Dock'a Ekle seçeneğini kullan.
                    </p>
                  ) : (
                    <ol className="mt-2 list-decimal space-y-1 pl-5 text-xs leading-5 text-muted-foreground">
                      <li>Tarayıcının sağ üst menüsünü aç.</li>
                      <li>“Uygulamayı yükle” veya “Ana ekrana ekle” seçeneğine dokun.</li>
                      <li>Onay ekranında “Yükle”yi seç.</li>
                    </ol>
                  )}
                </div>
                <button type="button" onClick={() => setShowGuide(false)} aria-label="Bilgiyi kapat" className="rounded-lg p-1 text-muted-foreground hover:bg-muted">
                  <X className="h-4 w-4" />
                </button>
              </div>
            </div>
          )}
        </div>
      )}
    </>
  );
}
