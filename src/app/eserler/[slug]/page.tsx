import Link from "next/link";
import { notFound } from "next/navigation";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { getWork } from "@/lib/queries";
import { BookOpen } from "lucide-react";
import { PageHeading } from "@/components/page-heading";

export async function generateMetadata({ params: paramsPromise }: { params: Promise<{ slug: string }> }) {
  const params = await paramsPromise;
  const work = await getWork(params.slug);
  return { title: work?.title ?? "Eser bulunamadı", description: work?.summary };
}

export default async function WorkPage({ params: paramsPromise }: { params: Promise<{ slug: string }> }) {
  const params = await paramsPromise;
  const work = await getWork(params.slug);
  if (!work) notFound();

  return (
    <div className="mx-auto max-w-5xl space-y-6">
      <PageHeading eyebrow="ESER KÜNYESİ" title={work.title} description={work.summary || "Eser bilgisi ve yazar bağlantısı."} icon={<BookOpen />} meta={work.genre || "Edebî eser"} />
      {work.authors && (
        <p className="text-muted-foreground">
          Yazar: <Link className="underline" href={`/yazarlar/${work.authors.slug}`}>{work.authors.name}</Link>
        </p>
      )}
      <Card className="study-content-card">
        <CardHeader><CardTitle className="font-extrabold">Eser Özeti</CardTitle></CardHeader>
        <CardContent className="whitespace-pre-line leading-8 text-slate-700 dark:text-slate-200">{work.summary}</CardContent>
      </Card>
    </div>
  );
}
