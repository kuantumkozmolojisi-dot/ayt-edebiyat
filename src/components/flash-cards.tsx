"use client";

import { useMemo, useState } from "react";
import {
  ArrowLeft, ArrowRight, BookOpen, CheckCircle2, ChevronRight,
  GraduationCap, Layers3, RotateCcw, Sparkles
} from "lucide-react";

export type FlashcardPair = {
  id: string;
  author?: string;
  work?: string;
  genre?: string | null;
  front?: string;
  back?: string;
  category?: string;
  note?: string;
  source?: string;
  sourceUrl?: string;
};

export type FlashcardPeriod = {
  id: string;
  name: string;
  slug: string;
  startYear: number | null;
  endYear: number | null;
  pairs: FlashcardPair[];
  cards?: FlashcardPair[];
};

type Direction = "author" | "work" | "mixed";
type DeckItem = { id: string; name: string; yearLabel: string; pairs: FlashcardPair[]; all?: boolean };

const themes = [
  "from-violet-100 via-white to-indigo-50 border-violet-200 text-violet-800",
  "from-sky-100 via-white to-cyan-50 border-sky-200 text-sky-800",
  "from-amber-100 via-white to-orange-50 border-amber-200 text-amber-800",
  "from-emerald-100 via-white to-teal-50 border-emerald-200 text-emerald-800",
  "from-rose-100 via-white to-pink-50 border-rose-200 text-rose-800",
  "from-fuchsia-100 via-white to-purple-50 border-fuchsia-200 text-fuchsia-800"
];

function shuffle<T>(items: T[]): T[] {
  const copy = [...items];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

export function FlashCards({ periods }: { periods: FlashcardPeriod[] }) {
  const allPairs = useMemo(
    () => periods.flatMap((period) => [...period.pairs, ...(period.cards ?? [])]),
    [periods]
  );
  const deckOptions = useMemo<DeckItem[]>(() => [
    { id: "all", name: "Tüm Dönemler", yearLabel: "Karışık edebiyat arşivi", pairs: allPairs, all: true },
    ...periods.map((period) => ({
      id: period.id,
      name: period.name,
      yearLabel: period.startYear || period.endYear
        ? [period.startYear ?? "?", period.endYear ?? "?"].join(" – ")
        : "Dönem destesi",
      pairs: [...period.pairs, ...(period.cards ?? [])]
    }))
  ], [allPairs, periods]);

  const [selectedDeckId, setSelectedDeckId] = useState("all");
  const [direction, setDirection] = useState<Direction>("author");
  const [sessionSize, setSessionSize] = useState<10 | 20 | 30>(20);
  const [deck, setDeck] = useState<FlashcardPair[]>([]);
  const [index, setIndex] = useState(0);
  const [flipped, setFlipped] = useState(false);
  const [known, setKnown] = useState(0);
  const [retryIds, setRetryIds] = useState<string[]>([]);
  const [started, setStarted] = useState(false);
  const [finished, setFinished] = useState(false);

  const selectedDeck = deckOptions.find((item) => item.id === selectedDeckId) ?? deckOptions[0];
  const selectedPairs = selectedDeck?.pairs ?? [];
  const card = deck[index];
  const isRetry = Boolean(card && retryIds.includes(card.id) && deck.slice(0, index).some((item) => item.id === card.id));
  const frontIsAuthor = direction === "author" || (direction === "mixed" && index % 2 === 0);
  const progress = deck.length ? Math.min(100, Math.round((index / deck.length) * 100)) : 0;

  function start(pairsToUse: FlashcardPair[] = selectedPairs) {
    const next = shuffle(pairsToUse).slice(0, Math.min(sessionSize, pairsToUse.length));
    setDeck(next);
    setIndex(0);
    setFlipped(false);
    setKnown(0);
    setRetryIds([]);
    setStarted(true);
    setFinished(false);
  }

  function advance(markKnown: boolean) {
    if (!card) return;
    let nextDeck = deck;
    if (markKnown) {
      setKnown((value) => value + 1);
    } else if (!retryIds.includes(card.id)) {
      nextDeck = [...deck, card];
      setDeck(nextDeck);
      setRetryIds((value) => [...value, card.id]);
    }

    const nextIndex = index + 1;
    setFlipped(false);
    setIndex(nextIndex);
    if (nextIndex >= nextDeck.length) setFinished(true);
  }

  function returnToDecks() {
    setStarted(false);
    setFinished(false);
    setFlipped(false);
    setDeck([]);
    setIndex(0);
  }

  if (!periods.length) {
    return <div className="rounded-2xl border border-dashed p-6 text-sm text-muted-foreground">Henüz yayımlanmış edebiyat dönemi bulunamadı. Dönemler eklendiğinde bilgi kartları burada görünecek.</div>;
  }

  if (!started) {
    const selectedCount = selectedPairs.length;
    const hasCards = selectedCount > 0;
    return (
      <section className="space-y-6">
        <div className="grid gap-3 sm:grid-cols-3">
          <div className="rounded-2xl border border-violet-100 bg-white p-4 shadow-sm dark:border-violet-400/15 dark:bg-slate-900">
            <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-violet-100 text-violet-700 dark:bg-violet-400/15 dark:text-violet-200"><Layers3 className="h-5 w-5" /></span>
            <p className="mt-3 text-xs font-semibold text-muted-foreground">Dönem destesi</p>
            <p className="mt-1 text-2xl font-black tabular-nums">{periods.length}</p>
            <p className="text-xs text-muted-foreground">seçilebilir dönem</p>
          </div>
          <div className="rounded-2xl border border-sky-100 bg-white p-4 shadow-sm dark:border-sky-400/15 dark:bg-slate-900">
            <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-sky-100 text-sky-700 dark:bg-sky-400/15 dark:text-sky-200"><BookOpen className="h-5 w-5" /></span>
            <p className="mt-3 text-xs font-semibold text-muted-foreground">Kart havuzu</p>
            <p className="mt-1 text-2xl font-black tabular-nums">{allPairs.length}</p>
            <p className="text-xs text-muted-foreground">yayımlanmış yazar–eser eşleşmesi</p>
          </div>
          <div className="rounded-2xl border border-emerald-100 bg-white p-4 shadow-sm dark:border-emerald-400/15 dark:bg-slate-900">
            <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-emerald-100 text-emerald-700 dark:bg-emerald-400/15 dark:text-emerald-200"><GraduationCap className="h-5 w-5" /></span>
            <p className="mt-3 text-xs font-semibold text-muted-foreground">Çalışma yöntemi</p>
            <p className="mt-1 text-lg font-black">Aktif hatırlama</p>
            <p className="text-xs text-muted-foreground">çevir, hatırla, pekiştir</p>
          </div>
        </div>

        <div className="overflow-hidden rounded-[2rem] border border-violet-200 bg-gradient-to-br from-[#21164c] via-[#33216d] to-[#173e63] p-5 text-white shadow-xl shadow-indigo-950/10 sm:p-8">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <span className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/10 px-3 py-1.5 text-[10px] font-black tracking-[.17em] text-violet-100"><Sparkles className="h-3.5 w-3.5 text-amber-200" /> KENDİ DESTENİ SEÇ</span>
            <span className="text-xs font-semibold text-indigo-200">AYT Edebiyat · Bilgi Kartları</span>
          </div>
          <h2 className="mt-5 text-2xl font-black tracking-tight sm:text-3xl">Hangi dönemi tekrar etmek istiyorsun?</h2>
          <p className="mt-2 max-w-2xl text-sm leading-6 text-indigo-100">Döneme özel konu kartları ile yazar–eser eşleştirmelerini birlikte çalış. Her kartın arkasında kısa açıklama ve başvurulan kaynak bilgisi bulunur.</p>
          <div className="mt-5 grid gap-3 rounded-2xl border border-white/15 bg-white/10 p-3 sm:grid-cols-2 sm:p-4">
            <div>
              <p className="mb-2 text-[10px] font-black uppercase tracking-[.17em] text-indigo-100">Kart yönü</p>
              <div className="grid grid-cols-3 gap-1.5">
                {([
                  ["author", "Yazar → Eser"],
                  ["work", "Eser → Yazar"],
                  ["mixed", "Karışık"]
                ] as const).map(([value, label]) => (
                  <button key={value} type="button" onClick={() => setDirection(value)} aria-pressed={direction === value} className={"min-h-10 rounded-xl border px-2 py-2 text-[11px] font-extrabold transition " + (direction === value ? "border-white bg-white text-violet-800 shadow-sm" : "border-white/20 bg-white/5 text-white hover:bg-white/15")}>{label}</button>
                ))}
              </div>
            </div>
            <div>
              <p className="mb-2 text-[10px] font-black uppercase tracking-[.17em] text-indigo-100">Oturum uzunluğu</p>
              <div className="grid grid-cols-3 gap-1.5">
                {([10, 20, 30] as const).map((value) => (
                  <button key={value} type="button" onClick={() => setSessionSize(value)} aria-pressed={sessionSize === value} className={"min-h-10 rounded-xl border px-2 py-2 text-xs font-extrabold transition " + (sessionSize === value ? "border-white bg-white text-violet-800 shadow-sm" : "border-white/20 bg-white/5 text-white hover:bg-white/15")}>{value} kart</button>
                ))}
              </div>
            </div>
          </div>
          <div className="mt-5 grid gap-2 sm:grid-cols-3">
            {deckOptions.map((option, index) => {
              const active = option.id === selectedDeckId;
              const color = themes[index % themes.length];
              return (
                <button
                  key={option.id}
                  type="button"
                  disabled={option.pairs.length === 0}
                  aria-pressed={active}
                  onClick={() => {
                    setSelectedDeckId(option.id);
                    start(option.pairs);
                  }}
                  className={"group relative overflow-hidden rounded-2xl border bg-gradient-to-br p-4 text-left shadow-sm transition duration-200 hover:-translate-y-0.5 hover:shadow-lg disabled:cursor-not-allowed disabled:opacity-45 " + color + (active ? " ring-4 ring-white/25 outline outline-2 outline-white" : "")}
                >
                  <div className="flex items-start justify-between gap-2">
                    <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-white/80 shadow-sm"><BookOpen className="h-5 w-5" /></span>
                    <span className="rounded-full bg-white/80 px-2.5 py-1 text-[10px] font-black tabular-nums">{option.pairs.length} kart</span>
                  </div>
                  <h3 className="mt-4 text-base font-black leading-snug">{option.name}</h3>
                  <p className="mt-1 text-[11px] font-semibold opacity-65">{option.yearLabel}</p>
                  <div className="mt-4 flex items-center justify-between gap-2 text-xs font-extrabold">
                    <span>{option.pairs.length ? "Kartları aç" : "Kart yakında"}</span>
                    <span className="flex h-7 w-7 items-center justify-center rounded-full bg-white/80 transition group-hover:translate-x-0.5"><ChevronRight className="h-4 w-4" /></span>
                  </div>
                </button>
              );
            })}
          </div>
        </div>

        {selectedDeck && (
          <div className="rounded-[1.75rem] border border-violet-100 bg-white p-5 shadow-sm dark:border-violet-400/15 dark:bg-slate-900 sm:p-7">
            <div className="flex flex-wrap items-start justify-between gap-3">
              <div>
                <p className="text-[10px] font-black tracking-[.18em] text-violet-600 dark:text-violet-300">SEÇİLİ DESTE</p>
                <h2 className="mt-1 text-xl font-black">{selectedDeck.name}</h2>
                <p className="mt-1 text-sm text-muted-foreground">{selectedCountLabel(selectedCount, selectedDeck.all)}</p>
              </div>
              <span className="rounded-full bg-emerald-50 px-3 py-1.5 text-xs font-extrabold text-emerald-800 dark:bg-emerald-400/10 dark:text-emerald-200">{hasCards ? "Çalışmaya hazır" : "İçerik bekleniyor"}</span>
            </div>

            <div className="mt-5 grid gap-4 sm:grid-cols-2">
              <div>
                <p className="mb-2 text-xs font-black uppercase tracking-wider text-slate-500">Kart yönü</p>
                <div className="grid grid-cols-3 gap-2">
                  {([
                    ["author", "Yazar → Eser"],
                    ["work", "Eser → Yazar"],
                    ["mixed", "Karışık"]
                  ] as const).map(([value, label]) => (
                    <button key={value} type="button" onClick={() => setDirection(value)} className={"min-h-11 rounded-xl border px-2 py-2 text-xs font-bold transition " + (direction === value ? "border-violet-500 bg-violet-50 text-violet-800 ring-2 ring-violet-100 dark:bg-violet-400/10 dark:text-violet-100" : "border-slate-200 bg-slate-50 text-slate-600 hover:border-violet-200 dark:border-slate-700 dark:bg-slate-950 dark:text-slate-300")}>{label}</button>
                  ))}
                </div>
              </div>
              <div>
                <p className="mb-2 text-xs font-black uppercase tracking-wider text-slate-500">Oturum uzunluğu</p>
                <div className="grid grid-cols-3 gap-2">
                  {([10, 20, 30] as const).map((value) => (
                    <button key={value} type="button" disabled={selectedCount < value} onClick={() => setSessionSize(value)} className={"min-h-11 rounded-xl border px-2 py-2 text-xs font-bold transition disabled:cursor-not-allowed disabled:opacity-35 " + (sessionSize === value ? "border-violet-500 bg-violet-50 text-violet-800 ring-2 ring-violet-100 dark:bg-violet-400/10 dark:text-violet-100" : "border-slate-200 bg-slate-50 text-slate-600 hover:border-violet-200 dark:border-slate-700 dark:bg-slate-950 dark:text-slate-300")}>{value} kart</button>
                  ))}
                </div>
              </div>
            </div>
            {hasCards && <p className="mt-3 text-xs text-muted-foreground">Bu destede {Math.min(sessionSize, selectedCount)} kartlık bir oturum hazırlanacak. Bilmediğin kartlar turun sonunda bir kez daha sorulacak.</p>}
            <button type="button" disabled={!hasCards} onClick={() => start()} className="mt-5 inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-2xl bg-gradient-to-r from-violet-600 to-indigo-600 px-5 text-sm font-extrabold text-white shadow-lg shadow-violet-600/20 transition hover:-translate-y-0.5 hover:shadow-xl disabled:cursor-not-allowed disabled:opacity-45">
              <GraduationCap className="h-5 w-5" /> Seçili desteyle çalışmaya başla <ArrowRight className="h-4 w-4" />
            </button>
          </div>
        )}
      </section>
    );
  }

  if (finished) {
    const firstPassCount = Math.min(sessionSize, selectedPairs.length);
    return (
      <section className="mx-auto max-w-2xl rounded-[2rem] border border-emerald-100 bg-gradient-to-br from-white via-emerald-50 to-teal-50 p-6 text-center shadow-lg dark:border-emerald-400/15 dark:from-slate-900 dark:via-emerald-950/20 dark:to-teal-950/20 sm:p-9">
        <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-emerald-100 text-emerald-700 dark:bg-emerald-400/15 dark:text-emerald-200"><CheckCircle2 className="h-8 w-8" /></div>
        <p className="mt-4 text-[10px] font-black tracking-[.2em] text-emerald-700 dark:text-emerald-300">OTURUM TAMAMLANDI</p>
        <h2 className="mt-2 text-2xl font-black">Güzel çalışma!</h2>
        <p className="mt-2 text-sm text-muted-foreground">{selectedDeck?.name} destesindeki tekrar turunu tamamladın.</p>
        <div className="mx-auto mt-6 grid max-w-sm grid-cols-2 gap-3">
          <div className="rounded-2xl border border-emerald-100 bg-white p-4 dark:border-emerald-400/15 dark:bg-slate-900"><p className="text-3xl font-black tabular-nums text-emerald-600">{known}</p><p className="mt-1 text-xs font-semibold text-muted-foreground">Öğrendim dediğin</p></div>
          <div className="rounded-2xl border border-amber-100 bg-white p-4 dark:border-amber-400/15 dark:bg-slate-900"><p className="text-3xl font-black tabular-nums text-amber-600">{retryIds.length}</p><p className="mt-1 text-xs font-semibold text-muted-foreground">Tekrar ettiğin</p></div>
        </div>
        <p className="mt-4 text-xs text-muted-foreground">İlk turda {firstPassCount} kart çalıştın. Tekrar işaretlediklerin ek turda yeniden gösterildi.</p>
        <div className="mt-6 flex flex-col justify-center gap-2 sm:flex-row">
          <button type="button" onClick={() => start()} className="inline-flex min-h-12 items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-violet-600 to-indigo-600 px-5 text-sm font-extrabold text-white"><RotateCcw className="h-4 w-4" /> Aynı desteyi yeniden çalış</button>
          <button type="button" onClick={returnToDecks} className="inline-flex min-h-12 items-center justify-center gap-2 rounded-xl border border-slate-200 bg-white px-5 text-sm font-bold text-slate-700 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200"><ArrowLeft className="h-4 w-4" /> Dönem seç</button>
        </div>
      </section>
    );
  }

  return (
    <section className="mx-auto max-w-2xl space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-violet-100 bg-white/90 p-4 shadow-sm dark:border-violet-400/15 dark:bg-slate-900/90">
        <div>
          <p className="text-[10px] font-black uppercase tracking-[.17em] text-violet-600 dark:text-violet-300">{selectedDeck?.name}</p>
          <p className="mt-1 text-sm font-semibold text-muted-foreground">Kart {Math.min(index + 1, deck.length)} / {deck.length}</p>
        </div>
        <div className="flex items-center gap-2">
          <div className="rounded-xl bg-emerald-50 px-3 py-2 text-right dark:bg-emerald-400/10"><p className="text-lg font-black tabular-nums text-emerald-700 dark:text-emerald-200">{known}</p><p className="text-[10px] text-emerald-700 dark:text-emerald-200">Öğrendim</p></div>
          <button type="button" onClick={returnToDecks} className="inline-flex h-10 items-center gap-1 rounded-xl border border-slate-200 px-3 text-xs font-bold text-slate-600 dark:border-slate-700 dark:text-slate-300"><ArrowLeft className="h-4 w-4" /> Deste</button>
        </div>
      </div>
      <div className="h-2 overflow-hidden rounded-full bg-violet-100 dark:bg-slate-800"><div className="h-full rounded-full bg-gradient-to-r from-violet-600 to-sky-500 transition-all" style={{ width: progress + "%" }} /></div>

      {card && (
        <div className="relative min-h-[390px] overflow-hidden rounded-[2rem] border-2 border-fuchsia-200 bg-gradient-to-br from-white via-fuchsia-50 to-violet-100 p-5 text-slate-900 shadow-[0_24px_55px_-32px_rgba(192,38,211,.5)] sm:min-h-[470px] sm:p-9 dark:border-fuchsia-400/20 dark:from-slate-900 dark:via-violet-950/60 dark:to-fuchsia-950/40 dark:text-white">
          <div aria-hidden="true" className="pointer-events-none absolute inset-3 rounded-[1.5rem] border border-fuchsia-200/80 dark:border-fuchsia-300/15" />
          <div aria-hidden="true" className="pointer-events-none absolute -right-16 -top-16 h-48 w-48 rounded-full bg-fuchsia-200/50 blur-2xl dark:bg-fuchsia-400/10" />
          <div aria-hidden="true" className="pointer-events-none absolute bottom-8 left-8 h-24 w-24 rounded-full bg-violet-200/40 blur-2xl dark:bg-violet-400/10" />
          <div className="relative flex min-h-[350px] flex-col sm:min-h-[410px]">
            <div className="flex items-center justify-between gap-2">
              <span className="rounded-full border border-fuchsia-200 bg-white/85 px-3 py-1.5 text-[10px] font-extrabold tracking-[.13em] text-fuchsia-700 shadow-sm dark:border-fuchsia-300/20 dark:bg-slate-900/80 dark:text-fuchsia-200">{isRetry ? "TEKRAR KARTI" : "BİLGİ KARTI"}</span>
              <span className="text-xs font-semibold text-violet-600 dark:text-violet-200">{card.front && card.back ? "Konu bilgisi" : direction === "mixed" ? "Karışık mod" : direction === "author" ? "Yazar → Eser" : "Eser → Yazar"}</span>
            </div>
            <div className="flex flex-1 flex-col items-center justify-center py-9 text-center">
              <p className="text-[11px] font-black tracking-[.22em] text-fuchsia-700 dark:text-fuchsia-200">{flipped ? "CEVAP" : card.front && card.back ? (card.category ?? "KONU BİLGİSİ") : frontIsAuthor ? "YAZAR" : "ESER"}</p>
              {!flipped ? (
                <h2 className="mt-6 max-w-full text-2xl font-black leading-tight tracking-tight text-slate-900 sm:text-3xl dark:text-white">{card.front && card.back ? card.front : frontIsAuthor ? card.author : card.work}</h2>
              ) : (
                <div className="mt-6 max-w-full space-y-3">
                  {card.front && card.back ? (
                    <>
                      <p className="whitespace-pre-line text-base font-semibold leading-7 sm:text-lg">{card.back}</p>
                      {card.note && <p className="whitespace-pre-line rounded-2xl border border-violet-200/70 bg-white/70 p-4 text-sm leading-6 text-slate-600 dark:border-violet-300/15 dark:bg-slate-900/60 dark:text-slate-300">{card.note}</p>}
                      {card.source && card.sourceUrl && <a href={card.sourceUrl} target="_blank" rel="noreferrer" className="inline-flex text-xs font-bold text-violet-700 underline underline-offset-4 dark:text-violet-200">Kaynak: {card.source} ↗</a>}
                    </>
                  ) : frontIsAuthor ? (
                    <><h2 className="text-2xl font-black leading-tight sm:text-3xl">{card.work}</h2>{card.genre && <p className="text-sm font-semibold text-violet-700 dark:text-violet-200">Tür: {card.genre}</p>}</>
                  ) : (
                    <><h2 className="text-2xl font-black leading-tight sm:text-3xl">{card.author}</h2>{card.genre && <p className="text-sm font-semibold text-violet-700 dark:text-violet-200">Tür: {card.genre}</p>}</>
                  )}
                </div>
              )}
              {!flipped && <p className="mt-6 max-w-xs text-sm leading-6 text-slate-600 dark:text-slate-300">Cevabı zihninden söyle, ardından kartı çevir.</p>}
            </div>
            {!flipped && <button type="button" onClick={() => setFlipped(true)} className="min-h-12 rounded-2xl bg-gradient-to-r from-violet-600 to-fuchsia-600 px-5 font-extrabold text-white shadow-lg shadow-violet-600/20 transition hover:-translate-y-0.5 hover:shadow-xl">Dokun ve çevir <span className="ml-2">↻</span></button>}
          </div>
        </div>
      )}

      {flipped && <div className="grid grid-cols-[1fr_1.3fr] gap-3"><button type="button" onClick={() => advance(false)} className="min-h-14 rounded-2xl border border-amber-300 bg-amber-50 px-3 text-sm font-extrabold text-amber-800 shadow-sm transition hover:bg-amber-100 dark:border-amber-400/20 dark:bg-amber-400/10 dark:text-amber-200">↻ Tekrar et</button><button type="button" onClick={() => advance(true)} className="min-h-14 rounded-2xl bg-gradient-to-r from-emerald-500 to-teal-600 px-3 text-base font-extrabold text-white shadow-lg shadow-emerald-600/20 transition hover:-translate-y-0.5 hover:shadow-xl">✓ Öğrendim</button></div>}
      <p className="text-center text-xs text-muted-foreground">“Tekrar et” dediğin kart destenin sonuna eklenir ve oturum bitmeden bir kez daha gösterilir.</p>
      <button type="button" onClick={returnToDecks} className="mx-auto block text-xs text-muted-foreground underline underline-offset-4">Oturumu bitir ve dönem seç</button>
    </section>
  );
}

function selectedCountLabel(count: number, all?: boolean) {
  return all ? `${count} kart · bütün dönemler` : `${count} yazar–eser ve konu kartı`;
}
