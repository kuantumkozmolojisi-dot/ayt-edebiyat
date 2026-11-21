import Link from "next/link";
import { LibraryBig } from "lucide-react";
import { PageHeading } from "@/components/page-heading";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { getWorks } from "@/lib/queries";

export const metadata = { title: "Eserler" };

export default async function WorksPage() {
  const works = await getWorks();

  return (
    <div className="space-y-6">
      <h1 className="text-3xl font-bold">Eserler</h1>
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        {works.map((work: any) => (
          <Card key={work.id} className="study-directory-card group">
            <CardHeader>
              <CardTitle><Link href={`/eserler/${work.slug}`}>{work.title}</Link></CardTitle>
              <CardDescription className="mt-2">
                {work.authors?.name ? <Link href={`/yazarlar/${work.authors.slug}`}>{work.authors.name}</Link> : "Bilinmeyen yazar"}
              </CardDescription>
            </CardHeader>
            <CardContent className="relative z-10 mt-1 p-0"><p className="line-clamp-3 text-sm text-muted-foreground">{work.summary}</p><Link className="directory-link inline-flex items-center gap-2" href={`/eserler/${work.slug}`}>Eseri incele →</Link></CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}
