import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight, BookOpenText, ClipboardList, ShieldCheck } from "lucide-react";
import { PageHeading } from "@/components/page-heading";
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
    description: topic ? `${topic.title} TYT Biyoloji konu çalışma alanı.` : undefined
  };
}

export default function BiologyTopicPage({ params }: { params: { unit: string; topic: string } }) {
  const unitIndex = tytBiologyUnits.findIndex((item) => item.slug === params.unit);
  const unit = tytBiologyUnits[unitIndex];
  const topicIndex = unit?.topics.findIndex((item) => item.slug === params.topic) ?? -1;
  const topic = unit?.topics[topicIndex];
  if (!unit || !topic || topicIndex < 0) notFound();

  const allTopics = tytBiologyUnits.flatMap((item, index) =>
    item.topics.map((entry) => ({ ...entry, unit: item, unitIndex: index }))
  );
  const currentIndex = allTopics.findIndex((item) => item.slug === topic.slug && item.unit.slug === unit.slug);
  const previous = allTopics[currentIndex - 1];
  const next = allTopics[currentIndex + 1];

  return (
    <div className="mx-auto max-w-5xl space-y-6 pb-8">
      <Link href="/tyt-biyoloji" className="inline-flex min-h-10 items-center gap-2 text-sm font-bold text-emerald-700 hover:text-emerald-800 dark:text-emerald-300">
        <ArrowLeft className="h-4 w-4" /> TYT Biyoloji çalışma merkezine dön
      </Link>

      <PageHeading
        eyebrow={`TYT BİYOLOJİ · ÜNİTE ${unitIndex + 1}`}
        title={topic.title}
        description={unit.title}
        icon={<BookOpenText />}
        meta={`Konu ${currentIndex + 1} / ${allTopics.length}`}
      />

      <section className="rounded-3xl border border-emerald-200/70 bg-gradient-to-br from-emerald-50 to-white p-5 dark:border-emerald-400/15 dark:from-emerald-950/30 dark:to-slate-900 sm:p-7">
        <div className="flex items-center gap-2 text-sm font-extrabold text-emerald-900 dark:text-emerald-100">
          <ShieldCheck className="h-5 w-5" /> Kaynak ve doğrulama aşaması
        </div>
        <h2 className="mt-3 text-xl font-black tracking-tight">Bu konunun ders içeriği hazırlanıyor.</h2>
        <p className="mt-2 max-w-2xl text-sm leading-6 text-muted-foreground">
          Yanlış veya eksik bilgiyle çalışmana sebep olmamak için bu alana henüz konu anlatımı ya da soru eklemedik.
          İçerik; MEB/OGM kaynaklarıyla kontrol edilip editoryal incelemeden geçtikten sonra açılacak.
        </p>
        <div className="mt-5 grid gap-3 sm:grid-cols-2">
          <div className="rounded-2xl border bg-white/80 p-4 dark:border-slate-700 dark:bg-slate-900/70">
            <BookOpenText className="h-5 w-5 text-emerald-700 dark:text-emerald-300" />
            <h3 className="mt-2 text-sm font-extrabold">Konu anlatımı ve özet</h3>
            <p className="mt-1 text-xs leading-5 text-muted-foreground">Kaynak kontrolü tamamlanınca bu bölümde yer alacak.</p>
            <span className="mt-3 inline-block rounded-full bg-amber-100 px-2.5 py-1 text-[10px] font-bold text-amber-800 dark:bg-amber-400/10 dark:text-amber-200">Hazırlanıyor</span>
          </div>
          <div className="rounded-2xl border bg-white/80 p-4 dark:border-slate-700 dark:bg-slate-900/70">
            <ClipboardList className="h-5 w-5 text-emerald-700 dark:text-emerald-300" />
            <h3 className="mt-2 text-sm font-extrabold">Konu testi</h3>
            <p className="mt-1 text-xs leading-5 text-muted-foreground">Özgün sorular ve açıklamalı çözümler incelemeden sonra eklenecek.</p>
            <span className="mt-3 inline-block rounded-full bg-amber-100 px-2.5 py-1 text-[10px] font-bold text-amber-800 dark:bg-amber-400/10 dark:text-amber-200">Henüz yayında değil</span>
          </div>
        </div>
      </section>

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
    </div>
  );
}
