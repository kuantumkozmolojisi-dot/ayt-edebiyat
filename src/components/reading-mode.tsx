"use client";

import { useEffect, useState, type ReactNode } from "react";
import { Maximize2, Minimize2, X } from "lucide-react";

export function ReadingMode({ children, title = "Odaklanmış okuma" }: { children: ReactNode; title?: string }) {
  const [expanded, setExpanded] = useState(false);

  useEffect(() => {
    if (!expanded) return;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") setExpanded(false);
    };
    window.addEventListener("keydown", closeOnEscape);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", closeOnEscape);
    };
  }, [expanded]);

  return (
    <>
      <div className="mb-3 flex justify-end">
        <button type="button" onClick={() => setExpanded(true)} className="inline-flex min-h-10 items-center gap-2 rounded-xl border border-violet-200 bg-white px-3.5 text-xs font-bold text-violet-800 shadow-sm transition hover:bg-violet-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-400 dark:border-violet-300/20 dark:bg-slate-900 dark:text-violet-200 dark:hover:bg-violet-400/10">
          <Maximize2 className="h-4 w-4" /> Tam ekran oku
        </button>
      </div>
      {expanded ? (
        <div role="dialog" aria-modal="true" aria-label={title} className="fixed inset-0 z-[100] overflow-y-auto bg-[#fbfaf8] text-slate-900 dark:bg-[#11131b] dark:text-slate-100">
          <div className="sticky top-0 z-10 border-b border-slate-200/80 bg-[#fbfaf8]/95 px-4 py-3 backdrop-blur-xl dark:border-slate-700 dark:bg-[#11131b]/95">
            <div className="mx-auto flex max-w-4xl items-center justify-between gap-3">
              <div className="min-w-0"><p className="text-[10px] font-black uppercase tracking-[.15em] text-violet-700 dark:text-violet-300">OKUMA MODU</p><p className="truncate text-sm font-bold">{title}</p></div>
              <button type="button" onClick={() => setExpanded(false)} className="inline-flex h-10 shrink-0 items-center gap-2 rounded-xl border border-slate-200 bg-white px-3 text-xs font-bold text-slate-700 shadow-sm hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200" aria-label="Okuma modunu kapat"><X className="h-4 w-4" /><span className="hidden sm:inline">Kapat</span><Minimize2 className="h-4 w-4" /></button>
            </div>
          </div>
          <main className="mx-auto max-w-4xl px-4 py-7 sm:px-8 sm:py-10">
            <div className="reading-mode-content">{children}</div>
          </main>
        </div>
      ) : null}
    </>
  );
}
