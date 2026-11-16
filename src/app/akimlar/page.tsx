import { getMovements } from "@/lib/queries";

export const metadata = { title: "Edebi Akımlar" };

export default async function MovementsPage() {
  const movements = await getMovements();

  return (
    <main className="space-y-6">
      <h1 className="text-3xl font-bold">Edebi Akımlar</h1>
      <div className="grid gap-4 md:grid-cols-2">
        {movements.map((movement: any) => (
          <article key={movement.id} className="rounded-xl border p-5">
            <h2 className="text-xl font-semibold">{movement.name}</h2>
            <p className="mt-1 text-sm text-muted-foreground">
              {movement.start_year ?? "?"}–{movement.end_year ?? "?"}
            </p>
            <p className="mt-3 text-sm">{movement.description}</p>
          </article>
        ))}
      </div>
      {movements.length === 0 ? <p>Henüz edebî akım eklenmemiş.</p> : null}
    </main>
  );
}
