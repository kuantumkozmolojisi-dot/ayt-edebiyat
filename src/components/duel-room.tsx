"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  ArrowLeft, Check, CheckCircle2, Clock3, Copy, Crown, Flag,
  Loader2, Radio, RefreshCw, ShieldCheck, Swords, Timer,
  Trophy, Wifi, WifiOff, Zap
} from "lucide-react";
import type { RealtimeChannel } from "@supabase/supabase-js";
import { createSupabaseBrowserClient } from "@/lib/supabase/client";
import { Button } from "@/components/ui/button";
import {
  advanceDuelAction, createDuelAction, enableDuelSharingAction, forfeitDuelAction,
  getDuelStateAction, heartbeatDuelAction, joinDuelAction,
  setDuelReadyAction, submitDuelAnswerAction
} from "@/app/oyunlar/duello/actions";

type Player = {
  slot: number;
  displayName: string;
  score: number;
  correctCount: number;
  isReady: boolean;
  readyNext: boolean;
  lastSeenAt: string;
  isMe: boolean;
};

type AnswerResult = {
  slot: number;
  displayName: string;
  selectedOption: string | null;
  isCorrect: boolean;
  points: number;
  timeTakenMs: number;
};

type DuelQuestion = {
  position: number;
  body: string;
  optionA: string;
  optionB: string;
  optionC: string;
  optionD: string;
  optionE: string;
  topic: string | null;
  period: string | null;
  deadlineAt: string;
  yourAnswer: string | null;
  opponentAnswered: boolean;
  opponentAnsweredCount?: number;
  opponentsTotal?: number;
  isResolved: boolean;
  resolvedAt: string | null;
  correctOption: string | null;
  explanation: string | null;
  answers: AnswerResult[] | null;
};

type DuelState = {
  room: {
    id: string;
    code: string;
    status: "waiting" | "active" | "completed" | "cancelled" | "expired";
    subject: "ayt_edebiyat" | "tyt_biyoloji";
    maxPlayers: 2 | 3;
    mode: "all" | "period" | "topic";
    difficulty: "all" | "easy" | "medium" | "hard";
    questionCount: number;
    timeLimitSeconds: number;
    currentPosition: number;
    currentQuestionStartedAt: string | null;
    startedAt: string | null;
    completedAt: string | null;
    completionReason: "normal" | "forfeit";
    winnerSlot: number | null;
    shareEnabled: boolean;
  };
  players: Player[];
  question: DuelQuestion | null;
};

type Props = { code: string; userId: string; displayName: string };

const optionLabels = ["A", "B", "C", "D", "E"] as const;
const optionKeys = ["optionA", "optionB", "optionC", "optionD", "optionE"] as const;

function initials(value: string) {
  return value.split(/\s+/).filter(Boolean).slice(0, 2).map((part) => part[0]).join("").toLocaleUpperCase("tr-TR");
}

function formatTime(ms: number) {
  const total = Math.max(0, Math.floor(ms / 1000));
  return String(Math.floor(total / 60)).padStart(2, "0") + ":" + String(total % 60).padStart(2, "0");
}

function formatDuelMode(state: DuelState) {
  const room = state.room;
  const question = state.question;
  if (room.mode === "topic") return question?.topic ?? "Konu düellosu";
  if (room.mode === "period") return question?.period ?? "Dönem düellosu";
  if (room.subject === "tyt_biyoloji") return "TYT Biyoloji · 1. Ünite";
  return "Genel edebiyat";
}

async function copyText(value: string) {
  try {
    await navigator.clipboard.writeText(value);
    return true;
  } catch {
    return false;
  }
}

export function DuelRoom({ code, userId, displayName }: Props) {
  const router = useRouter();
  const [state, setState] = useState<DuelState | null>(null);
  const [loading, setLoading] = useState(true);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const [realtimeOnline, setRealtimeOnline] = useState(false);
  const [onlineCount, setOnlineCount] = useState(0);
  const [now, setNow] = useState(Date.now());
  const [shareUrl, setShareUrl] = useState("");
  const [sharePath, setSharePath] = useState("");
  const [copied, setCopied] = useState(false);
  const [rematchLoading, setRematchLoading] = useState(false);
  const timeoutSubmittedFor = useRef<number | null>(null);
  const autoAdvanceFor = useRef<number | null>(null);

  const refresh = useCallback(async () => {
    const result = await getDuelStateAction(code);
    if (!result.ok) {
      setError(result.error ?? "Düello bilgileri yenilenemedi.");
      return;
    }
    setError("");
    setState(result.data as DuelState);
  }, [code]);

  useEffect(() => {
    let active = true;
    let channel: RealtimeChannel | null = null;
    let pollId: ReturnType<typeof setInterval> | null = null;
    let heartbeatId: ReturnType<typeof setInterval> | null = null;

    async function connect() {
      setLoading(true);
      const joined = await joinDuelAction(code);
      if (!active) return;
      if (!joined.ok) {
        setError(joined.error ?? "Düelloya katılınamadı.");
        setLoading(false);
        return;
      }

      const first = await getDuelStateAction(code);
      if (!active) return;
      if (!first.ok) {
        setError(first.error ?? "Düello odası yüklenemedi.");
        setLoading(false);
        return;
      }

      const initial = first.data as DuelState;
      setState(initial);
      setLoading(false);

      const supabase = createSupabaseBrowserClient();
      try {
        const { data: { session } } = await supabase.auth.getSession();
        if (session?.access_token) {
          await supabase.realtime.setAuth(session.access_token);
        }
      } catch {
        // Realtime can reconnect later; the room continues to refresh by polling.
      }

      channel = supabase
        .channel("duel:" + initial.room.id, {
          config: { private: true, presence: { key: userId } }
        })
        .on("broadcast", { event: "duel-update" }, () => {
          if (active) void refresh();
        })
        .subscribe(async (status) => {
          if (!active) return;
          const connected = status === "SUBSCRIBED";
          setRealtimeOnline(connected);
          if (connected && channel) {
            await channel.track({
              displayName,
              joinedAt: new Date().toISOString()
            });
            setOnlineCount(Object.keys(channel.presenceState()).length);
            void refresh();
          }
        });

      pollId = setInterval(() => {
        if (!active) return;
        void refresh();
        if (channel) setOnlineCount(Object.keys(channel.presenceState()).length);
      }, 5000);
      heartbeatId = setInterval(() => { if (active) void heartbeatDuelAction(code); }, 15000);
    }

    void connect();

    return () => {
      active = false;
      if (pollId) clearInterval(pollId);
      if (heartbeatId) clearInterval(heartbeatId);
      if (channel) {
        const supabase = createSupabaseBrowserClient();
        void supabase.removeChannel(channel);
      }
    };
  }, [code, userId, displayName, refresh]);

  useEffect(() => {
    const ticker = setInterval(() => setNow(Date.now()), 250);
    return () => clearInterval(ticker);
  }, []);

  const me = useMemo(() => state?.players.find((player) => player.isMe) ?? null, [state]);
  const question = state?.question ?? null;
  const deadlineMs = question?.deadlineAt ? new Date(question.deadlineAt).getTime() : 0;
  const remainingMs = Math.max(0, deadlineMs - now);
  const remainingSeconds = Math.ceil(remainingMs / 1000);
  const answered = Boolean(question?.yourAnswer) || Boolean(question?.isResolved);
  const progress = state?.room ? (state.room.currentPosition / state.room.questionCount) * 100 : 0;

  useEffect(() => {
    if (!state || state.room.status !== "active" || !question || question.isResolved || answered) return;
    if (remainingMs > 0) return;
    if (timeoutSubmittedFor.current === question.position) return;

    timeoutSubmittedFor.current = question.position;
    void submitDuelAnswerAction(code, question.position, null).then(async (result) => {
      if (!result.ok && result.error) {
        setError(result.error);
        timeoutSubmittedFor.current = null;
      }
      await refresh();
    });
  }, [state, question, answered, remainingMs, code, refresh]);

  useEffect(() => {
    if (!state || state.room.status !== "active" || !question?.isResolved) return;
    if (autoAdvanceFor.current === question.position) return;

    const elapsed = Date.now() - new Date(question.resolvedAt ?? Date.now()).getTime();
    const waitMs = Math.max(0, 8500 - elapsed);
    const timeout = setTimeout(async () => {
      autoAdvanceFor.current = question.position;
      await advanceDuelAction(code, question.position);
      await refresh();
    }, waitMs);

    return () => clearTimeout(timeout);
  }, [state, question, code, refresh]);

  async function chooseOption(option: string) {
    if (!state || !question || question.isResolved || answered || busy) return;
    setBusy(true);
    setError("");
    const result = await submitDuelAnswerAction(code, question.position, option);
    if (!result.ok) setError(result.error ?? "Cevap gönderilemedi.");
    await refresh();
    setBusy(false);
  }

  async function markReady() {
    setBusy(true);
    setError("");
    const result = await setDuelReadyAction(code);
    if (!result.ok) setError(result.error ?? "Hazır durumu kaydedilemedi.");
    await refresh();
    setBusy(false);
  }

  async function nextQuestion() {
    if (!state || !question) return;
    setBusy(true);
    const result = await advanceDuelAction(code, question.position);
    if (!result.ok) setError(result.error ?? "Sonraki soruya geçilemedi.");
    await refresh();
    setBusy(false);
  }

  async function leaveDuel() {
    if (!window.confirm("Düellodan ayrılırsan kalan oyuncular arasında mevcut puan durumu belirleyici olacak. Devam etmek istiyor musun?")) return;
    setBusy(true);
    const result = await forfeitDuelAction(code);
    if (!result.ok) setError(result.error ?? "Düellodan çıkılamadı.");
    await refresh();
    setBusy(false);
  }

  async function startRematch() {
    if (!state || rematchLoading) return;
    setRematchLoading(true);
    setError("");
    const result = await createDuelAction({
      subject: state.room.subject,
      mode: "all",
      periodId: null,
      topicId: null,
      difficulty: state.room.difficulty,
      questionCount: state.room.questionCount as 5 | 10 | 15,
      timeLimitSeconds: state.room.timeLimitSeconds as 15 | 20 | 30
    });
    if (!result.ok) {
      setError(result.error ?? "Rövanş odası oluşturulamadı.");
      setRematchLoading(false);
      return;
    }
    const nextCode = String(result.data.code ?? "");
    if (!nextCode) {
      setError("Yeni davet kodu oluşturulamadı.");
      setRematchLoading(false);
      return;
    }
    router.push("/duello/" + nextCode);
  }

  async function createShareLink() {
    setBusy(true);
    const result = await enableDuelSharingAction(code);
    if (!result.ok) {
      setError(result.error ?? "Paylaşım bağlantısı oluşturulamadı.");
      setBusy(false);
      return;
    }
    const token = String(result.data.shareToken ?? "");
    const url = window.location.origin + "/duello/sonuc/" + token;
    setSharePath("/duello/sonuc/" + token);
    setShareUrl(url);
    const ok = await copyText(url);
    setCopied(ok);
    setBusy(false);
  }

  async function shareInvite() {
    const url = window.location.origin + "/duello/" + code;
    if (navigator.share) {
      try {
        const subjectName = state?.room.subject === "tyt_biyoloji" ? "TYT Biyoloji" : "AYT Edebiyat";
        await navigator.share({ title: subjectName + " düellom", text: "Benimle üç kişilik canlı " + subjectName + " düellosuna katıl!", url });
        return;
      } catch {
        // The user may close the native share sheet; offer clipboard fallback.
      }
    }
    const ok = await copyText(url);
    setCopied(ok);
  }

  if (loading) {
    return (
      <div className="grid min-h-[55vh] place-items-center">
        <div className="flex flex-col items-center gap-3 text-center">
          <span className="flex h-14 w-14 items-center justify-center rounded-2xl bg-violet-100 text-violet-700 dark:bg-violet-400/15 dark:text-violet-200"><Loader2 className="h-7 w-7 animate-spin"/></span>
          <p className="font-semibold">Düello odası hazırlanıyor...</p>
          <p className="text-sm text-muted-foreground">Davet kodu kontrol ediliyor.</p>
        </div>
      </div>
    );
  }

  if (!state) {
    return (
      <div className="mx-auto max-w-lg rounded-3xl border bg-card p-7 text-center shadow-sm">
        <span className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-rose-100 text-rose-700"><WifiOff className="h-7 w-7"/></span>
        <h1 className="mt-4 text-xl font-extrabold">Düello odasına ulaşılamadı</h1>
        <p className="mt-2 text-sm leading-6 text-muted-foreground">{error || "Davet kodu geçersiz veya oda artık açık değil."}</p>
        <Link href="/oyunlar/duello" className="mt-5 inline-flex text-sm font-bold text-violet-700 hover:underline">Düello sayfasına dön</Link>
      </div>
    );
  }

  const modeLabel = formatDuelMode(state);
  const isWaiting = state.room.status === "waiting";
  const isActive = state.room.status === "active";
  const isComplete = state.room.status === "completed";
  const myAnswer = question?.yourAnswer ?? null;
  const roundAnswers = question?.answers ?? [];
  const remainingReviewSeconds = question?.resolvedAt
    ? Math.max(0, 8 - Math.floor((now - new Date(question.resolvedAt).getTime()) / 1000))
    : 0;

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <Link href="/oyunlar/duello" className="inline-flex items-center gap-2 text-sm font-semibold text-muted-foreground transition hover:text-violet-700"><ArrowLeft className="h-4 w-4"/> Düello merkezi</Link>
        <div className="flex items-center gap-2 rounded-full border bg-card px-3 py-1.5 text-xs font-semibold">
          <span className={"h-2 w-2 rounded-full " + (realtimeOnline ? "bg-emerald-500" : "bg-amber-500")}/>
          {realtimeOnline ? "Canlı bağlantı" : "Yeniden bağlanıyor"}
          {onlineCount > 0 && <span className="text-muted-foreground">· {onlineCount}/{state.room.maxPlayers} çevrimiçi</span>}
        </div>
      </div>

      <section className="overflow-hidden rounded-3xl border border-violet-200 bg-gradient-to-br from-[#171338] via-[#28215E] to-[#12506C] p-5 text-white shadow-xl shadow-indigo-950/10 sm:p-7">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <p className="text-[10px] font-extrabold uppercase tracking-[0.2em] text-cyan-200">{state.room.subject === "tyt_biyoloji" ? "TYT BİYOLOJİ" : "AYT EDEBİYAT"} · {state.room.maxPlayers} KİŞİLİK CANLI DÜELLO</p>
            <h1 className="mt-1 text-2xl font-black sm:text-3xl">{isWaiting ? (state.room.maxPlayers - state.players.length) + " oyuncu bekleniyor" : isComplete ? "Düello tamamlandı" : "Mücadele başladı"}</h1>
          </div>
          <div className="rounded-2xl border border-white/15 bg-white/10 px-4 py-2 text-center">
            <p className="text-[10px] font-bold uppercase tracking-wider text-indigo-200">Oda kodu</p>
            <p className="font-mono text-xl font-black tracking-[0.18em]">{state.room.code}</p>
          </div>
        </div>

        <div className="mt-6 grid grid-cols-1 gap-2 sm:grid-cols-3">
          {Array.from({ length: state.room.maxPlayers }, (_, index) => {
            const player = state.players.find((item) => item.slot === index + 1);
            const isSelf = player?.isMe ?? false;
            return <div key={index + 1} className="min-w-0 rounded-2xl border border-white/15 bg-white/10 p-3 text-center sm:p-4">
              <span className={"mx-auto flex h-11 w-11 items-center justify-center rounded-2xl text-sm font-black text-white " + (isSelf ? "bg-violet-300/25" : "bg-cyan-300/20")}>{player ? initials(player.displayName) : "?"}</span>
              <p className="mt-2 truncate text-sm font-extrabold">{player ? player.displayName + (isSelf ? " (Sen)" : "") : "Oyuncu " + (index + 1) + " bekleniyor"}</p>
              <p className="mt-1 text-2xl font-black tabular-nums">{player?.score ?? "—"}</p>
              <p className="text-[10px] text-indigo-100">{player ? player.correctCount + " doğru" : "Henüz katılmadı"}</p>
            </div>;
          })}
        </div>
        <div className="mt-4 h-2 overflow-hidden rounded-full bg-white/15">
          <div className="h-full rounded-full bg-gradient-to-r from-cyan-300 to-violet-300 transition-all duration-500" style={{ width: progress + "%" }}/>
        </div>
        <div className="mt-2 flex items-center justify-between text-[10px] font-semibold text-indigo-100">
          <span>{modeLabel}</span>
          <span>{state.room.currentPosition}/{state.room.questionCount} soru</span>
        </div>
      </section>

      {error && <p role="alert" className="rounded-xl border border-rose-200 bg-rose-50 p-3 text-sm text-rose-800 dark:border-rose-400/20 dark:bg-rose-400/10 dark:text-rose-200">{error}</p>}

      {isWaiting && (
        <div className="grid gap-4 md:grid-cols-[1.1fr_0.9fr]">
          <section className="rounded-3xl border bg-card p-5 shadow-sm sm:p-6">
            <div className="flex items-center gap-2 text-violet-700 dark:text-violet-200"><Radio className="h-5 w-5"/><h2 className="font-extrabold">Oda hazır</h2></div>
            <p className="mt-2 text-sm leading-6 text-muted-foreground">Davet bağlantısını iki arkadaşına gönder. Üç oyuncu da hazır olduğunda ilk soru aynı anda açılacak.</p>
            <div className="mt-4 rounded-2xl border border-dashed border-violet-300 bg-violet-50/70 p-4 text-center dark:border-violet-400/25 dark:bg-violet-400/10">
              <p className="text-[10px] font-extrabold uppercase tracking-wider text-violet-700 dark:text-violet-200">8 karakterli davet kodu</p>
              <p className="mt-2 font-mono text-3xl font-black tracking-[0.22em] text-slate-900 dark:text-white">{state.room.code}</p>
              <Button variant="outline" className="mt-3" onClick={shareInvite}><Copy className="h-4 w-4"/> Davet bağlantısını paylaş</Button>
            </div>
            <div className="mt-4 space-y-2">
              {state.players.map((player) => (
                <div key={player.slot} className="flex items-center justify-between rounded-xl border p-3">
                  <div className="flex items-center gap-2">
                    <span className={"flex h-8 w-8 items-center justify-center rounded-xl text-xs font-black " + (player.isMe ? "bg-violet-100 text-violet-800" : "bg-cyan-100 text-cyan-800")}>{initials(player.displayName)}</span>
                    <div><p className="text-sm font-bold">{player.displayName} {player.isMe ? "(Sen)" : ""}</p><p className="text-[10px] text-muted-foreground">Oyuncu {player.slot}</p></div>
                  </div>
                  <span className={"rounded-full px-3 py-1 text-[10px] font-bold " + (player.isReady ? "bg-emerald-100 text-emerald-800" : "bg-slate-100 text-slate-600 dark:bg-slate-800 dark:text-slate-300")}>{player.isReady ? "Hazır" : "Bekliyor"}</span>
                </div>
              ))}
              {state.players.length < state.room.maxPlayers && <p className="rounded-xl bg-slate-50 p-3 text-xs text-muted-foreground dark:bg-slate-900">{state.room.maxPlayers - state.players.length} oyuncu daha bekleniyor. Davet bağlantısını paylaşabilirsin.</p>}
            </div>
            <Button onClick={markReady} disabled={busy || state.players.length < state.room.maxPlayers || Boolean(me?.isReady)} className="mt-4 h-12 w-full">
              {me?.isReady ? "Hazırsın · Diğer oyuncular bekleniyor" : busy ? "Kaydediliyor..." : "Ben hazırım"}
              {!me?.isReady && <Check className="h-4 w-4"/>}
            </Button>
          </section>
          <aside className="rounded-3xl border border-cyan-200 bg-cyan-50/70 p-5 dark:border-cyan-400/15 dark:bg-cyan-400/5">
            <h3 className="font-extrabold text-cyan-950 dark:text-cyan-100">Düello kuralları</h3>
            <ul className="mt-3 space-y-3 text-sm leading-6 text-cyan-950 dark:text-cyan-100">
              <li className="flex gap-2"><CheckCircle2 className="mt-1 h-4 w-4 shrink-0"/> Odadaki tüm oyuncular hazır olduğunda aynı soru sırası ve sunucu başlangıç saatiyle başlar.</li>
              <li className="flex gap-2"><CheckCircle2 className="mt-1 h-4 w-4 shrink-0"/> Her soru için {state.room.timeLimitSeconds} saniye vardır; süre dolunca cevap boş kabul edilir.</li>
              <li className="flex gap-2"><CheckCircle2 className="mt-1 h-4 w-4 shrink-0"/> Doğru cevap 100 temel puan ve kalan her saniye için +1 puan kazandırır. Hız bonusu en fazla {state.room.timeLimitSeconds} puandır.</li>
              <li className="flex gap-2"><CheckCircle2 className="mt-1 h-4 w-4 shrink-0"/> Yanlış ve boş cevap 0 puandır. Tüm cevaplar kilitlenmeden doğru seçenek gösterilmez.</li>
              <li className="flex gap-2"><CheckCircle2 className="mt-1 h-4 w-4 shrink-0"/> Puan eşitliğinde toplam cevap süresi kısa olan kazanır; o da eşitse maç berabere biter.</li>
            </ul>
          </aside>
        </div>
      )}

      {isActive && question && (
        <section className="rounded-3xl border bg-card p-4 shadow-sm sm:p-6">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <p className="text-[10px] font-extrabold uppercase tracking-[0.18em] text-violet-700 dark:text-violet-300">Soru {question.position} · {question.topic ?? question.period ?? "Genel"}</p>
              <h2 className="mt-1 text-lg font-extrabold sm:text-xl">Doğru cevabı seç</h2>
            </div>
            <div className={"flex items-center gap-2 rounded-2xl px-3 py-2 " + (question.isResolved ? "bg-emerald-50 text-emerald-800 dark:bg-emerald-400/10 dark:text-emerald-200" : remainingSeconds <= 5 ? "bg-rose-50 text-rose-700 dark:bg-rose-400/10 dark:text-rose-200" : "bg-violet-50 text-violet-800 dark:bg-violet-400/10 dark:text-violet-100")}>
              <Timer className="h-5 w-5"/>
              <span className="font-mono text-xl font-black tabular-nums">{question.isResolved ? "✓" : remainingSeconds + "s"}</span>
            </div>
          </div>

          {!question.isResolved && (
            <div className="mt-4 h-2 overflow-hidden rounded-full bg-muted">
              <div className={"h-full transition-all " + (remainingSeconds <= 5 ? "bg-rose-500" : "bg-gradient-to-r from-violet-600 to-cyan-500")} style={{ width: Math.max(0, Math.min(100, (remainingMs / (state.room.timeLimitSeconds * 1000)) * 100)) + "%" }}/>
            </div>
          )}

          <div className="mt-5 rounded-2xl border bg-slate-50/80 p-4 dark:bg-slate-900/55 sm:p-6">
            <p className="whitespace-pre-wrap text-base font-semibold leading-8 text-slate-900 dark:text-white sm:text-lg">{question.body}</p>
          </div>

          <div className="mt-4 grid gap-2 sm:grid-cols-2">
            {optionLabels.map((label, index) => {
              const key = optionKeys[index];
              const value = question[key];
              const selected = myAnswer === label;
              const correct = question.isResolved && question.correctOption === label;
              const wrongSelected = question.isResolved && selected && !correct;
              let tone = "border-slate-200 hover:border-violet-300 hover:bg-violet-50/60 dark:border-slate-700 dark:hover:border-violet-400/40 dark:hover:bg-violet-400/5";
              if (correct) tone = "border-emerald-500 bg-emerald-50 text-emerald-900 dark:border-emerald-400 dark:bg-emerald-400/10 dark:text-emerald-100";
              else if (wrongSelected) tone = "border-rose-400 bg-rose-50 text-rose-900 dark:border-rose-400 dark:bg-rose-400/10 dark:text-rose-100";
              else if (selected && !question.isResolved) tone = "border-violet-400 bg-violet-50 text-violet-900 dark:border-violet-400 dark:bg-violet-400/10 dark:text-violet-100";

              return (
                <button key={label} type="button" disabled={answered || busy || question.isResolved} onClick={() => chooseOption(label)}
                  className={"flex min-h-[58px] items-start gap-3 rounded-xl border p-3 text-left text-sm font-medium transition " + tone}>
                  <span className={"flex h-7 w-7 shrink-0 items-center justify-center rounded-lg text-xs font-black " + (correct ? "bg-emerald-200 text-emerald-900" : selected ? "bg-violet-200 text-violet-900" : "bg-muted text-muted-foreground")}>{label}</span>
                  <span className="pt-1 leading-6">{value}</span>
                  {correct && <CheckCircle2 className="ml-auto mt-1 h-5 w-5 shrink-0"/>}
                </button>
              );
            })}
          </div>

          {!question.isResolved && (
            <div className="mt-4 flex flex-wrap items-center justify-between gap-3 rounded-xl bg-violet-50/80 p-3 dark:bg-violet-400/10">
              <p className="text-xs leading-5 text-violet-900 dark:text-violet-100">
                {answered ? "Cevabın kilitlendi. Diğer oyuncuların yanıtları bekleniyor." : question.opponentAnswered ? (question.opponentAnsweredCount ?? 1) + "/" + (question.opponentsTotal ?? state.room.maxPlayers - 1) + " rakip cevap verdi. Senin süren devam ediyor." : "Cevaplarınız birbirinizden gizlidir."}
              </p>
              <span className="inline-flex items-center gap-1 text-[10px] font-bold text-violet-800 dark:text-violet-200"><Radio className="h-3.5 w-3.5"/> Canlı eşleşme</span>
            </div>
          )}

          {question.isResolved && (
            <div className="mt-5 space-y-4">
              <div className="rounded-2xl border border-emerald-200 bg-emerald-50 p-4 dark:border-emerald-400/20 dark:bg-emerald-400/10">
                <div className="flex items-center gap-2 font-extrabold text-emerald-950 dark:text-emerald-100"><CheckCircle2 className="h-5 w-5"/> Doğru cevap: {question.correctOption}</div>
                {question.explanation && <p className="mt-2 text-sm leading-7 text-emerald-950 dark:text-emerald-100">{question.explanation}</p>}
              </div>
              <div className="grid gap-2 sm:grid-cols-3">
                {roundAnswers.map((answer) => (
                  <div key={answer!.slot} className="rounded-xl border p-3">
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-xs font-bold">{answer!.displayName}</span>
                      <span className={"rounded-full px-2 py-1 text-[10px] font-extrabold " + (answer!.isCorrect ? "bg-emerald-100 text-emerald-800" : "bg-rose-100 text-rose-800")}>{answer!.isCorrect ? "Doğru" : answer!.selectedOption ? "Yanlış" : "Boş"}</span>
                    </div>
                    <p className="mt-2 text-xl font-black tabular-nums">{answer!.points} <span className="text-xs font-semibold text-muted-foreground">puan</span></p>
                    <p className="text-[10px] text-muted-foreground">{(answer!.timeTakenMs / 1000).toFixed(1)} sn</p>
                  </div>
                ))}
              </div>
              <div className="flex flex-col gap-3 rounded-xl bg-muted/70 p-4 sm:flex-row sm:items-center sm:justify-between">
                <p className="text-xs leading-5 text-muted-foreground">
                  {me?.readyNext ? "Hazırsın. Diğer oyuncuların da devam etmesi bekleniyor." : "Açıklamayı incelediğinde devam edebilirsin."}
                  {remainingReviewSeconds > 0 ? " · Otomatik geçiş " + remainingReviewSeconds + " sn içinde." : " · Şimdi devam edebilirsin."}
                </p>
                <Button onClick={nextQuestion} disabled={busy || Boolean(me?.readyNext)} className="shrink-0">
                  {me?.readyNext ? "Hazırsın" : "Devam et"} <ArrowRightIcon/>
                </Button>
              </div>
            </div>
          )}
        </section>
      )}

      {isComplete && (
        <section className="overflow-hidden rounded-3xl border border-amber-200 bg-gradient-to-br from-amber-50 via-white to-violet-50 p-5 shadow-sm dark:border-amber-400/20 dark:from-amber-400/5 dark:via-slate-900 dark:to-violet-400/5 sm:p-7">
          <div className="mx-auto max-w-xl text-center">
            <span className="mx-auto flex h-16 w-16 items-center justify-center rounded-3xl bg-amber-100 text-amber-700 shadow-sm dark:bg-amber-400/15 dark:text-amber-200"><Trophy className="h-8 w-8"/></span>
            <p className="mt-4 text-xs font-extrabold uppercase tracking-[0.18em] text-amber-800 dark:text-amber-200">Mücadele tamamlandı</p>
            <h2 className="mt-2 text-3xl font-black">{state.room.winnerSlot === null ? "Berabere!" : state.players.find((p) => p.slot === state.room.winnerSlot)?.isMe ? "Kazandın! 🏆" : "Daha güçlü dön!"}</h2>
            <p className="mt-2 text-sm leading-6 text-muted-foreground">
              {state.room.completionReason === "forfeit" ? "Oyunculardan biri düellodan ayrıldı." : "Sonuç puan ve toplam cevap süresine göre hesaplandı."}
            </p>
            <div className="mt-5 grid grid-cols-1 gap-3 text-left sm:grid-cols-3">
              {state.players.map((player) => (
                <div key={player.slot} className={"rounded-2xl border p-4 " + (player.slot === state.room.winnerSlot ? "border-amber-300 bg-amber-50 dark:border-amber-400/25 dark:bg-amber-400/10" : "bg-card")}>
                  <div className="flex items-center gap-2">
                    {player.slot === state.room.winnerSlot ? <Crown className="h-4 w-4 text-amber-600"/> : <span className="h-4 w-4"/>}
                    <p className="truncate text-sm font-bold">{player.displayName}</p>
                  </div>
                  <p className="mt-2 text-3xl font-black tabular-nums">{player.score}</p>
                  <p className="text-xs text-muted-foreground">{player.correctCount}/{state.room.questionCount} doğru</p>
                </div>
              ))}
            </div>
            {shareUrl ? (
              <div className="mt-5 rounded-2xl border border-emerald-200 bg-emerald-50 p-4 text-left dark:border-emerald-400/20 dark:bg-emerald-400/10">
                <p className="font-bold text-emerald-900 dark:text-emerald-100">Paylaşım bağlantın hazır</p>
                <p className="mt-1 break-all text-xs text-emerald-800 dark:text-emerald-200">{shareUrl}</p>
                <div className="mt-3 flex flex-wrap gap-2">
                  <Button onClick={() => void copyText(shareUrl).then(setCopied)} variant="outline" size="sm"><Copy className="h-4 w-4"/> {copied ? "Kopyalandı" : "Bağlantıyı kopyala"}</Button>
                  <Link href={sharePath} className="inline-flex h-9 items-center rounded-xl border px-3 text-sm font-semibold">Zafer kartını aç</Link>
                </div>
              </div>
            ) : (
              <Button className="mt-5 h-12 w-full sm:w-auto" onClick={createShareLink} disabled={busy}>
                {busy ? "Kart hazırlanıyor..." : "Zafer kartımı oluştur"} <Trophy className="h-4 w-4"/>
              </Button>
            )}
            <Button className="mt-3 h-12 w-full" variant="outline" onClick={startRematch} disabled={rematchLoading}>
              {rematchLoading ? "Rövanş hazırlanıyor..." : "Rövanş başlat · yeni davet kodu"}
              <RefreshCw className="h-4 w-4"/>
            </Button>
            <p className="mt-4 text-[10px] leading-5 text-muted-foreground">Rövanşta soru sayısı, zorluk ve süre korunur; yeni sorular genel havuzdan seçilir. Yeni davet kodunu aynı rakibinle paylaşabilirsin.</p>
          </div>
        </section>
      )}

      {(state.room.status === "cancelled" || state.room.status === "expired") && (
        <section className="rounded-3xl border bg-card p-6 text-center">
          <h2 className="text-xl font-extrabold">Bu düello odası kapandı</h2>
          <p className="mt-2 text-sm text-muted-foreground">Yeni bir davet bağlantısı oluşturarak tekrar başlayabilirsin.</p>
          <Link href="/oyunlar/duello" className="mt-4 inline-flex text-sm font-bold text-violet-700 hover:underline">Yeni düello oluştur</Link>
        </section>
      )}

      {isActive && (
        <div className="flex justify-end">
          <button type="button" onClick={leaveDuel} disabled={busy} className="inline-flex items-center gap-2 rounded-full px-3 py-2 text-xs font-semibold text-muted-foreground transition hover:bg-rose-50 hover:text-rose-700 dark:hover:bg-rose-400/10 dark:hover:text-rose-200">
            <Flag className="h-3.5 w-3.5"/> Düellodan çekil
          </button>
        </div>
      )}
    </div>
  );
}

function ArrowRightIcon() {
  return <span aria-hidden="true">→</span>;
}
