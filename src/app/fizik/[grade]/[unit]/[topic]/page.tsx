import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight, Atom, BookOpenText, GraduationCap } from "lucide-react";
import { PageHeading } from "@/components/page-heading";
import { physicsGrades } from "@/lib/subjects/physics";

export function generateStaticParams() {
  return physicsGrades.flatMap((grade) =>
    grade.units.flatMap((unit) =>
      unit.topics.map((topic) => ({
        grade: grade.id,
        unit: unit.slug,
        topic: topic.slug
      }))
    )
  );
}

export const dynamicParams = false;

export async function generateMetadata({ params }: { params: { grade: string; unit: string; topic: string } }) {
  const grade = physicsGrades.find((item) => item.id === params.grade);
  const unit = grade?.units.find((item) => item.slug === params.unit);
  const topic = unit?.topics.find((item) => item.slug === params.topic);
  return {
    title: topic ? \`\${topic.title} | \${grade?.title} | Fizik\` : "Konu bulunamadı",
    description: topic ? \`\${topic.title} fizik konu başlığı. Konu anlatımı ve sınav notları hazırlanıyor.\` : undefined
  };
}

export default function PhysicsTopicPage({ params }: { params: { grade: string; unit: string; topic: string } }) {
  const gradeIndex = physicsGrades.findIndex((item) => item.id === params.grade);
  const grade = physicsGrades[gradeIndex];
  const unitIndex = grade?.units.findIndex((item) => item.slug === params.unit) ?? -1;
  const unit = grade?.units[unitIndex];
  const topicIndex = unit?.topics.findIndex((item) => item.slug === params.topic) ?? -1;
  const topic = unit?.topics[topicIndex];
  if (!grade || !unit || !topic || unitIndex < 0 || topicIndex < 0) notFound();

  const allTopics = physicsGrades.flatMap((gradeItem) =>
    gradeItem.units.flatMap((unitItem) =>
      unitItem.topics.map((topicItem) => ({
        ...topicItem,
        grade: gradeItem,
        unit: unitItem
      }))
    )
  );
  const currentIndex = allTopics.findIndex((item) =>
    item.grade.id === grade.id && item.unit.slug === unit.slug && item.slug === topic.slug
  );
  const previous = allTopics[currentIndex - 1];
  const next = allTopics[currentIndex + 1];

  return (
    <article className="mx-auto max-w-5xl space-y-6 pb-8">
      <Link href="/fizik" className="inline-flex min-h-10 items-center gap-2 text-sm font-bold text-sky-700 hover:text-sky-800 dark:text-sky-300">
        <ArrowLeft className="h-4 w-4" /> Fizik çalışma alanına dön
      </Link>

      <PageHeading
        eyebrow={\`\${grade.exam} FİZİK · \${grade.id}. SINIF · ÜNİTE \${unitIndex + 1}\`}
        title={topic.title}
        description={unit.title}
        icon={<BookOpenText />}
        meta={\`Konu \${topicIndex + 1} / \${unit.topics.length}\`}
      />

      <section className="relative overflow-hidden rounded-3xl border border-sky-200/70 bg-gradient-to-br from-sky-50 via-white to-indigo-50 p-5 dark:border-sky-400/15 dark:from-sky-950/30 dark:via-slate-900 dark:to-indigo-950/20 sm:p-7">
        <div className="flex flex-wrap items-center gap-2 text-[10px] font-black tracking-[.14em] text-sky-800 dark:text-sky-200">
          <GraduationCap className="h-4 w-4" /> {grade.exam} · {grade.title}
        </div>
        <h2 className="mt-3 text-xl font-black tracking-tight">{topic.title}</h2>
        <p className="mt-2 text-sm leading-7 text-slate-600 dark:text-slate-300">
          Bu konu başlığı NetRota Fizik çalışma haritasına eklendi. Konu anlatımı, örnekler ve sınav notları kaynak incelemesi tamamlandıkça burada yayımlanacak.
        </p>
        <div className="mt-5 inline-flex items-center gap-2 rounded-xl border border-amber-200 bg-amber-50 px-3 py-2 text-xs font-bold text-amber-800 dark:border-amber-400/20 dark:bg-amber-400/10 dark:text-amber-200">
          <Atom className="h-4 w-4" /> Konu anlatımı hazırlanıyor
        </div>
        <a href={unit.sourceUrl} target="_blank" rel="noreferrer" className="mt-5 block text-xs font-bold text-sky-700 underline underline-offset-4 dark:text-sky-300">
          MEB öğretim programında bu üniteyi incele
        </a>
      </section>

      <nav aria-label="Fizik konuları arasında gezin" className="grid gap-3 sm:grid-cols-2">
        {previous ? (
          <Link href={\`/fizik/\${previous.grade.id}/\${previous.unit.slug}/\${previous.slug}\`} className="flex min-h-16 items-center gap-3 rounded-2xl border bg-white p-4 text-sm font-bold transition hover:border-sky-300 dark:border-slate-800 dark:bg-slate-900">
            <ArrowLeft className="h-4 w-4 shrink-0 text-sky-700 dark:text-sky-300" />
            <span className="min-w-0"><span className="block text-[10px] font-semibold text-muted-foreground">ÖNCEKİ KONU</span><span className="block truncate">{previous.title}</span></span>
          </Link>
        ) : <div />}
        {next ? (
          <Link href={\`/fizik/\${next.grade.id}/\${next.unit.slug}/\${next.slug}\`} className="flex min-h-16 items-center justify-end gap-3 rounded-2xl border bg-white p-4 text-right text-sm font-bold transition hover:border-sky-300 dark:border-slate-800 dark:bg-slate-900">
            <span className="min-w-0"><span className="block text-[10px] font-semibold text-muted-foreground">SONRAKİ KONU</span><span className="block truncate">{next.title}</span></span>
            <ArrowRight className="h-4 w-4 shrink-0 text-sky-700 dark:text-sky-300" />
          </Link>
        ) : <div />}
      </nav>
    </article>
  );
}
