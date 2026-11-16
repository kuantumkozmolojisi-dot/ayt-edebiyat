import Link from "next/link";
import { notFound } from "next/navigation";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { getAuthor } from "@/lib/queries";

export async function generateMetadata({ params }: { params: { slug: string } }) {
  const author = await getAuthor(params.slug);
  return { title: author?.name ?? "Yazar bulunamadı", description: author?.bio };
}

export default async function AuthorPage({ params }: { params: { slug: string } }) {
  const author = await getAuthor(params.slug);
  if (!author) notFound();

  return (
    <div className="space-y-6">
      <h1 className="text-3xl font-bold">{author.name}</h1>
      <p className="text-muted-foreground">
        {[author.birth_year, author.death_year].filter(Boolean).join("–")} · {author.periods?.name} · {author.movements?.name}
      </p>
      <Card>
        <CardHeader><CardTitle>Biyografi</CardTitle></CardHeader>
        <CardContent className="whitespace-pre-line">{author.bio}</CardContent>
      </Card>

      <section>
        <h2 className="mb-4 text-2xl font-semibold">Eserleri</h2>
        <div className="grid gap-4 md:grid-cols-2">
          {author.works.map((work: any) => (
            <Card key={work.id}>
              <CardHeader>
                <CardTitle><Link href={`/eserler/${work.slug}`}>{work.title}</Link></CardTitle>
              </CardHeader>
              <CardContent className="line-clamp-3 text-sm text-muted-foreground">{work.summary}</CardContent>
            </Card>
          ))}
        </div>
      </section>
    </div>
  );
}
