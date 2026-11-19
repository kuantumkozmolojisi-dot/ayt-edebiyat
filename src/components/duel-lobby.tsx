"use client";

import { useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { ArrowRight, CalendarDays, CheckCircle2, Crown, History, Medal, Radio, ShieldCheck, Swords, Trophy, Users, Zap } from "lucide-react";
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
  opponentScore: number | null;
  opponentCorrect: number | null;
  winnerSlot: number | null;
  isWinner: boolean;
  shareToken: string | null;
};
type Props = { isAuthenticated: boolean; totalCounts: Counts; periods: Period[]; topics: Topic[]; history: DuelHistory[] };
type Mode = "all" | "period" | "topic";
type Difficulty = "all" | "easy" | "medium" | "hard";

const difficultyNames: Record<Difficulty,string> = { all: "Karışık", easy: "Kolay", medium: "Orta", hard: "Zor" };
const questionOptions = [5,10,15] as const;
const timeOptions = [15,20,30] as const;

export function DuelLobby({isAuthenticated,totalCounts,periods,topics,history}:Props) {
  const router=useRouter();
  const [mode,setMode]=useState<Mode>("all");
  const [periodId,setPeriodId]=useState("");
  const [topicId,setTopicId]=useState("");
  const [difficulty,setDifficulty]=useState<Difficulty>("all");
  const [questionCount,setQuestionCount]=useState<5|10|15>(10);
  const [timeLimit,setTimeLimit]=useState<15|20|30>(20);
  const [roomCode,setRoomCode]=useState("");
  const [loading,setLoading]=useState(false);
  const [error,setError]=useState("");

  const chosenPeriod=periods.find(x=>x.id===periodId)??periods[0];
  const visibleTopics=topics.filter(x=>!periodId||x.period_id===periodId);
  const chosenTopic=topics.find(x=>x.id===topicId)??visibleTopics[0];
  const selectedCounts=useMemo(()=>{
    if(mode==="period") return chosenPeriod?.counts??totalCounts;
    if(mode==="topic") return chosenTopic?.counts??totalCounts;
    return totalCounts;
  },[mode,chosenPeriod,chosenTopic,totalCounts]);
  const available=selectedCounts[difficulty];
  const validQuestionOptions=questionOptions.filter(x=>x<=available);
  const effectiveQuestionCount=(validQuestionOptions.includes(questionCount)?questionCount:validQuestionOptions.at(-1)??5) as 5|10|15;

  async function createRoom(){
    setError("");
    if(!isAuthenticated){router.push("/giris?next="+encodeURIComponent("/oyunlar/duello"));return;}
    if(available<5){setError("Bu filtrede en az 5 doğrulanmış soru bulunmalı.");return;}
    setLoading(true);
    try{
      const result=await createDuelAction({
        mode,periodId:mode==="period"?(chosenPeriod?.id??null):null,
        topicId:mode==="topic"?(chosenTopic?.id??null):null,
        difficulty,questionCount:effectiveQuestionCount,timeLimitSeconds:timeLimit
      });
      if(!result.ok){setError(result.error??"Düello odası oluşturulamadı.");return;}
      const code=String(result.data.code??"");
      if(!code){setError("Davet kodu oluşturulamadı.");return;}
      router.push("/duello/"+code);
    }catch{setError("Düello oluşturulurken bağlantı hatası oluştu.");}
    finally{setLoading(false);}
  }

  function joinRoom(){
    const code=roomCode.toUpperCase().replace(/[^A-F0-9]/g,"").slice(0,8);
    if(code.length!==8){setError("Davet kodu 8 karakter olmalı.");return;}
    router.push("/duello/"+code);
  }

  const countLabel=(n:number)=>n+" doğrulanmış soru";

  return <div className="space-y-8">
    <section className="relative isolate overflow-hidden rounded-[2rem] border border-violet-200/70 bg-gradient-to-br from-[#171338] via-[#28215E] to-[#12506C] px-5 py-8 text-white shadow-2xl shadow-indigo-950/15 sm:px-8 sm:py-10">
      <div aria-hidden="true" className="absolute -right-20 -top-24 h-72 w-72 rounded-full bg-violet-400/20 blur-3xl"/>
      <div aria-hidden="true" className="absolute -bottom-28 left-[35%] h-64 w-64 rounded-full bg-cyan-300/15 blur-3xl"/>
      <div className="relative grid gap-8 lg:grid-cols-[1.1fr_0.9fr] lg:items-center">
        <div>
          <span className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/10 px-3 py-1.5 text-xs font-bold text-violet-100"><Radio className="h-3.5 w-3.5 text-emerald-300"/> CANLI 1’E 1 YARIŞ</span>
          <h1 className="mt-4 text-3xl font-black leading-tight tracking-tight sm:text-5xl">Bilgini kapıştır.<br/><span className="text-cyan-200">Zaferini paylaş.</span></h1>
          <p className="mt-4 max-w-xl text-sm leading-7 text-indigo-100 sm:text-base">Arkadaşını davet et. İkiniz de aynı soruları aynı anda çözün. Doğru cevap kadar hızın da puan kazandırsın.</p>
          <div className="mt-6 flex flex-wrap gap-2 text-xs font-semibold">
            <span className="rounded-full border border-white/15 bg-white/10 px-3 py-2">⚡ Hız bonusu</span>
            <span className="rounded-full border border-white/15 bg-white/10 px-3 py-2">🛡️ Güvenli puanlama</span>
            <span className="rounded-full border border-white/15 bg-white/10 px-3 py-2">🏆 Paylaşılabilir kupa</span>
          </div>
        </div>
        <div className="mx-auto grid w-full max-w-sm grid-cols-2 gap-3">
          <div className="rounded-2xl border border-white/15 bg-white/10 p-4 backdrop-blur"><Crown className="h-6 w-6 text-amber-200"/><p className="mt-4 text-2xl font-black">1 VS 1</p><p className="mt-1 text-xs text-indigo-100">Aynı anda yarış</p></div>
          <div className="rounded-2xl border border-white/15 bg-white/10 p-4 backdrop-blur"><Zap className="h-6 w-6 text-cyan-200"/><p className="mt-4 text-2xl font-black">100+</p><p className="mt-1 text-xs text-indigo-100">Doğru cevaba puan</p></div>
          <div className="col-span-2 flex items-center justify-between rounded-2xl border border-white/15 bg-black/15 p-4">
            <div><p className="text-xs font-bold uppercase tracking-wider text-indigo-200">Soru havuzu</p><p className="mt-1 text-2xl font-black tabular-nums">{totalCounts.all} doğrulanmış soru</p></div>
            <div className="flex -space-x-2"><span className="flex h-10 w-10 items-center justify-center rounded-full border-2 border-[#242052] bg-violet-300 text-lg">📚</span><span className="flex h-10 w-10 items-center justify-center rounded-full border-2 border-[#242052] bg-cyan-300 text-lg">⚔️</span><span className="flex h-10 w-10 items-center justify-center rounded-full border-2 border-[#242052] bg-amber-300 text-lg">🏆</span></div>
          </div>
        </div>
      </div>
    </section>

    <div className="grid gap-5 lg:grid-cols-[1.15fr_0.85fr]">
      <section className="rounded-3xl border bg-card p-5 shadow-sm sm:p-6">
        <div className="flex items-start gap-3">
          <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-violet-100 text-violet-700 dark:bg-violet-400/15 dark:text-violet-200"><Swords className="h-5 w-5"/></span>
          <div><p className="text-xs font-extrabold uppercase tracking-wider text-violet-700 dark:text-violet-300">Yeni oda</p><h2 className="mt-1 text-xl font-extrabold">Düello ayarlarını seç</h2><p className="mt-1 text-sm text-muted-foreground">İkiniz için aynı soru seti hazırlanacak.</p></div>
        </div>

        <div className="mt-6 space-y-5">
          <div><p className="mb-2 text-xs font-bold uppercase tracking-wider text-muted-foreground">Soru alanı</p>
            <div className="grid grid-cols-3 gap-2">
              {([["all","Genel","Tüm edebiyat"],["period","Dönem","Dönem seç"],["topic","Konu","Konu seç"]] as const).map(([value,label,detail])=>
                <button key={value} type="button" onClick={()=>{setMode(value);setError("");}} className={"rounded-xl border p-3 text-left transition "+(mode===value?"border-violet-400 bg-violet-50 ring-2 ring-violet-100 dark:bg-violet-400/10 dark:ring-violet-400/10":"bg-background hover:border-violet-200")}>
                  <span className="block text-sm font-bold">{label}</span><span className="mt-1 block text-[10px] leading-4 text-muted-foreground">{detail}</span>
                </button>
              )}
            </div>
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

          <div className="flex items-start gap-2 rounded-xl bg-emerald-50 p-3 text-xs leading-5 text-emerald-900 dark:bg-emerald-400/10 dark:text-emerald-100"><ShieldCheck className="mt-0.5 h-4 w-4 shrink-0"/><p>Yalnızca kaynak doğrulaması tamamlanmış sorular kullanılır. İkiniz de aynı seti ve süreyi alırsınız; puanlar sunucuda hesaplanır.</p></div>
          {error&&<p role="alert" className="rounded-xl bg-rose-50 p-3 text-sm text-rose-700 dark:bg-rose-400/10 dark:text-rose-200">{error}</p>}
          <Button onClick={createRoom} disabled={loading||available<5} className="h-12 w-full text-base">{loading?"Düello odası hazırlanıyor...":"Düello odası oluştur"} <ArrowRight className="h-4 w-4"/></Button>
          {!isAuthenticated&&<p className="text-center text-xs text-muted-foreground">Oda açmak ve katılmak için hesabınla giriş yapmalısın.</p>}
        </div>
      </section>

      <div className="space-y-5">
        <section className="rounded-3xl border bg-card p-5 shadow-sm sm:p-6">
          <div className="flex items-center gap-3"><span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-cyan-100 text-cyan-800 dark:bg-cyan-400/15 dark:text-cyan-200"><Users className="h-5 w-5"/></span><div><p className="text-xs font-extrabold uppercase tracking-wider text-cyan-700 dark:text-cyan-300">Davet kodun hazır mı?</p><h2 className="text-xl font-extrabold">Düelloya katıl</h2></div></div>
          <p className="mt-3 text-sm leading-6 text-muted-foreground">Arkadaşının gönderdiği 8 karakterli kodu yaz.</p>
          <label htmlFor="duel-room-code" className="mt-4 block text-xs font-bold uppercase tracking-wider text-muted-foreground">Davet kodu</label>
          <input id="duel-room-code" value={roomCode} onChange={e=>setRoomCode(e.target.value.toUpperCase().replace(/[^A-F0-9]/g,"").slice(0,8))} maxLength={8} placeholder="ÖRN: 8A3F2C1D" autoCapitalize="characters" className="mt-2 h-12 w-full rounded-xl border bg-background px-4 text-center font-mono text-xl font-extrabold tracking-[0.28em] outline-none focus:border-cyan-400 focus:ring-2 focus:ring-cyan-100"/>
          <Button variant="outline" onClick={joinRoom} className="mt-3 h-11 w-full">Odaya katıl <ArrowRight className="h-4 w-4"/></Button>
        </section>

        <section className="rounded-3xl border border-violet-200 bg-gradient-to-br from-violet-50 to-sky-50 p-5 dark:border-violet-400/15 dark:from-violet-400/10 dark:to-sky-400/10">
          <div className="flex items-center gap-2 text-violet-800 dark:text-violet-200"><Trophy className="h-5 w-5"/><h3 className="font-extrabold">Nasıl kazanılır?</h3></div>
          <div className="mt-4 space-y-3 text-sm">
            <p><strong>Doğru cevap:</strong> 100 puan.</p>
            <p><strong>Hız bonusu:</strong> Erken cevapladıkça ek puan.</p>
            <p><strong>Eşitlik:</strong> Toplam cevap süresi düşük olan kazanır.</p>
          </div>
        </section>
        <p className="px-2 text-xs leading-5 text-muted-foreground">Bağlantı kesilirse aynı davet koduyla odaya dönüp devam edebilirsin.</p>
      </div>
    </div>

    {isAuthenticated && <section className="space-y-4">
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
                  <p className="truncate font-bold">{item.opponentName ? "vs. " + item.opponentName : "Rakip bekleniyor"}</p>
                  <p className="mt-1 flex items-center gap-1 text-[11px] text-muted-foreground"><CalendarDays className="h-3 w-3"/>{date} · {item.questionCount} soru</p>
                </div>
                <span className={"shrink-0 rounded-full border px-2.5 py-1 text-[10px] font-extrabold " + tone}>{label}</span>
              </div>
              <div className="mt-4 grid grid-cols-2 gap-2">
                <div className="rounded-xl bg-muted/70 p-3">
                  <p className="text-[10px] font-semibold uppercase tracking-wider text-muted-foreground">Sen</p>
                  <p className="mt-1 text-2xl font-black tabular-nums">{item.myScore}</p>
                  <p className="text-[10px] text-muted-foreground">{item.myCorrect}/{item.questionCount} doğru</p>
                </div>
                <div className="rounded-xl bg-muted/70 p-3">
                  <p className="text-[10px] font-semibold uppercase tracking-wider text-muted-foreground">Rakip</p>
                  <p className="mt-1 text-2xl font-black tabular-nums">{item.opponentScore ?? "—"}</p>
                  <p className="text-[10px] text-muted-foreground">{item.opponentCorrect === null ? "Henüz katılmadı" : item.opponentCorrect + "/" + item.questionCount + " doğru"}</p>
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
