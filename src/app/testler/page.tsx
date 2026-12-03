import Link from "next/link";
import { ArrowRight, BookOpen, ClipboardList, Clock3, Dna, Landmark } from "lucide-react";
import { PageHeading } from "@/components/page-heading";
import { BRAND } from "@/lib/brand";
import { getQuizzes } from "@/lib/queries";
import {
  groupLiteratureQuizzes, questionCount, quizHref, type CatalogQuiz, type QuizGroup
} from "@/lib/quiz-catalog";

export const metadata = { title: "Testler ve Denemeler" };

type Tab = "edebiyat" | "biyoloji" | "tarih";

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
                <span className="mt-1 block text-[9px] font-black tracking-[.16em] text-primary/60">{BRAND.name}</span>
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
  const active: Tab = searchParams?.ders === "biyoloji" || searchParams?.ders === "tarih" ? searchParams.ders : "edebiyat";

  const tabs = [
    { id: "edebiyat" as const, label: "Edebiyat", note: `${literature.length} test`, icon: BookOpen },
    { id: "biyoloji" as const, label: "Biyoloji", note: `${biology.length} test`, icon: Dna },
    { id: "tarih" as const, label: "Tarih", note: "Konu içinde", icon: Landmark }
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

      <nav aria-label="Ders seçimi" className="grid grid-cols-3 gap-2 rounded-2xl border bg-card p-2 shadow-sm">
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

      {active === "tarih" ? (
        <div className="rounded-2xl border bg-card p-6 text-center shadow-sm">
          <Landmark className="mx-auto h-8 w-8 text-amber-600" />
          <h2 className="mt-3 text-lg font-extrabold">Tarih soruları konu sayfalarında</h2>
          <p className="mx-auto mt-1 max-w-md text-sm leading-6 text-muted-foreground">Bir Tarih konusu aç; alıştırması hazır olan konularda sorular anlatımın içinde yer alır.</p>
          <Link href="/tarih/konular" className="mt-4 inline-flex h-11 items-center gap-2 rounded-xl bg-amber-700 px-5 text-sm font-extrabold text-white hover:bg-amber-800">Tarih konularına git <ArrowRight className="h-4 w-4" /></Link>
        </div>
      ) : groups.length ? (
        groups.map((group) => <QuizList key={group.id} group={group} />)
      ) : (
        <p className="rounded-2xl border border-dashed p-6 text-center text-sm text-muted-foreground">Bu derste henüz yayımlanmış test bulunmuyor.</p>
      )}
      {active === "biyoloji" && (
        <section className="rounded-2xl border border-amber-200 bg-amber-50/70 p-5 dark:border-amber-400/20 dark:bg-amber-400/5">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <span className="inline-flex items-center gap-2 text-xs font-black tracking-[.12em] text-primary">
              <span className="flex h-6 w-6 items-center justify-center rounded-full bg-primary text-[9px] text-primary-foreground">NR</span>
              {BRAND.name}
            </span>
            <span className="rounded-full bg-amber-100 px-3 py-1 text-[10px] font-black tracking-[.1em] text-amber-800 dark:bg-amber-400/10 dark:text-amber-200">YAYIN ÖNCESİ ÖNİZLEME</span>
          </div>
          <h2 className="mt-3 text-base font-black">Hücre Bölünmeleri – 20 Soru</h2>
          <p className="mt-1 text-xs leading-5 text-muted-foreground">Mitoz ve mayoz konularında, yayınlanmamış ve kaydedilmeyen 20 soruluk deneme önizlemesi.</p>
          <Link href="/tyt-biyoloji/testler/hucre-bolunmeleri-20-soru-onizleme" className="mt-4 inline-flex min-h-10 items-center gap-2 rounded-xl bg-primary px-4 py-2 text-xs font-extrabold text-primary-foreground">
            Önizlemeyi aç <ArrowRight className="h-4 w-4" />
          </Link>
        </section>
      )}
    </div>
  );
}
