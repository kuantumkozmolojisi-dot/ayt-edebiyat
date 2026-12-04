import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight, BookOpenText, ClipboardList, Landmark } from "lucide-react";
import { getHistoryTopic, getHistoryTopics, sortHistoryTopics } from "@/lib/history-queries";
import { parseHistoryLevel } from "@/lib/history-level";
import { HistoryLevelSwitch } from "@/components/history-level-switch";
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
  searchParams?: { tab?: string; duzey?: string };
}) {
  // Only a genuinely missing, unpublished or unverified record becomes a 404.
  // Supabase query failures are thrown by the data layer and remain server errors.
  const topic = await getHistoryTopic(params.slug);
  if (!topic) notFound();

  const requestedTab = searchParams?.tab ?? "ozet";
  const tab = ["ozet", "detay", "sinav"].includes(requestedTab) ? requestedTab : "ozet";
  const level = parseHistoryLevel(searchParams?.duzey);
  const ordered = sortHistoryTopics(await getHistoryTopics());
  const position = ordered.findIndex((item) => item.slug === topic.slug);
  const previous = position > 0 ? ordered[position - 1] : null;
  const following = position >= 0 && position < ordered.length - 1 ? ordered[position + 1] : null;
  const hrefFor = (slug: string, nextTab: string, nextLevel = level) => "/tarih/konular/" + slug + "?duzey=" + nextLevel + "&tab=" + nextTab;
  const levelLabel = level.toUpperCase();
  const tabs = [
    { id: "ozet", label: "Kısa Özet", caption: "Genel çerçeve", icon: BookOpenText },
    { id: "detay", label: "Konu Anlatımı", caption: "Adım adım öğren", icon: Landmark },
    { id: "sinav", label: "Sınav Notları", caption: "Hızlı tekrar", icon: ClipboardList }
  ];

  return (
    <article className="mx-auto max-w-5xl space-y-6 pb-8">
      <PageHeading
        eyebrow={levelLabel + " TARİH KONU ANLATIMI"}
        title={topic.title}
        description={topic.summary || "Konuyu temel bilgilerden tarihsel bağlantılara doğru çalış."}
        icon={<Landmark />}
        meta={topic.period?.title ?? "Tarih çalışma alanı"}
      />

      {topic.is_preview_draft ? (
        <aside role="note" className="rounded-2xl border border-amber-300 bg-amber-50 px-4 py-3 text-sm leading-6 text-amber-950 dark:border-amber-400/30 dark:bg-amber-400/10 dark:text-amber-100">
          <strong className="font-black">ÖNİZLEME İÇERİĞİ:</strong> Bu ders yalnızca korumalı önizleme ortamındaki içerik incelemesi içindir. Üretim veritabanına kaydedilmemiştir; kaynak ve editör kontrolü tamamlanmadan canlıya yayımlanmaz.
        </aside>
      ) : null}

      <HistoryLevelSwitch active={level} hrefFor={(next) => hrefFor(topic.slug, tab, next)} />

      <nav aria-label="Konu çalışma bölümleri" className="grid grid-cols-3 gap-2 rounded-2xl border border-slate-200 bg-white p-2 shadow-sm dark:border-slate-700 dark:bg-slate-900">
        {tabs.map((item) => {
          const Icon = item.icon;
          return (
            <Link
              key={item.id}
              href={hrefFor(topic.slug, item.id)}
              aria-current={tab === item.id ? "page" : undefined}
              className={`rounded-xl px-2 py-3 text-center transition sm:px-4 ${tab === item.id ? "bg-violet-600 text-white shadow-md shadow-violet-600/15" : "text-slate-600 hover:bg-violet-50 dark:text-slate-300 dark:hover:bg-slate-800"}`}
            >
              <span className="flex items-center justify-center gap-1.5 text-xs font-extrabold sm:text-sm"><Icon className="h-4 w-4" />{item.label}</span>
              <span className={`mt-1 hidden text-[11px] sm:block ${tab === item.id ? "text-violet-100" : "text-slate-400"}`}>{item.caption}</span>
            </Link>
          );
        })}
      </nav>

      {tab === "ozet" ? <ReadingMode key="ozet" title={topic.title}><HistoryArticleContent summary={topic.summary} mode="summary" level={level} /></ReadingMode> : null}
      {tab === "detay" ? <ReadingMode key="detay" title={levelLabel + " · " + topic.title}><HistoryArticleContent content={topic.lesson_content} sources={topic.sources} mode="lesson" level={level} /></ReadingMode> : null}
      {tab === "sinav" ? <ReadingMode key="sinav" title={levelLabel + " · " + topic.title}><HistoryArticleContent examNotes={topic.exam_notes} sources={topic.sources} mode="exam" level={level} /></ReadingMode> : null}

      {previous || following ? (
        <nav aria-label="Önceki ve sonraki konu" className="grid gap-3 sm:grid-cols-2">
          {previous ? <Link href={hrefFor(previous.slug, tab)} className="flex min-h-14 items-center gap-3 rounded-2xl border border-slate-200 bg-white p-4 text-sm font-bold hover:border-violet-300 dark:border-slate-800 dark:bg-slate-900"><ArrowLeft className="h-4 w-4 shrink-0" /><span><span className="block text-[11px] font-semibold text-slate-500">Önceki konu</span>{previous.title}</span></Link> : <span />}
          {following ? <Link href={hrefFor(following.slug, tab)} className="flex min-h-14 items-center justify-end gap-3 rounded-2xl border border-slate-200 bg-white p-4 text-right text-sm font-bold hover:border-violet-300 dark:border-slate-800 dark:bg-slate-900"><span><span className="block text-[11px] font-semibold text-slate-500">Sonraki konu</span>{following.title}</span><ArrowRight className="h-4 w-4 shrink-0" /></Link> : null}
        </nav>
      ) : null}

      {HISTORY_QUESTION_BANK[topic.slug]?.length ? <section id="history-practice" className="scroll-mt-24"><HistoryTopicPractice questions={HISTORY_QUESTION_BANK[topic.slug]} topicTitle={topic.title} /></section> : null}

      <div className="flex flex-col justify-between gap-3 border-t pt-5 sm:flex-row sm:items-center">
        <Link href={"/tarih/konular?duzey=" + level} className="inline-flex items-center gap-2 text-sm font-semibold text-muted-foreground hover:text-foreground">
          <ArrowLeft className="h-4 w-4" /> Tüm tarih konularına dön
        </Link>
        <Link href="/tarih" className="inline-flex items-center justify-center gap-2 rounded-xl border border-violet-200 px-4 py-2.5 text-sm font-bold text-violet-700 hover:bg-violet-50 dark:border-violet-900 dark:text-violet-300 dark:hover:bg-violet-950/40">
          Tarih çalışma alanı <Landmark className="h-4 w-4" />
        </Link>
      </div>
    </article>
  );
}
