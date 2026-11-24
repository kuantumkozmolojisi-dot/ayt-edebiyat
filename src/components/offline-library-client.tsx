"use client";

import { useEffect, useState } from "react";
import { BookOpen, FileText, RefreshCw, WifiOff } from "lucide-react";
import { FlashCards, type FlashcardPeriod } from "@/components/flash-cards";
import { getOfflineFlashcardSnapshot, listOfflineNotes, type OfflineNote } from "@/lib/offline-storage";

export function OfflineLibraryClient() {
  const [periods, setPeriods] = useState<FlashcardPeriod[]>([]);
  const [savedAt, setSavedAt] = useState<string | null>(null);
  const [noteCount, setNoteCount] = useState(0);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  async function refresh() {
    setLoading(true);
    setError("");
    try {
      const [snapshot, notes] = await Promise.all([getOfflineFlashcardSnapshot(), listOfflineNotes()]);
      setPeriods(snapshot?.periods ?? []);
      setSavedAt(snapshot?.savedAt ?? null);
      setNoteCount((notes as OfflineNote[]).length);
    } catch {
      setError("Bu cihazdaki kayıtlar okunamadı. Tarayıcı depolama iznini kontrol et.");
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => { void refresh(); }, []);

  return (
    <div className="space-y-5">
      <div className="grid gap-3 sm:grid-cols-2">
        <a href="/flash-kartlar" className="flex items-center gap-3 rounded-2xl border bg-card p-4 transition hover:border-violet-300">
          <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-violet-100 text-violet-700 dark:bg-violet-400/15 dark:text-violet-200"><BookOpen className="h-5 w-5" /></span>
          <span><strong className="block text-sm">Bilgi kartları</strong><span className="text-xs text-muted-foreground">{periods.length ? periods.length + " dönem kaydedildi" : "Henüz kaydedilmedi"}</span></span>
        </a>
        <a href="/notlarim" className="flex items-center gap-3 rounded-2xl border bg-card p-4 transition hover:border-violet-300">
          <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-sky-100 text-sky-700 dark:bg-sky-400/15 dark:text-sky-200"><FileText className="h-5 w-5" /></span>
          <span><strong className="block text-sm">Kişisel notlarım</strong><span className="text-xs text-muted-foreground">{noteCount} not bu cihazda</span></span>
        </a>
      </div>

      {loading ? (
        <div className="rounded-2xl border bg-card p-6 text-sm text-muted-foreground">Cihazdaki kayıtlar yükleniyor...</div>
      ) : error ? (
        <div role="alert" className="rounded-2xl border border-destructive p-5 text-sm text-destructive">{error}</div>
      ) : periods.length ? (
        <section className="space-y-3">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div>
              <h2 className="text-lg font-black">İndirilen bilgi kartların</h2>
              {savedAt && <p className="text-xs text-muted-foreground">Son kayıt: {new Date(savedAt).toLocaleString("tr-TR")}</p>}
            </div>
            <button type="button" onClick={() => void refresh()} className="inline-flex min-h-10 items-center gap-2 rounded-xl border px-3 text-xs font-bold hover:bg-accent">
              <RefreshCw className="h-3.5 w-3.5" /> Yenile
            </button>
          </div>
          <FlashCards periods={periods} />
        </section>
      ) : (
        <div className="rounded-2xl border border-dashed border-violet-200 bg-violet-50/50 p-6 dark:border-violet-400/20 dark:bg-violet-400/5">
          <div className="flex items-center gap-2 font-extrabold"><WifiOff className="h-5 w-5 text-violet-600" /> Henüz çevrimdışı kart kaydetmedin</div>
          <p className="mt-2 text-sm leading-6 text-muted-foreground">İnternetin varken Bilgi Kartları sayfasına girip “Telefona kaydet” düğmesine bas. Daha sonra kartlarını buradan internetsiz çalışabilirsin.</p>
          <a href="/flash-kartlar" className="mt-4 inline-flex min-h-11 items-center rounded-xl bg-violet-700 px-4 py-2 text-sm font-bold text-white hover:bg-violet-800">Bilgi kartlarına git</a>
        </div>
      )}
    </div>
  );
}
