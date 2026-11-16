import Link from "next/link";
import { getPeriods } from "@/lib/queries";

export const metadata = { title: "Edebiyat Dönemleri" };

export default async function PeriodsPage() {
  const periods = await getPeriods();

  return (
    <main className="space-y-6">
      <h1 className="text-3xl font-bold">Edebiyat Dönemleri</h1>
      <div className="space-y-5 border-l pl-6">
        {periods.map((period: any) => (
          <Link
            key={period.id}
            href={`/donemler/${period.slug}`}
            className="group block rounded-xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2"
            aria-label={`${period.name} döneminin ayrıntılarını aç`}
          >
            <article className="relative rounded-xl border p-5 transition-colors group-hover:border-primary group-hover:bg-accent/40">
              <span className="absolute -left-[31px] top-6 h-3 w-3 rounded-full bg-primary" />
              <div className="flex items-center justify-between gap-3">
                <h2 className="text-xl font-semibold group-hover:text-primary">{period.name}</h2>
                <span aria-hidden="true" className="text-muted-foreground transition-transform group-hover:translate-x-1">→</span>
              </div>
              <p className="mt-1 text-sm text-muted-foreground">
                {period.start_year ?? "?"}–{period.end_year ?? "?"}
              </p>
              <p className="mt-3 text-sm">{period.summary}</p>
              <p className="mt-4 text-sm font-medium text-primary">Dönemi incele</p>
            </article>
          </Link>
        ))}
      </div>
      {periods.length === 0 ? <p>Henüz dönem eklenmemiş.</p> : null}
    </main>
  );
}
