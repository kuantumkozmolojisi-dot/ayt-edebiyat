import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight, BookOpenText, CheckCircle2, ClipboardList, GraduationCap } from "lucide-react";
import { PageHeading } from "@/components/page-heading";
import { ReadingMode } from "@/components/reading-mode";
import { TopicExamNotes, TopicLessonContent } from "@/components/topic-lesson-content";
import { getBiologyLesson } from "@/lib/biology-lessons";
import { tytBiologyUnits } from "@/lib/subjects/tyt-biyoloji";

export function generateStaticParams() {
  return tytBiologyUnits.flatMap((unit) =>
    unit.topics.map((topic) => ({ unit: unit.slug, topic: topic.slug }))
  );
}

export const dynamicParams = false;

export async function generateMetadata({ params }: { params: { unit: string; topic: string } }) {
  const unit = tytBiologyUnits.find((item) => item.slug === params.unit);
  const topic = unit?.topics.find((item) => item.slug === params.topic);
  return {
    title: topic ? `${topic.title} | TYT Biyoloji` : "Konu bulunamadı",
    description: topic ? `${topic.title} TYT Biyoloji konu anlatımı, özet ve sınav notları.` : undefined
  };
}

export default function BiologyTopicPage({
  params,
  searchParams
}: {
  params: { unit: string; topic: string };
  searchParams: { tab?: string };
}) {
  const unitIndex = tytBiologyUnits.findIndex((item) => item.slug === params.unit);
  const unit = tytBiologyUnits[unitIndex];
  const topicIndex = unit?.topics.findIndex((item) => item.slug === params.topic) ?? -1;
  const topic = unit?.topics[topicIndex];
  if (!unit || !topic || topicIndex < 0) notFound();

  const lesson = getBiologyLesson(topic.slug);
  const allTopics = tytBiologyUnits.flatMap((item, index) =>
    item.topics.map((entry) => ({ ...entry, unit: item, unitIndex: index }))
  );
  const currentIndex = allTopics.findIndex((item) => item.slug === topic.slug && item.unit.slug === unit.slug);
  const previous = allTopics[currentIndex - 1];
  const next = allTopics[currentIndex + 1];
  const requestedTab = searchParams.tab ?? "ozet";
  const tab = ["ozet", "detay", "sinav"].includes(requestedTab) ? requestedTab : "ozet";

  return (
    <article className="mx-auto max-w-5xl space-y-6 pb-8">
      <Link href="/tyt-biyoloji" replace className="inline-flex min-h-10 items-center gap-2 text-sm font-bold text-emerald-700 hover:text-emerald-800 dark:text-emerald-300">
        <ArrowLeft className="h-4 w-4" /> TYT Biyoloji çalışma merkezine dön
      </Link>

      <PageHeading
        eyebrow={`TYT BİYOLOJİ · ÜNİTE ${unitIndex + 1}`}
        title={topic.title}
        description={unit.title}
        icon={<BookOpenText />}
        meta={`Konu ${topicIndex + 1} / ${unit.topics.length}`}
      />

      {lesson ? (
        <>
          <div className="rounded-3xl border border-emerald-200/70 bg-gradient-to-br from-emerald-50 via-white to-teal-50 p-5 dark:border-emerald-400/15 dark:from-emerald-950/30 dark:via-slate-900 dark:to-teal-950/20 sm:p-6">
            <div className="flex items-center gap-2 text-xs font-black tracking-[.14em] text-emerald-800 dark:text-emerald-200">
              <CheckCircle2 className="h-4 w-4" /> KONU İÇERİĞİ HAZIR
            </div>
            <ReadingMode title={`${topic.title} · Ders özeti`}>
              <p className="mt-3 text-sm leading-7 text-slate-700 dark:text-slate-200">{lesson.summary}</p>
            </ReadingMode>
            <div className="mt-5 grid gap-2 sm:grid-cols-2">
              {lesson.objectives.map((objective) => (
                <div key={objective} className="flex items-start gap-2 rounded-xl border border-emerald-100 bg-white/80 p-3 text-xs leading-5 text-slate-700 dark:border-emerald-400/10 dark:bg-slate-900/70 dark:text-slate-200">
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600 dark:text-emerald-300" />
                  <span>{objective}</span>
                </div>
              ))}
            </div>
          </div>

          <nav aria-label="Konu çalışma bölümleri" className="grid grid-cols-3 gap-2 rounded-2xl border border-slate-200 bg-white p-2 shadow-sm dark:border-slate-700 dark:bg-slate-900">
            {[
              { id: "ozet", label: "Kısa Özet", caption: "Önce büyük resim" },
              { id: "detay", label: "Konu Anlatımı", caption: "Adım adım öğren" },
              { id: "sinav", label: "Sınav Notları", caption: "Hızlı tekrar" }
            ].map((item) => (
              <Link
                key={item.id}
                href={`/tyt-biyoloji/${unit.slug}/${topic.slug}?tab=${item.id}`}
                aria-current={tab === item.id ? "page" : undefined}
                className={`rounded-xl px-2 py-3 text-center transition sm:px-4 ${tab === item.id ? "bg-emerald-700 text-white shadow-md shadow-emerald-700/15" : "text-slate-600 hover:bg-emerald-50 dark:text-slate-300 dark:hover:bg-slate-800"}`}
              >
                <span className="block text-xs font-extrabold sm:text-sm">{item.label}</span>
                <span className={`mt-1 hidden text-[11px] sm:block ${tab === item.id ? "text-emerald-100" : "text-slate-400"}`}>{item.caption}</span>
              </Link>
            ))}
          </nav>

          {tab === "ozet" && (
            <ReadingMode title={`${topic.title} · Kısa özet`}>
            <section className="rounded-3xl border border-slate-200 bg-white p-5 shadow-sm dark:border-slate-800 dark:bg-slate-900 sm:p-7">
              <p className="text-xs font-black tracking-[.16em] text-emerald-700 dark:text-emerald-300">HIZLI KAVRAMA</p>
              <h2 className="mt-2 text-xl font-black tracking-tight">Bu konuda bilmen gerekenler</h2>
              <p className="mt-3 text-sm leading-7 text-slate-700 dark:text-slate-200">{lesson.summary}</p>
              <div className="mt-5 flex flex-wrap gap-3">
                <Link href={`/tyt-biyoloji/${unit.slug}/${topic.slug}?tab=detay`} className="inline-flex min-h-11 items-center gap-2 rounded-xl bg-emerald-700 px-4 py-2.5 text-sm font-bold text-white hover:bg-emerald-800">
                  Ayrıntılı anlatıma geç <ArrowRight className="h-4 w-4" />
                </Link>
                <Link href={`/tyt-biyoloji/${unit.slug}/${topic.slug}?tab=sinav`} className="inline-flex min-h-11 items-center gap-2 rounded-xl border px-4 py-2.5 text-sm font-bold hover:bg-muted">
                  Sınav notlarını gör <ClipboardList className="h-4 w-4" />
                </Link>
              </div>
            </section>
            </ReadingMode>
          )}

          {tab === "detay" && (
            <ReadingMode title={`${topic.title} · Konu anlatımı`}>
            <section className="space-y-4">
              <div>
                <p className="text-xs font-black tracking-[.16em] text-emerald-700 dark:text-emerald-300">DERS NOTU</p>
                <h2 className="mt-1 text-xl font-black tracking-tight">Konuyu adım adım öğren</h2>
                <p className="mt-1 text-xs leading-5 text-muted-foreground">Bölümleri sırayla çalış; örnekleri ve kavram ayrımlarını not al.</p>
              </div>
              <TopicLessonContent content={lesson.detail} theme="emerald" />
            </section>
            </ReadingMode>
          )}

          {tab === "sinav" && (
            <ReadingMode title={`${topic.title} · Sınav notları`}>
            <section className="space-y-4">
              <div>
                <p className="text-xs font-black tracking-[.16em] text-amber-700 dark:text-amber-300">HIZLI TEKRAR</p>
                <h2 className="mt-1 text-xl font-black tracking-tight">Sınavda karıştırmaman gerekenler</h2>
              </div>
              <TopicExamNotes content={lesson.exam_note} />
            </section>
            </ReadingMode>
          )}

          <div className="flex items-start gap-3 rounded-2xl border border-slate-200 bg-slate-50 p-4 text-xs leading-6 text-slate-600 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-300">
            <GraduationCap className="mt-0.5 h-5 w-5 shrink-0 text-emerald-700 dark:text-emerald-300" />
            <p>Bu ders notları MEB/OGM kaynakları esas alınarak özgün biçimde hazırlanmıştır. Önce anlatımı öğren, ardından sınav notlarıyla tekrar et. Konu testleri ortak soru motoruna bağlandığında bu sayfaya eklenecek.</p>
          </div>
        </>
      ) : (
        <section className="rounded-3xl border border-amber-200 bg-amber-50 p-5 dark:border-amber-400/15 dark:bg-amber-400/5">
          <h2 className="text-lg font-black">Bu konunun içeriği hazırlanıyor.</h2>
          <p className="mt-2 text-sm leading-6 text-muted-foreground">Bu ünitenin ilk beş konusu dışındaki içerikler, kaynak doğrulaması tamamlandıkça açılacak.</p>
        </section>
      )}

      <nav aria-label="Konular arasında gezin" className="grid gap-3 sm:grid-cols-2">
        {previous ? (
          <Link href={`/tyt-biyoloji/${previous.unit.slug}/${previous.slug}`} className="flex min-h-16 items-center gap-3 rounded-2xl border bg-white p-4 text-sm font-bold transition hover:border-emerald-300 dark:border-slate-800 dark:bg-slate-900">
            <ArrowLeft className="h-4 w-4 shrink-0 text-emerald-700 dark:text-emerald-300" />
            <span className="min-w-0"><span className="block text-[10px] font-semibold text-muted-foreground">ÖNCEKİ KONU</span><span className="block truncate">{previous.title}</span></span>
          </Link>
        ) : <div />}
        {next ? (
          <Link href={`/tyt-biyoloji/${next.unit.slug}/${next.slug}`} className="flex min-h-16 items-center justify-end gap-3 rounded-2xl border bg-white p-4 text-right text-sm font-bold transition hover:border-emerald-300 dark:border-slate-800 dark:bg-slate-900">
            <span className="min-w-0"><span className="block text-[10px] font-semibold text-muted-foreground">SONRAKİ KONU</span><span className="block truncate">{next.title}</span></span>
            <ArrowRight className="h-4 w-4 shrink-0 text-emerald-700 dark:text-emerald-300" />
          </Link>
        ) : <div />}
      </nav>
    </article>
  );
}
