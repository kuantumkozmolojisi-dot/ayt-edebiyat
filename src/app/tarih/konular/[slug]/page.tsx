import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, Landmark } from "lucide-react";
import { HistoryArticleContent } from "@/components/history-article-content";
import { getHistoryTopic } from "@/lib/history-queries";

export async function generateMetadata({ params }: { params: { slug: string } }) {
  const topic = await getHistoryTopic(params.slug);
  return { title: topic?.title ?? "Tarih konusu bulunamadı", description: topic?.summary ?? "YKS Tarih konu anlatımı." };
}

export default async function HistoryTopicPage({ params }: { params: { slug: string } }) {
  const topic = await getHistoryTopic(params.slug);
  if (!topic) notFound();
  return <article className="mx-auto max-w-5xl space-y-6 pb-8">
    <Link href="/tarih/konular" className="inline-flex min-h-10 items-center gap-2 rounded-xl px-2 text-sm font-bold text-slate-600 hover:bg-amber-50 hover:text-amber-900 dark:text-slate-300 dark:hover:bg-amber-400/10"><ArrowLeft className="h-4 w-4" /> Tüm tarih konuları</Link>
    <header className="relative overflow-hidden rounded-3xl border border-slate-800 bg-gradient-to-br from-[#101b2a] via-[#1b2a3b] to-[#49341e] p-6 text-white sm:p-8">
      <div aria-hidden="true" className="pointer-events-none absolute -right-10 -top-16 h-48 w-48 rounded-full border border-amber-100/15" />
      <div className="relative"><div className="flex items-center gap-2 text-xs font-bold text-amber-200"><Landmark className="h-4 w-4" /> {topic.period?.title ?? "Tarih"}</div><h1 className="mt-3 text-2xl font-black tracking-tight sm:text-3xl">{topic.title}</h1><p className="mt-2 max-w-3xl text-sm leading-7 text-slate-200">{topic.summary}</p></div>
    </header>
    <HistoryArticleContent content={topic.lesson_content} examNotes={topic.exam_notes} sources={topic.sources} />
  </article>;
}
