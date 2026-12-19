import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight, BookOpenText, CheckCircle2, GraduationCap } from "lucide-react";
import { PageHeading } from "@/components/page-heading";
import { ReadingMode } from "@/components/reading-mode";
import { TopicLessonContent, TopicExamNotes } from "@/components/topic-lesson-content";
import { chemistryGrades, getChemistryTopic } from "@/lib/subjects/chemistry";

export function generateStaticParams() {
  return chemistryGrades.flatMap((grade) =>
    grade.units.flatMap((unit) =>
      unit.topics.map((topic) => ({ grade: grade.id, unit: unit.slug, topic: topic.slug }))
    )
  );
}

export const dynamicParams = false;

export async function generateMetadata({ params: paramsPromise }: { params: Promise<{ grade: string; unit: string; topic: string }> }) {
  const params = await paramsPromise;
  const found = getChemistryTopic(params.grade, params.unit, params.topic);
  return {
    title: found ? `${found.topic.title} | ${found.grade.title} | Kimya` : "Konu bulunamadı",
    description: found?.topic.summary
  };
}

export default async function ChemistryTopicPage({ params: paramsPromise }: { params: Promise<{ grade: string; unit: string; topic: string }> }) {
  const params = await paramsPromise;
  const found = getChemistryTopic(params.grade, params.unit, params.topic);
  if (!found) notFound();
  const { grade, unit, topic } = found;
  const allTopics = grade.units.flatMap((item) => item.topics.map((entry) => ({ ...entry, unit: item })));
  const index = allTopics.findIndex((entry) => entry.slug === topic.slug && entry.unit.slug === unit.slug);
  const previous = allTopics[index - 1];
  const next = allTopics[index + 1];

  return (
    <article className="mx-auto max-w-5xl space-y-6 pb-8">
      <Link href="/kimya" className="inline-flex min-h-10 items-center gap-2 text-sm font-bold text-cyan-800 hover:text-cyan-900 dark:text-cyan-300"><ArrowLeft className="h-4 w-4" /> Kimya çalışma alanına dön</Link>
      <PageHeading
        eyebrow={`${grade.exam} KİMYA · ${grade.levelLabel} · ${unit.title}`}
        title={topic.title}
        description={unit.title}
        icon={<BookOpenText />}
        meta={`Konu ${index + 1} / ${allTopics.length}`}
      />
      <ReadingMode title={`${topic.title} · Konu özeti`}>
        <section className={`rounded-3xl border p-5 shadow-sm sm:p-7 ${grade.exam === "TYT" ? "border-cyan-200/70 bg-gradient-to-br from-cyan-50 via-white to-sky-50 dark:border-cyan-400/15 dark:from-cyan-950/30 dark:via-slate-900 dark:to-sky-950/20" : "border-violet-200/70 bg-gradient-to-br from-violet-50 via-white to-indigo-50 dark:border-violet-400/15 dark:from-violet-950/30 dark:via-slate-900 dark:to-indigo-950/20"}`}>
          <div className="flex items-center gap-2 text-[10px] font-black tracking-[.14em] text-cyan-900 dark:text-cyan-200"><GraduationCap className="h-4 w-4" /> {grade.exam} · {grade.title}</div>
          <h2 className="mt-4 text-xl font-black tracking-tight">Önce konunun ana fikri</h2>
          <p className="mt-2 text-sm leading-7 text-slate-700 dark:text-slate-200">{topic.summary}</p>
          <div className="mt-5 rounded-2xl border border-cyan-100 bg-white/80 p-4 dark:border-cyan-400/10 dark:bg-slate-950/40">
            <p className="text-xs font-black tracking-[.12em] text-cyan-900 dark:text-cyan-200">KONUYU ÖĞRENİRKEN</p>
            <p className="mt-2 text-sm leading-7 text-slate-700 dark:text-slate-200">Ayrıntılı anlatımdaki örneği adım adım takip et. Sonra formülü veya kavramı kendi cümlelerinle açıklamayı dene; yalnızca sonuca değil, hangi bilginin neden kullanıldığına odaklan.</p>
          </div>
        </section>
      </ReadingMode>
      <ReadingMode title={`${topic.title} · Ayrıntılı konu anlatımı`}>
        <section className="space-y-4">
          <div><p className="text-xs font-black tracking-[.16em] text-cyan-800 dark:text-cyan-300">DERS NOTU</p><h2 className="mt-1 text-xl font-black tracking-tight">Adım adım öğren</h2><p className="mt-1 text-xs leading-5 text-muted-foreground">Tanım, neden-sonuç ilişkisi ve örneği birlikte değerlendir.</p></div>
          <TopicLessonContent content={topic.detail} />
        </section>
      </ReadingMode>
      <ReadingMode title={`${topic.title} · Sınav notları`}>
        <section className="space-y-3">
          <div><p className="text-xs font-black tracking-[.16em] text-violet-700 dark:text-violet-300">SINAV ODAĞI</p><h2 className="mt-1 text-xl font-black tracking-tight">Karıştırmaman gerekenler</h2></div>
          <TopicExamNotes content={topic.examNote.map((item) => `- ${item}`).join("\n")} />
        </section>
      </ReadingMode>
      <section className="rounded-2xl border border-slate-200 bg-slate-50 p-4 text-xs leading-6 text-slate-600 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-300">
        <p className="font-bold">Müfredat ve kaynak notu</p>
        <p className="mt-1">Bu konu başlığının sınav yolu TTKB'nin 2027 YKS için yayımladığı resmî kapsam belgesine göre belirlenmiştir. Belgenin kimya bölümü 2018 Kimya Dersi Öğretim Programı'nın kazanımlarını içerir. 2024 Türkiye Yüzyılı Maarif Modeli Kimya Programı güncel sınıf temaları ve öğretim yaklaşımı için ayrıca incelenmiştir; iki programın kapsamı birbirine karıştırılmaz. Özet ve örnekler NetRota için özgün biçimde hazırlanmıştır.</p>
        <div className="mt-3 flex flex-wrap gap-4">
          <a href="https://ttkb.meb.gov.tr/dosyalar/duyurular/ekler/tytaytveydtsinav.pdf" target="_blank" rel="noreferrer" className="font-bold text-cyan-800 underline dark:text-cyan-300">MEB TTKB · 2027 YKS konu ve kazanımları</a>
          <a href="https://tymm.meb.gov.tr/ogretim-programlari/ders/kimya-dersi" target="_blank" rel="noreferrer" className="font-bold text-cyan-800 underline dark:text-cyan-300">MEB · Kimya Dersi Öğretim Programı</a>
          <a href={unit.sourceUrl} target="_blank" rel="noreferrer" className="font-bold text-cyan-800 underline dark:text-cyan-300">İlgili ünite / kapsam kaynağı</a>
        </div>
      </section>
      <nav aria-label="Kimya konuları arasında gezin" className="grid gap-3 sm:grid-cols-2">
        {previous ? <Link href={`/kimya/${grade.id}/${previous.unit.slug}/${previous.slug}`} className="flex min-h-16 items-center gap-3 rounded-2xl border bg-white p-4 text-sm font-bold dark:border-slate-800 dark:bg-slate-900"><ArrowLeft className="h-4 w-4 shrink-0 text-cyan-700 dark:text-cyan-300" /><span className="min-w-0"><span className="block text-[10px] font-semibold text-muted-foreground">ÖNCEKİ KONU</span><span className="block truncate">{previous.title}</span></span></Link> : <div />}
        {next ? <Link href={`/kimya/${grade.id}/${next.unit.slug}/${next.slug}`} className="flex min-h-16 items-center justify-end gap-3 rounded-2xl border bg-white p-4 text-right text-sm font-bold dark:border-slate-800 dark:bg-slate-900"><span className="min-w-0"><span className="block text-[10px] font-semibold text-muted-foreground">SONRAKİ KONU</span><span className="block truncate">{next.title}</span></span><ArrowRight className="h-4 w-4 shrink-0 text-cyan-700 dark:text-cyan-300" /></Link> : <div />}
      </nav>
    </article>
  );
}
