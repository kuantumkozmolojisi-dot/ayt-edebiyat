import Link from "next/link";
import { ArrowRight, Atom, BookOpen, ClipboardList, Clock3, Dna, Landmark, Waves } from "lucide-react";
import { PageHeading } from "@/components/page-heading";
import { BRAND } from "@/lib/brand";
import { getQuizzes } from "@/lib/queries";
import { HISTORY_EXAM_PREVIEW_20 } from "@/lib/history-question-bank";
import { PHYSICS_EXAM_PREVIEW_20 } from "@/lib/physics-assessment-20";
import { isAssessmentQuestionBankPublished } from "@/lib/assessment-question";
import {
  groupLiteratureQuizzes, questionCount, quizHref, type CatalogQuiz, type QuizGroup
} from "@/lib/quiz-catalog";

export const metadata = { title: "Testler ve Denemeler" };

const canShowHistoryExam = isAssessmentQuestionBankPublished(HISTORY_EXAM_PREVIEW_20);
const canShowPhysicsExam = isAssessmentQuestionBankPublished(PHYSICS_EXAM_PREVIEW_20);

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
  const requestedTab = searchParams?.ders;
  const active: Tab = requestedTab === "biyoloji" || requestedTab === "tarih" || requestedTab === "fizik" ? requestedTab : "edebiyat";

  const tabs = [
    { id: "edebiyat" as const, label: "Edebiyat", note: `${literature.length} test`, icon: BookOpen },
    { id: "biyoloji" as const, label: "Biyoloji", note: `${biology.length} test`, icon: Dna },
    { id: "tarih" as const, label: "Tarih", note: canShowHistoryExam ? `${HISTORY_EXAM_PREVIEW_20.length} soru` : "Konu içi", icon: Landmark },
    { id: "fizik" as const, label: "Fizik", note: canShowPhysicsExam ? `${PHYSICS_EXAM_PREVIEW_20.length} soru` : "Simülasyon", icon: Atom }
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
        <div className="space-y-4">
          {canShowHistoryExam && (
          <section className="relative overflow-hidden rounded-2xl border border-amber-200 bg-gradient-to-br from-[#fff8e9] via-white to-[#f4efe5] p-5 shadow-sm dark:border-amber-400/20 dark:from-[#312819] dark:via-slate-900 dark:to-[#27251f]">
            <span className="inline-flex items-center gap-2 rounded-full border border-amber-200 bg-white/80 px-3 py-1.5 text-[10px] font-black tracking-[.12em] text-amber-900 dark:border-amber-400/20 dark:bg-slate-950/50 dark:text-amber-200">
              <Landmark className="h-4 w-4" /> NETROTA · AYT TARİH
            </span>
            <h2 className="mt-4 text-xl font-black tracking-tight">AYT Tarih · 20 Özgün Soru</h2>
            <p className="mt-2 max-w-2xl text-sm leading-6 text-slate-600 dark:text-slate-300">Osmanlı kuruluş ve dönüşüm dönemlerinden Millî Mücadele ve Lozan'a uzanan karma deneme. Sorular MEB OGM ve TDV kaynaklarına bağlanmıştır.</p>
            <div className="mt-4 flex flex-wrap gap-2 text-xs font-bold text-slate-700 dark:text-slate-200">
              <span className="rounded-lg border border-amber-200/80 bg-white/80 px-3 py-2 dark:border-slate-700 dark:bg-slate-900/70">{HISTORY_EXAM_PREVIEW_20.length} soru</span>
              <span className="rounded-lg border border-amber-200/80 bg-white/80 px-3 py-2 dark:border-slate-700 dark:bg-slate-900/70">30 dakika</span>
              <span className="rounded-lg border border-amber-200/80 bg-white/80 px-3 py-2 dark:border-slate-700 dark:bg-slate-900/70">4 kolay · 12 orta · 4 zor</span>
            </div>
            <Link href="/tarih/testler/ayt-tarih-20-soru" className="mt-5 inline-flex min-h-11 w-full items-center justify-center gap-2 rounded-xl bg-amber-800 px-4 text-sm font-extrabold text-white hover:bg-amber-900 sm:w-auto">
              Denemeyi başlat <ArrowRight className="h-4 w-4" />
            </Link>
          </section>
          )}
          <section className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border bg-card p-4">
            <div>
              <h3 className="text-sm font-extrabold">Konu içi Tarih alıştırmaları</h3>
              <p className="mt-1 text-xs leading-5 text-muted-foreground">Mevcut konu paketlerini anlatımlarla birlikte çöz.</p>
            </div>
            <Link href="/tarih/testler" className="inline-flex min-h-10 items-center gap-2 rounded-xl border px-4 text-xs font-bold hover:bg-muted">
              Konu testleri <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </section>
        </div>
      ) : active === "fizik" ? (
        <div className="space-y-4">
        {canShowPhysicsExam && <section className="relative overflow-hidden rounded-2xl border border-sky-200 bg-gradient-to-br from-sky-50 via-white to-indigo-50 p-5 shadow-sm dark:border-sky-400/20 dark:from-sky-950/30 dark:via-slate-900 dark:to-indigo-950/20">
          <span className="inline-flex items-center gap-2 rounded-full border border-sky-200 bg-white/80 px-3 py-1.5 text-[10px] font-black tracking-[.12em] text-sky-900 dark:border-sky-400/20 dark:bg-slate-950/50 dark:text-sky-200">
            <Atom className="h-4 w-4" /> NETROTA · AYT FİZİK
          </span>
          <h2 className="mt-4 text-xl font-black tracking-tight">AYT Fizik · 20 Özgün Soru</h2>
          <p className="mt-2 max-w-2xl text-sm leading-6 text-slate-600 dark:text-slate-300">Vektör, hareket, enerji, momentum, elektrik, manyetizma ve modern fizik konularını kapsayan süreli karma deneme.</p>
          <div className="mt-4 flex flex-wrap gap-2 text-xs font-bold text-slate-700 dark:text-slate-200">
            <span className="rounded-lg border border-sky-200/80 bg-white/80 px-3 py-2 dark:border-slate-700 dark:bg-slate-900/70">{PHYSICS_EXAM_PREVIEW_20.length} soru</span>
            <span className="rounded-lg border border-sky-200/80 bg-white/80 px-3 py-2 dark:border-slate-700 dark:bg-slate-900/70">35 dakika</span>
            <span className="rounded-lg border border-sky-200/80 bg-white/80 px-3 py-2 dark:border-slate-700 dark:bg-slate-900/70">4 kolay · 12 orta · 4 zor</span>
          </div>
          <Link href="/fizik/testler/ayt-fizik-20-soru" className="mt-5 inline-flex min-h-11 w-full items-center justify-center gap-2 rounded-xl bg-sky-800 px-4 text-sm font-extrabold text-white hover:bg-sky-900 sm:w-auto">
            Denemeyi başlat <ArrowRight className="h-4 w-4" />
          </Link>
        </section>}

        <section id="fizik-simulasyon" className="relative overflow-hidden rounded-2xl border border-indigo-200 bg-gradient-to-br from-indigo-50 via-white to-cyan-50 p-5 shadow-sm dark:border-indigo-400/20 dark:from-indigo-950/30 dark:via-slate-900 dark:to-cyan-950/20">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <span className="inline-flex items-center gap-2 rounded-full border border-indigo-200 bg-white/80 px-3 py-1.5 text-[10px] font-black tracking-[.12em] text-indigo-900 dark:border-indigo-400/20 dark:bg-slate-950/50 dark:text-indigo-200">
              <Waves className="h-4 w-4" /> ETKİLEŞİMLİ DENEY ALANI
            </span>
            <span className="rounded-full bg-emerald-100 px-3 py-1 text-[10px] font-black tracking-[.1em] text-emerald-800 dark:bg-emerald-400/10 dark:text-emerald-200">10 DENEY BAŞLIĞI · 2 DALGA MODELİ</span>
          </div>
          <h2 className="mt-4 text-xl font-black tracking-tight">Fizik Simülasyon Laboratuvarı</h2>
          <p className="mt-2 max-w-2xl text-sm leading-6 text-slate-600 dark:text-slate-300">Testler bölümünden doğrudan laboratuvara geç; eğik düzlemde yuvarlanma ve kayma, çarpışma, büyük açılı sarkaç, sürtünmeli hareket, atış ve çembersel hareketin yanında helezon yayda boyuna ve gerilmiş ipte enine dalgayı ayrı fizik modelleriyle incele. Deney alanını tek dokunuşla tam ekrana alabilirsin.</p>
          <div className="mt-4 flex flex-wrap gap-2 text-xs font-bold text-slate-700 dark:text-slate-200">
            <span className="rounded-lg border border-indigo-200/80 bg-white/80 px-3 py-2 dark:border-slate-700 dark:bg-slate-900/70">Canlı animasyon</span>
            <span className="rounded-lg border border-indigo-200/80 bg-white/80 px-3 py-2 dark:border-slate-700 dark:bg-slate-900/70">Anlık grafik ve ölçüm</span>
            <span className="rounded-lg border border-indigo-200/80 bg-white/80 px-3 py-2 dark:border-slate-700 dark:bg-slate-900/70">Tam ekran görünüm</span>
          </div>
          <Link href="/fizik/simulasyon?from=testler" className="mt-5 inline-flex min-h-11 w-full items-center justify-center gap-2 rounded-xl bg-indigo-800 px-4 text-sm font-extrabold text-white hover:bg-indigo-900 sm:w-auto">
            Simülasyon laboratuvarını aç <ArrowRight className="h-4 w-4" />
          </Link>
        </section>
        </div>
      ) : groups.length ? (
        groups.map((group) => <QuizList key={group.id} group={group} />)
      ) : (
        <p className="rounded-2xl border border-dashed p-6 text-center text-sm text-muted-foreground">Bu derste henüz yayımlanmış test bulunmuyor.</p>
      )}
    </div>
  );
}
