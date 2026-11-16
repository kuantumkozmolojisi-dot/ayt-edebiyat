import Link from "next/link";
import { notFound } from "next/navigation";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { getTopic } from "@/lib/queries";

export async function generateMetadata({ params }: { params: { slug: string } }) {
  const topic = await getTopic(params.slug);
  return { title: topic?.title ?? "Konu bulunamadı", description: topic?.summary };
}

export default async function TopicPage({
  params,
  searchParams
}: {
  params: { slug: string };
  searchParams: { tab?: string };
}) {
  const topic = await getTopic(params.slug);
  if (!topic) notFound();

  const tab = searchParams.tab ?? "ozet";
  const content = tab === "detay" ? topic.detail : tab === "sinav" ? topic.exam_note : topic.summary;

  return (
    <article className="space-y-6">
      <div>
        <p className="text-sm text-muted-foreground">{topic.periods?.name}</p>
        <h1 className="text-3xl font-bold">{topic.title}</h1>
      </div>

      {topic.editorialReviewPending && (
        <p className="rounded-lg border border-amber-500/30 bg-amber-500/5 px-4 py-3 text-sm leading-6 text-muted-foreground">
          Bu konu notundaki bazı bibliyografik ayrıntılar kaynak kontrolünden geçiriliyor.
        </p>
      )}

      <div className="flex gap-2">
        {["ozet", "detay", "sinav"].map((item) => (
          <Link
            key={item}
            href={`/konular/${topic.slug}?tab=${item}`}
            className={`rounded-md border px-3 py-2 text-sm ${tab === item ? "bg-primary text-primary-foreground" : "hover:bg-accent"}`}
          >
            {item === "ozet" ? "Özet" : item === "detay" ? "Detay" : "Sınav Notu"}
          </Link>
        ))}
      </div>

      <Card>
        <CardHeader><CardTitle>{tab === "ozet" ? "Özet" : tab === "detay" ? "Detaylı Anlatım" : "Sınav Notu"}</CardTitle></CardHeader>
        <CardContent className="whitespace-pre-line">{content || "İçerik yakında eklenecek."}</CardContent>
      </Card>
    </article>
  );
}
