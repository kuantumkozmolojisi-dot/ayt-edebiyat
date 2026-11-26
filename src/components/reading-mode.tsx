"use client";

import { useEffect, useId, useState, type ReactNode } from "react";
import { Maximize2, Minimize2, X } from "lucide-react";

export function ReadingMode({ children, label = "Okuma alanı" }: { children: ReactNode; label?: string }) {
  const [isOpen, setIsOpen] = useState(false);
  const contentId = useId();

  useEffect(() => {
    if (!isOpen) return;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setIsOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [isOpen]);

  if (isOpen) {
    return (
      <div className="reading-mode-overlay fixed inset-0 z-[100] overflow-y-auto bg-[hsl(var(--background))] px-4 pb-10 pt-[max(1rem,env(safe-area-inset-top))] sm:px-8 sm:pt-6" role="region" aria-label={label} aria-modal="true">
        <div className="reading-mode-content mx-auto w-full max-w-4xl">
          <div className="sticky top-0 z-10 -mx-2 mb-6 flex items-center justify-between gap-3 border-b border-violet-200/60 bg-[hsl(var(--background)/.94)] px-2 py-3 backdrop-blur-xl dark:border-violet-300/10">
            <div className="min-w-0">
              <p className="text-[10px] font-black uppercase tracking-[.16em] text-violet-700 dark:text-violet-300">Odaklanmış okuma</p>
              <p className="truncate text-xs font-semibold text-slate-500 dark:text-slate-400">{label}</p>
            </div>
            <button type="button" onClick={() => setIsOpen(false)} className="inline-flex min-h-10 shrink-0 items-center gap-2 rounded-xl border border-violet-200 bg-white px-3 text-xs font-extrabold text-violet-800 shadow-sm transition hover:bg-violet-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-500 dark:border-violet-300/20 dark:bg-slate-900 dark:text-violet-200 dark:hover:bg-slate-800" aria-label="Okuma modundan çık">
              <X className="h-4 w-4" /> <span className="hidden sm:inline">Okumayı bitir</span>
            </button>
          </div>
          <div id={contentId} className="reading-mode-article mx-auto max-w-3xl">{children}</div>
          <div className="mx-auto mt-8 max-w-3xl border-t border-slate-200 pt-4 text-center text-[11px] text-slate-400 dark:border-slate-800">Okuma modu · Çıkmak için Esc tuşunu da kullanabilirsin</div>
        </div>
      </div>
    );
  }

  return (
    <section className="reading-mode-shell space-y-3" aria-label={label}>
      <div className="flex justify-end">
        <button type="button" onClick={() => setIsOpen(true)} aria-controls={contentId} className="inline-flex min-h-9 items-center gap-2 rounded-xl border border-violet-200/80 bg-white/80 px-3 py-2 text-xs font-bold text-violet-800 shadow-sm transition hover:border-violet-300 hover:bg-violet-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-500 dark:border-violet-300/15 dark:bg-slate-900/80 dark:text-violet-200 dark:hover:bg-violet-400/10">
          <Maximize2 className="h-3.5 w-3.5" /> Tam ekran oku
        </button>
      </div>
      <div id={contentId}>{children}</div>
    </section>
  );
}
