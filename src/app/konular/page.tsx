import Link from "next/link";
import { ArrowUpRight, BookOpenText, FileText, GraduationCap, Layers3 } from "lucide-react";
import { PageHeading } from "@/components/page-heading";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { getTopics } from "@/lib/queries";
import { getTopicLesson } from "@/lib/topic-lessons";

export const metadata = { title: "Konu Anlatımları" };

export default async function TopicsPage() {
  const topics = await getTopics();
  const enrichedTopics = topics.map((topic: any) => ({
    ...topic,
    ...(getTopicLesson(topic.slug) ?? {})
  }));

  return (
    <div className="space-y-7">
      <PageHeading
        eyebrow="TYT TÜRKÇE VE AYT EDEBİYAT ÇALIŞMA MERKEZİ"
        title="Konu Anlatımları"
        description="TYT Türkçe ve AYT Edebiyat konu anlatımlarını kısa özetten ayrıntılı nota, oradan sınav tekrarına taşı. Konuları sırayla çalışabilir veya eksik olduğun başlığı seçebilirsin."
        icon={<BookOpenText />}
        meta={`${topics.length} konu başlığı`}
        action={
          <Link href="/ozetler" className="inline-flex min-h-11 items-center justify-center gap-2 rounded-xl bg-violet-600 px-4 py-2.5 text-sm font-bold text-white shadow-md shadow-violet-600/15 transition hover:bg-violet-700">
            <FileText className="h-4 w-4" /> Konu özetlerini aç
          </Link>
        }
      />

      <div className="grid gap-3 sm:grid-cols-3">
        <div className="flex items-center gap-3 rounded-2xl border bg-white p-4 dark:bg-slate-900">
          <span className="rounded-xl bg-violet-100 p-2.5 text-violet-800 dark:bg-violet-950 dark:text-violet-200"><BookOpenText size={20} /></span>
          <div><p className="text-lg font-extrabold">{topics.length}</p><p className="text-xs text-muted-foreground">Çalışma başlığı</p></div>
        </div>
        <div className="flex items-center gap-3 rounded-2xl border bg-white p-4 dark:bg-slate-900">
          <span className="rounded-xl bg-amber-100 p-2.5 text-amber-800 dark:bg-amber-950 dark:text-amber-200"><Layers3 size={20} /></span>
          <div><p className="text-lg font-extrabold">3 bölüm</p><p className="text-xs text-muted-foreground">Özet · Anlatım · Sınav notu</p></div>
        </div>
        <div className="flex items-center gap-3 rounded-2xl border bg-white p-4 dark:bg-slate-900">
          <span className="rounded-xl bg-emerald-100 p-2.5 text-emerald-800 dark:bg-emerald-950 dark:text-emerald-200"><GraduationCap size={20} /></span>
          <div><p className="text-lg font-extrabold">Sınav odaklı</p><p className="text-xs text-muted-foreground">Karıştırılan bilgiler ve ipuçları</p></div>
        </div>
      </div>

      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
        {enrichedTopics.map((topic: any, index: number) => (
          <Card key={topic.id} className="group relative flex h-full flex-col overflow-hidden border-slate-200/80 bg-white transition duration-200 hover:-translate-y-1 hover:border-violet-200 hover:shadow-lg hover:shadow-violet-950/5 dark:border-slate-800 dark:bg-slate-900">
            <div className="absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-violet-600 via-fuchsia-500 to-amber-400 opacity-70 transition group-hover:opacity-100" />
            <CardHeader className="pb-2 pt-5">
              <div className="mb-2 flex items-center justify-between gap-2">
                <span className="rounded-full bg-slate-100 px-2.5 py-1 text-[10px] font-bold uppercase tracking-[0.12em] text-slate-600 dark:bg-slate-800 dark:text-slate-300">Konu {String(index + 1).padStart(2, "0")}</span>
                {(Array.isArray(topic.periods) ? topic.periods[0]?.name : topic.periods?.name) && <span className="max-w-[58%] truncate text-right text-[11px] font-semibold text-violet-700 dark:text-violet-300">{Array.isArray(topic.periods) ? topic.periods[0]?.name : topic.periods?.name}</span>}
              </div>
              <CardTitle className="text-lg leading-6"><Link className="hover:text-violet-700 dark:hover:text-violet-300" href={`/konular/${topic.slug}`}>{topic.title}</Link></CardTitle>
            </CardHeader>
            <CardContent className="flex flex-1 flex-col pt-1">
              <p className="text-sm leading-6 text-muted-foreground">Bu başlığın kısa özetini ayrı sayfada rahatça oku; ardından ayrıntılı anlatıma ve TYT/AYT sınav notlarına geç.</p>
              <div className="mt-5 flex flex-wrap gap-1.5">
                <span className="rounded-lg bg-violet-50 px-2 py-1 text-[10px] font-semibold text-violet-800 dark:bg-violet-950/50 dark:text-violet-200">Kısa özet</span>
                <span className="rounded-lg bg-sky-50 px-2 py-1 text-[10px] font-semibold text-sky-800 dark:bg-sky-950/50 dark:text-sky-200">Detaylı anlatım</span>
                <span className="rounded-lg bg-amber-50 px-2 py-1 text-[10px] font-semibold text-amber-800 dark:bg-amber-950/50 dark:text-amber-200">Sınav notları</span>
              </div>
              <Link className="mt-5 inline-flex items-center gap-2 text-sm font-bold text-violet-700 transition hover:gap-3 dark:text-violet-300" href={`/ozetler#${topic.slug}`}>
                Özeti ayrı sayfada oku <ArrowUpRight size={16} />
              </Link>
              <Link className="mt-2 inline-flex items-center gap-2 text-sm font-bold text-violet-700 transition group-hover:gap-3 dark:text-violet-300" href={`/konular/${topic.slug}`}>
                Konuyu çalış <ArrowUpRight size={16} />
              </Link>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}
