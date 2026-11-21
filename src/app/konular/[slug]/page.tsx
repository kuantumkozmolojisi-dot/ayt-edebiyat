import Link from "next/link";
import { notFound } from "next/navigation";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { getTopic } from "@/lib/queries";
import { BookOpenText } from "lucide-react";
import { PageHeading } from "@/components/page-heading";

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
      <PageHeading eyebrow="KONU ANLATIMI" title={topic.title} description={topic.summary || "Konu özeti, detaylı anlatım ve sınav notları."} icon={<BookOpenText />} meta={topic.periods?.name ?? "AYT Edebiyat"} />

      <div className="flex flex-wrap gap-2 rounded-2xl border border-violet-100 bg-white p-2 shadow-sm dark:border-slate-700 dark:bg-slate-900">
        {["ozet", "detay", "sinav"].map((item) => (
          <Link
            key={item}
            href={`/konular/${topic.slug}?tab=${item}`}
            className={`rounded-xl border px-4 py-2.5 text-sm font-bold transition ${tab === item ? "border-violet-600 bg-violet-600 text-white shadow-md shadow-violet-600/15" : "border-slate-200 bg-slate-50 text-slate-600 hover:border-violet-200 hover:bg-violet-50 dark:border-slate-700 dark:bg-slate-950 dark:text-slate-300"}`}
          >
            {item === "ozet" ? "Özet" : item === "detay" ? "Detay" : "Sınav Notu"}
          </Link>
        ))}
      </div>

      <Card>
        <CardHeader><CardTitle>{tab === "ozet" ? "Özet" : tab === "detay" ? "Detaylı Anlatım" : "Sınav Notu"}</CardTitle></CardHeader>
        <CardContent className="whitespace-pre-line leading-8 text-slate-700 dark:text-slate-200">{content || "İçerik yakında eklenecek."}</CardContent>
      </Card>
    </article>
  );
}
