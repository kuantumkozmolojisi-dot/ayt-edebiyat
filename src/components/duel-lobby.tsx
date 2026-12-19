"use client";

import { useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import { ArrowRight, Loader2, Radio, ShieldCheck, Swords, Users } from "lucide-react";
import { Button } from "@/components/ui/button";
import { createDuelAction } from "@/app/oyunlar/duello/actions";

type Counts = { all: number; easy: number; medium: number; hard: number };
type Period = { id: string; name: string; sort_order: number; counts: Counts };
type Topic = { id: string; title: string; period_id: string; sort_order: number; counts: Counts };
type Props = { isAuthenticated: boolean; totalCounts: Counts; periods: Period[]; topics: Topic[] };
type Mode = "all" | "period" | "topic";
type Difficulty = "all" | "easy" | "medium" | "hard";

const difficultyNames: Record<Difficulty, string> = { all: "Karışık", easy: "Kolay", medium: "Orta", hard: "Zor" };
const questionOptions = [5, 10, 15] as const;
const timeOptions = [15, 20, 30] as const;
const playerOptions = [1, 2, 3, 4, 5, 6, 8, 10, 20, 50] as const;

export function DuelLobby({ isAuthenticated, totalCounts, periods, topics }: Props) {
  const router = useRouter();
  const [mode, setMode] = useState<Mode>("all");
  const [periodId, setPeriodId] = useState(periods[0]?.id ?? "");
  const [topicId, setTopicId] = useState("");
  const [difficulty, setDifficulty] = useState<Difficulty>("all");
  const [questionCount, setQuestionCount] = useState<5 | 10 | 15>(10);
  const [timeLimit, setTimeLimit] = useState<15 | 20 | 30>(20);
  const [maxPlayers, setMaxPlayers] = useState(2);
  const [customPlayers, setCustomPlayers] = useState("");
  const [roomCode, setRoomCode] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const chosenPeriod = periods.find((item) => item.id === periodId) ?? periods[0];
  const visibleTopics = topics.filter((item) => item.period_id === (chosenPeriod?.id ?? ""));
  const chosenTopic = visibleTopics.find((item) => item.id === topicId) ?? visibleTopics[0];
  const selectedCounts = useMemo(() => {
    if (mode === "period") return chosenPeriod?.counts ?? totalCounts;
    if (mode === "topic") return chosenTopic?.counts ?? totalCounts;
    return totalCounts;
  }, [mode, chosenPeriod, chosenTopic, totalCounts]);
  const available = selectedCounts[difficulty];
  const safeQuestionCount = (questionOptions.includes(questionCount) && questionCount <= available
    ? questionCount
    : (questionOptions.filter((value) => value <= available).at(-1) ?? 5)) as 5 | 10 | 15;
  const playerValue = customPlayers.trim() ? Number(customPlayers) : maxPlayers;
  const playersValid = customPlayers.trim() !== "0" && (playerValue === 0 || (Number.isInteger(playerValue) && playerValue >= 1 && playerValue <= 100));
  const playerLabel = playerValue === 0 ? "Sınırsız oyunculu" : playerValue + " kişilik";

  function goToRoom(code: string) {
    router.push("/duello/" + encodeURIComponent(code));
  }

  async function createRoom() {
    setError("");
    if (!isAuthenticated) {
      router.push("/giris?next=" + encodeURIComponent("/oyunlar/duello"));
      return;
    }
    if (available < 5) {
      setError("Bu seçimde en az 5 doğrulanmış soru bulunmalı.");
      return;
    }
    if (!playersValid) {
      setError("Oyuncu sayısı 1 ile 100 arasında olmalı ya da sınırsız seçilmeli.");
      return;
    }
    setLoading(true);
    try {
      const result = await createDuelAction({
        subject: "ayt_edebiyat",
        mode,
        periodId: mode === "period" ? (chosenPeriod?.id ?? null) : null,
        topicId: mode === "topic" ? (chosenTopic?.id ?? null) : null,
        difficulty,
        questionCount: safeQuestionCount,
        timeLimitSeconds: timeLimit,
        maxPlayers: playerValue,
      });
      if (!result.ok) {
        setError(result.error ?? "Düello odası oluşturulamadı.");
        return;
      }
      goToRoom(String(result.data.code));
    } catch {
      setError("Düello oluşturulurken bağlantı hatası oluştu.");
    } finally {
      setLoading(false);
    }
  }

  function joinRoom() {
    const code = roomCode.toUpperCase().replace(/[^A-F0-9]/g, "").slice(0, 8);
    if (code.length !== 8) {
      setError("Davet kodu 8 karakter olmalı.");
      return;
    }
    if (!isAuthenticated) {
      router.push("/giris?next=" + encodeURIComponent("/duello/" + code));
      return;
    }
    goToRoom(code);
  }

  return (
    <div className="space-y-6">
      <section className="relative overflow-hidden rounded-[2rem] border border-violet-100 bg-gradient-to-br from-white via-violet-50 to-sky-50 p-5 shadow-xl shadow-violet-950/[0.06] sm:p-8 dark:border-violet-400/15 dark:from-slate-900 dark:via-violet-950/35 dark:to-sky-950/25">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <span className="inline-flex items-center gap-2 rounded-full border border-violet-200 bg-white/85 px-3 py-1.5 text-[10px] font-black tracking-[.18em] text-violet-700 dark:border-violet-300/15 dark:bg-slate-900/80 dark:text-violet-200"><Radio className="h-3.5 w-3.5 text-emerald-500" /> CANLI ÇOK OYUNCULU YARIŞ</span>
            <h1 className="mt-3 flex items-center gap-3 text-3xl font-black tracking-tight text-slate-900 sm:text-4xl dark:text-white"><Swords className="h-8 w-8 text-violet-600 dark:text-violet-300" /> Düello</h1>
            <p className="mt-2 max-w-xl text-sm leading-6 text-slate-600 sm:text-base dark:text-slate-300">Tek kişi, arkadaş grubun veya sınırsız katılımcıyla aynı soruları aynı anda çöz. Katılımcı sayısını oda sahibi belirler.</p>
          </div>
          <span className="rounded-full border border-amber-200 bg-amber-50 px-3 py-2 text-xs font-extrabold text-amber-800 dark:border-amber-300/15 dark:bg-amber-400/10 dark:text-amber-200">⚔️ {totalCounts.all} soru havuzu</span>
        </div>
        <div className="mt-5 grid gap-3 sm:grid-cols-3">
          <div className="rounded-2xl border border-white bg-white/85 p-4 dark:border-slate-700 dark:bg-slate-900/75"><p className="text-xs font-semibold text-muted-foreground">Esnek katılımcı sayısı</p><p className="mt-1 text-2xl font-black text-violet-700 dark:text-violet-200">1 – ∞</p></div>
          <div className="rounded-2xl border border-white bg-white/85 p-4 dark:border-slate-700 dark:bg-slate-900/75"><p className="text-xs font-semibold text-muted-foreground">Soru seçenekleri</p><p className="mt-1 text-2xl font-black text-sky-700 dark:text-sky-200">5 / 10 / 15</p></div>
          <div className="rounded-2xl border border-white bg-white/85 p-4 dark:border-slate-700 dark:bg-slate-900/75"><p className="text-xs font-semibold text-muted-foreground">Gerçek zamanlı oda durumu</p><p className="mt-1 text-2xl font-black text-emerald-700 dark:text-emerald-200">Appwrite</p></div>
        </div>
      </section>

      <div className="grid gap-5 lg:grid-cols-[1.15fr_0.85fr]">
        <section className="rounded-3xl border bg-card p-5 shadow-sm sm:p-6">
          <div className="flex items-center gap-3"><span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-violet-100 text-violet-700 dark:bg-violet-400/15 dark:text-violet-200"><Swords className="h-5 w-5" /></span><div><p className="text-xs font-extrabold uppercase tracking-wider text-violet-700 dark:text-violet-300">Yeni oda</p><h2 className="text-xl font-extrabold">Düello ayarlarını seç</h2></div></div>
          <div className="mt-6 space-y-5">
            <div>
              <p className="mb-2 text-xs font-bold uppercase tracking-wider text-muted-foreground">Katılımcı sayısı</p>
              <div className="grid grid-cols-4 gap-2 sm:grid-cols-6">
                {playerOptions.map((value) => <button key={value} type="button" aria-pressed={!customPlayers && maxPlayers === value} onClick={() => { setMaxPlayers(value); setCustomPlayers(""); setError(""); }} className={"rounded-xl border py-3 text-sm font-bold transition " + (!customPlayers && maxPlayers === value ? "border-violet-400 bg-violet-50 text-violet-800 ring-2 ring-violet-100 dark:bg-violet-400/10 dark:text-violet-100" : "hover:border-violet-200")}>{value}</button>)}
                <button type="button" aria-pressed={!customPlayers && maxPlayers === 0} onClick={() => { setMaxPlayers(0); setCustomPlayers(""); setError(""); }} className={"rounded-xl border py-3 text-xs font-extrabold transition " + (!customPlayers && maxPlayers === 0 ? "border-violet-400 bg-violet-50 text-violet-800 ring-2 ring-violet-100 dark:bg-violet-400/10 dark:text-violet-100" : "hover:border-violet-200")}>Sınırsız</button>
              </div>
              <label htmlFor="duel-custom-players" className="mt-3 flex flex-wrap items-center gap-2 text-xs text-muted-foreground">Özel sayı (1–100):
                <input id="duel-custom-players" inputMode="numeric" value={customPlayers} onChange={(event) => { setCustomPlayers(event.target.value.replace(/[^0-9]/g, "").slice(0, 3)); setError(""); }} placeholder="örn. 25" className="h-10 w-24 rounded-xl border bg-background px-3 text-center text-sm font-bold text-foreground outline-none focus:border-violet-400" />
              </label>
              <p className="mt-2 text-xs leading-5 text-muted-foreground">{playerValue === 0 ? "Davet kodunu alan herkes katılabilir. Oda sahibi istediği anda başlatabilir." : playerValue === 1 ? "Tek kişilik deneme maçı açabilirsin." : playerValue + " kişi katılabilir; oda sahibi katılımcılar hazır olduğunda maçı başlatır."}</p>
            </div>

            <div>
              <p className="mb-2 text-xs font-bold uppercase tracking-wider text-muted-foreground">Soru alanı</p>
              <div className="grid grid-cols-3 gap-2">
                {([["all", "Genel"], ["period", "Dönem"], ["topic", "Konu"]] as const).map(([value, label]) => <button key={value} type="button" onClick={() => { setMode(value); setError(""); }} className={"rounded-xl border p-3 text-sm font-bold transition " + (mode === value ? "border-violet-400 bg-violet-50 ring-2 ring-violet-100 dark:bg-violet-400/10 dark:ring-violet-400/10" : "hover:border-violet-200")}>{label}</button>)}
              </div>
            </div>

            {mode === "period" && <div><label htmlFor="duel-period" className="mb-2 block text-xs font-bold uppercase tracking-wider text-muted-foreground">Dönem</label><select id="duel-period" value={chosenPeriod?.id ?? ""} onChange={(event) => { setPeriodId(event.target.value); setQuestionCount(5); }} className="h-12 w-full rounded-xl border bg-background px-3 text-sm">{periods.map((item) => <option key={item.id} value={item.id}>{item.name} · {item.counts.all} soru</option>)}</select></div>}

            {mode === "topic" && <div className="space-y-3"><div><label htmlFor="duel-topic-period" className="mb-2 block text-xs font-bold uppercase tracking-wider text-muted-foreground">Dönem</label><select id="duel-topic-period" value={chosenPeriod?.id ?? ""} onChange={(event) => { setPeriodId(event.target.value); setTopicId(""); setQuestionCount(5); }} className="h-12 w-full rounded-xl border bg-background px-3 text-sm">{periods.map((item) => <option key={item.id} value={item.id}>{item.name}</option>)}</select></div><div><label htmlFor="duel-topic" className="mb-2 block text-xs font-bold uppercase tracking-wider text-muted-foreground">Konu</label><select id="duel-topic" value={chosenTopic?.id ?? ""} onChange={(event) => { setTopicId(event.target.value); setQuestionCount(5); }} className="h-12 w-full rounded-xl border bg-background px-3 text-sm">{visibleTopics.map((item) => <option key={item.id} value={item.id}>{item.title} · {item.counts.all} soru</option>)}</select></div></div>}

            <div><p className="mb-2 text-xs font-bold uppercase tracking-wider text-muted-foreground">Zorluk</p><div className="grid grid-cols-4 gap-2">{(["all", "easy", "medium", "hard"] as Difficulty[]).map((value) => <button key={value} type="button" disabled={selectedCounts[value] < 5} onClick={() => { setDifficulty(value); setQuestionCount(5); }} className={"rounded-xl border px-2 py-3 text-center text-xs font-bold transition disabled:opacity-35 " + (difficulty === value ? "border-violet-400 bg-violet-50 text-violet-800 dark:bg-violet-400/10 dark:text-violet-100" : "hover:border-violet-200")}>{difficultyNames[value]}<span className="mt-1 block text-[10px] text-muted-foreground">{selectedCounts[value]}</span></button>)}</div></div>

            <div className="grid gap-4 sm:grid-cols-2">
              <div><p className="mb-2 text-xs font-bold uppercase tracking-wider text-muted-foreground">Soru sayısı</p><div className="grid grid-cols-3 gap-2">{questionOptions.map((value) => <button key={value} type="button" disabled={available < value} onClick={() => setQuestionCount(value)} className={"rounded-xl border py-3 text-sm font-bold disabled:opacity-30 " + (safeQuestionCount === value ? "border-violet-400 bg-violet-50 text-violet-800 dark:bg-violet-400/10 dark:text-violet-100" : "hover:border-violet-200")}>{value}</button>)}</div></div>
              <div><p className="mb-2 text-xs font-bold uppercase tracking-wider text-muted-foreground">Soru süresi</p><div className="grid grid-cols-3 gap-2">{timeOptions.map((value) => <button key={value} type="button" onClick={() => setTimeLimit(value)} className={"rounded-xl border py-3 text-sm font-bold " + (timeLimit === value ? "border-cyan-400 bg-cyan-50 text-cyan-800 dark:bg-cyan-400/10 dark:text-cyan-100" : "hover:border-cyan-200")}>{value} sn</button>)}</div></div>
            </div>

            <div className="flex items-start gap-2 rounded-xl bg-emerald-50 p-3 text-xs leading-5 text-emerald-900 dark:bg-emerald-400/10 dark:text-emerald-100"><ShieldCheck className="mt-0.5 h-4 w-4 shrink-0" /><p>Yayımlanmış ve doğrulanmış sorular kullanılır. Herkes aynı soru sırasını ve sunucu saatini kullanır. Doğru cevaplar tur bitmeden gösterilmez.</p></div>
            {error && <p role="alert" className="rounded-xl bg-rose-50 p-3 text-sm text-rose-700 dark:bg-rose-400/10 dark:text-rose-200">{error}</p>}
            {available < 5 && <p className="text-xs font-semibold text-amber-700 dark:text-amber-300">Bu seçimde en az 5 uygun soru bulunmuyor.</p>}
            <Button type="button" onClick={createRoom} disabled={loading || available < 5 || !playersValid} className="h-12 w-full text-base">{loading ? <><Loader2 className="h-4 w-4 animate-spin" /> Oda hazırlanıyor...</> : <>{playerLabel} oda oluştur <ArrowRight className="h-4 w-4" /></>}</Button>
            {!isAuthenticated && <p className="text-center text-xs text-muted-foreground">Oda oluşturmak ve katılmak için hesabınla giriş yapmalısın.</p>}
          </div>
        </section>

        <div className="space-y-5">
          <section className="rounded-3xl border bg-card p-5 shadow-sm sm:p-6">
            <div className="flex items-center gap-3"><span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-cyan-100 text-cyan-800 dark:bg-cyan-400/15 dark:text-cyan-200"><Users className="h-5 w-5" /></span><div><p className="text-xs font-extrabold uppercase tracking-wider text-cyan-700 dark:text-cyan-300">Davet kodu</p><h2 className="text-xl font-extrabold">Düelloya katıl</h2></div></div>
            <label htmlFor="duel-room-code" className="mt-4 block text-xs font-bold uppercase tracking-wider text-muted-foreground">8 karakterli davet kodu</label>
            <input id="duel-room-code" value={roomCode} onChange={(event) => setRoomCode(event.target.value.toUpperCase().replace(/[^A-F0-9]/g, "").slice(0, 8))} maxLength={8} placeholder="ÖRN: 8A3F2C1D" className="mt-2 h-12 w-full rounded-xl border bg-background px-4 text-center font-mono text-xl font-extrabold tracking-[0.28em]" />
            <Button type="button" variant="outline" onClick={joinRoom} className="mt-3 h-11 w-full">Odaya katıl <ArrowRight className="h-4 w-4" /></Button>
          </section>
          <section className="rounded-3xl border border-violet-200 bg-gradient-to-br from-violet-50 to-sky-50 p-5 dark:border-violet-400/15 dark:from-violet-400/10 dark:to-sky-400/10">
            <h3 className="font-extrabold text-violet-900 dark:text-violet-100">Puanlama</h3>
            <div className="mt-3 space-y-2 text-sm leading-6"><p><strong>Doğru cevap:</strong> 100 puan.</p><p><strong>Hız bonusu:</strong> Kalan her saniye +1 puan.</p><p><strong>Yanlış / boş:</strong> 0 puan.</p><p><strong>Eşitlik:</strong> Daha kısa cevap süresi öne geçer.</p></div>
          </section>
        </div>
      </div>
    </div>
  );
}
