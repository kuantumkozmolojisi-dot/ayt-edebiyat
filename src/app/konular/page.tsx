import Link from "next/link";
import { BookOpenText, FileText } from "lucide-react";
import { PageHeading } from "@/components/page-heading";
import { SubjectCourseExplorer, type SubjectCatalogSection } from "@/components/subject-course-explorer";
import { getPeriods, getTopics } from "@/lib/queries";

export const metadata = { title: "Edebiyat Konu Anlatımları", description: "YKS Edebiyat konularını dönemlerine göre ara, filtrele ve doğrudan çalış." };

function periodOf(topic: any) {
  return Array.isArray(topic.periods) ? topic.periods[0] : topic.periods;
}

export default async function TopicsPage() {
  const [periods, topics] = await Promise.all([getPeriods(), getTopics()]);
  const sections: SubjectCatalogSection[] = periods
    .map((period: any) => {
      const rows = topics
        .filter((topic: any) => periodOf(topic)?.slug === period.slug)
        .map((topic: any) => ({
          id: topic.id,
          title: topic.title,
          href: "/konular/" + topic.slug,
          summary: topic.summary || undefined
        }));
      return {
        id: period.slug,
        title: period.name,
        eyebrow: period.start_year && period.end_year ? period.start_year + "–" + period.end_year : "EDEBİYAT DÖNEMİ",
        description: period.summary || undefined,
        topics: rows
      };
    })
    .filter((section: SubjectCatalogSection) => (section.topics?.length ?? 0) > 0);

  const groupedSlugs = new Set(sections.flatMap((section) => (section.topics ?? []).map((topic) => topic.href)));
  const ungrouped = topics.filter((topic: any) => !groupedSlugs.has("/konular/" + topic.slug));
  if (ungrouped.length) {
    sections.push({
      id: "diger-konular",
      title: "Diğer Edebiyat Konuları",
      eyebrow: "EK BAŞLIKLAR",
      topics: ungrouped.map((topic: any) => ({
        id: topic.id,
        title: topic.title,
        href: "/konular/" + topic.slug,
        summary: topic.summary || undefined
      }))
    });
  }

  const total = topics.length;

  return (
    <div className="mx-auto max-w-6xl space-y-6 pb-8">
      <PageHeading
        eyebrow="AYT EDEBİYAT ÇALIŞMA MERKEZİ"
        title="Edebiyat Konu Kataloğu"
        description="Dönemleri aç, aradığın konuyu bul ve kısa özetten ayrıntılı anlatıma doğrudan geç."
        icon={<BookOpenText />}
        meta={total + " yayımlanmış konu"}
        action={
          <Link href="/ozetler" className="inline-flex min-h-11 items-center justify-center gap-2 rounded-xl bg-violet-600 px-4 py-2.5 text-sm font-bold text-white shadow-md shadow-violet-600/15 transition hover:bg-violet-700">
            <FileText className="h-4 w-4" /> Konu özetleri
          </Link>
        }
      />
      <SubjectCourseExplorer
        sections={sections}
        theme="violet"
        searchPlaceholder="Edebiyat konusu, dönem veya yazar ara..."
        heading="Dönemleri keşfet, konunu seç"
        description="Tarih kataloğundaki gibi dönem dönem ilerle. Bir konu adını aratabilir veya dönem filtresiyle listeyi daraltabilirsin."
      />
    </div>
  );
}
