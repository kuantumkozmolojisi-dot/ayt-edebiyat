import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { getPeriods } from "@/lib/queries";

export const metadata = { title: "Dönemler" };

export default async function PeriodsPage() {
  const periods = await getPeriods();

  return (
    <div className="space-y-6">
      <h1 className="text-3xl font-bold">Edebiyat Dönemleri</h1>
      <div className="relative space-y-6 border-l pl-6">
        {periods.map((period: any) => (
          <div key={period.id} className="relative">
            <span className="absolute -left-[31px] top-6 h-3 w-3 rounded-full bg-primary" />
            <Card>
              <CardHeader>
                <CardTitle>{period.name}</CardTitle>
                <CardDescription>
                  {period.start_year ?? "?”}–{period.end_year ?? "?”}
                </CardDescription>
              </CardHeader>
              <CardContent className="text-sm text-muted-foreground">{period.summary}</CardContent>
            </Card>
          </div>
        ))}
      </div>
    </div>
  );
}
