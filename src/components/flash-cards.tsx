"use client";

import { useMemo, useState } from "react";

type Pair = { id: string; author: string; work: string; genre: string | null };
type Direction = "author" | "work" | "mixed";

function shuffle<T>(items: T[]): T[] {
  const copy = [...items];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

export function FlashCards({ pairs }: { pairs: Pair[] }) {
  const [direction, setDirection] = useState<Direction>("author");
  const [deck, setDeck] = useState<Pair[]>([]);
  const [index, setIndex] = useState(0);
  const [flipped, setFlipped] = useState(false);
  const [known, setKnown] = useState(0);
  const [retryIds, setRetryIds] = useState<string[]>([]);
  const [started, setStarted] = useState(false);
  const [finished, setFinished] = useState(false);

  const card = deck[index];
  const isRetry = Boolean(card && retryIds.includes(card.id) && deck.slice(0, index).some((item) => item.id === card.id));

  function start() {
    const next = shuffle(pairs).slice(0, Math.min(20, pairs.length));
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
    if (markKnown) {
      setKnown((value) => value + 1);
    } else if (!retryIds.includes(card.id)) {
      setRetryIds((value) => [...value, card.id]);
      setDeck((value) => [...value, card]);
    }
    const nextIndex = index + 1;
    setFlipped(false);
    if (nextIndex >= deck.length + (!markKnown && !retryIds.includes(card.id) ? 1 : 0)) {
      setIndex(nextIndex);
      setFinished(true);
    } else {
      setIndex(nextIndex);
    }
  }

  const progress = deck.length ? Math.min(100, Math.round((index / deck.length) * 100)) : 0;
  const frontIsAuthor = direction === "author" || (direction === "mixed" && index % 2 === 0);

  if (pairs.length === 0) {
    return <div className="rounded-2xl border p-6 text-sm text-muted-foreground">Henüz yayımlanmış yazar-eser eşleşmesi bulunamadı. İçerikler eklendikçe kartlar burada görünecek.</div>;
  }

  if (!started) {
    return (
      <section className="space-y-5">
        <div className="grid gap-3 sm:grid-cols-3">
          <div className="rounded-2xl border bg-card p-4"><p className="text-xs text-muted-foreground">Kart havuzu</p><p className="mt-1 text-2xl font-bold">{pairs.length}</p><p className="text-xs text-muted-foreground">yayımlanmış eşleşme</p></div>
          <div className="rounded-2xl border bg-card p-4"><p className="text-xs text-muted-foreground">Oturum</p><p className="mt-1 text-2xl font-bold">20 kart</p><p className="text-xs text-muted-foreground">her turda karışık seçim</p></div>
          <div className="rounded-2xl border bg-card p-4"><p className="text-xs text-muted-foreground">Çalışma şekli</p><p className="mt-1 text-2xl font-bold">Aktif hatırlama</p><p className="text-xs text-muted-foreground">cevabı gör, kendini değerlendir</p></div>
        </div>
        <div className="rounded-3xl border bg-gradient-to-br from-slate-950 via-indigo-950 to-violet-950 p-5 text-white shadow-lg sm:p-7">
          <div className="flex items-center gap-2 text-sm font-medium text-indigo-200"><span className="rounded-full bg-white/10 px-3 py-1">FLASH CARD STUDIO</span><span>✦</span><span>AYT Edebiyat</span></div>
          <h2 className="mt-5 text-2xl font-bold sm:text-3xl">Bilgiyi ezberleme, hatırlayarak öğren.</h2>
          <p className="mt-2 max-w-xl text-sm leading-6 text-indigo-100">Kartı çevir, cevabını kontrol et. Zorlandığın kartlar oturumun sonunda tekrar karşına çıksın.</p>
          <div className="mt-6 grid gap-2 sm:grid-cols-3">
            <button type="button" onClick={() => setDirection("author")} className={`rounded-xl border p-3 text-left text-sm transition ${direction === "author" ? "border-white bg-white/15" : "border-white/20 bg-white/5 hover:bg-white/10"}`}><span className="block font-semibold">Yazar → Eser</span><span className="mt-1 block text-xs text-indigo-200">Yazarı gör, eserleri hatırla</span></button>
            <button type="button" onClick={() => setDirection("work")} className={`rounded-xl border p-3 text-left text-sm transition ${direction === "work" ? "border-white bg-white/15" : "border-white/20 bg-white/5 hover:bg-white/10"}`}><span className="block font-semibold">Eser → Yazar</span><span className="mt-1 block text-xs text-indigo-200">Eseri gör, yazarını bul</span></button>
            <button type="button" onClick={() => setDirection("mixed")} className={`rounded-xl border p-3 text-left text-sm transition ${direction === "mixed" ? "border-white bg-white/15" : "border-white/20 bg-white/5 hover:bg-white/10"}`}><span className="block font-semibold">Karışık mod</span><span className="mt-1 block text-xs text-indigo-200">İki yön dönüşümlü gelsin</span></button>
          </div>
          <button type="button" onClick={start} className="mt-5 inline-flex min-h-12 w-full items-center justify-center rounded-xl bg-white px-5 font-bold text-slate-950 transition hover:bg-indigo-100 sm:w-auto">Çalışmaya başla <span className="ml-2">→</span></button>
        </div>
      </section>
    );
  }

  if (finished) {
    return (
      <section className="rounded-3xl border bg-card p-6 text-center shadow-sm sm:p-9">
        <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-emerald-500/10 text-3xl">✦</div>
        <p className="mt-4 text-sm font-semibold text-primary">OTURUM TAMAMLANDI</p>
        <h2 className="mt-2 text-2xl font-bold">Güzel çalışma!</h2>
        <p className="mt-2 text-muted-foreground">İlk turda {Math.min(20, pairs.length)} kart çalıştın. {known} kartı bildiğini işaretledin.</p>
        <div className="mx-auto mt-5 grid max-w-sm grid-cols-2 gap-3">
          <div className="rounded-2xl bg-emerald-500/10 p-4"><p className="text-2xl font-bold text-emerald-600">{known}</p><p className="text-xs text-muted-foreground">Bildiğin kart</p></div>
          <div className="rounded-2xl bg-amber-500/10 p-4"><p className="text-2xl font-bold text-amber-600">{Math.max(0, Math.min(20, pairs.length) - known)}</p><p className="text-xs text-muted-foreground">Tekrar gerektiren</p></div>
        </div>
        <button type="button" onClick={start} className="mt-6 min-h-11 rounded-xl bg-primary px-6 font-semibold text-primary-foreground">Yeni oturum başlat</button>
      </section>
    );
  }

  return (
    <section className="mx-auto max-w-2xl space-y-4">
      <div className="flex items-center justify-between gap-3 rounded-2xl border border-violet-100 bg-white/85 p-4 shadow-sm dark:border-violet-400/15 dark:bg-slate-900/80">
        <div><p className="text-xs font-semibold uppercase tracking-wider text-primary">FLASH CARD SESSION</p><p className="mt-1 text-sm text-muted-foreground">Kart {Math.min(index + 1, deck.length)} / {deck.length}</p></div>
        <div className="rounded-xl bg-muted px-3 py-2 text-right"><p className="text-lg font-bold tabular-nums">{known}</p><p className="text-[11px] text-muted-foreground">Bildiğim</p></div>
      </div>
      <div className="h-2 overflow-hidden rounded-full bg-violet-100 dark:bg-slate-800"><div className="h-full rounded-full bg-gradient-to-r from-indigo-500 to-violet-500 transition-all" style={{ width: progress + "%" }} /></div>
      {card && (
        <div className="relative min-h-[390px] overflow-hidden rounded-[2rem] border-2 border-fuchsia-200 bg-gradient-to-br from-white via-fuchsia-50 to-violet-100 p-5 text-slate-900 shadow-[0_24px_55px_-32px_rgba(192,38,211,.5)] sm:min-h-[470px] sm:p-9 dark:border-fuchsia-400/20 dark:from-slate-900 dark:via-violet-950/60 dark:to-fuchsia-950/40 dark:text-white">
          <div aria-hidden="true" className="pointer-events-none absolute inset-3 rounded-[1.5rem] border border-fuchsia-200/80 dark:border-fuchsia-300/15" />
          <div aria-hidden="true" className="pointer-events-none absolute -right-16 -top-16 h-48 w-48 rounded-full bg-fuchsia-200/50 blur-2xl dark:bg-fuchsia-400/10" />
          <div aria-hidden="true" className="pointer-events-none absolute bottom-8 left-8 h-24 w-24 rounded-full bg-violet-200/40 blur-2xl dark:bg-violet-400/10" />
          <div className="relative flex min-h-[350px] flex-col sm:min-h-[410px]">
            <div className="flex items-center justify-between gap-2">
              <span className="rounded-full border border-fuchsia-200 bg-white/85 px-3 py-1.5 text-[10px] font-extrabold tracking-[.13em] text-fuchsia-700 shadow-sm dark:border-fuchsia-300/20 dark:bg-slate-900/80 dark:text-fuchsia-200">{isRetry ? "TEKRAR KARTI" : "BİLGİ KARTI"}</span>
              <span className="text-xs font-semibold text-violet-600 dark:text-violet-200">{direction === "mixed" ? "Karışık mod" : direction === "author" ? "Yazar → Eser" : "Eser → Yazar"}</span>
            </div>
            <div className="flex flex-1 flex-col items-center justify-center py-9 text-center">
              <p className="text-[11px] font-black tracking-[.22em] text-fuchsia-700 dark:text-fuchsia-200">{flipped ? "CEVAP" : frontIsAuthor ? "YAZAR" : "ESER"}</p>
              {!flipped ? (
                <h2 className="mt-6 max-w-full text-3xl font-black leading-tight tracking-tight text-slate-900 sm:text-4xl dark:text-white">{frontIsAuthor ? card.author : card.work}</h2>
              ) : (
                <div className="mt-6 space-y-3">
                  {frontIsAuthor ? (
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
      <p className="text-center text-xs text-muted-foreground">“Tekrar et” dediğin kart oturumun sonuna eklenir ve bir kez daha gösterilir.</p>
      <button type="button" onClick={() => { setStarted(false); setFinished(false); }} className="mx-auto block text-xs text-muted-foreground underline underline-offset-4">Oturumu bitir</button>
    </section>
  );
}
