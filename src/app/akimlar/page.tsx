import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { getMovements } from "@/lib/queries";

export const metadata = { title: "Edebi Akımlar" };

export default async function MovementsPage() {
  const movements = await getMovements();

  return (
    <div className="space-y-6">
      <h1 className="text-3xl font-bold">Edebi Akımlar</h1>
      <div className="grid gap-4 md:grid-cols-2">
        {movements.map((movement: any) => (
          <Card key={movement.id}>
            <CardHeader>
              <CardTitle>{movement.name}</CardTitle>
              <CardDescription>
                {movement.start_year ?? "?”}–{movement.end_year ?? "?”}
              </CardDescription>
            </CardHeader>
            <CardContent className="text-sm text-muted-foreground">{movement.description}</CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}
