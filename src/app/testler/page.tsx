import Link from "next/link";
import { ArrowRight, Atom, BookOpen, ClipboardList, Clock3, Dna, Landmark } from "lucide-react";
import { PageHeading } from "@/components/page-heading";
import { BRAND } from "@/lib/brand";
import { getQuizzes } from "@/lib/queries";
import {
  groupLiteratureQuizzes, questionCount, quizHref, type CatalogQuiz, type QuizGroup
} from "@/lib/quiz-catalog";

export const metadata = { title: "Testler ve Denemeler" };

type Tab = "edebiyat" | "biyoloji" | "tarih" | "fizik";

function QuizList({ group }: { group: QuizGroup }) {
  return (
    <section aria-labelledby={`grup-${group.id}`} className="space-y-3">
      <div>
        <h2 id={`grup-${group.id}`} className="text-lg font-extrabold tracking-tight">
          {group.title} <span className="text-sm font-semibold text-muted-foreground">({group.quizzes.length})</span>
        </h2>
        <p className="text-xs leading-5 text-muted-foreground">{group.description}</p>
      </div>
      <ol className="divide-y overflow-hidden rounded-2xl border bg-card shadow-sm">
        {group.quizzes.map((quiz, index) => (
          <li key={quiz.id}>
            <Link href={quizHref(quiz)} className="group flex min-h-[68px] items-center gap-3 p-3 transition hover:bg-muted/60 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-ring sm:px-4">
              <span aria-hidden="true" className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-primary/10 text-xs font-black text-primary">{index + 1}</span>
              <span className="min-w-0 flex-1">
                <span className="block text-sm font-bold leading-5">{quiz.title}</span>
                <span className="mt-1 flex flex-wrap gap-x-3 gap-y-1 text-[11px] font-semibold text-muted-foreground">
                  <span className="inline-flex items-center gap-1"><ClipboardList className="h-3 w-3" /> {questionCount(quiz)} soru</span>
                  <span className="inline-flex items-center gap-1"><Clock3 className="h-3 w-3" /> {quiz.duration_minutes} dakika</span>
                </span>
                <span className="mt-1 block text-[9px] font-black tracking-[.12em] text-primary/65" title={BRAND.contentNotice}>{BRAND.name} üretimidir</span>
              </span>
              <span className="inline-flex h-10 shrink-0 items-center gap-1 rounded-xl bg-primary px-3 text-xs font-extrabold text-primary-foreground">
                Başla <ArrowRight className="h-3.5 w-3.5 transition group-hover:translate-x-0.5" />
              </span>
            </Link>
          </li>
        ))}
      </ol>
    </section>
  );
}

export default async function QuizzesPage({ searchParams }: { searchParams?: { ders?: string } }) {
  const quizzes = (await getQuizzes()) as CatalogQuiz[];
  const literature = quizzes.filter((quiz) => !quiz.subject || quiz.subject === "ayt_edebiyat");
  const biology = quizzes.filter((quiz) => quiz.subject === "tyt_biyoloji");
  const active: Tab = searchParams?.ders === "biyoloji" || searchParams?.ders === "tarih" || searchParams?.ders === "fizik" ? searchParams.ders : "edebiyat";

  const tabs = [
    { id: "edebiyat" as const, label: "Edebiyat", note: `${literature.length} test`, icon: BookOpen },
    { id: "biyoloji" as const, label: "Biyoloji", note: `${biology.length} test`, icon: Dna },
    { id: "tarih" as const, label: "Tarih", note: "20 yeni soru", icon: Landmark },
    { id: "fizik" as const, label: "Fizik", note: "20 özgün soru", icon: Atom }
  ];

  const groups: QuizGroup[] = active === "biyoloji"
    ? biology.length
      ? [{ id: "biyoloji", title: "1. Ünite · Yaşam Bilimi Biyoloji", description: "Konu sırasına göre ilerle.", quizzes: biology }]
      : []
    : active === "edebiyat" ? groupLiteratureQuizzes(literature) : [];

  return (
    <div className="mx-auto max-w-4xl space-y-6">
      <PageHeading
        eyebrow="ÖLÇ VE PEKİŞTİR"
        title="Testler"
        description="Dersini seç, listeden bir teste dokun ve başla."
        icon={<ClipboardList />}
      />

      <nav aria-label="Ders seçimi" className="grid grid-cols-2 gap-2 rounded-2xl border bg-card p-2 shadow-sm sm:grid-cols-4">
        {tabs.map((tab) => {
          const Icon = tab.icon;
          const selected = tab.id === active;
          return (
            <Link
              key={tab.id}
              href={`/testler?ders=${tab.id}`}
              scroll={false}
              aria-current={selected ? "page" : undefined}
              className={"flex min-h-[64px] flex-col items-center justify-center gap-0.5 rounded-xl px-2 text-center transition " + (selected ? "bg-primary text-primary-foreground shadow" : "text-muted-foreground hover:bg-muted")}
            >
              <span className="inline-flex items-center gap-1.5 text-sm font-extrabold"><Icon className="h-4 w-4" /> {tab.label}</span>
              <span className="text-[10px] font-semibold opacity-80">{tab.note}</span>
            </Link>
          );
        })}
      </nav>

      {active === "biyoloji" && (
        <section className="relative overflow-hidden rounded-2xl border border-emerald-200 bg-gradient-to-br from-emerald-50 via-white to-teal-50 p-5 shadow-sm dark:border-emerald-400/20 dark:from-emerald-950/30 dark:via-slate-900 dark:to-teal-950/20">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <span className="inline-flex items-center gap-2 rounded-full border border-emerald-200 bg-white/80 px-3 py-1.5 text-[10px] font-black tracking-[.12em] text-emerald-800 dark:border-emerald-400/20 dark:bg-slate-950/60 dark:text-emerald-200">
              <span className="flex h-5 w-5 items-center justify-center rounded-full bg-emerald-800 text-[9px] font-black text-white">NR</span>
              {BRAND.name} üretimidir
            </span>
            <span className="rounded-full bg-amber-100 px-3 py-1 text-[10px] font-black tracking-[.1em] text-amber-800 dark:bg-amber-400/10 dark:text-amber-200">YAYIN ÖNCESİ ÖNİZLEME</span>
          </div>
          <h2 className="mt-4 text-lg font-black tracking-tight">Hücre Bölünmeleri – 20 Soru</h2>
          <p className="mt-2 max-w-2xl text-sm leading-6 text-slate-600 dark:text-slate-300">Mitoz ve mayoz konularını 20 özgün soruyla tekrar et. Bu soru seti NetRota için hazırlanmıştır; izinsiz kopyalanamaz veya başka platformlarda yayımlanamaz.</p>
          <div className="mt-4 flex flex-wrap gap-2 text-xs font-bold text-slate-600 dark:text-slate-300">
            <span className="rounded-lg border border-slate-200 bg-white/80 px-3 py-2 dark:border-slate-700 dark:bg-slate-900/70">20 soru</span>
            <span className="rounded-lg border border-slate-200 bg-white/80 px-3 py-2 dark:border-slate-700 dark:bg-slate-900/70">20 dakika</span>
            <span className="rounded-lg border border-slate-200 bg-white/80 px-3 py-2 dark:border-slate-700 dark:bg-slate-900/70">4 kolay · 12 orta · 4 zor</span>
          </div>
          <Link href="/tyt-biyoloji/testler/hucre-bolunmeleri-20-soru-onizleme" className="mt-5 inline-flex min-h-11 w-full items-center justify-center gap-2 rounded-xl bg-emerald-800 px-4 text-sm font-bold text-white hover:bg-emerald-900 sm:w-auto">
            Önizlemeyi çöz <ArrowRight className="h-4 w-4" />
          </Link>
        </section>
      )}

      {active === "tarih" ? (
        <section className="relative overflow-hidden rounded-3xl border border-amber-200 bg-gradient-to-br from-amber-50 via-white to-yellow-50 p-5 shadow-sm dark:border-amber-400/20 dark:from-amber-950/30 dark:via-slate-900 dark:to-yellow-950/10 sm:p-6">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <span className="inline-flex items-center gap-2 rounded-full border border-amber-200 bg-white/80 px-3 py-1.5 text-[10px] font-black tracking-[.12em] text-amber-900 dark:border-amber-400/20 dark:bg-slate-950/50 dark:text-amber-200"><Landmark className="h-3.5 w-3.5" /> TARİH TESTİ</span>
            <span className="rounded-full bg-amber-100 px-3 py-1 text-[10px] font-black tracking-[.1em] text-amber-900 dark:bg-amber-400/10 dark:text-amber-200">YAYIN ÖNCESİ ÖNİZLEME</span>
          </div>
          <h2 className="mt-4 text-xl font-black tracking-tight text-slate-950 dark:text-white">Tarih · 20 özgün soru</h2>
          <p className="mt-2 max-w-2xl text-sm leading-6 text-slate-600 dark:text-slate-300">Anadolu Selçuklu tarihinden Millî Mücadele'ye uzanan 20 soruluk süreli genel deneme. Konu sayfalarındaki mevcut alıştırmalar ayrıca korunur.</p>
          <div className="mt-4 flex flex-wrap gap-2 text-xs font-bold text-amber-950 dark:text-amber-100">
            <span className="rounded-lg border border-amber-200 bg-white/80 px-3 py-2 dark:border-amber-400/20 dark:bg-slate-950/40">20 soru</span>
            <span className="rounded-lg border border-amber-200 bg-white/80 px-3 py-2 dark:border-amber-400/20 dark:bg-slate-950/40">25 dakika</span>
            <span className="rounded-lg border border-amber-200 bg-white/80 px-3 py-2 dark:border-amber-400/20 dark:bg-slate-950/40">4 kolay · 12 orta · 4 zor</span>
          </div>
          <div className="mt-5 flex flex-wrap gap-2">
            <Link href="/testler/tarih-20-soru" className="inline-flex min-h-11 w-full items-center justify-center gap-2 rounded-xl bg-amber-800 px-4 text-sm font-extrabold text-white hover:bg-amber-900 sm:w-auto">Denemeyi çöz <ArrowRight className="h-4 w-4" /></Link>
            <Link href="/tarih/testler" className="inline-flex min-h-11 items-center justify-center gap-2 rounded-xl border border-amber-300 bg-white/80 px-4 text-sm font-bold text-amber-900 hover:bg-amber-50 dark:border-amber-400/20 dark:bg-slate-950/40 dark:text-amber-200">Konu testleri</Link>
          </div>
        </section>
      ) : active === "fizik" ? (
        <section className="relative overflow-hidden rounded-3xl border border-sky-200 bg-gradient-to-br from-sky-50 via-white to-indigo-50 p-5 shadow-sm dark:border-sky-400/20 dark:from-sky-950/30 dark:via-slate-900 dark:to-indigo-950/10 sm:p-6">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <span className="inline-flex items-center gap-2 rounded-full border border-sky-200 bg-white/80 px-3 py-1.5 text-[10px] font-black tracking-[.12em] text-sky-900 dark:border-sky-400/20 dark:bg-slate-950/50 dark:text-sky-200"><Atom className="h-3.5 w-3.5" /> FİZİK TESTİ</span>
            <span className="rounded-full bg-sky-100 px-3 py-1 text-[10px] font-black tracking-[.1em] text-sky-900 dark:bg-sky-400/10 dark:text-sky-200">YAYIN ÖNCESİ ÖNİZLEME</span>
          </div>
          <h2 className="mt-4 text-xl font-black tracking-tight text-slate-950 dark:text-white">Fizik · 20 özgün soru</h2>
          <p className="mt-2 max-w-2xl text-sm leading-6 text-slate-600 dark:text-slate-300">Hareket, kuvvet, enerji, elektrik ve dalgalar konularından 20 soruluk deneme. Mevcut 100 konu anlatımına dokunulmaz.</p>
          <div className="mt-4 flex flex-wrap gap-2 text-xs font-bold text-sky-950 dark:text-sky-100">
            <span className="rounded-lg border border-sky-200 bg-white/80 px-3 py-2 dark:border-sky-400/20 dark:bg-slate-950/40">20 soru</span>
            <span className="rounded-lg border border-sky-200 bg-white/80 px-3 py-2 dark:border-sky-400/20 dark:bg-slate-950/40">25 dakika</span>
            <span className="rounded-lg border border-sky-200 bg-white/80 px-3 py-2 dark:border-sky-400/20 dark:bg-slate-950/40">4 kolay · 12 orta · 4 zor</span>
          </div>
          <div className="mt-5 flex flex-wrap gap-2">
            <Link href="/testler/fizik-20-soru" className="inline-flex min-h-11 w-full items-center justify-center gap-2 rounded-xl bg-sky-800 px-4 text-sm font-extrabold text-white hover:bg-sky-900 sm:w-auto">Denemeyi çöz <ArrowRight className="h-4 w-4" /></Link>
            <Link href="/fizik" className="inline-flex min-h-11 items-center justify-center gap-2 rounded-xl border border-sky-300 bg-white/80 px-4 text-sm font-bold text-sky-900 hover:bg-sky-50 dark:border-sky-400/20 dark:bg-slate-950/40 dark:text-sky-200">Fizik konuları</Link>
          </div>
        </section>

      ) : groups.length ? (
        groups.map((group) => <QuizList key={group.id} group={group} />)
      ) : (
        <p className="rounded-2xl border border-dashed p-6 text-center text-sm text-muted-foreground">Bu derste henüz yayımlanmış test bulunmuyor.</p>
      )}
    </div>
  );
}
