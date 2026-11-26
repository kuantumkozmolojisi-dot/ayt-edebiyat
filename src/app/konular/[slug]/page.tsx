import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight, BookOpenText, ClipboardList } from "lucide-react";
import { getTopic } from "@/lib/queries";
import { PageHeading } from "@/components/page-heading";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { TopicExamNotes, TopicLessonContent } from "@/components/topic-lesson-content";
import { getTopicLesson } from "@/lib/topic-lessons";
import { ReadingMode } from "@/components/reading-mode";

export async function generateMetadata({ params }: { params: { slug: string } }) {
  const topic = await getTopic(params.slug);
  return { title: topic?.title ?? "Konu bulunamadı", description: topic?.summary };
}

export default async function TopicPage({
  params,
  searchParams
}: {
  params: { slug: string };
  searchParams: { tab?: string };
}) {
  const storedTopic = await getTopic(params.slug);
  if (!storedTopic) notFound();
  const topic = { ...storedTopic, ...(getTopicLesson(params.slug) ?? {}) };

  const requestedTab = searchParams.tab ?? "ozet";
  const tab = ["ozet", "detay", "sinav"].includes(requestedTab) ? requestedTab : "ozet";

  return (
    <article className="mx-auto max-w-5xl space-y-6">
      <PageHeading
        eyebrow="KONU ANLATIMI"
        title={topic.title}
        description="Kısa özeti oku, ayrıntılı konu anlatımına geç veya AYT notlarıyla bilgini pekiştir."
        icon={<BookOpenText />}
        meta={topic.periods?.name ?? "AYT Edebiyat"}
      />

      <nav aria-label="Konu çalışma bölümleri" className="grid grid-cols-3 gap-2 rounded-2xl border border-slate-200 bg-white p-2 shadow-sm dark:border-slate-700 dark:bg-slate-900">
        {[
          { id: "ozet", label: "Kısa Özet", caption: "Genel çerçeve" },
          { id: "detay", label: "Konu Anlatımı", caption: "Adım adım öğren" },
          { id: "sinav", label: "AYT Notları", caption: "Sınav odağı" }
        ].map((item) => (
          <Link
            key={item.id}
            href={`/konular/${topic.slug}?tab=${item.id}`}
            aria-current={tab === item.id ? "page" : undefined}
            className={`rounded-xl px-2 py-3 text-center transition sm:px-4 ${tab === item.id ? "bg-violet-600 text-white shadow-md shadow-violet-600/15" : "text-slate-600 hover:bg-violet-50 dark:text-slate-300 dark:hover:bg-slate-800"}`}
          >
            <span className="block text-xs font-extrabold sm:text-sm">{item.label}</span>
            <span className={`mt-1 hidden text-[11px] sm:block ${tab === item.id ? "text-violet-100" : "text-slate-400"}`}>{item.caption}</span>
          </Link>
        ))}
      </nav>

      {tab === "ozet" && (
        <ReadingMode label={topic.title + " · Kısa Özet"}>
        <Card className="overflow-hidden border-violet-100 dark:border-violet-900">
          <div className="h-1.5 bg-gradient-to-r from-violet-600 via-fuchsia-500 to-amber-400" />
          <CardHeader className="px-6 pb-2 pt-7 sm:px-9 sm:pt-9">
            <p className="text-xs font-bold uppercase tracking-[0.16em] text-violet-700 dark:text-violet-300">Önce büyük resmi gör</p>
            <CardTitle className="text-xl">Bu konuda bilmen gerekenler</CardTitle>
          </CardHeader>
          <CardContent className="px-6 pb-8 text-base leading-9 text-slate-700 dark:text-slate-200 sm:px-9 sm:pb-10 sm:text-lg sm:leading-10 whitespace-pre-line">
            {topic.summary || "Bu konu için özet hazırlanıyor."}
            <div className="mt-5 flex flex-wrap gap-3">
              <Link href={`/konular/${topic.slug}?tab=detay`} className="inline-flex items-center gap-2 rounded-xl bg-violet-600 px-4 py-2.5 text-sm font-bold text-white hover:bg-violet-700">
                Ayrıntılı anlatıma geç <ArrowRight size={16} />
              </Link>
              <Link href={`/konular/${topic.slug}?tab=sinav`} className="inline-flex items-center gap-2 rounded-xl border px-4 py-2.5 text-sm font-bold hover:bg-muted">
                Sınav notlarını gör <ClipboardList size={16} />
              </Link>
              <Link href="/ozetler" className="inline-flex items-center gap-2 rounded-xl border border-transparent px-4 py-2.5 text-sm font-bold text-violet-700 hover:bg-violet-50 dark:text-violet-300 dark:hover:bg-violet-400/10">
                Tüm konu özetleri <ArrowRight size={16} />
              </Link>
            </div>
          </CardContent>
        </Card>
        </ReadingMode>
      )}

      {tab === "detay" && (
        <ReadingMode label={topic.title + " · Konu Anlatımı"}>
        <section className="space-y-4">
          <div className="flex flex-wrap items-end justify-between gap-2">
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.16em] text-violet-700 dark:text-violet-300">Ders notu</p>
              <h2 className="mt-1 text-xl font-extrabold">Konuyu adım adım öğren</h2>
            </div>
            <span className="text-xs text-muted-foreground">Bölümleri sırayla takip et</span>
          </div>
          <TopicLessonContent content={topic.detail} />
        </section>
        </ReadingMode>
      )}

      {tab === "sinav" && (
        <ReadingMode label={topic.title + " · Sınav Notları"}>
        <section className="space-y-4">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.16em] text-amber-700 dark:text-amber-300">Hızlı tekrar</p>
            <h2 className="mt-1 text-xl font-extrabold">AYT’de karıştırmaman gerekenler</h2>
          </div>
          <TopicExamNotes content={topic.exam_note} />
        </section>
        </ReadingMode>
      )}

      <div className="flex flex-col justify-between gap-3 border-t pt-5 sm:flex-row sm:items-center">
        <Link href="/konular" className="inline-flex items-center gap-2 text-sm font-semibold text-muted-foreground hover:text-foreground">
          <ArrowLeft size={16} /> Tüm konulara dön
        </Link>
        <Link href="/testler" className="inline-flex items-center justify-center gap-2 rounded-xl border border-violet-200 px-4 py-2.5 text-sm font-bold text-violet-700 hover:bg-violet-50 dark:border-violet-900 dark:text-violet-300 dark:hover:bg-violet-950/40">
          Konuları testlerle pekiştir <ArrowRight size={16} />
        </Link>
      </div>
    </article>
  );
}
