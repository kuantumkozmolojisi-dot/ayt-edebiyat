import Link from "next/link";
import { BookOpenText, FileText } from "lucide-react";
import { PageHeading } from "@/components/page-heading";
import { SubjectCourseExplorer, type SubjectCatalogSection } from "@/components/subject-course-explorer";
import { getPeriods, getTopics } from "@/lib/queries";

export const metadata = {
  title: "Edebiyat Konu Anlatımları",
  description: "YKS Edebiyat konularını dönemlerine göre ara, sırayla keşfet ve doğrudan çalış."
};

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
        eyebrow: period.start_year && period.end_year
          ? period.start_year + "–" + period.end_year
          : "EDEBİYAT DÖNEMİ",
        description: period.summary || undefined,
        topics: rows
      };
    })
    .filter((section: SubjectCatalogSection) => (section.topics?.length ?? 0) > 0);

  const groupedSlugs = new Set(sections.flatMap(
    (section) => (section.topics ?? []).map((topic) => topic.href)
  ));
  const ungrouped = topics.filter(
    (topic: any) => !groupedSlugs.has("/konular/" + topic.slug)
  );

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

  return (
    <div className="mx-auto max-w-5xl space-y-5 pb-8">
      <PageHeading
        eyebrow="AYT EDEBİYAT"
        title="Edebiyat Konuları"
        description="Edebiyat tarihini dönem dönem takip et. Bir dönemi aç, konu başlığını seç ve çalışmaya başla."
        icon={<BookOpenText />}
        meta={topics.length + " konu · " + sections.length + " dönem ve başlık"}
        action={
          <Link
            href="/ozetler"
            className="inline-flex min-h-10 items-center justify-center gap-2 rounded-xl bg-violet-600 px-3.5 text-xs font-bold text-white shadow-sm transition hover:bg-violet-700"
          >
            <FileText className="h-4 w-4" />
            Konu özetleri
          </Link>
        }
      />

      <SubjectCourseExplorer
        sections={sections}
        theme="violet"
        sectionMode="accordion"
        searchPlaceholder="Eser, yazar, dönem veya konu ara..."
        heading="Dönemleri keşfet"
        description="Dönemler kapalı ve düzenli bir listede. İlgilendiğin döneme dokununca o dönemin konuları açılır."
      />
    </div>
  );
}
