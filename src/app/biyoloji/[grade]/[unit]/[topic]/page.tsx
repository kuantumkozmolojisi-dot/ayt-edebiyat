import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight, BookOpenText, CheckCircle2, GraduationCap } from "lucide-react";
import { PageHeading } from "@/components/page-heading";
import { ReadingMode } from "@/components/reading-mode";
import { TopicLessonContent, TopicExamNotes } from "@/components/topic-lesson-content";
import { biologyGrades, getBiologyTopic } from "@/lib/subjects/biology";

export function generateStaticParams() {
  return biologyGrades.flatMap((grade) => grade.units.flatMap((unit) => unit.topics.map((topic) => ({ grade: grade.id, unit: unit.slug, topic: topic.slug }))));
}

export const dynamicParams = false;

export async function generateMetadata({ params }: { params: Promise<{ grade: string; unit: string; topic: string }> }) {
  const routeParams = await params;
  const found = getBiologyTopic(routeParams.grade, routeParams.unit, routeParams.topic);
  return { title: found ? `${found.topic.title} | ${found.grade.title}` : "Konu bulunamadı", description: found?.topic.summary };
}

export default async function BiologyTopicPage({ params }: { params: Promise<{ grade: string; unit: string; topic: string }> }) {
  const routeParams = await params;
  const found = getBiologyTopic(routeParams.grade, routeParams.unit, routeParams.topic);
  if (!found) notFound();
  const { grade, unit, topic } = found;
  const detail = `## Temel çerçeve\n${topic.focus}\n\n## Kavramlar arası ilişki\nBu konuyu öğrenirken tanımları tek tek ezberlemek yerine yapı, görev ve süreç arasındaki neden-sonuç ilişkisini kur. Bir biyolojik olayın başlangıç koşullarını, gerçekleştiği yeri, görev alan yapıları ve ortaya çıkan sonucu birlikte değerlendir.\n\n## Öğrenme kontrolü\nKonuyu kendi cümlelerinle açıklayabilmeli, bir şema üzerinde gösterebilmeli ve verilen yeni bir örneğe uygulayabilmelisin.`;
  const examNote = `- ${topic.focus}\n- Yapı ve görev eşleştirmelerini, süreçlerin gerçekleştiği hücresel veya organ düzeyindeki yerlerle birlikte öğren.\n- Grafik, deney düzeneği ve günlük yaşam örneklerinde neden-sonuç ilişkisini yorumla.`;
  const allTopics = biologyGrades.find((item) => item.id === grade.id)!.units.flatMap((item) => item.topics.map((entry) => ({ ...entry, unit: item })));
  const index = allTopics.findIndex((entry) => entry.slug === topic.slug && entry.unit.slug === unit.slug);
  const previous = allTopics[index - 1];
  const next = allTopics[index + 1];

  return (
    <article className="mx-auto max-w-5xl space-y-6 pb-8">
      <Link href="/biyoloji" className="inline-flex min-h-10 items-center gap-2 text-sm font-bold text-emerald-700 hover:text-emerald-800 dark:text-emerald-300"><ArrowLeft className="h-4 w-4" /> Biyoloji çalışma alanına dön</Link>
      <PageHeading eyebrow={`${grade.exam} BİYOLOJİ · ${grade.levelLabel} · ${unit.title}`} title={topic.title} description={unit.title} icon={<BookOpenText />} meta={`Konu ${index + 1} / ${allTopics.length}`} />
      <ReadingMode title={`${topic.title} · Konu özeti`}>
        <section className="rounded-3xl border border-emerald-200/70 bg-gradient-to-br from-emerald-50 via-white to-teal-50 p-5 shadow-sm dark:border-emerald-400/15 dark:from-emerald-950/30 dark:via-slate-900 dark:to-teal-950/20 sm:p-7">
          <div className="flex items-center gap-2 text-xs font-black tracking-[.14em] text-emerald-700 dark:text-emerald-300"><GraduationCap className="h-4 w-4" /> {grade.exam} · {grade.title}</div>
          <h2 className="mt-4 text-xl font-black tracking-tight">Konu özeti</h2>
          <p className="mt-2 text-sm leading-7 text-slate-700 dark:text-slate-200">{topic.summary}</p>
          <div className="mt-5 rounded-2xl border border-emerald-100 bg-white/80 p-4 dark:border-emerald-400/10 dark:bg-slate-950/40">
            <p className="text-xs font-black tracking-[.12em] text-emerald-800 dark:text-emerald-200">AKLINDA KALSIN</p>
            <p className="mt-2 text-sm leading-7 text-slate-700 dark:text-slate-200">{topic.focus}</p>
          </div>
          <div className="mt-5 flex items-start gap-2 rounded-xl bg-white/70 p-3 text-xs leading-5 text-slate-600 dark:bg-slate-950/30 dark:text-slate-300"><CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-700 dark:text-emerald-300" /> Konuyu bitirdiğinde temel kavramları tanımla, süreçleri sıraya koy ve yapılar arasındaki görev ilişkisini açıklayabil.</div>
        </section>
      </ReadingMode>
      <ReadingMode title={`${topic.title} · Ayrıntılı anlatım`}>
        <section className="space-y-4">
          <div><p className="text-xs font-black tracking-[.16em] text-emerald-700 dark:text-emerald-300">DERS NOTU</p><h2 className="mt-1 text-xl font-black tracking-tight">Konuyu adım adım öğren</h2></div>
          <TopicLessonContent content={detail} />
        </section>
      </ReadingMode>
      <ReadingMode title={`${topic.title} · Sınav notları`}>
        <TopicExamNotes content={examNote} />
      </ReadingMode>
      <section className="rounded-2xl border border-slate-200 bg-slate-50 p-4 text-xs leading-6 text-slate-600 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-300">
        <p className="font-bold">Müfredat ve kapsam notu</p>
        <p className="mt-1">Sınıf haritaları MEB Türkiye Yüzyılı Maarif Modeli biyoloji temalarına; TYT/AYT haritaları 2027 YKS için TTKB tarafından yayımlanan konu ve kazanım belgesine göre düzenlenmiştir. Sınıf müfredatı ile sınav kapsamı ayrı çalışma yolları olarak gösterilir.</p>
        <div className="mt-3 flex flex-wrap gap-4">
          <a href={grade.sourceUrl} target="_blank" rel="noreferrer" className="font-bold text-emerald-700 underline dark:text-emerald-300">MEB sınıf / YKS programı</a>
          <a href={unit.sourceUrl} target="_blank" rel="noreferrer" className="font-bold text-emerald-700 underline dark:text-emerald-300">İlgili tema kaynağı</a>
          <a href="https://ttkb.meb.gov.tr/www/osym-tarafindan-2027-yilinda-gerceklestirilecek-yuksekogretim-kurumlari-sinavi039na-yks-esas-derslere-ait-konu-ve-kazanimlar-bakanligimizca-belirlendi/icerik/950/tr" target="_blank" rel="noreferrer" className="font-bold text-emerald-700 underline dark:text-emerald-300">2027 YKS resmî duyurusu</a>
        </div>
      </section>
      <nav aria-label="Biyoloji konuları arasında gezin" className="grid gap-3 sm:grid-cols-2">
        {previous ? <Link href={`/biyoloji/${grade.id}/${previous.unit.slug}/${previous.slug}`} className="flex min-h-16 items-center gap-3 rounded-2xl border bg-white p-4 text-sm font-bold dark:border-slate-800 dark:bg-slate-900"><ArrowLeft className="h-4 w-4 shrink-0 text-emerald-700 dark:text-emerald-300" /><span className="min-w-0"><span className="block text-[10px] font-semibold text-muted-foreground">ÖNCEKİ KONU</span><span className="block truncate">{previous.title}</span></span></Link> : <div />}
        {next ? <Link href={`/biyoloji/${grade.id}/${next.unit.slug}/${next.slug}`} className="flex min-h-16 items-center justify-end gap-3 rounded-2xl border bg-white p-4 text-right text-sm font-bold dark:border-slate-800 dark:bg-slate-900"><span className="min-w-0"><span className="block text-[10px] font-semibold text-muted-foreground">SONRAKİ KONU</span><span className="block truncate">{next.title}</span></span><ArrowRight className="h-4 w-4 shrink-0 text-emerald-700 dark:text-emerald-300" /></Link> : <div />}
      </nav>
    </article>
  );
}
