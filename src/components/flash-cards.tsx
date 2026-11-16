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
      <div className="flex items-center justify-between gap-3">
        <div><p className="text-xs font-semibold uppercase tracking-wider text-primary">FLASH CARD SESSION</p><p className="mt-1 text-sm text-muted-foreground">Kart {Math.min(index + 1, deck.length)} / {deck.length}</p></div>
        <div className="rounded-xl bg-muted px-3 py-2 text-right"><p className="text-lg font-bold tabular-nums">{known}</p><p className="text-[11px] text-muted-foreground">Bildiğim</p></div>
      </div>
      <div className="h-2 overflow-hidden rounded-full bg-muted"><div className="h-full rounded-full bg-gradient-to-r from-indigo-500 to-violet-500 transition-all" style={{ width: progress + "%" }} /></div>
      {card && (
        <div className="relative overflow-hidden rounded-[2rem] border bg-gradient-to-br from-slate-950 via-indigo-950 to-violet-950 p-6 text-white shadow-xl sm:min-h-[330px] sm:p-9">
          <div className="absolute -right-16 -top-16 h-48 w-48 rounded-full bg-violet-400/10 blur-2xl" />
          <div className="relative flex min-h-[270px] flex-col">
            <div className="flex items-center justify-between"><span className="rounded-full border border-white/20 bg-white/10 px-3 py-1 text-xs text-indigo-100">{isRetry ? "TEKRAR KARTI" : "HATIRLAMA KARTI"}</span><span className="text-sm text-indigo-200">{direction === "mixed" ? "Karışık mod" : direction === "author" ? "Yazar → Eser" : "Eser → Yazar"}</span></div>
            <div className="flex flex-1 flex-col items-center justify-center py-8 text-center">
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-indigo-200">{flipped ? "CEVAP" : frontIsAuthor ? "YAZAR" : "ESER"}</p>
              {!flipped ? <h2 className="mt-4 text-3xl font-extrabold tracking-tight sm:text-4xl">{frontIsAuthor ? card.author : card.work}</h2> : <div className="mt-4 space-y-3">{frontIsAuthor ? <><h2 className="text-2xl font-bold sm:text-3xl">{card.work}</h2>{card.genre && <p className="text-sm text-indigo-200">Tür: {card.genre}</p>}</> : <><h2 className="text-2xl font-bold sm:text-3xl">{card.author}</h2>{card.genre && <p className="text-sm text-indigo-200">Tür: {card.genre}</p>}</>}</div>}
              {!flipped && <p className="mt-4 text-sm text-indigo-200">Cevabı zihninden söyle, sonra kartı çevir.</p>}
            </div>
            {!flipped && <button type="button" onClick={() => setFlipped(true)} className="min-h-12 rounded-xl bg-white px-5 font-bold text-slate-950 transition hover:bg-indigo-100">Kartı çevir <span className="ml-2">↻</span></button>}
          </div>
        </div>
      )}
      {flipped && <div className="grid grid-cols-2 gap-3"><button type="button" onClick={() => advance(false)} className="min-h-12 rounded-xl border border-amber-500/40 bg-amber-500/10 px-3 text-sm font-semibold text-amber-700 transition hover:bg-amber-500/20 dark:text-amber-300">↻ Tekrar et</button><button type="button" onClick={() => advance(true)} className="min-h-12 rounded-xl bg-emerald-600 px-3 text-sm font-semibold text-white transition hover:bg-emerald-700">✓ Biliyorum</button></div>}
      <p className="text-center text-xs text-muted-foreground">“Tekrar et” dediğin kart oturumun sonuna eklenir ve bir kez daha gösterilir.</p>
      <button type="button" onClick={() => { setStarted(false); setFinished(false); }} className="mx-auto block text-xs text-muted-foreground underline underline-offset-4">Oturumu bitir</button>
    </section>
  );
}
