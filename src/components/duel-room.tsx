"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";
import {
  ArrowLeft, Check, CheckCircle2, Clock3, Copy, Crown, Flag,
  Loader2, Radio, RefreshCw, Timer, Trophy, WifiOff
} from "lucide-react";
import type { RealtimeChannel } from "@supabase/supabase-js";
import { createSupabaseBrowserClient } from "@/lib/supabase/client";
import { Button } from "@/components/ui/button";
import {
  advanceDuelAction, createDuelAction, enableDuelSharingAction, forfeitDuelAction,
  getDuelStateAction, heartbeatDuelAction, joinDuelAction,
  setDuelReadyAction, startDuelAction, submitDuelAnswerAction
} from "@/app/oyunlar/duello/actions";

type Player = {
  slot: number;
  displayName: string;
  score: number;
  correctCount: number;
  totalTimeMs: number;
  isReady: boolean;
  readyNext: boolean;
  lastSeenAt: string;
  isMe: boolean;
  isHost: boolean;
  hasLeft: boolean;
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
  hasAnswered: boolean;
  yourAnswer: string | null;
  answeredCount: number;
  opponentAnsweredCount: number;
  opponentsTotal: number;
  isResolved: boolean;
  resolvedAt: string | null;
  correctOption: string | null;
  explanation: string | null;
  answers: AnswerResult[] | null;
};

type DuelState = {
  serverNow: string;
  room: {
    id: string;
    code: string;
    status: "waiting" | "active" | "completed" | "cancelled" | "expired";
    subject: "ayt_edebiyat" | "tyt_biyoloji";
    /** 0 = sınırsız */
    maxPlayers: number;
    activePlayers: number;
    isHost: boolean;
    mode: "all" | "period" | "topic";
    periodId: string | null;
    topicId: string | null;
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
const REVIEW_MS = 8000;

function initials(value: string) {
  return value.split(/\s+/).filter(Boolean).slice(0, 2).map((part) => part[0]).join("").toLocaleUpperCase("tr-TR");
}

/** Oyunda kalanlar önde; puan, sonra toplam cevap süresi. */
function rankPlayers(players: Player[]) {
  return [...players].sort((a, b) =>
    Number(a.hasLeft) - Number(b.hasLeft) || b.score - a.score || a.totalTimeMs - b.totalTimeMs || a.slot - b.slot
  );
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
  const [state, setState] = useState<DuelState | null>(null);
  const [loading, setLoading] = useState(true);
  const [busy, setBusy] = useState(false);
  const [loadError, setLoadError] = useState("");
  const [actionError, setActionError] = useState("");
  const [realtimeOnline, setRealtimeOnline] = useState(false);
  const [onlineCount, setOnlineCount] = useState(0);
  const [now, setNow] = useState(Date.now());
  const [clockOffset, setClockOffset] = useState(0);
  const [shareUrl, setShareUrl] = useState("");
  const [sharePath, setSharePath] = useState("");
  const [copied, setCopied] = useState(false);
  const [inviteMessage, setInviteMessage] = useState("");
  const [rematchLoading, setRematchLoading] = useState(false);
  const timeoutSubmittedFor = useRef<number | null>(null);
  const inFlight = useRef<Promise<void> | null>(null);
  const queued = useRef<Promise<void> | null>(null);
  const leaving = useRef(false);

  const applyState = useCallback((next: DuelState) => {
    setClockOffset(new Date(next.serverNow).getTime() - Date.now());
    setState(next);
  }, []);

  const loadState = useCallback(async () => {
    if (leaving.current) return;
    try {
      const result = await getDuelStateAction(code);
      if (leaving.current) return;
      if (!result.ok) {
        setLoadError(result.error ?? "Düello bilgileri yenilenemedi.");
        return;
      }
      setLoadError("");
      applyState(result.data as DuelState);
    } catch {
      setLoadError("Bağlantı sorunu: oda yeniden yükleniyor.");
    }
  }, [code, applyState]);

  // Aynı anda tek istek; araya gelen bildirimler tek bir sonraki yenilemede birleşir.
  const refresh = useCallback((): Promise<void> => {
    const start = () => {
      const run = loadState().finally(() => { inFlight.current = null; });
      inFlight.current = run;
      return run;
    };
    if (!inFlight.current) return start();
    if (!queued.current) {
      queued.current = inFlight.current.then(() => {
        queued.current = null;
        return inFlight.current ?? start();
      });
    }
    return queued.current;
  }, [loadState]);

  useEffect(() => {
    let active = true;
    let channel: RealtimeChannel | null = null;
    let pollId: ReturnType<typeof setInterval> | null = null;
    let heartbeatId: ReturnType<typeof setInterval> | null = null;
    let broadcastId: ReturnType<typeof setTimeout> | null = null;
    const supabase = createSupabaseBrowserClient();

    async function connect() {
      setLoading(true);
      leaving.current = false;
      let initial: DuelState;
      try {
        const joined = await joinDuelAction(code);
        if (!active) return;
        if (!joined.ok) {
          setLoadError(joined.error ?? "Düelloya katılınamadı.");
          setLoading(false);
          return;
        }
        const first = await getDuelStateAction(code);
        if (!active) return;
        if (!first.ok) {
          setLoadError(first.error ?? "Düello odası yüklenemedi.");
          setLoading(false);
          return;
        }
        initial = first.data as DuelState;
      } catch {
        if (!active) return;
        setLoadError("Bağlantı kurulamadı. Sayfayı yenileyip tekrar dene.");
        setLoading(false);
        return;
      }

      applyState(initial);
      setLoading(false);

      // Canlı bağlantı kurulamasa da oda düzenli yenilemeyle çalışır.
      pollId = setInterval(() => { if (active) void refresh(); }, 3000);
      heartbeatId = setInterval(() => { if (active) void heartbeatDuelAction(code).catch(() => undefined); }, 20000);

      try {
        const { data: { session } } = await supabase.auth.getSession();
        if (session?.access_token) await supabase.realtime.setAuth(session.access_token);
        if (!active) return;

        const room = supabase.channel("duel:" + initial.room.id, {
          config: { private: true, presence: { key: userId } }
        });
        channel = room;
        room
          .on("broadcast", { event: "duel-update" }, () => {
            if (!active || broadcastId) return;
            // Kalabalık odalarda art arda gelen bildirimleri birleştir.
            broadcastId = setTimeout(() => {
              broadcastId = null;
              if (active) void refresh();
            }, 150 + Math.random() * 350);
          })
          .on("presence", { event: "sync" }, () => {
            if (active) setOnlineCount(Object.keys(room.presenceState()).length);
          })
          .subscribe(async (status) => {
            if (!active) return;
            const connected = status === "SUBSCRIBED";
            setRealtimeOnline(connected);
            if (connected) {
              await room.track({ displayName, joinedAt: new Date().toISOString() });
              void refresh();
            }
          });
      } catch {
        if (active) setRealtimeOnline(false);
      }
    }

    void connect();

    return () => {
      active = false;
      if (pollId) clearInterval(pollId);
      if (heartbeatId) clearInterval(heartbeatId);
      if (broadcastId) clearTimeout(broadcastId);
      if (channel) void supabase.removeChannel(channel);
    };
  }, [code, userId, displayName, refresh, applyState]);

  useEffect(() => {
    const ticker = setInterval(() => setNow(Date.now()), 250);
    return () => clearInterval(ticker);
  }, []);

  const me = useMemo(() => state?.players.find((player) => player.isMe) ?? null, [state]);
  const ranking = useMemo(() => rankPlayers(state?.players ?? []), [state]);
  const question = state?.question ?? null;
  const status = state?.room.status;
  const position = question?.position ?? null;
  const resolved = Boolean(question?.isResolved);
  const resolvedAt = question?.resolvedAt ?? null;
  const serverNow = now + clockOffset;
  const deadlineMs = question?.deadlineAt ? new Date(question.deadlineAt).getTime() : 0;
  const remainingMs = Math.max(0, deadlineMs - serverNow);
  const remainingSeconds = Math.ceil(remainingMs / 1000);
  const answered = Boolean(question?.hasAnswered) || resolved;
  const hasLeft = Boolean(me?.hasLeft);
  const progress = state?.room ? (state.room.currentPosition / state.room.questionCount) * 100 : 0;
  const clockOffsetRef = useRef(clockOffset);
  clockOffsetRef.current = clockOffset;

  // Süre dolunca boş cevabı gönder (sunucu da süreyi kendisi denetler).
  useEffect(() => {
    if (status !== "active" || position === null || answered || hasLeft) return;
    if (deadlineMs === 0 || remainingMs > 0) return;
    if (timeoutSubmittedFor.current === position) return;

    timeoutSubmittedFor.current = position;
    void submitDuelAnswerAction(code, position, null)
      .then((result) => { if (!result.ok) timeoutSubmittedFor.current = null; })
      .catch(() => { timeoutSubmittedFor.current = null; })
      .finally(() => void refresh());
  }, [status, position, answered, hasLeft, deadlineMs, remainingMs, code, refresh]);

  // İnceleme süresi bitince sonraki soruya geç; başarısız olursa tekrar dene.
  useEffect(() => {
    if (status !== "active" || position === null || !resolved || !resolvedAt || hasLeft) return;
    let cancelled = false;
    let timer: ReturnType<typeof setTimeout>;
    const elapsed = Date.now() + clockOffsetRef.current - new Date(resolvedAt).getTime();
    const attempt = async () => {
      try {
        await advanceDuelAction(code, position);
        await refresh();
      } catch {
        // Bir sonraki denemede tekrar denenecek.
      }
      if (!cancelled) timer = setTimeout(attempt, 2000 + Math.random() * 1000);
    };
    timer = setTimeout(attempt, Math.max(0, REVIEW_MS + 300 - elapsed) + Math.random() * 600);
    return () => { cancelled = true; clearTimeout(timer); };
  }, [status, position, resolved, resolvedAt, hasLeft, code, refresh]);

  async function runAction(action: () => Promise<{ ok: boolean; error?: string | null }>, fallback: string) {
    setBusy(true);
    setActionError("");
    try {
      const result = await action();
      if (!result.ok) setActionError(result.error ?? fallback);
      await refresh();
      return result.ok;
    } catch {
      setActionError(fallback + " Bağlantını kontrol edip tekrar dene.");
      return false;
    } finally {
      setBusy(false);
    }
  }

  async function chooseOption(option: string) {
    if (!state || !question || resolved || answered || busy || hasLeft) return;
    await runAction(() => submitDuelAnswerAction(code, question.position, option), "Cevap gönderilemedi.");
  }

  async function markReady() {
    await runAction(() => setDuelReadyAction(code), "Hazır durumu kaydedilemedi.");
  }

  async function startNow() {
    if (!state) return;
    const notReady = state.players.filter((player) => !player.isReady && !player.isHost).length;
    if (notReady > 0 && !window.confirm(notReady + " oyuncu henüz hazır değil. " + state.players.length + " kişiyle şimdi başlatılsın mı?")) return;
    await runAction(() => startDuelAction(code), "Düello başlatılamadı.");
  }

  async function nextQuestion() {
    if (!question) return;
    await runAction(() => advanceDuelAction(code, question.position), "Sonraki soruya geçilemedi.");
  }

  async function leaveDuel() {
    if (!state) return;
    const message = state.room.status === "waiting"
      ? (state.room.isHost ? "Odayı kapatırsan bu düello iptal edilir. Devam edilsin mi?" : "Odadan ayrılmak istiyor musun?")
      : "Düellodan çekilirsen sıralamaya giremezsin. Diğer oyuncular (en az 2 kişi kalırsa) yarışa devam eder. Çekilmek istiyor musun?";
    if (!window.confirm(message)) return;
    setBusy(true);
    setActionError("");
    leaving.current = true;
    try {
      const result = await forfeitDuelAction(code);
      if (result.ok) {
        window.location.assign("/oyunlar/duello");
        return;
      }
      setActionError(result.error ?? "Düellodan çıkılamadı.");
    } catch {
      setActionError("Düellodan çıkılamadı. Bağlantını kontrol edip tekrar dene.");
    }
    leaving.current = false;
    setBusy(false);
    await refresh();
  }

  async function startRematch() {
    if (!state || rematchLoading) return;
    setRematchLoading(true);
    setActionError("");
    try {
      const room = state.room;
      const result = await createDuelAction({
        subject: room.subject,
        mode: room.mode,
        periodId: room.mode === "period" ? room.periodId : null,
        topicId: room.mode === "topic" ? room.topicId : null,
        difficulty: room.difficulty,
        questionCount: room.questionCount as 5 | 10 | 15,
        timeLimitSeconds: room.timeLimitSeconds as 15 | 20 | 30,
        maxPlayers: room.maxPlayers
      });
      const nextCode = result.ok ? String(result.data.code ?? "") : "";
      if (nextCode) {
        window.location.assign("/duello/" + encodeURIComponent(nextCode));
        return;
      }
      setActionError((!result.ok && result.error) || "Rövanş odası oluşturulamadı.");
    } catch {
      setActionError("Rövanş odası oluşturulamadı.");
    }
    setRematchLoading(false);
  }

  async function createShareLink() {
    setBusy(true);
    setActionError("");
    try {
      const result = await enableDuelSharingAction(code);
      if (!result.ok) {
        setActionError(result.error ?? "Paylaşım bağlantısı oluşturulamadı.");
        return;
      }
      const token = String(result.data.shareToken ?? "");
      const url = window.location.origin + "/duello/sonuc/" + token;
      setSharePath("/duello/sonuc/" + token);
      setShareUrl(url);
      setCopied(await copyText(url));
    } catch {
      setActionError("Paylaşım bağlantısı oluşturulamadı.");
    } finally {
      setBusy(false);
    }
  }

  async function shareInvite() {
    const url = window.location.origin + "/duello/" + code;
    setInviteMessage("");
    if (navigator.share) {
      try {
        const subjectName = state?.room.subject === "tyt_biyoloji" ? "TYT Biyoloji" : "AYT Edebiyat";
        await navigator.share({ title: subjectName + " düellom", text: "Canlı " + subjectName + " düelloma katıl! Oda kodu: " + code, url });
        return;
      } catch (error) {
        if (error instanceof Error && error.name === "AbortError") return;
      }
    }
    setInviteMessage(await copyText(url) ? "Davet bağlantısı kopyalandı." : "Kopyalanamadı. Aşağıdaki bağlantıyı elle kopyala: " + url);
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
        <p className="mt-2 text-sm leading-6 text-muted-foreground">{loadError || "Davet kodu geçersiz veya oda artık açık değil."}</p>
        <Link href="/oyunlar/duello" className="mt-5 inline-flex text-sm font-bold text-violet-700 hover:underline">Düello sayfasına dön</Link>
      </div>
    );
  }

  const room = state.room;
  const unlimited = room.maxPlayers === 0;
  const playerCount = state.players.length;
  const missing = unlimited ? 0 : Math.max(0, room.maxPlayers - playerCount);
  const sizeLabel = unlimited ? "SINIRSIZ OYUNCULU" : room.maxPlayers + " KİŞİLİK";
  const modeLabel = formatDuelMode(state);
  const isWaiting = room.status === "waiting";
  const isActive = room.status === "active";
  const isComplete = room.status === "completed";
  const myAnswer = question?.yourAnswer ?? null;
  const roundAnswers = question?.answers ?? [];
  const remainingReviewSeconds = resolvedAt
    ? Math.max(0, Math.ceil((REVIEW_MS - (serverNow - new Date(resolvedAt).getTime())) / 1000))
    : 0;
  const winner = state.players.find((player) => player.slot === room.winnerSlot);
  const title = isWaiting
    ? (unlimited ? "Oyuncular toplanıyor · " + playerCount + " kişi" : missing > 0 ? missing + " oyuncu bekleniyor" : "Herkes burada")
    : isComplete ? "Düello tamamlandı" : isActive ? "Mücadele başladı" : "Oda kapandı";
  const error = actionError || loadError;

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <Link href="/oyunlar/duello" className="inline-flex items-center gap-2 text-sm font-semibold text-muted-foreground transition hover:text-violet-700"><ArrowLeft className="h-4 w-4"/> Düello merkezi</Link>
        <div className="flex items-center gap-2 rounded-full border bg-card px-3 py-1.5 text-xs font-semibold">
          <span className={"h-2 w-2 rounded-full " + (realtimeOnline ? "bg-emerald-500" : "bg-amber-500")}/>
          {realtimeOnline ? "Canlı bağlantı" : "Otomatik yenileniyor"}
          {realtimeOnline && onlineCount > 0 && <span className="text-muted-foreground">· {onlineCount} çevrimiçi</span>}
        </div>
      </div>

      <section className="overflow-hidden rounded-3xl border border-violet-200 bg-gradient-to-br from-[#171338] via-[#28215E] to-[#12506C] p-5 text-white shadow-xl shadow-indigo-950/10 sm:p-7">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <p className="text-[10px] font-extrabold uppercase tracking-[0.2em] text-cyan-200">{room.subject === "tyt_biyoloji" ? "TYT BİYOLOJİ" : "AYT EDEBİYAT"} · {sizeLabel} CANLI DÜELLO</p>
            <h1 className="mt-1 text-2xl font-black sm:text-3xl">{title}</h1>
          </div>
          <div className="rounded-2xl border border-white/15 bg-white/10 px-4 py-2 text-center">
            <p className="text-[10px] font-bold uppercase tracking-wider text-indigo-200">Oda kodu</p>
            <p className="font-mono text-xl font-black tracking-[0.18em]">{room.code}</p>
          </div>
        </div>

        <div className="mt-6 grid max-h-80 grid-cols-2 gap-2 overflow-y-auto sm:grid-cols-3 lg:grid-cols-4">
          {(isWaiting ? state.players : ranking).map((player, index) => (
            <div key={player.slot} className={"min-w-0 rounded-2xl border p-3 text-center " + (player.isMe ? "border-violet-300/60 bg-violet-300/20" : "border-white/15 bg-white/10") + (player.hasLeft ? " opacity-50" : "")}>
              <span className="mx-auto flex h-9 w-9 items-center justify-center rounded-xl bg-cyan-300/20 text-xs font-black">{isWaiting ? initials(player.displayName) : index + 1 + "."}</span>
              <p className="mt-2 truncate text-sm font-extrabold">{player.displayName}{player.isMe ? " (Sen)" : ""}</p>
              <p className="mt-1 text-xl font-black tabular-nums">{player.score}</p>
              <p className="text-[10px] text-indigo-100">{player.hasLeft ? "Ayrıldı" : isActive && !resolved ? player.correctCount + " doğru" : isWaiting ? (player.isHost ? "Oda sahibi" : player.isReady ? "Hazır" : "Katıldı") : player.correctCount + " doğru"}</p>
            </div>
          ))}
          {isWaiting && !unlimited && missing > 0 && missing <= 10 && Array.from({ length: missing }, (_, index) => (
            <div key={"empty-" + index} className="min-w-0 rounded-2xl border border-dashed border-white/20 p-3 text-center">
              <span className="mx-auto flex h-9 w-9 items-center justify-center rounded-xl bg-white/10 text-xs font-black">?</span>
              <p className="mt-2 truncate text-sm font-bold text-indigo-200">Boş yer</p>
              <p className="mt-1 text-xl font-black">—</p>
              <p className="text-[10px] text-indigo-100">Bekleniyor</p>
            </div>
          ))}
        </div>
        {!isWaiting && (
          <>
            <div className="mt-4 h-2 overflow-hidden rounded-full bg-white/15">
              <div className="h-full rounded-full bg-gradient-to-r from-cyan-300 to-violet-300 transition-all duration-500" style={{ width: progress + "%" }}/>
            </div>
            <div className="mt-2 flex items-center justify-between text-[10px] font-semibold text-indigo-100">
              <span>{modeLabel}</span>
              <span>{room.currentPosition}/{room.questionCount} soru</span>
            </div>
          </>
        )}
      </section>

      {error && <p role="alert" className="rounded-xl border border-rose-200 bg-rose-50 p-3 text-sm text-rose-800 dark:border-rose-400/20 dark:bg-rose-400/10 dark:text-rose-200">{error}</p>}

      {isWaiting && (
        <div className="grid gap-4 md:grid-cols-[1.1fr_0.9fr]">
          <section className="rounded-3xl border bg-card p-5 shadow-sm sm:p-6">
            <div className="flex items-center gap-2 text-violet-700 dark:text-violet-200"><Radio className="h-5 w-5"/><h2 className="font-extrabold">Oda hazır</h2></div>
            <p className="mt-2 text-sm leading-6 text-muted-foreground">
              {unlimited
                ? "Davet bağlantısını istediğin kadar kişiye gönder. En az 2 oyuncu olunca oda sahibi düelloyu başlatır."
                : "Davet bağlantısını arkadaşlarına gönder. " + room.maxPlayers + " oyuncu da hazır olunca ilk soru aynı anda açılır. Oda sahibi en az 2 kişiyle erken başlatabilir."}
            </p>
            <div className="mt-4 rounded-2xl border border-dashed border-violet-300 bg-violet-50/70 p-4 text-center dark:border-violet-400/25 dark:bg-violet-400/10">
              <p className="text-[10px] font-extrabold uppercase tracking-wider text-violet-700 dark:text-violet-200">8 karakterli davet kodu</p>
              <p className="mt-2 font-mono text-3xl font-black tracking-[0.22em] text-slate-900 dark:text-white">{room.code}</p>
              <Button type="button" variant="outline" className="mt-3" onClick={shareInvite}><Copy className="h-4 w-4"/> Davet bağlantısını paylaş</Button>
              {inviteMessage && <p role="status" className="mt-2 break-all text-xs text-violet-800 dark:text-violet-200">{inviteMessage}</p>}
            </div>
            <p className="mt-4 text-sm font-bold">
              {playerCount}{unlimited ? "" : "/" + room.maxPlayers} oyuncu katıldı · {state.players.filter((player) => player.isReady).length} hazır
            </p>
            {(!unlimited || !room.isHost) && (
              <Button type="button" onClick={markReady} disabled={busy || Boolean(me?.isReady)} className="mt-3 h-12 w-full">
                {me?.isReady ? (unlimited ? "Hazırsın · Oda sahibinin başlatması bekleniyor" : "Hazırsın · Diğer oyuncular bekleniyor") : "Ben hazırım"}
                {!me?.isReady && <Check className="h-4 w-4"/>}
              </Button>
            )}
            {room.isHost && (
              <>
                <Button type="button" onClick={startNow} disabled={busy || playerCount < 2} variant={unlimited ? "default" : "outline"} className="mt-3 h-12 w-full">
                  {playerCount < 2 ? "Başlatmak için en az 2 oyuncu gerekli" : "Şimdi başlat · " + playerCount + " oyuncu"}
                </Button>
              </>
            )}
            <button type="button" onClick={leaveDuel} disabled={busy} className="mt-3 w-full text-xs font-semibold text-muted-foreground hover:text-rose-700">
              {room.isHost ? "Odayı kapat" : "Odadan ayrıl"}
            </button>
          </section>
          <aside className="rounded-3xl border border-cyan-200 bg-cyan-50/70 p-5 dark:border-cyan-400/15 dark:bg-cyan-400/5">
            <h3 className="font-extrabold text-cyan-950 dark:text-cyan-100">Düello kuralları · {room.questionCount} soru</h3>
            <ul className="mt-3 space-y-3 text-sm leading-6 text-cyan-950 dark:text-cyan-100">
              <li className="flex gap-2"><CheckCircle2 className="mt-1 h-4 w-4 shrink-0"/> Herkes aynı soru sırası ve sunucu saatiyle başlar.</li>
              <li className="flex gap-2"><CheckCircle2 className="mt-1 h-4 w-4 shrink-0"/> Her soru için {room.timeLimitSeconds} saniye vardır; süre dolunca cevap boş kabul edilir.</li>
              <li className="flex gap-2"><CheckCircle2 className="mt-1 h-4 w-4 shrink-0"/> Doğru cevap 100 temel puan ve kalan her saniye için +1 puan kazandırır. Hız bonusu en fazla {room.timeLimitSeconds} puandır.</li>
              <li className="flex gap-2"><CheckCircle2 className="mt-1 h-4 w-4 shrink-0"/> Yanlış ve boş cevap 0 puandır. Tüm cevaplar kilitlenmeden doğru seçenek gösterilmez.</li>
              <li className="flex gap-2"><CheckCircle2 className="mt-1 h-4 w-4 shrink-0"/> Puan eşitliğinde toplam cevap süresi kısa olan öne geçer; o da eşitse maç berabere biter.</li>
            </ul>
          </aside>
        </div>
      )}

      {isActive && hasLeft && (
        <p className="rounded-xl border bg-card p-4 text-sm">Bu düellodan ayrıldın. Kalan oyuncular yarışmaya devam ediyor.</p>
      )}

      {isActive && question && !hasLeft && (
        <section className="rounded-3xl border bg-card p-4 shadow-sm sm:p-6">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <p className="text-[10px] font-extrabold uppercase tracking-[0.18em] text-violet-700 dark:text-violet-300">Soru {question.position} · {question.topic ?? question.period ?? "Genel"}</p>
              <h2 className="mt-1 text-lg font-extrabold sm:text-xl">Doğru cevabı seç</h2>
            </div>
            <div className={"flex items-center gap-2 rounded-2xl px-3 py-2 " + (resolved ? "bg-emerald-50 text-emerald-800 dark:bg-emerald-400/10 dark:text-emerald-200" : remainingSeconds <= 5 ? "bg-rose-50 text-rose-700 dark:bg-rose-400/10 dark:text-rose-200" : "bg-violet-50 text-violet-800 dark:bg-violet-400/10 dark:text-violet-100")}>
              {resolved ? <Clock3 className="h-5 w-5"/> : <Timer className="h-5 w-5"/>}
              <span className="font-mono text-xl font-black tabular-nums">{resolved ? "✓" : remainingSeconds + "s"}</span>
            </div>
          </div>

          {!resolved && (
            <div className="mt-4 h-2 overflow-hidden rounded-full bg-muted">
              <div className={"h-full transition-all " + (remainingSeconds <= 5 ? "bg-rose-500" : "bg-gradient-to-r from-violet-600 to-cyan-500")} style={{ width: Math.max(0, Math.min(100, (remainingMs / (room.timeLimitSeconds * 1000)) * 100)) + "%" }}/>
            </div>
          )}

          <div className="mt-5 rounded-2xl border bg-slate-50/80 p-4 dark:bg-slate-900/55 sm:p-6">
            <p className="whitespace-pre-wrap text-base font-semibold leading-8 text-slate-900 dark:text-white sm:text-lg">{question.body}</p>
          </div>

          <div className="mt-4 grid gap-2 sm:grid-cols-2">
            {optionLabels.map((label, index) => {
              const value = question[optionKeys[index]];
              const selected = myAnswer === label;
              const correct = resolved && question.correctOption === label;
              const wrongSelected = resolved && selected && !correct;
              let tone = "border-slate-200 hover:border-violet-300 hover:bg-violet-50/60 dark:border-slate-700 dark:hover:border-violet-400/40 dark:hover:bg-violet-400/5";
              if (correct) tone = "border-emerald-500 bg-emerald-50 text-emerald-900 dark:border-emerald-400 dark:bg-emerald-400/10 dark:text-emerald-100";
              else if (wrongSelected) tone = "border-rose-400 bg-rose-50 text-rose-900 dark:border-rose-400 dark:bg-rose-400/10 dark:text-rose-100";
              else if (selected) tone = "border-violet-400 bg-violet-50 text-violet-900 dark:border-violet-400 dark:bg-violet-400/10 dark:text-violet-100";

              return (
                <button key={label} type="button" disabled={answered || busy} onClick={() => chooseOption(label)}
                  className={"flex min-h-[58px] items-start gap-3 rounded-xl border p-3 text-left text-sm font-medium transition " + tone}>
                  <span className={"flex h-7 w-7 shrink-0 items-center justify-center rounded-lg text-xs font-black " + (correct ? "bg-emerald-200 text-emerald-900" : selected ? "bg-violet-200 text-violet-900" : "bg-muted text-muted-foreground")}>{label}</span>
                  <span className="pt-1 leading-6">{value}</span>
                  {correct && <CheckCircle2 className="ml-auto mt-1 h-5 w-5 shrink-0"/>}
                </button>
              );
            })}
          </div>

          {!resolved && (
            <div className="mt-4 flex flex-wrap items-center justify-between gap-3 rounded-xl bg-violet-50/80 p-3 dark:bg-violet-400/10">
              <p className="text-xs leading-5 text-violet-900 dark:text-violet-100">
                {answered
                  ? "Cevabın kilitlendi. " + question.answeredCount + "/" + room.activePlayers + " oyuncu yanıtladı."
                  : question.opponentAnsweredCount > 0
                    ? question.opponentAnsweredCount + "/" + question.opponentsTotal + " rakip cevap verdi. Senin süren devam ediyor."
                    : "Cevaplarınız birbirinizden gizlidir."}
              </p>
              <span className="inline-flex items-center gap-1 text-[10px] font-bold text-violet-800 dark:text-violet-200"><Radio className="h-3.5 w-3.5"/> Canlı eşleşme</span>
            </div>
          )}

          {resolved && (
            <div className="mt-5 space-y-4">
              <div className="rounded-2xl border border-emerald-200 bg-emerald-50 p-4 dark:border-emerald-400/20 dark:bg-emerald-400/10">
                <div className="flex items-center gap-2 font-extrabold text-emerald-950 dark:text-emerald-100"><CheckCircle2 className="h-5 w-5"/> Doğru cevap: {question.correctOption}</div>
                {question.explanation && <p className="mt-2 text-sm leading-7 text-emerald-950 dark:text-emerald-100">{question.explanation}</p>}
              </div>
              <div className="grid max-h-96 gap-2 overflow-y-auto sm:grid-cols-3">
                {roundAnswers.map((answer) => (
                  <div key={answer.slot} className="rounded-xl border p-3">
                    <div className="flex items-center justify-between gap-2">
                      <span className="min-w-0 truncate text-xs font-bold">{answer.displayName}</span>
                      <span className={"shrink-0 rounded-full px-2 py-1 text-[10px] font-extrabold " + (answer.isCorrect ? "bg-emerald-100 text-emerald-800" : "bg-rose-100 text-rose-800")}>{answer.isCorrect ? "Doğru" : answer.selectedOption ? "Yanlış" : "Boş"}</span>
                    </div>
                    <p className="mt-2 text-xl font-black tabular-nums">{answer.points} <span className="text-xs font-semibold text-muted-foreground">puan</span></p>
                    <p className="text-[10px] text-muted-foreground">{(answer.timeTakenMs / 1000).toFixed(1)} sn</p>
                  </div>
                ))}
              </div>
              <div className="flex flex-col gap-3 rounded-xl bg-muted/70 p-4 sm:flex-row sm:items-center sm:justify-between">
                <p className="text-xs leading-5 text-muted-foreground">
                  {me?.readyNext ? "Hazırsın. Diğer oyuncular bekleniyor." : "Açıklamayı incelediğinde devam edebilirsin."}
                  {remainingReviewSeconds > 0 ? " · Otomatik geçiş " + remainingReviewSeconds + " sn içinde." : " · Geçiş yapılıyor..."}
                </p>
                <Button type="button" onClick={nextQuestion} disabled={busy || Boolean(me?.readyNext)} className="shrink-0">
                  {me?.readyNext ? "Hazırsın" : room.currentPosition >= room.questionCount ? "Sonucu gör" : "Devam et"} <span aria-hidden="true">→</span>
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
            <h2 className="mt-2 text-3xl font-black">{hasLeft ? "Maçtan ayrıldın" : !winner ? "Berabere!" : winner.isMe ? "Kazandın! 🏆" : winner.displayName + " kazandı!"}</h2>
            <p className="mt-2 text-sm leading-6 text-muted-foreground">
              {room.completionReason === "forfeit" ? "Rakipler düellodan ayrıldığı için maç sona erdi." : "Sıralama puan ve toplam cevap süresine göre hesaplandı."}
            </p>
            <ol className="mt-5 max-h-96 space-y-2 overflow-y-auto text-left">
              {ranking.map((player, index) => (
                <li key={player.slot} className={"flex items-center gap-3 rounded-2xl border p-3 " + (player.slot === room.winnerSlot ? "border-amber-300 bg-amber-50 dark:border-amber-400/25 dark:bg-amber-400/10" : "bg-card") + (player.isMe ? " ring-2 ring-violet-200 dark:ring-violet-400/30" : "")}>
                  <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-xl bg-muted text-sm font-black">{player.slot === room.winnerSlot ? <Crown className="h-4 w-4 text-amber-600"/> : index + 1}</span>
                  <span className="min-w-0 flex-1">
                    <span className="block truncate text-sm font-bold">{player.displayName}{player.isMe ? " (Sen)" : ""}</span>
                    <span className="block text-xs text-muted-foreground">{player.hasLeft ? "Ayrıldı · " : ""}{player.correctCount}/{room.questionCount} doğru</span>
                  </span>
                  <span className="text-2xl font-black tabular-nums">{player.score}</span>
                </li>
              ))}
            </ol>
            {shareUrl ? (
              <div className="mt-5 rounded-2xl border border-emerald-200 bg-emerald-50 p-4 text-left dark:border-emerald-400/20 dark:bg-emerald-400/10">
                <p className="font-bold text-emerald-900 dark:text-emerald-100">Paylaşım bağlantın hazır</p>
                <p className="mt-1 break-all text-xs text-emerald-800 dark:text-emerald-200">{shareUrl}</p>
                <div className="mt-3 flex flex-wrap gap-2">
                  <Button type="button" onClick={() => void copyText(shareUrl).then(setCopied)} variant="outline" size="sm"><Copy className="h-4 w-4"/> {copied ? "Kopyalandı" : "Bağlantıyı kopyala"}</Button>
                  <Link href={sharePath} className="inline-flex h-9 items-center rounded-xl border px-3 text-sm font-semibold">Sonuç kartını aç</Link>
                </div>
              </div>
            ) : (
              <Button type="button" className="mt-5 h-12 w-full sm:w-auto" onClick={createShareLink} disabled={busy}>
                {busy ? "Kart hazırlanıyor..." : "Sonuç kartı oluştur"} <Trophy className="h-4 w-4"/>
              </Button>
            )}
            <Button type="button" className="mt-3 h-12 w-full" variant="outline" onClick={startRematch} disabled={rematchLoading}>
              {rematchLoading ? "Rövanş hazırlanıyor..." : "Rövanş başlat · yeni davet kodu"}
              <RefreshCw className="h-4 w-4"/>
            </Button>
            <p className="mt-4 text-[10px] leading-5 text-muted-foreground">Rövanşta ders, konu, oyuncu sayısı, soru sayısı, zorluk ve süre korunur; sorular yeniden seçilir. Yeni davet kodunu arkadaşlarınla paylaş.</p>
          </div>
        </section>
      )}

      {(room.status === "cancelled" || room.status === "expired") && (
        <section className="rounded-3xl border bg-card p-6 text-center">
          <h2 className="text-xl font-extrabold">Bu düello odası kapandı</h2>
          <p className="mt-2 text-sm text-muted-foreground">Yeni bir davet bağlantısı oluşturarak tekrar başlayabilirsin.</p>
          <Link href="/oyunlar/duello" className="mt-4 inline-flex text-sm font-bold text-violet-700 hover:underline">Yeni düello oluştur</Link>
        </section>
      )}

      {isActive && !hasLeft && (
        <div className="flex justify-end">
          <button type="button" onClick={leaveDuel} disabled={busy} className="inline-flex items-center gap-2 rounded-full px-3 py-2 text-xs font-semibold text-muted-foreground transition hover:bg-rose-50 hover:text-rose-700 dark:hover:bg-rose-400/10 dark:hover:text-rose-200">
            <Flag className="h-3.5 w-3.5"/> Düellodan çekil
          </button>
        </div>
      )}
    </div>
  );
}
