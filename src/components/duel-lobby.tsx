"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { ArrowRight, CalendarDays, History, Loader2, Medal, Radio, ShieldCheck, Swords, Trophy, Users, Zap } from "lucide-react";
import { Button } from "@/components/ui/button";
import { createDuelAction } from "@/app/oyunlar/duello/actions";

type Counts = { all: number; easy: number; medium: number; hard: number };
type Period = { id: string; name: string; sort_order: number; counts: Counts };
type Topic = { id: string; title: string; period_id: string; sort_order: number; counts: Counts };
type DuelHistory = {
  code: string;
  status: "waiting" | "active" | "completed" | "cancelled" | "expired";
  mode: Mode;
  difficulty: Difficulty;
  questionCount: number;
  createdAt: string;
  completedAt: string | null;
  completionReason: "normal" | "forfeit";
  mySlot: number;
  myScore: number;
  myCorrect: number;
  opponentName: string | null;
  opponentNames?: string[];
  opponents?: { displayName: string; score: number; correctCount: number }[];
  opponentTotal?: number;
  maxPlayers?: number;
  subject?: "ayt_edebiyat" | "tyt_biyoloji";
  opponentScore: number | null;
  opponentCorrect: number | null;
  winnerSlot: number | null;
  isWinner: boolean;
  shareToken: string | null;
};
type Props = { loadError?: boolean; isAuthenticated: boolean; literatureCounts: Counts; biologyCounts: Counts; periods: Period[]; topics: Topic[]; history: DuelHistory[] };
type Subject = "ayt_edebiyat" | "tyt_biyoloji";
type Mode = "all" | "period" | "topic";
type Difficulty = "all" | "easy" | "medium" | "hard";

const difficultyNames: Record<Difficulty,string> = { all: "Karışık", easy: "Kolay", medium: "Orta", hard: "Zor" };
const questionOptions = [5,10,15] as const;
const timeOptions = [15,20,30] as const;
const playerOptions = [2,3,4,5,6,8,10] as const;
const UNLIMITED = 0;

export function DuelLobby({loadError,isAuthenticated,literatureCounts,biologyCounts,periods,topics,history}:Props) {
  const [subject,setSubject]=useState<Subject>("ayt_edebiyat");
  const [mode,setMode]=useState<Mode>("all");
  const [periodId,setPeriodId]=useState("");
  const [topicId,setTopicId]=useState("");
  const [difficulty,setDifficulty]=useState<Difficulty>("all");
  const [questionCount,setQuestionCount]=useState<5|10|15>(10);
  const [timeLimit,setTimeLimit]=useState<15|20|30>(20);
  const [roomCode,setRoomCode]=useState("");
  const [playerCount,setPlayerCount]=useState<number>(3);
  const [customPlayers,setCustomPlayers]=useState("");
  const [loading,setLoading]=useState(false);
  const [quickLoading,setQuickLoading]=useState(false);
  const [error,setError]=useState("");

  const totalCounts = subject === "tyt_biyoloji" ? biologyCounts : literatureCounts;
  const chosenPeriod=periods.find(x=>x.id===periodId)??periods[0];
  const activePeriodId=periodId||periods[0]?.id||"";
  const visibleTopics=topics.filter(x=>x.period_id===activePeriodId);
  const chosenTopic=visibleTopics.find(x=>x.id===topicId)??visibleTopics[0];
  const selectedCounts=useMemo(()=>{
    if(subject==="tyt_biyoloji") return biologyCounts;
    if(mode==="period") return chosenPeriod?.counts??literatureCounts;
    if(mode==="topic") return chosenTopic?.counts??literatureCounts;
    return literatureCounts;
  },[subject,mode,chosenPeriod,chosenTopic,literatureCounts,biologyCounts]);
  const available=selectedCounts[difficulty];
  const validQuestionOptions=questionOptions.filter(x=>x<=available);
  const effectiveQuestionCount=(validQuestionOptions.includes(questionCount)?questionCount:validQuestionOptions.at(-1)??5) as 5|10|15;

  const unlimited=playerCount===UNLIMITED;
  const playersValid=unlimited||(Number.isInteger(playerCount)&&playerCount>=2&&playerCount<=100);
  const playerLabel=unlimited?"Sınırsız oyunculu":playersValid?playerCount+" kişilik":"Canlı";

  async function createRoom(){
    setError("");
    if(!isAuthenticated){window.location.assign("/giris?next="+encodeURIComponent("/oyunlar/duello"));return;}
    if(available<5){setError("Bu filtrede en az 5 doğrulanmış soru bulunmalı.");return;}
    if(!playersValid){setError("Oyuncu sayısı 2 ile 100 arasında olmalı ya da Sınırsız seçilmeli.");return;}
    setLoading(true);
    try{
      const result=await createDuelAction({
        subject,mode,periodId:mode==="period"?(chosenPeriod?.id??null):null,
        topicId:mode==="topic"?(chosenTopic?.id??null):null,
        difficulty,questionCount:effectiveQuestionCount,timeLimitSeconds:timeLimit,maxPlayers:playerCount
      });
      if(!result.ok){setError(result.error??"Düello odası oluşturulamadı.");return;}
      const code=String(result.data.code??"");
      if(!code){setError("Davet kodu oluşturulamadı.");return;}
      window.location.assign("/duello/"+encodeURIComponent(code));
    }catch{setError("Düello oluşturulurken bağlantı hatası oluştu.");}
    finally{setLoading(false);}
  }

  async function quickDuel(){
    setError("");
    if(!isAuthenticated){window.location.assign("/giris?next="+encodeURIComponent("/oyunlar/duello"));return;}
    if(totalCounts.all<10){setError("Hızlı düello için en az 10 doğrulanmış soru bulunmalı.");return;}
    if(!playersValid){setError("Oyuncu sayısı 2 ile 100 arasında olmalı ya da Sınırsız seçilmeli.");return;}
    setQuickLoading(true);
    try{
      const result=await createDuelAction({
        subject,mode:"all",periodId:null,topicId:null,difficulty:"all",
        questionCount:10,timeLimitSeconds:20,maxPlayers:playerCount
      });
      if(!result.ok){setError(result.error??"Hızlı düello odası oluşturulamadı.");return;}
      const code=String(result.data.code??"");
      if(!code){setError("Davet kodu oluşturulamadı.");return;}
      window.location.assign("/duello/"+encodeURIComponent(code));
    }catch{
      setError("Hızlı düello oluşturulurken bağlantı hatası oluştu.");
    }finally{
      setQuickLoading(false);
    }
  }

  function joinRoom(){
    const code=roomCode.toUpperCase().replace(/[^A-F0-9]/g,"").slice(0,8);
    if(code.length!==8){setError("Davet kodu 8 karakter olmalı.");return;}
    window.location.assign("/duello/"+encodeURIComponent(code));
  }

  const completedMatches = history.filter((item) => item.status === "completed");
  const wonMatches = completedMatches.filter((item) => item.isWinner).length;
  const winRate = completedMatches.length ? Math.round((wonMatches / completedMatches.length) * 100) : 0;
  const countLabel=(n:number)=>n+" doğrulanmış soru";

  return <div className="space-y-8">
    <section className="relative overflow-hidden rounded-[2rem] border border-violet-100 bg-gradient-to-br from-white via-violet-50 to-sky-50 p-5 shadow-xl shadow-violet-950/[0.06] sm:p-8 dark:border-violet-400/15 dark:from-slate-900 dark:via-violet-950/35 dark:to-sky-950/25">
      <div aria-hidden="true" className="pointer-events-none absolute -right-16 -top-20 h-64 w-64 rounded-full border border-violet-200/60 shadow-[0_0_0_18px_rgba(139,92,246,.035),0_0_0_38px_rgba(139,92,246,.025)] dark:border-violet-300/10" />
      <div className="relative">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <span className="inline-flex items-center gap-2 rounded-full border border-violet-200 bg-white/85 px-3 py-1.5 text-[10px] font-black tracking-[.18em] text-violet-700 shadow-sm dark:border-violet-300/15 dark:bg-slate-900/80 dark:text-violet-200"><Radio className="h-3.5 w-3.5 text-emerald-500" /> CANLI ÇOK OYUNCULU YARIŞ</span>
            <h1 className="mt-3 flex items-center gap-3 text-3xl font-black tracking-tight text-slate-900 sm:text-4xl dark:text-white"><Swords className="h-8 w-8 text-violet-600 dark:text-violet-300" /> Düello</h1>
            <p className="mt-2 max-w-xl text-sm leading-6 text-slate-600 sm:text-base dark:text-slate-300">AYT Edebiyat veya TYT Biyoloji dersini ve oyuncu sayısını seç. Herkes aynı soruları aynı anda çözsün; doğru cevap ve hız puan kazandırsın.</p>
          </div>
          <span className="rounded-full border border-amber-200 bg-amber-50 px-3 py-2 text-xs font-extrabold text-amber-800 dark:border-amber-300/15 dark:bg-amber-400/10 dark:text-amber-200">⚔️ {totalCounts.all} doğrulanmış soru</span>
        </div>

        <div className="mt-6 grid grid-cols-3 gap-2 sm:gap-3">
          <div className="rounded-2xl border border-white/90 bg-white/90 p-3 shadow-sm dark:border-slate-700 dark:bg-slate-900/80 sm:p-4">
            <p className="text-[10px] font-bold text-slate-500 dark:text-slate-400">Son 10 maç</p>
            <p className="mt-1 text-2xl font-black tabular-nums text-violet-700 dark:text-violet-200">{history.length}</p>
            <p className="text-[10px] text-slate-500 dark:text-slate-400">gösterilen kayıt</p>
          </div>
          <div className="rounded-2xl border border-white/90 bg-white/90 p-3 shadow-sm dark:border-slate-700 dark:bg-slate-900/80 sm:p-4">
            <p className="text-[10px] font-bold text-slate-500 dark:text-slate-400">Tamamlanan</p>
            <p className="mt-1 text-2xl font-black tabular-nums text-sky-700 dark:text-sky-200">{completedMatches.length}</p>
            <p className="text-[10px] text-slate-500 dark:text-slate-400">kayıtlı sonuç</p>
          </div>
          <div className="rounded-2xl border border-white/90 bg-white/90 p-3 shadow-sm dark:border-slate-700 dark:bg-slate-900/80 sm:p-4">
            <p className="text-[10px] font-bold text-slate-500 dark:text-slate-400">Kazanma oranı</p>
            <p className="mt-1 text-2xl font-black tabular-nums text-emerald-700 dark:text-emerald-200">{winRate}%</p>
            <p className="text-[10px] text-slate-500 dark:text-slate-400">{wonMatches} galibiyet · {completedMatches.length} biten maç</p>
          </div>
        </div>

        <div className="mt-4 grid grid-cols-2 gap-2 sm:grid-cols-4">
          <a href="#duel-create" className="inline-flex min-h-12 items-center justify-center gap-2 rounded-2xl bg-gradient-to-r from-violet-600 to-indigo-600 px-4 text-sm font-extrabold text-white shadow-lg shadow-violet-600/20 transition hover:-translate-y-0.5"><Swords className="h-4 w-4" /> Düello oluştur</a>
          <a href="#duel-join" className="inline-flex min-h-12 items-center justify-center gap-2 rounded-2xl bg-gradient-to-r from-amber-400 to-orange-500 px-4 text-sm font-extrabold text-white shadow-lg shadow-orange-500/20 transition hover:-translate-y-0.5"><Users className="h-4 w-4" /> Davet koduyla katıl</a>
          <a href="#duel-history" className="inline-flex min-h-12 items-center justify-center gap-2 rounded-2xl bg-gradient-to-r from-emerald-500 to-teal-600 px-4 text-sm font-extrabold text-white shadow-lg shadow-emerald-600/20 transition hover:-translate-y-0.5"><Trophy className="h-4 w-4" /> Maç geçmişi</a>
          <button type="button" onClick={quickDuel} disabled={quickLoading||totalCounts.all<10} className="inline-flex min-h-12 items-center justify-center gap-2 rounded-2xl border border-violet-200 bg-white px-4 text-sm font-extrabold text-violet-800 shadow-sm transition hover:-translate-y-0.5 hover:border-violet-400 hover:bg-violet-50 disabled:cursor-not-allowed disabled:opacity-60 dark:border-violet-300/20 dark:bg-slate-900 dark:text-violet-100 dark:hover:bg-violet-400/10">
            {quickLoading ? <Loader2 className="h-4 w-4 animate-spin" /> : <Zap className="h-4 w-4" />}
            {quickLoading ? "Oda hazırlanıyor..." : "Hızlı düello · 10 soru"}
          </button>
        </div>
        {error&&<p role="alert" className="mt-3 rounded-xl bg-rose-50 p-3 text-sm text-rose-700 dark:bg-rose-400/10 dark:text-rose-200">{error}</p>}
        {loadError&&<p role="alert" className="mt-3 rounded-xl bg-amber-50 p-3 text-sm text-amber-900 dark:bg-amber-400/10 dark:text-amber-100">Soru havuzu şu anda yüklenemedi. Lütfen sayfayı yenile.</p>}
        {!isAuthenticated && <p className="mt-3 text-center text-xs text-slate-500 dark:text-slate-400">Maç geçmişini kaydetmek ve oda oluşturmak için ücretsiz hesabınla giriş yap.</p>}
      </div>
    </section>

    <div className="grid gap-5 lg:grid-cols-[1.15fr_0.85fr]">
      <section id="duel-create" className="scroll-mt-24 rounded-3xl border bg-card p-5 shadow-sm sm:p-6">
        <div className="flex items-start gap-3">
          <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-violet-100 text-violet-700 dark:bg-violet-400/15 dark:text-violet-200"><Swords className="h-5 w-5"/></span>
          <div><p className="text-xs font-extrabold uppercase tracking-wider text-violet-700 dark:text-violet-300">Yeni oda</p><h2 className="mt-1 text-xl font-extrabold">Düello ayarlarını seç</h2><p className="mt-1 text-sm text-muted-foreground">{playerLabel} oda: herkes için aynı soru seti hazırlanacak.</p></div>
        </div>

        <div className="mt-6 space-y-5">
          <div>
            <p className="mb-2 text-xs font-bold uppercase tracking-wider text-muted-foreground">Oyuncu sayısı</p>
            <div className="grid grid-cols-4 gap-2">
              {playerOptions.map(value=><button key={value} type="button" aria-pressed={playerCount===value&&customPlayers===""} onClick={()=>{setPlayerCount(value);setCustomPlayers("");setError("");}} className={"rounded-xl border py-3 text-sm font-bold transition "+(playerCount===value&&customPlayers===""?"border-violet-400 bg-violet-50 text-violet-800 ring-2 ring-violet-100 dark:bg-violet-400/10 dark:text-violet-100 dark:ring-violet-400/10":"hover:border-violet-200")}>{value}</button>)}
              <button type="button" aria-pressed={unlimited&&customPlayers===""} onClick={()=>{setPlayerCount(UNLIMITED);setCustomPlayers("");setError("");}} className={"rounded-xl border py-3 text-sm font-bold transition "+(unlimited&&customPlayers===""?"border-violet-400 bg-violet-50 text-violet-800 ring-2 ring-violet-100 dark:bg-violet-400/10 dark:text-violet-100 dark:ring-violet-400/10":"hover:border-violet-200")}>Sınırsız</button>
            </div>
            <label htmlFor="duel-custom-players" className="mt-2 flex flex-wrap items-center gap-2 text-xs text-muted-foreground">Farklı bir sayı (2–100):
              <input id="duel-custom-players" inputMode="numeric" value={customPlayers} onChange={e=>{const raw=e.target.value.replace(/[^0-9]/g,"").slice(0,3);setCustomPlayers(raw);setPlayerCount(raw===""?3:Number(raw)||1);setError("");}} placeholder="örn. 25" className="h-10 w-24 rounded-xl border bg-background px-3 text-center text-sm font-bold text-foreground outline-none focus:border-violet-400 focus:ring-2 focus:ring-violet-100"/>
            </label>
            <p className="mt-2 text-xs leading-5 text-muted-foreground">{unlimited?"Davet kodunu alan herkes katılır; en az 2 kişi olunca düelloyu sen başlatırsın.":playersValid?playerCount+" oyuncu katılıp hazır olunca otomatik başlar. İstersen 2 kişi olunca oda sahibi olarak erken de başlatabilirsin.":"2 ile 100 arasında bir sayı gir."}</p>
          </div>
          <div>
            <p className="mb-2 text-xs font-bold uppercase tracking-wider text-muted-foreground">Ders seçimi</p>
            <div className="grid grid-cols-2 gap-2">
              <button type="button" onClick={()=>{setSubject("ayt_edebiyat");setMode("all");setPeriodId("");setTopicId("");setQuestionCount(10);setError("");}} className={"rounded-xl border p-3 text-left transition "+(subject==="ayt_edebiyat"?"border-violet-400 bg-violet-50 ring-2 ring-violet-100 dark:bg-violet-400/10 dark:ring-violet-400/10":"bg-background hover:border-violet-200")}>
                <span className="block text-sm font-bold">AYT Edebiyat</span><span className="mt-1 block text-[10px] text-muted-foreground">{literatureCounts.all} doğrulanmış soru</span>
              </button>
              <button type="button" onClick={()=>{setSubject("tyt_biyoloji");setMode("all");setPeriodId("");setTopicId("");setQuestionCount(10);setError("");}} className={"rounded-xl border p-3 text-left transition "+(subject==="tyt_biyoloji"?"border-emerald-400 bg-emerald-50 ring-2 ring-emerald-100 dark:bg-emerald-400/10 dark:ring-emerald-400/10":"bg-background hover:border-emerald-200")}>
                <span className="block text-sm font-bold">TYT Biyoloji</span><span className="mt-1 block text-[10px] text-muted-foreground">{biologyCounts.all} doğrulanmış soru</span>
              </button>
            </div>
          </div>
          <div><p className="mb-2 text-xs font-bold uppercase tracking-wider text-muted-foreground">Soru alanı</p>
            {subject==="ayt_edebiyat" ? <div className="grid grid-cols-3 gap-2">
              {([["all","Genel","Tüm edebiyat"],["period","Dönem","Dönem seç"],["topic","Konu","Konu seç"]] as const).map(([value,label,detail])=>
                <button key={value} type="button" onClick={()=>{setMode(value);setError("");}} className={"rounded-xl border p-3 text-left transition "+(mode===value?"border-violet-400 bg-violet-50 ring-2 ring-violet-100 dark:bg-violet-400/10 dark:ring-violet-400/10":"bg-background hover:border-violet-200")}>
                  <span className="block text-sm font-bold">{label}</span><span className="mt-1 block text-[10px] leading-4 text-muted-foreground">{detail}</span>
                </button>
              )}
            </div> : <p className="rounded-xl border border-emerald-200 bg-emerald-50/70 p-3 text-xs leading-5 text-emerald-900 dark:border-emerald-400/15 dark:bg-emerald-400/5 dark:text-emerald-100">TYT Biyoloji · 1. Ünite: Yaşam Bilimi Biyoloji ve canlıların yapısındaki temel bileşikler</p>}
          </div>

          {mode==="period"&&<div><label htmlFor="duel-period" className="mb-2 block text-xs font-bold uppercase tracking-wider text-muted-foreground">Dönem</label>
            <select id="duel-period" value={chosenPeriod?.id??""} onChange={e=>{setPeriodId(e.target.value);setQuestionCount(5);}} className="h-12 w-full rounded-xl border bg-background px-3 text-sm">
              {periods.map(x=><option key={x.id} value={x.id}>{x.name} · {countLabel(x.counts.all)}</option>)}
            </select>
          </div>}

          {mode==="topic"&&<div className="space-y-3">
            <div><label htmlFor="duel-topic-period" className="mb-2 block text-xs font-bold uppercase tracking-wider text-muted-foreground">Dönem</label>
              <select id="duel-topic-period" value={periodId||periods[0]?.id||""} onChange={e=>{setPeriodId(e.target.value);setTopicId(topics.find(x=>x.period_id===e.target.value)?.id??"");setQuestionCount(5);}} className="h-12 w-full rounded-xl border bg-background px-3 text-sm">
                {periods.map(x=><option key={x.id} value={x.id}>{x.name}</option>)}
              </select>
            </div>
            <div><label htmlFor="duel-topic" className="mb-2 block text-xs font-bold uppercase tracking-wider text-muted-foreground">Konu</label>
              <select id="duel-topic" value={chosenTopic?.id??""} onChange={e=>{setTopicId(e.target.value);setQuestionCount(5);}} className="h-12 w-full rounded-xl border bg-background px-3 text-sm">
                {visibleTopics.map(x=><option key={x.id} value={x.id}>{x.title} · {countLabel(x.counts.all)}</option>)}
              </select>
            </div>
          </div>}

          <div><p className="mb-2 text-xs font-bold uppercase tracking-wider text-muted-foreground">Zorluk</p>
            <div className="grid grid-cols-4 gap-2">
              {(["all","easy","medium","hard"] as Difficulty[]).map(value=>{
                const count=selectedCounts[value],active=difficulty===value;
                return <button key={value} type="button" disabled={count<5} onClick={()=>{setDifficulty(value);setQuestionCount(5);}} className={"rounded-xl border px-2 py-3 text-center transition disabled:cursor-not-allowed disabled:opacity-35 "+(active?"border-violet-400 bg-violet-50 text-violet-800 ring-2 ring-violet-100 dark:bg-violet-400/10 dark:text-violet-100":"hover:border-violet-200")}>
                  <span className="block text-xs font-bold">{difficultyNames[value]}</span><span className="mt-1 block text-[10px] text-muted-foreground">{count}</span>
                </button>;
              })}
            </div>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <div><p className="mb-2 text-xs font-bold uppercase tracking-wider text-muted-foreground">Soru sayısı</p><div className="grid grid-cols-3 gap-2">
              {questionOptions.map(value=><button key={value} type="button" disabled={available<value} onClick={()=>setQuestionCount(value)} className={"rounded-xl border py-3 text-sm font-bold transition disabled:cursor-not-allowed disabled:opacity-30 "+(effectiveQuestionCount===value?"border-violet-400 bg-violet-50 text-violet-800 dark:bg-violet-400/10 dark:text-violet-100":"hover:border-violet-200")}>{value}</button>)}
            </div></div>
            <div><p className="mb-2 text-xs font-bold uppercase tracking-wider text-muted-foreground">Soru süresi</p><div className="grid grid-cols-3 gap-2">
              {timeOptions.map(value=><button key={value} type="button" onClick={()=>setTimeLimit(value)} className={"rounded-xl border py-3 text-sm font-bold transition "+(timeLimit===value?"border-cyan-400 bg-cyan-50 text-cyan-800 dark:bg-cyan-400/10 dark:text-cyan-100":"hover:border-cyan-200")}>{value} sn</button>)}
            </div></div>
          </div>

          <div className="flex items-start gap-2 rounded-xl bg-emerald-50 p-3 text-xs leading-5 text-emerald-900 dark:bg-emerald-400/10 dark:text-emerald-100"><ShieldCheck className="mt-0.5 h-4 w-4 shrink-0"/><p>Yalnızca yayımlanmış, kaynak doğrulaması tamamlanmış sorular kullanılır. Tüm oyuncular aynı soru sırasını ve sunucu saatine bağlı süreyi alır. Cevap kilitlenmeden doğru seçenek açıklanmaz; geç gelen cevap kabul edilmez.</p></div>
          {error&&<p role="alert" className="rounded-xl bg-rose-50 p-3 text-sm text-rose-700 dark:bg-rose-400/10 dark:text-rose-200">{error}</p>}
          {available<5&&<p className="text-center text-xs font-semibold text-amber-700 dark:text-amber-300">Bu seçimde en az 5 doğrulanmış soru yok; farklı bir konu veya zorluk seç.</p>}
          <Button type="button" onClick={createRoom} disabled={loading||quickLoading||available<5||!playersValid} className="h-12 w-full text-base">{loading?"Düello odası hazırlanıyor...":playerLabel+" oda oluştur"} <ArrowRight className="h-4 w-4"/></Button>
          {!isAuthenticated&&<p className="text-center text-xs text-muted-foreground">Oda açmak ve katılmak için hesabınla giriş yapmalısın.</p>}
        </div>
      </section>

      <div className="space-y-5">
        <section id="duel-join" className="scroll-mt-24 rounded-3xl border bg-card p-5 shadow-sm sm:p-6">
          <div className="flex items-center gap-3"><span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-cyan-100 text-cyan-800 dark:bg-cyan-400/15 dark:text-cyan-200"><Users className="h-5 w-5"/></span><div><p className="text-xs font-extrabold uppercase tracking-wider text-cyan-700 dark:text-cyan-300">Davet kodun hazır mı?</p><h2 className="text-xl font-extrabold">Düelloya katıl</h2></div></div>
          <p className="mt-3 text-sm leading-6 text-muted-foreground">Arkadaşının gönderdiği 8 karakterli kodu yaz.</p>
          <label htmlFor="duel-room-code" className="mt-4 block text-xs font-bold uppercase tracking-wider text-muted-foreground">Davet kodu</label>
          <input id="duel-room-code" value={roomCode} onChange={e=>setRoomCode(e.target.value.toUpperCase().replace(/[^A-F0-9]/g,"").slice(0,8))} maxLength={8} placeholder="ÖRN: 8A3F2C1D" autoCapitalize="characters" className="mt-2 h-12 w-full rounded-xl border bg-background px-4 text-center font-mono text-xl font-extrabold tracking-[0.28em] outline-none focus:border-cyan-400 focus:ring-2 focus:ring-cyan-100"/>
          <Button type="button" variant="outline" onClick={joinRoom} className="mt-3 h-11 w-full">Odaya katıl <ArrowRight className="h-4 w-4"/></Button>
        </section>

        <section className="rounded-3xl border border-violet-200 bg-gradient-to-br from-violet-50 to-sky-50 p-5 dark:border-violet-400/15 dark:from-violet-400/10 dark:to-sky-400/10">
          <div className="flex items-center gap-2 text-violet-800 dark:text-violet-200"><Trophy className="h-5 w-5"/><h3 className="font-extrabold">Nasıl kazanılır?</h3></div>
          <div className="mt-4 space-y-3 text-sm leading-6">
            <p><strong>Doğru cevap:</strong> 100 temel puan.</p>
            <p><strong>Hız bonusu:</strong> Kalan her saniye +1 puan. Üst sınır seçilen süreye göre 15, 20 veya 30 puandır.</p>
            <p><strong>Yanlış / boş cevap:</strong> 0 puan.</p>
            <p><strong>Eşitlik:</strong> Puanlar eşitse toplam cevap süresi daha kısa olan öne geçer. Tam eşitlikte maç berabere biter.</p>
          </div>
        </section>
        <p className="px-2 text-xs leading-5 text-muted-foreground">Bağlantı kesilirse aynı davet koduyla odaya dönüp devam edebilirsin.</p>
      </div>
    </div>

    {isAuthenticated && <section id="duel-history" className="scroll-mt-24 space-y-4">
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <p className="text-xs font-extrabold uppercase tracking-[0.16em] text-violet-700 dark:text-violet-300">Kişisel kayıtların</p>
          <h2 className="mt-1 flex items-center gap-2 text-xl font-extrabold"><History className="h-5 w-5"/> Son düelloların</h2>
        </div>
        <span className="rounded-full bg-muted px-3 py-1 text-xs font-semibold text-muted-foreground">{history.length} maç</span>
      </div>
      {history.length === 0 ? (
        <div className="rounded-2xl border border-dashed bg-card p-6 text-center">
          <Medal className="mx-auto h-8 w-8 text-violet-500"/>
          <p className="mt-3 font-bold">Henüz düello geçmişin yok</p>
          <p className="mt-1 text-sm text-muted-foreground">İlk maçını başlattığında sonuçların burada birikecek.</p>
        </div>
      ) : (
        <div className="grid gap-3 md:grid-cols-2 xl:grid-cols-3">
          {history.map((item) => {
            const completed = item.status === "completed";
            const draw = completed && item.winnerSlot === null;
            const won = completed && item.isWinner;
            const label = item.status === "active" || item.status === "waiting"
              ? "Devam ediyor"
              : item.status === "cancelled" || item.status === "expired"
                ? "Tamamlanmadı"
                : draw ? "Berabere" : won ? "Kazandın" : "Kaybettin";
            const tone = won ? "border-amber-200 bg-amber-50 text-amber-900 dark:border-amber-400/20 dark:bg-amber-400/10 dark:text-amber-100"
              : draw ? "border-slate-200 bg-slate-50 text-slate-700 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200"
              : item.status === "active" || item.status === "waiting" ? "border-cyan-200 bg-cyan-50 text-cyan-900 dark:border-cyan-400/20 dark:bg-cyan-400/10 dark:text-cyan-100"
              : "border-rose-200 bg-rose-50 text-rose-900 dark:border-rose-400/20 dark:bg-rose-400/10 dark:text-rose-100";
            const playedAt = item.completedAt ?? item.createdAt;
            const date = new Date(playedAt).toLocaleDateString("tr-TR", { day: "numeric", month: "short", year: "numeric" });
            const target = item.shareToken ? "/duello/sonuc/" + item.shareToken : "/duello/" + item.code;
            const targetLabel = item.shareToken ? "Sonuç kartını aç" : item.status === "active" || item.status === "waiting" ? "Odaya dön" : "Maçı incele";
            return <article key={item.code} className="rounded-2xl border bg-card p-4 shadow-sm">
              <div className="flex items-start justify-between gap-2">
                <div className="min-w-0">
                  <p className="truncate font-bold">{item.opponentName ? "vs. " + item.opponentName + ((item.opponentTotal ?? 0) > 3 ? " +" + ((item.opponentTotal ?? 0) - 3) : "") : "Diğer oyuncu bekleniyor"}</p>
                  <p className="mt-1 flex items-center gap-1 text-[11px] text-muted-foreground"><CalendarDays className="h-3 w-3"/>{date} · {item.questionCount} soru</p>
                </div>
                <span className={"shrink-0 rounded-full border px-2.5 py-1 text-[10px] font-extrabold " + tone}>{label}</span>
              </div>
              <div className="mt-4 grid grid-cols-1 gap-2 sm:grid-cols-[1fr_2fr]">
                <div className="rounded-xl bg-muted/70 p-3">
                  <p className="text-[10px] font-semibold uppercase tracking-wider text-muted-foreground">Sen</p>
                  <p className="mt-1 text-2xl font-black tabular-nums">{item.myScore}</p>
                  <p className="text-[10px] text-muted-foreground">{item.myCorrect}/{item.questionCount} doğru</p>
                </div>
                <div className="rounded-xl bg-muted/70 p-3">
                  <p className="text-[10px] font-semibold uppercase tracking-wider text-muted-foreground">Diğer oyuncular</p>
                  {item.opponents?.length ? (
                    <div className="mt-2 space-y-2">
                      {item.opponents.map((opponent, index) => (
                        <div key={opponent.displayName + "-" + index} className="flex items-center justify-between gap-2 text-xs">
                          <span className="min-w-0 truncate font-semibold">{opponent.displayName}</span>
                          <span className="shrink-0 tabular-nums text-muted-foreground">{opponent.score} puan · {opponent.correctCount}/{item.questionCount} doğru</span>
                        </div>
                      ))}
                      {(item.opponentTotal ?? 0) > item.opponents.length && <p className="text-[10px] text-muted-foreground">+{(item.opponentTotal ?? 0) - item.opponents.length} oyuncu daha</p>}
                    </div>
                  ) : (
                    <>
                      <p className="mt-1 text-2xl font-black tabular-nums">{item.opponentScore ?? "—"}</p>
                      <p className="text-[10px] text-muted-foreground">{item.opponentCorrect === null ? "Henüz katılmadı" : item.opponentCorrect + "/" + item.questionCount + " doğru"}</p>
                    </>
                  )}
                </div>
              </div>
              <Link href={target} className="mt-3 inline-flex h-10 w-full items-center justify-center gap-2 rounded-xl border text-xs font-bold transition hover:border-violet-300 hover:bg-violet-50 hover:text-violet-800 dark:hover:bg-violet-400/10 dark:hover:text-violet-100">{targetLabel}<ArrowRight className="h-3.5 w-3.5"/></Link>
            </article>;
          })}
        </div>
      )}
    </section>}
  </div>;
}
