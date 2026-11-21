import Link from "next/link";
import { BookMarked, CalendarDays } from "lucide-react";
import { PageHeading } from "@/components/page-heading";
import { getPeriods } from "@/lib/queries";

export const metadata = { title: "Edebiyat Dönemleri" };

export default async function PeriodsPage() {
  const periods = await getPeriods();

  return (
    <main className="space-y-6">
      <PageHeading eyebrow="EDEBİYAT ZAMAN ÇİZELGESİ" title="Edebiyat Dönemleri" description="Türk edebiyatını tarihsel dönemlerine göre keşfet; dönemlerin özelliklerini, sanatçılarını ve eserlerini incele." icon={<BookMarked />} meta={`${periods.length} dönem`} />
      <div className="space-y-5 border-l pl-6">
        {periods.map((period: any) => (
          <Link
            key={period.id}
            href={`/donemler/${period.slug}`}
            className="group block rounded-2xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2"
            aria-label={`${period.name} döneminin ayrıntılarını aç`}
          >
            <article className="study-directory-card h-full">
              
              <div className="flex items-center justify-between gap-3">
                <h2 className="text-xl font-semibold group-hover:text-primary">{period.name}</h2>
                <span aria-hidden="true" className="text-muted-foreground transition-transform group-hover:translate-x-1">→</span>
              </div>
              <p className="relative z-10 mt-2 text-xs font-semibold text-muted-foreground">
                {period.start_year ?? "?"}–{period.end_year ?? "?"}
              </p>
              <p className="relative z-10 mt-2 line-clamp-3 text-sm leading-6 text-muted-foreground">{period.summary}</p>
              <p className="directory-link">Dönemi incele →</p>
            </article>
          </Link>
        ))}
      </div>
      {periods.length === 0 ? <p>Henüz dönem eklenmemiş.</p> : null}
    </main>
  );
}
