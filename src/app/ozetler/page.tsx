import Link from "next/link";
import { ArrowLeft, BookOpenText } from "lucide-react";
import { PageHeading } from "@/components/page-heading";
import { getTopics } from "@/lib/queries";
import { TopicSummaryLibrary, type TopicSummaryItem } from "@/components/topic-summary-library";

export const metadata = {
  title: "Konu Özetleri",
  description: "AYT Edebiyat konu başlıklarının kısa özetlerini rahatça oku, ara ve döneme göre filtrele."
};

export default async function TopicSummariesPage() {
  const topics = await getTopics();

  return (
    <div className="space-y-7">
      <PageHeading
        eyebrow="AYT EDEBİYAT TEKRAR ALANI"
        title="Konu Özetleri"
        description="Bütün kısa konu özetleri tek bir yerde. Aradığın başlığı bul, rahatça oku ve istersen ayrıntılı anlatıma devam et."
        icon={<BookOpenText />}
        meta={`${topics.length} yayınlanmış konu özeti`}
        action={
          <Link href="/konular" className="inline-flex min-h-11 items-center justify-center gap-2 rounded-xl border border-violet-200 bg-white px-4 py-2.5 text-sm font-bold text-violet-700 transition hover:bg-violet-50 dark:border-violet-400/20 dark:bg-slate-900 dark:text-violet-200 dark:hover:bg-violet-400/10">
            <ArrowLeft className="h-4 w-4" /> Konulara dön
          </Link>
        }
      />
      <TopicSummaryLibrary topics={topics as TopicSummaryItem[]} />
    </div>
  );
}
