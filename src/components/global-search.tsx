"use client";

import { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  BookMarked, BookOpen, BookText, Check, ChevronDown, ClipboardList,
  Feather, LibraryBig, ListChecks, Search, X
} from "lucide-react";

type SearchItem = {
  id: string;
  title: string;
  category: string;
  href: string;
  description: string;
};

const quickLinks = [
  { href: "/testler", label: "Test bankası", icon: ClipboardList },
  { href: "/konular", label: "Konu anlatımları", icon: BookOpen },
  { href: "/yazarlar", label: "Yazar arşivi", icon: Feather },
  { href: "/eserler", label: "Eser arşivi", icon: LibraryBig },
  { href: "/donemler", label: "Dönemler", icon: BookMarked },
  { href: "/sozluk", label: "Edebiyat sözlüğü", icon: BookText },
  { href: "/yazim-rehberi", label: "Doğru yazım", icon: ListChecks }
];

function CategoryIcon({ category }: { category: string }) {
  const className = "h-4 w-4";
  if (category === "Yazar") return <Feather className={className} />;
  if (category === "Eser") return <LibraryBig className={className} />;
  if (category === "Dönem") return <BookMarked className={className} />;
  if (category === "Test") return <ClipboardList className={className} />;
  if (category === "Doğru yazım") return <ListChecks className={className} />;
  if (category === "Çok karıştırılan") return <BookText className={className} />;
  return <BookOpen className={className} />;
}

export function GlobalSearch() {
  const router = useRouter();
  const inputRef = useRef<HTMLInputElement>(null);
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState("");
  const [results, setResults] = useState<SearchItem[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [activeIndex, setActiveIndex] = useState(0);

  function closeSearch() {
    setOpen(false);
    setQuery("");
    setResults([]);
    setError("");
    setActiveIndex(0);
  }

  function goTo(href: string) {
    closeSearch();
    router.push(href);
  }

  useEffect(() => {
    const handleShortcut = (event: KeyboardEvent) => {
      if ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === "k") {
        event.preventDefault();
        setOpen(true);
      }
      if (event.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", handleShortcut);
    return () => window.removeEventListener("keydown", handleShortcut);
  }, []);

  useEffect(() => {
    if (!open) return;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    // Avoid mobile browsers scrolling the page to an automatically focused input.
    // The user can tap the field after the dialog opens; desktop keeps keyboard focus.
    let frame = 0;
    const isDesktopPointer = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
    if (isDesktopPointer && window.innerWidth >= 640) {
      frame = window.requestAnimationFrame(() => inputRef.current?.focus({ preventScroll: true }));
    }

    return () => {
      document.body.style.overflow = previousOverflow;
      if (frame) window.cancelAnimationFrame(frame);
    };
  }, [open]);

  useEffect(() => {
    const term = query.trim();
    if (!open || term.length < 2) {
      setResults([]);
      setLoading(false);
      setError("");
      setActiveIndex(0);
      return;
    }

    const controller = new AbortController();
    const timer = window.setTimeout(async () => {
      setLoading(true);
      setError("");
      try {
        const response = await fetch("/api/search?q=" + encodeURIComponent(term), {
          signal: controller.signal,
          headers: { Accept: "application/json" }
        });
        if (!response.ok) throw new Error("Arama yanıtı alınamadı.");
        const payload = await response.json() as { results?: SearchItem[] };
        setResults(Array.isArray(payload.results) ? payload.results : []);
        setActiveIndex(0);
      } catch (caught) {
        if (!controller.signal.aborted) {
          setResults([]);
          setError(caught instanceof Error ? caught.message : "Arama sırasında bir sorun oluştu.");
        }
      } finally {
        if (!controller.signal.aborted) setLoading(false);
      }
    }, 180);

    return () => {
      window.clearTimeout(timer);
      controller.abort();
    };
  }, [open, query]);

  function handleInputKeyDown(event: React.KeyboardEvent<HTMLInputElement>) {
    if (event.key === "ArrowDown" && results.length) {
      event.preventDefault();
      setActiveIndex((index) => Math.min(results.length - 1, index + 1));
    } else if (event.key === "ArrowUp" && results.length) {
      event.preventDefault();
      setActiveIndex((index) => Math.max(0, index - 1));
    } else if (event.key === "Enter" && results[activeIndex]) {
      event.preventDefault();
      goTo(results[activeIndex].href);
    }
  }

  return (
    <>
      <button
        type="button"
        onClick={() => setOpen(true)}
        aria-label="Tüm içerikte ara"
        title="Tüm içerikte ara (Ctrl/⌘ + K)"
        className="inline-flex h-10 w-10 shrink-0 items-center justify-center gap-2 rounded-xl border border-slate-200 bg-white/75 text-slate-600 shadow-sm transition hover:border-violet-300 hover:bg-violet-50 hover:text-violet-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-500 sm:w-auto sm:px-3 dark:border-slate-700 dark:bg-slate-900/70 dark:text-slate-300 dark:hover:border-violet-400/40 dark:hover:bg-violet-400/10 dark:hover:text-violet-100"
      >
        <Search aria-hidden="true" className="h-4 w-4" />
        <span className="hidden text-xs font-bold sm:inline">Ara</span>
        <kbd className="hidden rounded-md border border-slate-200 bg-slate-50 px-1.5 py-0.5 text-[9px] font-semibold text-slate-400 xl:inline dark:border-slate-700 dark:bg-slate-800">Ctrl K</kbd>
      </button>

      {open && typeof document !== "undefined" && createPortal((
        <div
          className="fixed inset-0 z-[120] flex h-[100dvh] items-start justify-center overflow-y-auto overscroll-contain bg-slate-950/60 p-3 pt-[max(1rem,env(safe-area-inset-top))] backdrop-blur-sm sm:h-screen sm:p-8 sm:pt-[12vh]"
          onMouseDown={(event) => {
            if (event.target === event.currentTarget) closeSearch();
          }}
        >
          <section
            role="dialog"
            aria-modal="true"
            aria-labelledby="global-search-title"
            className="flex w-full max-h-[calc(100dvh-2rem)] max-w-2xl flex-col overflow-hidden rounded-[1.6rem] border border-white/60 bg-white shadow-2xl shadow-slate-950/30 sm:max-h-[min(76vh,720px)] dark:border-slate-700 dark:bg-slate-950"
          >
            <div className="border-b border-slate-100 p-4 sm:p-5 dark:border-slate-800">
              <div className="mb-3 flex items-center justify-between gap-3">
                <div>
                  <p className="text-[10px] font-black tracking-[.18em] text-violet-600 dark:text-violet-300">NETROTA · GENEL ARAMA</p>
                  <h2 id="global-search-title" className="mt-1 text-lg font-black tracking-tight text-slate-950 dark:text-white">Aradığın içeriği bul</h2>
                </div>
                <button type="button" onClick={closeSearch} aria-label="Aramayı kapat" className="flex h-9 w-9 items-center justify-center rounded-xl border border-slate-200 text-slate-500 hover:bg-slate-50 dark:border-slate-700 dark:hover:bg-slate-800">
                  <X className="h-4 w-4" />
                </button>
              </div>
              <div className="flex h-13 items-center gap-3 rounded-2xl border border-violet-200 bg-violet-50/60 px-4 transition focus-within:border-violet-500 focus-within:ring-4 focus-within:ring-violet-500/10 dark:border-violet-400/20 dark:bg-violet-400/5">
                <Search className="h-5 w-5 shrink-0 text-violet-600 dark:text-violet-300" />
                <input
                  ref={inputRef}
                  value={query}
                  onChange={(event) => setQuery(event.target.value)}
                  onKeyDown={handleInputKeyDown}
                  placeholder="Yazar, eser, kavram, kelime, yazım veya test ara..."
                  aria-label="NetRota genel arama"
                  aria-controls="global-search-results"
                  aria-activedescendant={results[activeIndex] ? "global-search-result-" + activeIndex : undefined}
                  className="h-full min-w-0 flex-1 bg-transparent py-3 text-base font-medium text-slate-900 outline-none placeholder:text-slate-400 sm:text-sm dark:text-white"
                />
                {query && <button type="button" onClick={() => setQuery("")} aria-label="Arama metnini temizle" className="rounded-lg p-1.5 text-slate-400 hover:bg-white hover:text-violet-700 dark:hover:bg-slate-800"><X className="h-4 w-4" /></button>}
              </div>
              <p className="mt-2 text-[10px] text-slate-400">Kısayol: Ctrl + K veya ⌘ + K · Çıkış: Esc · Seçim: ↑ ↓ Enter</p>
            </div>

            <div id="global-search-results" role="listbox" aria-label="Arama sonuçları" className="min-h-0 flex-1 overflow-y-auto overscroll-contain p-3 sm:p-4">
              {!query.trim() ? (
                <div>
                  <p className="mb-3 px-1 text-[10px] font-black tracking-[.15em] text-slate-400">HIZLI ERİŞİM</p>
                  <div className="grid grid-cols-2 gap-2 sm:grid-cols-3">
                    {quickLinks.map(({ href, label, icon: Icon }) => (
                      <Link key={href} href={href} onClick={closeSearch} className="flex min-h-12 items-center gap-2 rounded-xl border border-slate-100 bg-slate-50 px-3 py-2 text-xs font-bold text-slate-700 transition hover:border-violet-200 hover:bg-violet-50 hover:text-violet-800 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-200 dark:hover:border-violet-400/30 dark:hover:bg-violet-400/10">
                        <Icon className="h-4 w-4 shrink-0 text-violet-600 dark:text-violet-300" />
                        <span>{label}</span>
                      </Link>
                    ))}
                  </div>
                </div>
              ) : query.trim().length < 2 ? (
                <p className="px-2 py-8 text-center text-sm text-slate-500">Aramak için en az iki karakter yaz.</p>
              ) : loading ? (
                <p className="px-2 py-8 text-center text-sm text-slate-500">Arşiv taranıyor…</p>
              ) : error ? (
                <p className="px-2 py-8 text-center text-sm text-rose-600">{error}</p>
              ) : results.length ? (
                <div className="space-y-1">
                  <p className="mb-2 px-2 text-[10px] font-bold tracking-[.12em] text-slate-400">{results.length} SONUÇ</p>
                  {results.map((item, index) => (
                    <Link
                      id={"global-search-result-" + index}
                      key={item.category + ":" + item.id}
                      href={item.href}
                      role="option"
                      aria-selected={activeIndex === index}
                      onMouseEnter={() => setActiveIndex(index)}
                      onClick={closeSearch}
                      className={"flex items-center gap-3 rounded-xl px-3 py-3 transition " + (activeIndex === index ? "bg-violet-50 dark:bg-violet-400/10" : "hover:bg-slate-50 dark:hover:bg-slate-900")}
                    >
                      <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-white text-violet-700 shadow-sm dark:bg-slate-900 dark:text-violet-200">
                        <CategoryIcon category={item.category} />
                      </span>
                      <span className="min-w-0 flex-1">
                        <span className="flex flex-wrap items-center gap-2">
                          <span className="truncate text-sm font-extrabold text-slate-900 dark:text-white">{item.title}</span>
                          <span className="rounded-md bg-slate-100 px-1.5 py-0.5 text-[9px] font-bold text-slate-500 dark:bg-slate-800 dark:text-slate-300">{item.category}</span>
                        </span>
                        <span className="mt-1 block truncate text-xs text-slate-500 dark:text-slate-400">{item.description}</span>
                      </span>
                      {activeIndex === index ? <Check className="h-4 w-4 shrink-0 text-violet-600 dark:text-violet-300" /> : <ChevronDown className="h-4 w-4 shrink-0 -rotate-90 text-slate-300" />}
                    </Link>
                  ))}
                </div>
              ) : (
                <div className="px-3 py-9 text-center">
                  <Search className="mx-auto h-7 w-7 text-slate-300" />
                  <p className="mt-3 text-sm font-bold text-slate-700 dark:text-slate-200">Eşleşen içerik bulunamadı</p>
                  <p className="mt-1 text-xs text-slate-500">Bu ifade içerik arşivinde yok. Kelimeyse TDK ve doğru yazım arşivinde de arayabilirsin.</p>
                  <button type="button" onClick={() => goTo("/yazim-rehberi?ara=" + encodeURIComponent(query.trim()))} className="mt-4 rounded-xl bg-violet-700 px-4 py-2.5 text-xs font-bold text-white hover:bg-violet-800">Kelimeyi TDK ve yazım arşivinde ara</button>
                </div>
              )}
            </div>
            <div className="flex items-center justify-between gap-3 border-t border-slate-100 bg-slate-50/80 px-4 py-3 text-[10px] text-slate-400 dark:border-slate-800 dark:bg-slate-900/70">
              <span>Yayımlanmış içerikler arasında arama</span>
              <span>NetRota · TYT + AYT</span>
            </div>
          </section>
        </div>
      ), document.body)}
    </>
  );
}
