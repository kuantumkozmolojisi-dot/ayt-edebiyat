import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, BookOpenText, ClipboardList, Landmark } from "lucide-react";
import { getHistoryTopic } from "@/lib/history-queries";
import { PageHeading } from "@/components/page-heading";
import { HistoryArticleContent } from "@/components/history-article-content";
import { ReadingMode } from "@/components/reading-mode";
import { HistoryTopicPractice } from "@/components/history-topic-practice";
import { HISTORY_QUESTION_BANK } from "@/lib/history-question-bank";

export const dynamic = "force-dynamic";
export const revalidate = 0;

export async function generateMetadata({ params }: { params: { slug: string } }) {
  const topic = await getHistoryTopic(params.slug);
  return { title: topic?.title ?? "Tarih konusu bulunamadı", description: topic?.summary ?? "YKS Tarih konu anlatımı." };
}

export default async function HistoryTopicPage({
  params,
  searchParams
}: {
  params: { slug: string };
  searchParams?: { tab?: string };
}) {
  // Only a genuinely missing, unpublished or unverified record becomes a 404.
  // Supabase query failures are thrown by the data layer and remain server errors.
  const topic = await getHistoryTopic(params.slug);
  if (!topic) notFound();

  const requestedTab = searchParams?.tab ?? "ozet";
  const tab = ["ozet", "detay", "sinav"].includes(requestedTab) ? requestedTab : "ozet";
  const tabs = [
    { id: "ozet", label: "Kısa Özet", caption: "Genel çerçeve", icon: BookOpenText },
    { id: "detay", label: "Konu Anlatımı", caption: "Adım adım öğren", icon: Landmark },
    { id: "sinav", label: "Sınav Notları", caption: "Hızlı tekrar", icon: ClipboardList }
  ];

  return (
    <article className="mx-auto max-w-5xl space-y-6 pb-8">
      <PageHeading
        eyebrow="TARİH KONU ANLATIMI"
        title={topic.title}
        description={topic.summary || "Konuyu temel bilgilerden tarihsel bağlantılara doğru çalış."}
        icon={<Landmark />}
        meta={topic.period?.title ?? "Tarih çalışma alanı"}
      />

      <nav aria-label="Konu çalışma bölümleri" className="grid grid-cols-3 gap-2 rounded-2xl border border-slate-200 bg-white p-2 shadow-sm dark:border-slate-700 dark:bg-slate-900">
        {tabs.map((item) => {
          const Icon = item.icon;
          return (
            <Link
              key={item.id}
              href={"/tarih/konular/" + topic.slug + "?tab=" + item.id}
              aria-current={tab === item.id ? "page" : undefined}
              className={`rounded-xl px-2 py-3 text-center transition sm:px-4 ${tab === item.id ? "bg-violet-600 text-white shadow-md shadow-violet-600/15" : "text-slate-600 hover:bg-violet-50 dark:text-slate-300 dark:hover:bg-slate-800"}`}
            >
              <span className="flex items-center justify-center gap-1.5 text-xs font-extrabold sm:text-sm"><Icon className="h-4 w-4" />{item.label}</span>
              <span className={`mt-1 hidden text-[11px] sm:block ${tab === item.id ? "text-violet-100" : "text-slate-400"}`}>{item.caption}</span>
            </Link>
          );
        })}
      </nav>

      {tab === "ozet" ? <ReadingMode label={topic.title + " · Kısa Özet"}><HistoryArticleContent summary={topic.summary} mode="summary" /></ReadingMode> : null}
      {tab === "detay" ? <ReadingMode label={topic.title + " · Konu Anlatımı"}><HistoryArticleContent content={topic.lesson_content} sources={topic.sources} mode="lesson" /></ReadingMode> : null}
      {tab === "sinav" ? <ReadingMode label={topic.title + " · Sınav Notları"}><HistoryArticleContent examNotes={topic.exam_notes} sources={topic.sources} mode="exam" /></ReadingMode> : null}

      {HISTORY_QUESTION_BANK[topic.slug]?.length ? <HistoryTopicPractice questions={HISTORY_QUESTION_BANK[topic.slug]} topicTitle={topic.title} /> : null}

      <div className="flex flex-col justify-between gap-3 border-t pt-5 sm:flex-row sm:items-center">
        <Link href="/tarih/konular" className="inline-flex items-center gap-2 text-sm font-semibold text-muted-foreground hover:text-foreground">
          <ArrowLeft className="h-4 w-4" /> Tüm tarih konularına dön
        </Link>
        <Link href="/tarih" className="inline-flex items-center justify-center gap-2 rounded-xl border border-violet-200 px-4 py-2.5 text-sm font-bold text-violet-700 hover:bg-violet-50 dark:border-violet-900 dark:text-violet-300 dark:hover:bg-violet-950/40">
          Tarih çalışma alanı <Landmark className="h-4 w-4" />
        </Link>
      </div>
    </article>
  );
}
