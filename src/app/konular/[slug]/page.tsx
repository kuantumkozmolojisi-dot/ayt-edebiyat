import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowUpRight, BookOpenText, CheckCircle2, Lightbulb, ListChecks, NotebookPen } from "lucide-react";
import { PageHeading } from "@/components/page-heading";
import { getTopic } from "@/lib/queries";
import { getTopicGuide } from "@/lib/topic-guides";

type TopicPageProps = {
  params: { slug: string };
  searchParams: { tab?: string };
};

export async function generateMetadata({ params }: { params: { slug: string } }) {
  const topic = await getTopic(params.slug);
  return {
    title: topic?.title ?? "Konu bulunamadı",
    description: topic?.summary ?? "AYT Edebiyat konu anlatımı, önemli bilgiler ve sınav notları."
  };
}

export default async function TopicPage({ params, searchParams }: TopicPageProps) {
  const topic = await getTopic(params.slug);
  if (!topic) notFound();

  const guide = getTopicGuide(topic.slug);
  const requestedTab = searchParams.tab;
  const tab = requestedTab === "detay" || requestedTab === "sinav" ? requestedTab : "ozet";
  const tabs = [
    { id: "ozet", label: "Konu özeti", icon: BookOpenText },
    { id: "detay", label: "Detaylı anlatım", icon: ListChecks },
    { id: "sinav", label: "AYT sınav notları", icon: NotebookPen }
  ];

  return (
    <article className="mx-auto max-w-5xl space-y-6 pb-8">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <Link href="/konular" className="inline-flex items-center gap-2 text-sm font-semibold text-muted-foreground transition hover:text-primary">
          <ArrowLeft size={16} /> Tüm konular
        </Link>
        {topic.periods?.slug && (
          <Link href={`/donemler/${topic.periods.slug}`} className="inline-flex items-center gap-2 rounded-full border bg-card px-3 py-1.5 text-xs font-bold text-muted-foreground transition hover:border-primary/40 hover:text-primary">
            {topic.periods.name} dönemi <ArrowUpRight size={14} />
          </Link>
        )}
      </div>

      <PageHeading
        eyebrow="KONU ANLATIMI · AYT EDEBİYAT"
        title={topic.title}
        description={guide?.intro ?? topic.summary ?? "Konu özeti, detaylı anlatım ve sınav notları."}
        icon={<BookOpenText />}
        meta={topic.periods?.name ?? "Genel edebiyat"}
      />

      {guide ? (
        <div className="grid grid-cols-3 gap-2 sm:gap-3">
          <div className="rounded-2xl border bg-card p-3 sm:p-4">
            <p className="text-xl font-black tabular-nums text-primary sm:text-2xl">{guide.sections.length}</p>
            <p className="mt-1 text-[11px] font-semibold leading-4 text-muted-foreground sm:text-xs">Ana anlatım bölümü</p>
          </div>
          <div className="rounded-2xl border bg-card p-3 sm:p-4">
            <p className="text-xl font-black tabular-nums text-primary sm:text-2xl">{guide.keyPoints.length}</p>
            <p className="mt-1 text-[11px] font-semibold leading-4 text-muted-foreground sm:text-xs">Hızlı tekrar maddesi</p>
          </div>
          <div className="rounded-2xl border bg-card p-3 sm:p-4">
            <p className="text-xl font-black tabular-nums text-primary sm:text-2xl">{guide.commonMixups.length}</p>
            <p className="mt-1 text-[11px] font-semibold leading-4 text-muted-foreground sm:text-xs">Karıştırılan bilgi</p>
          </div>
        </div>
      ) : (
        <div className="rounded-2xl border bg-muted/40 p-4 text-sm leading-6 text-muted-foreground">
          Bu başlığın genişletilmiş anlatımı hazırlanıyor. Mevcut konu notları aşağıdaki sekmelerde yer alıyor.
        </div>
      )}

      <nav aria-label="Konu anlatımı bölümleri" className="grid grid-cols-3 gap-2 rounded-2xl border bg-muted/40 p-2">
        {tabs.map(({ id, label, icon: Icon }) => (
          <Link
            key={id}
            href={`/konular/${topic.slug}?tab=${id}`}
            aria-current={tab === id ? "page" : undefined}
            className={`flex min-h-12 items-center justify-center gap-2 rounded-xl px-2 py-3 text-center text-xs font-extrabold transition sm:text-sm ${tab === id ? "bg-primary text-primary-foreground shadow-md" : "text-muted-foreground hover:bg-background hover:text-foreground"}`}
          >
            <Icon size={16} className="hidden shrink-0 sm:block" />
            <span>{label}</span>
          </Link>
        ))}
      </nav>

      {guide ? (
        <>
          {tab === "ozet" && (
            <section className="space-y-4">
              <div className="rounded-3xl border bg-gradient-to-br from-violet-50 via-white to-sky-50 p-5 dark:from-violet-950/30 dark:via-card dark:to-sky-950/20 sm:p-7">
                <p className="text-xs font-black uppercase tracking-[.16em] text-primary">Önce büyük resmi kavra</p>
                <p className="mt-3 text-base font-medium leading-8 text-slate-800 dark:text-slate-100 sm:text-lg">{guide.intro}</p>
              </div>
              <div className="flex items-center justify-between gap-3">
                <div>
                  <p className="text-xs font-bold uppercase tracking-wider text-muted-foreground">Konu haritası</p>
                  <h2 className="mt-1 text-xl font-black tracking-tight sm:text-2xl">Bu konuda neler öğreneceksin?</h2>
                </div>
                <span className="rounded-full bg-primary/10 px-3 py-1 text-xs font-bold text-primary">{guide.sections.length} bölüm</span>
              </div>
              <div className="grid gap-3 md:grid-cols-2">
                {guide.sections.map((section, index) => (
                  <div key={section.heading} className="rounded-2xl border bg-card p-5 transition hover:border-primary/30 hover:shadow-sm">
                    <div className="flex items-center gap-3">
                      <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-primary/10 text-sm font-black text-primary">{String(index + 1).padStart(2, "0")}</span>
                      <h3 className="font-extrabold leading-6">{section.heading}</h3>
                    </div>
                    <p className="mt-3 text-sm leading-7 text-muted-foreground">{section.body}</p>
                    {section.bullets && (
                      <ul className="mt-3 space-y-2 border-t pt-3 text-sm leading-6">
                        {section.bullets.slice(0, 3).map((bullet) => (
                          <li key={bullet} className="flex gap-2"><span className="mt-0.5 text-primary">•</span><span>{bullet}</span></li>
                        ))}
                      </ul>
                    )}
                  </div>
                ))}
              </div>
              <div className="flex flex-col gap-3 rounded-2xl border border-primary/20 bg-primary/[0.04] p-5 sm:flex-row sm:items-center sm:justify-between">
                <div>
                  <h3 className="font-extrabold">Şimdi ayrıntılara geç</h3>
                  <p className="mt-1 text-sm text-muted-foreground">Her başlığı örnekleri ve ayırt edici özellikleriyle öğren.</p>
                </div>
                <Link href={`/konular/${topic.slug}?tab=detay`} className="inline-flex min-h-11 items-center justify-center gap-2 rounded-xl bg-primary px-4 py-2 text-sm font-bold text-primary-foreground">Detaylı anlatımı aç <ArrowUpRight size={16} /></Link>
              </div>
            </section>
          )}

          {tab === "detay" && (
            <section className="space-y-4">
              <div className="rounded-2xl border bg-card p-5 sm:p-6">
                <p className="text-xs font-black uppercase tracking-[.16em] text-primary">Adım adım öğren</p>
                <h2 className="mt-2 text-2xl font-black tracking-tight">Detaylı konu anlatımı</h2>
                <p className="mt-2 text-sm leading-6 text-muted-foreground">Başlıkları sırayla oku; kavramları ve örnekleri birbiriyle ilişkilendir.</p>
              </div>
              {guide.sections.map((section, index) => (
                <section key={section.heading} className="overflow-hidden rounded-2xl border bg-card">
                  <div className="flex items-start gap-3 border-b bg-muted/30 p-4 sm:p-5">
                    <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-primary text-sm font-black text-primary-foreground">{index + 1}</span>
                    <h3 className="pt-1 text-lg font-extrabold leading-6">{section.heading}</h3>
                  </div>
                  <div className="space-y-4 p-4 sm:p-6">
                    <p className="text-sm leading-8 text-foreground/90 sm:text-base">{section.body}</p>
                    {section.bullets && (
                      <ul className="space-y-3">
                        {section.bullets.map((bullet) => (
                          <li key={bullet} className="flex gap-3 rounded-xl bg-muted/40 p-3 text-sm leading-7 sm:p-4">
                            <CheckCircle2 size={17} className="mt-1 shrink-0 text-primary" />
                            <span>{bullet}</span>
                          </li>
                        ))}
                      </ul>
                    )}
                  </div>
                </section>
              ))}
            </section>
          )}

          {tab === "sinav" && (
            <section className="space-y-5">
              <div className="rounded-3xl border border-amber-200 bg-amber-50 p-5 dark:border-amber-300/20 dark:bg-amber-950/20 sm:p-7">
                <p className="text-xs font-black uppercase tracking-[.16em] text-amber-800 dark:text-amber-200">ÖSYM odaklı tekrar</p>
                <h2 className="mt-2 text-2xl font-black tracking-tight text-amber-950 dark:text-amber-50">Sınavda aklında kalması gerekenler</h2>
                <p className="mt-3 text-sm leading-7 text-amber-950/90 dark:text-amber-100/90">{guide.examFocus}</p>
              </div>
              <section className="space-y-3">
                <div className="flex items-center gap-2"><CheckCircle2 className="text-emerald-600" size={20} /><h3 className="text-lg font-black">Hızlı tekrar listesi</h3></div>
                <div className="grid gap-3 md:grid-cols-2">
                  {guide.keyPoints.map((point, index) => (
                    <div key={point} className="flex gap-3 rounded-2xl border bg-card p-4">
                      <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-emerald-100 text-xs font-black text-emerald-800 dark:bg-emerald-400/15 dark:text-emerald-200">{index + 1}</span>
                      <p className="text-sm font-medium leading-7">{point}</p>
                    </div>
                  ))}
                </div>
              </section>
              <section className="space-y-3">
                <div className="flex items-center gap-2"><Lightbulb className="text-amber-600" size={20} /><h3 className="text-lg font-black">Birbirine karıştırma</h3></div>
                <div className="grid gap-3 md:grid-cols-2">
                  {guide.commonMixups.map((item) => (
                    <div key={item.label} className="rounded-2xl border bg-card p-4">
                      <h4 className="font-extrabold text-primary">{item.label}</h4>
                      <p className="mt-2 text-sm leading-7 text-muted-foreground">{item.detail}</p>
                    </div>
                  ))}
                </div>
              </section>
            </section>
          )}
          <section className="rounded-2xl border bg-card p-5">
            <h3 className="font-extrabold">Kaynaklar ve ileri okuma</h3>
            <p className="mt-1 text-sm leading-6 text-muted-foreground">Konu notları hazırlanırken başvurulan temel kaynakları buradan inceleyebilirsin.</p>
            <ul className="mt-3 flex flex-col gap-2">
              {guide.sources.map((source) => (
                <li key={source.url}>
                  <a href={source.url} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 text-sm font-semibold text-primary underline-offset-4 hover:underline">
                    {source.label} <ArrowUpRight size={14} />
                  </a>
                </li>
              ))}
            </ul>
          </section>
        </>
      ) : (
        <section className="rounded-2xl border bg-card p-5 sm:p-7">
          <h2 className="text-xl font-black">{tab === "ozet" ? "Konu özeti" : tab === "detay" ? "Detaylı anlatım" : "Sınav notu"}</h2>
          <p className="mt-4 whitespace-pre-line text-sm leading-8 text-foreground/90">{tab === "detay" ? topic.detail : tab === "sinav" ? topic.exam_note : topic.summary || "İçerik yakında eklenecek."}</p>
        </section>
      )}
    </article>
  );
}
