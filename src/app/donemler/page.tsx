import { getPeriods } from "@/lib/queries";

export const metadata = { title: "Edebiyat Dönemleri" };

export default async function PeriodsPage() {
  const periods = await getPeriods();

  return (
    <main className="space-y-6">
      <h1 className="text-3xl font-bold">Edebiyat Dönemleri</h1>
      <div className="space-y-5 border-l pl-6">
        {periods.map((period: any) => (
          <article key={period.id} className="relative rounded-xl border p-5">
            <span className="absolute -left-[31px] top-6 h-3 w-3 rounded-full bg-primary" />
            <h2 className="text-xl font-semibold">{period.name}</h2>
            <p className="mt-1 text-sm text-muted-foreground">
              {period.start_year ?? "?"}–{period.end_year ?? "?"}
            </p>
            <p className="mt-3 text-sm">{period.summary}</p>
          </article>
        ))}
      </div>
      {periods.length === 0 ? <p>Henüz dönem eklenmemiş.</p> : null}
    </main>
  );
}
