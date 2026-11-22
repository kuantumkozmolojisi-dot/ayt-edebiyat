import Link from "next/link";
import { ArrowRight, BookOpenText, GraduationCap, Sparkles } from "lucide-react";
import { PageHeading } from "@/components/page-heading";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { getTopics } from "@/lib/queries";
import { getTopicGuide } from "@/lib/topic-guides";

export const metadata = { title: "Konular" };

export default async function TopicsPage() {
  const topics = await getTopics();
  const expandedCount = topics.filter((topic: any) => Boolean(getTopicGuide(topic.slug))).length;

  return (
    <main className="space-y-7 pb-8">
      <PageHeading
        eyebrow="AYT EDEBİYAT · ÇALIŞMA KÜTÜPHANESİ"
        title="Konu anlatımları"
        description="Önce konunun genel haritasını gör, ardından ayrıntılı anlatıma ve sınavda karıştırılan noktalara geç. Her başlıkta tekrar etmen gereken temel bilgileri bir arada bul."
        icon={<BookOpenText />}
        meta={`${topics.length} konu başlığı`}
      />

      <section className="relative overflow-hidden rounded-3xl border bg-gradient-to-br from-violet-50 via-white to-sky-50 p-5 dark:from-violet-950/25 dark:via-card dark:to-sky-950/20 sm:p-7">
        <div className="relative z-10 flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-2 rounded-full border border-primary/20 bg-background/80 px-3 py-1.5 text-xs font-extrabold text-primary">
              <Sparkles size={14} /> DAHA DOLU, DAHA DÜZENLİ
            </div>
            <h2 className="mt-3 text-xl font-black tracking-tight sm:text-2xl">Ezber listesi değil, öğrenme rehberi.</h2>
            <p className="mt-2 text-sm leading-7 text-muted-foreground">
              Konu özeti, adım adım anlatım, ayırt edici bilgiler, sık karıştırılan kavramlar ve ileri okuma kaynaklarıyla çalış.
            </p>
          </div>
          <div className="grid grid-cols-2 gap-2 sm:min-w-48">
            <div className="rounded-2xl border bg-background/85 p-3">
              <p className="text-2xl font-black tabular-nums text-primary">{topics.length}</p>
              <p className="text-xs font-semibold text-muted-foreground">Konu başlığı</p>
            </div>
            <div className="rounded-2xl border bg-background/85 p-3">
              <p className="text-2xl font-black tabular-nums text-primary">{expandedCount}</p>
              <p className="text-xs font-semibold text-muted-foreground">Genişletilmiş rehber</p>
            </div>
          </div>
        </div>
      </section>

      <div className="flex items-center gap-2">
        <GraduationCap className="text-primary" size={20} />
        <h2 className="text-lg font-black tracking-tight">Çalışmak istediğin konuyu seç</h2>
      </div>

      {topics.length > 0 ? (
        <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
          {topics.map((topic: any, index: number) => {
            const guide = getTopicGuide(topic.slug);
            return (
              <Card key={topic.id} className="group flex h-full flex-col overflow-hidden border bg-card transition duration-200 hover:-translate-y-1 hover:border-primary/35 hover:shadow-lg">
                <CardHeader className="pb-3">
                  <div className="mb-1 flex items-center justify-between gap-2">
                    <span className="rounded-full bg-primary/10 px-3 py-1 text-[11px] font-extrabold uppercase tracking-wide text-primary">
                      {topic.periods?.name ?? "Genel edebiyat"}
                    </span>
                    <span className="text-xs font-black tabular-nums tracking-widest text-muted-foreground/70">{String(index + 1).padStart(2, "0")}</span>
                  </div>
                  <CardTitle className="text-lg leading-6 tracking-tight">
                    <Link href={`/konular/${topic.slug}`} className="transition group-hover:text-primary">{topic.title}</Link>
                  </CardTitle>
                </CardHeader>
                <CardContent className="flex flex-1 flex-col pt-0">
                  <p className="line-clamp-3 text-sm leading-6 text-muted-foreground">{topic.summary}</p>
                  <div className="mt-4 flex flex-wrap gap-2">
                    {guide ? (
                      <>
                        <span className="rounded-lg bg-muted px-2.5 py-1.5 text-[11px] font-bold text-muted-foreground">{guide.sections.length} anlatım bölümü</span>
                        <span className="rounded-lg bg-muted px-2.5 py-1.5 text-[11px] font-bold text-muted-foreground">{guide.keyPoints.length} tekrar noktası</span>
                      </>
                    ) : (
                      <span className="rounded-lg bg-muted px-2.5 py-1.5 text-[11px] font-bold text-muted-foreground">Konu notu</span>
                    )}
                  </div>
                  <Link href={`/konular/${topic.slug}`} className="mt-5 inline-flex min-h-11 items-center justify-between rounded-xl border border-primary/20 bg-primary/[0.04] px-4 text-sm font-extrabold text-primary transition group-hover:bg-primary group-hover:text-primary-foreground">
                    Konuyu çalış <ArrowRight size={16} />
                  </Link>
                </CardContent>
              </Card>
            );
          })}
        </div>
      ) : (
        <div className="rounded-2xl border bg-card p-8 text-center text-sm text-muted-foreground">Henüz yayımlanmış konu bulunmuyor.</div>
      )}
    </main>
  );
}
