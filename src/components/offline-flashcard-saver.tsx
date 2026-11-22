"use client";

import { useEffect, useMemo, useState } from "react";
import { CheckCircle2, Download, ExternalLink, Wifi } from "lucide-react";
import type { FlashcardPeriod } from "@/components/flash-cards";
import { getOfflineFlashcardSnapshot, saveOfflineFlashcards } from "@/lib/offline-storage";

export function OfflineFlashcardSaver({ periods }: { periods: FlashcardPeriod[] }) {
  const [savedAt, setSavedAt] = useState<string | null>(null);
  const [saving, setSaving] = useState(false);
  const [notice, setNotice] = useState("");

  const cardCount = useMemo(
    () => periods.reduce((total, period) => total + period.pairs.length + (period.cards?.length ?? 0), 0),
    [periods]
  );

  useEffect(() => {
    let active = true;
    void getOfflineFlashcardSnapshot().then((snapshot) => {
      if (active) setSavedAt(snapshot?.savedAt ?? null);
    });
    return () => { active = false; };
  }, []);

  async function saveCards() {
    setSaving(true);
    setNotice("");
    try {
      const snapshot = await saveOfflineFlashcards(periods);
      setSavedAt(snapshot.savedAt);

      if ("serviceWorker" in navigator) {
        void navigator.serviceWorker.ready.then((registration) => {
          const worker = navigator.serviceWorker.controller ?? registration.active;
          worker?.postMessage({
            type: "CACHE_URLS",
            urls: ["/", "/flash-kartlar", "/cevrimdisi", "/notlarim"]
          });
        }).catch(() => undefined);
      }

      setNotice("Kartların bu cihaza kaydedildi. İnternet olmadan Çevrimdışı alanından açabilirsin.");
    } catch (error) {
      setNotice(error instanceof Error ? error.message : "Kartlar cihaza kaydedilemedi.");
    } finally {
      setSaving(false);
    }
  }

  return (
    <section className="flex flex-col gap-3 rounded-2xl border border-violet-200/70 bg-violet-50/70 p-4 dark:border-violet-400/20 dark:bg-violet-400/5 sm:flex-row sm:items-center sm:justify-between sm:p-5">
      <div className="min-w-0">
        <p className="flex items-center gap-2 text-sm font-extrabold text-violet-900 dark:text-violet-100">
          <Wifi className="h-4 w-4" /> İnternetsiz çalışmak için kartları kaydet
        </p>
        <p className="mt-1 text-xs leading-5 text-slate-600 dark:text-slate-300">
          {cardCount} kart bu telefonda saklanır. Notların ve kartların başka cihazlarla otomatik eşitlenmez.
        </p>
        {savedAt && <p className="mt-1 text-[11px] font-semibold text-emerald-700 dark:text-emerald-300">Son kayıt: {new Date(savedAt).toLocaleString("tr-TR")}</p>}
        {notice && <p role="status" className="mt-2 text-xs font-semibold text-violet-800 dark:text-violet-200">{notice}</p>}
      </div>
      <div className="flex shrink-0 flex-wrap items-center gap-2">
        <button
          type="button"
          disabled={saving || periods.length === 0}
          onClick={saveCards}
          className="inline-flex min-h-11 items-center justify-center gap-2 rounded-xl bg-violet-700 px-4 py-2 text-xs font-extrabold text-white shadow-sm transition hover:bg-violet-800 disabled:cursor-wait disabled:opacity-60"
        >
          {saving ? <Download className="h-4 w-4 animate-bounce" /> : savedAt ? <CheckCircle2 className="h-4 w-4" /> : <Download className="h-4 w-4" />}
          {saving ? "Kaydediliyor..." : savedAt ? "Kartları güncelle" : "Telefona kaydet"}
        </button>
        <a href="/cevrimdisi" className="inline-flex min-h-11 items-center justify-center gap-1 rounded-xl border border-violet-200 bg-white px-3 py-2 text-xs font-bold text-violet-800 hover:bg-violet-100 dark:border-violet-300/20 dark:bg-slate-900 dark:text-violet-100">
          Aç <ExternalLink className="h-3.5 w-3.5" />
        </a>
      </div>
    </section>
  );
}
