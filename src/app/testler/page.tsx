import Link from "next/link";
import {
  ArrowRight,
  Atom,
  BookOpen,
  BookOpenCheck,
  CheckCircle2,
  ClipboardList,
  Clock3,
  Dna,
  Landmark,
  Sparkles,
  Waves
} from "lucide-react";
import { PageHeading } from "@/components/page-heading";
import { BRAND } from "@/lib/brand";
import { getQuizzes } from "@/lib/queries";
import { HISTORY_EXAM_PREVIEW_20 } from "@/lib/history-question-bank";
import { PHYSICS_EXAM_PREVIEW_20 } from "@/lib/physics-assessment-20";
import { isAssessmentQuestionBankPublished } from "@/lib/assessment-question";
import {
  groupLiteratureQuizzes,
  questionCount,
  quizHref,
  type CatalogQuiz,
  type QuizGroup
} from "@/lib/quiz-catalog";

export const metadata = { title: "Testler ve Denemeler" };

const canShowHistoryExam = isAssessmentQuestionBankPublished(HISTORY_EXAM_PREVIEW_20);
const canShowPhysicsExam = isAssessmentQuestionBankPublished(PHYSICS_EXAM_PREVIEW_20);

type Tab = "edebiyat" | "biyoloji" | "tarih" | "fizik";

function QuizList({ group }: { group: QuizGroup }) {
  return (
    <section aria-labelledby={"group-" + group.id} className="space-y-4">
      <div className="flex flex-wrap items-end justify-between gap-2">
        <div>
          <p className="text-[10px] font-black uppercase tracking-[.16em] text-primary">Test kütüphanesi</p>
          <h3 id={"group-" + group.id} className="mt-1 text-lg font-black tracking-tight">
            {group.title}
          </h3>
          <p className="mt-1 text-xs leading-5 text-muted-foreground">{group.description}</p>
        </div>
        <span className="rounded-full border bg-card px-3 py-1.5 text-xs font-bold text-muted-foreground">
          {group.quizzes.length} test
        </span>
      </div>

      <ol className="grid gap-3 sm:grid-cols-2">
        {group.quizzes.map((quiz, index) => (
          <li key={quiz.id}>
            <Link
              href={quizHref(quiz)}
              className="group flex h-full min-h-[126px] items-center gap-3 rounded-2xl border bg-card p-4 shadow-sm transition hover:-translate-y-0.5 hover:border-primary/40 hover:shadow-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
            >
              <span aria-hidden="true" className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-primary/10 text-sm font-black text-primary">
                {String(index + 1).padStart(2, "0")}
              </span>
              <span className="min-w-0 flex-1">
                <span className="block text-sm font-extrabold leading-5">{quiz.title}</span>
                <span className="mt-2 flex flex-wrap gap-x-3 gap-y-1 text-[11px] font-semibold text-muted-foreground">
                  <span className="inline-flex items-center gap-1"><ClipboardList className="h-3 w-3" /> {questionCount(quiz)} soru</span>
                  <span className="inline-flex items-center gap-1"><Clock3 className="h-3 w-3" /> {quiz.duration_minutes} dakika</span>
                </span>
                <span className="mt-2 block text-[9px] font-black tracking-[.12em] text-primary/65" title={BRAND.contentNotice}>{BRAND.name} üretimidir</span>
              </span>
              <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-muted text-muted-foreground transition group-hover:bg-primary group-hover:text-primary-foreground">
                <ArrowRight className="h-4 w-4 transition group-hover:translate-x-0.5" />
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

  const active: Tab =
    requestedTab === "biyoloji" || requestedTab === "tarih" || requestedTab === "fizik"
      ? requestedTab
      : "edebiyat";

  const tabs = [
    {
      id: "edebiyat" as const,
      label: "Edebiyat",
      note: literature.length + " test",
      summary: "Dönemler, yazarlar ve eserler",
      icon: BookOpen,
      accent: "text-violet-700 dark:text-violet-300",
      iconBg: "bg-violet-500/10"
    },
    {
      id: "biyoloji" as const,
      label: "Biyoloji",
      note: biology.length + " test",
      summary: "Hücre ve canlı sistemler",
      icon: Dna,
      accent: "text-emerald-700 dark:text-emerald-300",
      iconBg: "bg-emerald-500/10"
    },
    {
      id: "tarih" as const,
      label: "Tarih",
      note: canShowHistoryExam ? HISTORY_EXAM_PREVIEW_20.length + " soruluk deneme" : "Konu alıştırmaları",
      summary: "Kronoloji, kavram ve yorum",
      icon: Landmark,
      accent: "text-amber-700 dark:text-amber-300",
      iconBg: "bg-amber-500/10"
    },
    {
      id: "fizik" as const,
      label: "Fizik",
      note: canShowPhysicsExam ? PHYSICS_EXAM_PREVIEW_20.length + " soru · 25 deney" : "25 deneylik laboratuvar",
      summary: "AYT denemesi ve etkileşimli deneyler",
      icon: Atom,
      accent: "text-sky-700 dark:text-sky-300",
      iconBg: "bg-sky-500/10"
    }
  ];

  const selectedTab = tabs.find((tab) => tab.id === active) ?? tabs[0];

  const groups: QuizGroup[] =
    active === "biyoloji"
      ? biology.length
        ? [{
            id: "biyoloji",
            title: "1. Ünite · Yaşam Bilimi Biyoloji",
            description: "Konu sırasına göre ilerle.",
            quizzes: biology
          }]
        : []
      : active === "edebiyat"
        ? groupLiteratureQuizzes(literature)
        : [];

  return (
    <div className="mx-auto max-w-7xl space-y-7 pb-10">
      <header className="relative isolate overflow-hidden rounded-[30px] border border-slate-800 bg-[radial-gradient(circle_at_84%_12%,rgba(99,102,241,.36),transparent_30%),radial-gradient(circle_at_8%_100%,rgba(14,165,233,.22),transparent_34%),linear-gradient(125deg,#081629,#102b49_58%,#20264e)] p-5 text-white shadow-xl sm:p-8">
        <div aria-hidden="true" className="pointer-events-none absolute -right-12 -top-24 h-72 w-72 rounded-full border border-white/10 shadow-[0_0_0_22px_rgba(255,255,255,.025),0_0_0_48px_rgba(255,255,255,.02)]" />
        <div className="relative">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <span className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/10 px-3 py-1.5 text-[10px] font-black tracking-[.16em] text-sky-100">
              <Sparkles className="h-3.5 w-3.5" /> NETROTA · ÖLÇ VE GELİŞTİR
            </span>
            <span className="rounded-full border border-white/15 bg-white/10 px-3 py-1.5 text-[10px] font-bold text-slate-200">
              4 ders alanı
            </span>
          </div>

          <div className="mt-6 max-w-3xl">
            <h1 className="text-3xl font-black tracking-tight sm:text-4xl">Testler ve denemeler</h1>
            <p className="mt-3 max-w-2xl text-sm leading-7 text-slate-300 sm:text-base">
              Çalışmak istediğin dersi seç. Konu testlerini çöz, süreli denemelerde kendini ölç ve
              Fizik laboratuvarında öğrendiklerini deneyerek keşfet.
            </p>
          </div>

          <div className="mt-6 flex flex-wrap gap-2">
            <span className="inline-flex items-center gap-2 rounded-xl border border-white/15 bg-white/10 px-3 py-2 text-[11px] font-bold text-slate-100">
              <BookOpenCheck className="h-3.5 w-3.5 text-violet-200" /> {literature.length} Edebiyat testi
            </span>
            <span className="inline-flex items-center gap-2 rounded-xl border border-white/15 bg-white/10 px-3 py-2 text-[11px] font-bold text-slate-100">
              <Dna className="h-3.5 w-3.5 text-emerald-200" /> {biology.length} Biyoloji testi
            </span>
            <span className="inline-flex items-center gap-2 rounded-xl border border-white/15 bg-white/10 px-3 py-2 text-[11px] font-bold text-slate-100">
              <Landmark className="h-3.5 w-3.5 text-amber-200" /> {canShowHistoryExam ? HISTORY_EXAM_PREVIEW_20.length + " Tarih sorusu" : "Tarih alıştırmaları"}
            </span>
            <span className="inline-flex items-center gap-2 rounded-xl border border-white/15 bg-white/10 px-3 py-2 text-[11px] font-bold text-slate-100">
              <Atom className="h-3.5 w-3.5 text-sky-200" /> {canShowPhysicsExam ? PHYSICS_EXAM_PREVIEW_20.length + " Fizik sorusu · 25 deney" : "25 Fizik deneyi"}
            </span>
          </div>
        </div>
      </header>

      <section className="space-y-3">
        <div className="flex flex-wrap items-end justify-between gap-2">
          <div>
            <p className="text-[10px] font-black uppercase tracking-[.16em] text-primary">Dersini seç</p>
            <h2 className="mt-1 text-xl font-black tracking-tight">Çalışma alanları</h2>
          </div>
          <p className="text-xs text-muted-foreground">Seçili alan: <span className="font-extrabold text-foreground">{selectedTab.label}</span></p>
        </div>

        <nav aria-label="Test dersi seçimi" className="grid grid-cols-2 gap-3 sm:grid-cols-4">
          {tabs.map((tab) => {
            const Icon = tab.icon;
            const selected = tab.id === active;
            return (
              <Link
                key={tab.id}
                href={"/testler?ders=" + tab.id}
                scroll={false}
                aria-current={selected ? "page" : undefined}
                className={
                  "group relative flex min-h-[132px] flex-col justify-between overflow-hidden rounded-2xl border p-4 transition hover:-translate-y-0.5 hover:shadow-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring " +
                  (selected
                    ? "border-slate-800 bg-slate-900 text-white shadow-lg dark:border-slate-600"
                    : "border-border bg-card text-foreground hover:border-primary/40")
                }
              >
                <span className="flex items-start justify-between gap-2">
                  <span className={"flex h-10 w-10 items-center justify-center rounded-xl " + (selected ? "bg-white/10 text-white" : tab.iconBg + " " + tab.accent)}>
                    <Icon className="h-5 w-5" />
                  </span>
                  {selected ? (
                    <CheckCircle2 className="h-4 w-4 text-emerald-300" />
                  ) : (
                    <ArrowRight className="h-4 w-4 text-muted-foreground transition group-hover:translate-x-0.5 group-hover:text-primary" />
                  )}
                </span>
                <span>
                  <span className="block text-sm font-black">{tab.label}</span>
                  <span className={"mt-1 block text-[11px] leading-4 " + (selected ? "text-slate-300" : "text-muted-foreground")}>{tab.summary}</span>
                  <span className={"mt-2 block text-[10px] font-extrabold " + (selected ? "text-sky-200" : tab.accent)}>{tab.note}</span>
                </span>
              </Link>
            );
          })}
        </nav>
      </section>

      <section className="rounded-3xl border bg-card/70 p-4 shadow-sm sm:p-6">
        <div className="mb-5 flex flex-wrap items-center justify-between gap-3 border-b pb-4">
          <div>
            <p className="text-[10px] font-black uppercase tracking-[.16em] text-primary">Seçili çalışma alanı</p>
            <h2 className="mt-1 text-xl font-black tracking-tight">{selectedTab.label}</h2>
            <p className="mt-1 text-xs text-muted-foreground">{selectedTab.summary}</p>
          </div>
          <span className="rounded-xl border bg-background px-3 py-2 text-[11px] font-bold text-muted-foreground">
            {active === "tarih" && canShowHistoryExam
              ? HISTORY_EXAM_PREVIEW_20.length + " soruluk deneme"
              : active === "fizik" && canShowPhysicsExam
                ? PHYSICS_EXAM_PREVIEW_20.length + " soruluk deneme"
                : active === "biyoloji"
                  ? biology.length + " test"
                  : active === "edebiyat"
                    ? literature.length + " test"
                    : "Konu çalışması"}
          </span>
        </div>

        {active === "biyoloji" && (
          <div className="space-y-5">
            <section className="relative overflow-hidden rounded-2xl border border-emerald-200 bg-gradient-to-br from-emerald-50 via-white to-teal-50 p-5 dark:border-emerald-400/20 dark:from-emerald-950/30 dark:via-slate-900 dark:to-teal-950/20">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <span className="inline-flex items-center gap-2 rounded-full border border-emerald-200 bg-white/80 px-3 py-1.5 text-[10px] font-black tracking-[.12em] text-emerald-800 dark:border-emerald-400/20 dark:bg-slate-950/60 dark:text-emerald-200">
                  <Dna className="h-3.5 w-3.5" /> {BRAND.name} · TYT BİYOLOJİ
                </span>
                <span className="rounded-full bg-amber-100 px-3 py-1.5 text-[10px] font-black tracking-[.1em] text-amber-800 dark:bg-amber-400/10 dark:text-amber-200">YAYIN ÖNCESİ ÖNİZLEME</span>
              </div>
              <h3 className="mt-4 text-lg font-black tracking-tight">Hücre Bölünmeleri · 20 Soru</h3>
              <p className="mt-2 max-w-2xl text-sm leading-6 text-slate-600 dark:text-slate-300">
                Mitoz ve mayoz konularını özgün sorularla tekrar et. Bu çalışma, yayımlanmış testlerden ayrı bir önizleme paketidir.
              </p>
              <div className="mt-4 flex flex-wrap gap-2 text-xs font-bold text-slate-600 dark:text-slate-300">
                <span className="rounded-lg border border-slate-200 bg-white/80 px-3 py-2 dark:border-slate-700 dark:bg-slate-900/70">20 soru</span>
                <span className="rounded-lg border border-slate-200 bg-white/80 px-3 py-2 dark:border-slate-700 dark:bg-slate-900/70">20 dakika</span>
                <span className="rounded-lg border border-slate-200 bg-white/80 px-3 py-2 dark:border-slate-700 dark:bg-slate-900/70">4 kolay · 12 orta · 4 zor</span>
              </div>
              <Link href="/tyt-biyoloji/testler/hucre-bolunmeleri-20-soru-onizleme" className="mt-5 inline-flex min-h-11 w-full items-center justify-center gap-2 rounded-xl bg-emerald-800 px-4 text-sm font-bold text-white hover:bg-emerald-900 sm:w-auto">
                Önizlemeyi çöz <ArrowRight className="h-4 w-4" />
              </Link>
            </section>
            {groups.length ? groups.map((group) => <QuizList key={group.id} group={group} />) : (
              <p className="rounded-2xl border border-dashed p-6 text-center text-sm text-muted-foreground">Bu derste şu anda listelenecek yayımlanmış konu testi bulunmuyor.</p>
            )}
          </div>
        )}

        {active === "edebiyat" && (
          groups.length ? (
            <div className="space-y-6">
              {groups.map((group) => <QuizList key={group.id} group={group} />)}
            </div>
          ) : (
            <p className="rounded-2xl border border-dashed p-8 text-center text-sm text-muted-foreground">Yayımlanmış Edebiyat testi bulunamadı.</p>
          )
        )}

        {active === "tarih" && (
          <div className="space-y-4">
            {canShowHistoryExam ? (
              <section className="relative overflow-hidden rounded-2xl border border-amber-200 bg-gradient-to-br from-[#fff8e9] via-white to-[#f4efe5] p-5 dark:border-amber-400/20 dark:from-[#312819] dark:via-slate-900 dark:to-[#27251f]">
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <span className="inline-flex items-center gap-2 rounded-full border border-amber-200 bg-white/80 px-3 py-1.5 text-[10px] font-black tracking-[.12em] text-amber-900 dark:border-amber-400/20 dark:bg-slate-950/50 dark:text-amber-200">
                    <Landmark className="h-3.5 w-3.5" /> NETROTA · AYT TARİH
                  </span>
                  <span className="rounded-full bg-emerald-100 px-3 py-1.5 text-[10px] font-black text-emerald-800 dark:bg-emerald-400/10 dark:text-emerald-200">KAYNAK KONTROLLÜ</span>
                </div>
                <h3 className="mt-4 text-xl font-black tracking-tight">AYT Tarih · 20 Özgün Soru</h3>
                <p className="mt-2 max-w-2xl text-sm leading-6 text-slate-600 dark:text-slate-300">
                  Osmanlı kuruluş ve dönüşüm dönemlerinden Millî Mücadele ve Lozan'a uzanan karma deneme. Mevcut 20 soruluk paket ve kaynak bağlantıları korunmuştur.
                </p>
                <div className="mt-4 flex flex-wrap gap-2 text-xs font-bold text-slate-700 dark:text-slate-200">
                  <span className="rounded-lg border border-amber-200/80 bg-white/80 px-3 py-2 dark:border-slate-700 dark:bg-slate-900/70">{HISTORY_EXAM_PREVIEW_20.length} soru</span>
                  <span className="rounded-lg border border-amber-200/80 bg-white/80 px-3 py-2 dark:border-slate-700 dark:bg-slate-900/70">30 dakika</span>
                  <span className="rounded-lg border border-amber-200/80 bg-white/80 px-3 py-2 dark:border-slate-700 dark:bg-slate-900/70">4 kolay · 12 orta · 4 zor</span>
                </div>
                <Link href="/tarih/testler/ayt-tarih-20-soru" className="mt-5 inline-flex min-h-11 w-full items-center justify-center gap-2 rounded-xl bg-amber-800 px-4 text-sm font-extrabold text-white hover:bg-amber-900 sm:w-auto">
                  Denemeyi başlat <ArrowRight className="h-4 w-4" />
                </Link>
              </section>
            ) : (
              <p className="rounded-2xl border border-dashed p-6 text-sm text-muted-foreground">Yeni Tarih denemesi inceleme koşulları tamamlanmadan gösterilmeyecek.</p>
            )}

            <section className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border bg-background p-4">
              <div className="flex items-center gap-3">
                <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-amber-500/10 text-amber-700 dark:text-amber-300"><ClipboardList className="h-5 w-5" /></span>
                <span>
                  <span className="block text-sm font-extrabold">Konu içi Tarih alıştırmaları</span>
                  <span className="mt-1 block text-xs leading-5 text-muted-foreground">Mevcut konu paketlerini anlatımlarla birlikte çöz.</span>
                </span>
              </div>
              <Link href="/tarih/testler" className="inline-flex min-h-10 items-center gap-2 rounded-xl border px-4 text-xs font-bold hover:bg-muted">
                Konu testleri <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            </section>
          </div>
        )}

        {active === "fizik" && (
          <div className="space-y-4">
            {canShowPhysicsExam && (
              <section className="relative overflow-hidden rounded-2xl border border-sky-200 bg-gradient-to-br from-sky-50 via-white to-indigo-50 p-5 dark:border-sky-400/20 dark:from-sky-950/30 dark:via-slate-900 dark:to-indigo-950/20">
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <span className="inline-flex items-center gap-2 rounded-full border border-sky-200 bg-white/80 px-3 py-1.5 text-[10px] font-black tracking-[.12em] text-sky-900 dark:border-sky-400/20 dark:bg-slate-950/50 dark:text-sky-200">
                    <Atom className="h-3.5 w-3.5" /> NETROTA · AYT FİZİK
                  </span>
                  <span className="rounded-full bg-emerald-100 px-3 py-1.5 text-[10px] font-black text-emerald-800 dark:bg-emerald-400/10 dark:text-emerald-200">KAYNAK KONTROLLÜ</span>
                </div>
                <h3 className="mt-4 text-xl font-black tracking-tight">AYT Fizik · 20 Özgün Soru</h3>
                <p className="mt-2 max-w-2xl text-sm leading-6 text-slate-600 dark:text-slate-300">
                  Hareket, enerji, momentum, elektrik, manyetizma ve modern fizik konularını kapsayan süreli karma deneme. Mevcut 20 soruluk paket korunmuştur.
                </p>
                <div className="mt-4 flex flex-wrap gap-2 text-xs font-bold text-slate-700 dark:text-slate-200">
                  <span className="rounded-lg border border-sky-200/80 bg-white/80 px-3 py-2 dark:border-slate-700 dark:bg-slate-900/70">{PHYSICS_EXAM_PREVIEW_20.length} soru</span>
                  <span className="rounded-lg border border-sky-200/80 bg-white/80 px-3 py-2 dark:border-slate-700 dark:bg-slate-900/70">35 dakika</span>
                  <span className="rounded-lg border border-sky-200/80 bg-white/80 px-3 py-2 dark:border-slate-700 dark:bg-slate-900/70">4 kolay · 12 orta · 4 zor</span>
                </div>
                <Link href="/fizik/testler/ayt-fizik-20-soru" className="mt-5 inline-flex min-h-11 w-full items-center justify-center gap-2 rounded-xl bg-sky-800 px-4 text-sm font-extrabold text-white hover:bg-sky-900 sm:w-auto">
                  Denemeyi başlat <ArrowRight className="h-4 w-4" />
                </Link>
              </section>
            )}

            <section id="fizik-simulasyon" className="relative overflow-hidden rounded-2xl border border-indigo-200 bg-gradient-to-br from-indigo-50 via-white to-cyan-50 p-5 dark:border-indigo-400/20 dark:from-indigo-950/30 dark:via-slate-900 dark:to-cyan-950/20">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <span className="inline-flex items-center gap-2 rounded-full border border-indigo-200 bg-white/80 px-3 py-1.5 text-[10px] font-black tracking-[.12em] text-indigo-900 dark:border-indigo-400/20 dark:bg-slate-950/50 dark:text-indigo-200">
                  <Waves className="h-3.5 w-3.5" /> ETKİLEŞİMLİ DENEY ALANI
                </span>
                <span className="rounded-full bg-emerald-100 px-3 py-1.5 text-[10px] font-black tracking-[.1em] text-emerald-800 dark:bg-emerald-400/10 dark:text-emerald-200">25 DENEY · 15 YENİ 3B MODEL</span>
              </div>
              <h3 className="mt-4 text-xl font-black tracking-tight">Fizik Simülasyon Laboratuvarı</h3>
              <p className="mt-2 max-w-2xl text-sm leading-6 text-slate-600 dark:text-slate-300">
                Hareket, çarpışma, sarkaç ve dalga deneylerinin yanında enerji parkuru, yörünge, kaldırma kuvveti, termodinamik, optik, elektrik devreleri ve elektromanyetik indüksiyon modellerini 3B sahnede keşfet.
              </p>
              <div className="mt-4 grid gap-2 sm:grid-cols-3">
                <span className="rounded-xl border border-indigo-200/80 bg-white/80 px-3 py-2.5 text-xs font-bold text-slate-700 dark:border-slate-700 dark:bg-slate-900/70 dark:text-slate-200">25 etkileşimli deney</span>
                <span className="rounded-xl border border-indigo-200/80 bg-white/80 px-3 py-2.5 text-xs font-bold text-slate-700 dark:border-slate-700 dark:bg-slate-900/70 dark:text-slate-200">3B sahne ve canlı grafikler</span>
                <span className="rounded-xl border border-indigo-200/80 bg-white/80 px-3 py-2.5 text-xs font-bold text-slate-700 dark:border-slate-700 dark:bg-slate-900/70 dark:text-slate-200">Tam ekran çalışma alanı</span>
              </div>
              <Link href="/fizik/simulasyon?from=testler" className="mt-5 inline-flex min-h-11 w-full items-center justify-center gap-2 rounded-xl bg-indigo-800 px-4 text-sm font-extrabold text-white transition hover:bg-indigo-900 sm:w-auto">
                25 deneylik laboratuvarı aç <ArrowRight className="h-4 w-4" />
              </Link>
            </section>
          </div>
        )}
      </section>
    </div>
  );
}
