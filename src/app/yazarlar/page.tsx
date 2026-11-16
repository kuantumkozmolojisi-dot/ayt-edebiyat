import Link from "next/link";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { getAuthors } from "@/lib/queries";

export const metadata = { title: "Yazarlar" };

export default async function AuthorsPage() {
  const authors = await getAuthors();

  return (
    <div className="space-y-6">
      <h1 className="text-3xl font-bold">Yazarlar ve Şairler</h1>
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        {authors.map((author: any) => (
          <Card key={author.id}>
            <CardHeader>
              <CardTitle><Link href={`/yazarlar/${author.slug}`}>{author.name}</Link></CardTitle>
              <CardDescription>
                {[author.birth_year, author.death_year].filter(Boolean).join("–") || "Tarih bilgisi yok"}
              </CardDescription>
            </CardHeader>
            <CardContent className="line-clamp-3 text-sm text-muted-foreground">{author.bio}</CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}
