import Link from "next/link";
import { notFound } from "next/navigation";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { getWork } from "@/lib/queries";
import { BookOpen } from "lucide-react";
import { PageHeading } from "@/components/page-heading";
import { BookOpen } from "lucide-react";
import { PageHeading } from "@/components/page-heading";

export async function generateMetadata({ params }: { params: { slug: string } }) {
  const work = await getWork(params.slug);
  return { title: work?.title ?? "Eser bulunamadı", description: work?.summary };
}

export default async function WorkPage({ params }: { params: { slug: string } }) {
  const work = await getWork(params.slug);
  if (!work) notFound();

  return (
    <div className="space-y-6">
      <h1 className="text-3xl font-bold">{work.title}</h1>
      {work.authors && (
        <p className="text-muted-foreground">
          Yazar: <Link className="underline" href={`/yazarlar/${work.authors.slug}`}>{work.authors.name}</Link>
        </p>
      )}
      <Card>
        <CardHeader><CardTitle>Eser Özeti</CardTitle></CardHeader>
        <CardContent className="whitespace-pre-line leading-8 text-slate-700 dark:text-slate-200">{work.summary}</CardContent>
      </Card>
    </div>
  );
}
