import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { getGlossary } from "@/lib/queries";

export const metadata = { title: "Edebiyat Sözlüğü" };

export default async function GlossaryPage() {
  const terms = await getGlossary();

  return (
    <div className="space-y-6">
      <h1 className="text-3xl font-bold">Edebiyat Sözlüğü</h1>
      <div className="grid gap-4 md:grid-cols-2">
        {terms.map((term: any) => (
          <Card key={term.id}>
            <CardHeader><CardTitle>{term.term}</CardTitle></CardHeader>
            <CardContent className="space-y-2 text-sm">
              <p>{term.definition}</p>
              {term.example && <p className="text-muted-foreground">Örnek: {term.example}</p>}
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}
