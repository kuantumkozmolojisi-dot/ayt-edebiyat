"use client";

import { useCallback, useEffect, useRef, useState, type ReactNode } from "react";
import { createPortal } from "react-dom";
import { Maximize2, Minus, Plus, X } from "lucide-react";

const SCALES = [0.9, 1, 1.15, 1.3, 1.45];
const SCALE_KEY = "netrota-reading-scale";

// İçerik sayfada normal olarak görünür; "Tam ekran oku" aynı içeriği odaklanmış bir katmanda açar.
export function ReadingMode({ children, title = "Odaklanmış okuma" }: { children: ReactNode; title?: string }) {
  const [expanded, setExpanded] = useState(false);
  const [scaleIndex, setScaleIndex] = useState(1);
  const openButton = useRef<HTMLButtonElement>(null);
  const closeButton = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    try {
      const stored = window.localStorage.getItem(SCALE_KEY);
      const value = stored === null ? NaN : Number(stored);
      if (Number.isInteger(value) && value >= 0 && value < SCALES.length) setScaleIndex(value);
    } catch {}
  }, []);

  const changeScale = (step: number) => {
    const next = Math.min(SCALES.length - 1, Math.max(0, scaleIndex + step));
    setScaleIndex(next);
    try { window.localStorage.setItem(SCALE_KEY, String(next)); } catch {}
  };

  const open = () => {
    setExpanded(true);
    // Destekleyen tarayıcılarda gerçek tam ekran; desteklemeyenlerde (ör. iPhone) sayfayı kaplayan katman yeterlidir.
    try { document.documentElement.requestFullscreen?.().catch(() => {}); } catch {}
  };

  const close = useCallback(() => {
    setExpanded(false);
    if (document.fullscreenElement) document.exitFullscreen?.().catch(() => {});
  }, []);

  useEffect(() => {
    if (!expanded) return;
    const opener = openButton.current;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeButton.current?.focus();
    let enteredNative = Boolean(document.fullscreenElement);
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") close();
    };
    const onFullscreenChange = () => {
      if (document.fullscreenElement) enteredNative = true;
      else if (enteredNative) setExpanded(false);
    };
    window.addEventListener("keydown", onKey);
    document.addEventListener("fullscreenchange", onFullscreenChange);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", onKey);
      document.removeEventListener("fullscreenchange", onFullscreenChange);
      if (document.fullscreenElement) document.exitFullscreen?.().catch(() => {});
      opener?.focus({ preventScroll: true });
    };
  }, [expanded, close]);

  const controlClass = "inline-flex h-11 min-w-11 shrink-0 items-center justify-center gap-1 rounded-xl border border-slate-200 bg-white px-3 text-xs font-bold text-slate-700 shadow-sm hover:bg-slate-50 disabled:opacity-40 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200";

  return (
    <>
      <div className="mb-3 flex justify-end">
        <button ref={openButton} type="button" onClick={open} className="inline-flex min-h-11 items-center gap-2 rounded-xl border border-violet-200 bg-white px-3.5 text-xs font-bold text-violet-800 shadow-sm transition hover:bg-violet-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-400 dark:border-violet-300/20 dark:bg-slate-900 dark:text-violet-200 dark:hover:bg-violet-400/10">
          <Maximize2 className="h-4 w-4" /> Tam ekran oku
        </button>
      </div>
      <div>{children}</div>
      {expanded ? createPortal(
        <div role="dialog" aria-modal="true" aria-label={title} className="fixed inset-0 z-[100] overflow-y-auto overscroll-contain bg-[#fbfaf8] text-slate-900 dark:bg-[#11131b] dark:text-slate-100">
          <div className="sticky top-0 z-10 border-b border-slate-200/80 bg-[#fbfaf8]/95 px-4 pb-3 pt-[max(0.75rem,env(safe-area-inset-top))] backdrop-blur-xl dark:border-slate-700 dark:bg-[#11131b]/95">
            <div className="mx-auto flex max-w-4xl items-center justify-between gap-2">
              <div className="min-w-0"><p className="text-[10px] font-black uppercase tracking-[.15em] text-violet-700 dark:text-violet-300">OKUMA MODU</p><p className="truncate text-sm font-bold">{title}</p></div>
              <div className="flex shrink-0 items-center gap-1.5">
                <button type="button" onClick={() => changeScale(-1)} disabled={scaleIndex === 0} className={controlClass} aria-label="Yazıyı küçült">A<Minus className="h-3 w-3" /></button>
                <button type="button" onClick={() => changeScale(1)} disabled={scaleIndex === SCALES.length - 1} className={controlClass} aria-label="Yazıyı büyüt">A<Plus className="h-3 w-3" /></button>
                <button ref={closeButton} type="button" onClick={close} className={controlClass} aria-label="Okuma modunu kapat"><X className="h-4 w-4" /><span className="hidden sm:inline">Kapat</span></button>
              </div>
            </div>
          </div>
          <div className="mx-auto max-w-4xl px-4 pb-[max(2.5rem,env(safe-area-inset-bottom))] pt-7 sm:px-8 sm:pt-10">
            <div className="reading-mode-content" style={{ zoom: SCALES[scaleIndex] }}>{children}</div>
          </div>
        </div>,
        document.body
      ) : null}
    </>
  );
}
