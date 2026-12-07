import Link from "next/link";
import { ArrowRight, Dna, ExternalLink } from "lucide-react";
import { PageHeading } from "@/components/page-heading";
import { SubjectCourseExplorer, type SubjectCatalogSection } from "@/components/subject-course-explorer";
import { tytBiologyUnits, tytBiologyTopicCount } from "@/lib/subjects/tyt-biyoloji";

export const metadata = {
  title: "TYT Biyoloji Çalışma Merkezi",
  description: "TYT Biyoloji konularını ünite ünite keşfet, ara ve kaynak temelli derslere geç."
};

const topicQuizSlugs: Record<string, string> = {
  "biyoloji-ve-canlilarin-ortak-ozellikleri": "tyt-biyoloji-yasam-bilimi-test-1",
  "inorganik-bilesikler": "tyt-biyoloji-inorganik-bilesikler-test-1",
  "organik-bilesikler": "tyt-biyoloji-organik-bilesikler-test-1",
  "enzimler-vitaminler-hormonlar": "tyt-biyoloji-enzimler-vitaminler-hormonlar-test-1",
  "nukleik-asitler-atp": "tyt-biyoloji-nukleik-asitler-atp-test-1"
};

export default function TytBiologyPage() {
  const sections: SubjectCatalogSection[] = [{
    id: "tyt-biyoloji",
    title: "TYT Biyoloji",
    eyebrow: "TYT · FEN BİLİMLERİ",
    description: "Önce üniteyi seç, ardından konu anlatımına veya hazır testlere geç.",
    meta: tytBiologyUnits.length + " ünite",
    units: tytBiologyUnits.map((unit, index) => ({
      id: unit.slug,
      title: unit.title,
      topics: unit.topics.map((topic) => ({
        id: topic.slug,
        title: topic.title,
        href: "/tyt-biyoloji/" + unit.slug + "/" + topic.slug,
        status: index === 0 ? "Anlatım hazır" : "İçerik hazırlanıyor",
        practiceHref: topicQuizSlugs[topic.slug]
          ? "/tyt-biyoloji/testler/" + topicQuizSlugs[topic.slug]
          : undefined,
        practiceLabel: "Testi çöz"
      }))
    }))
  }];

  return (
    <div className="mx-auto max-w-5xl space-y-5 pb-8">
      <PageHeading
        eyebrow="TYT · FEN BİLİMLERİ"
        title="TYT Biyoloji"
        description="Üniteleri sırayla takip et veya aradığın konuyu doğrudan bul. Hazır anlatımlar ve testler listede açıkça gösterilir."
        icon={<Dna />}
        meta={tytBiologyUnits.length + " ünite · " + tytBiologyTopicCount + " konu"}
      />

      <SubjectCourseExplorer
        sections={sections}
        theme="emerald"
        sectionMode="tabs"
        initialSection="tyt-biyoloji"
        searchPlaceholder="Biyoloji konusu veya ünite ara..."
        heading="Üniteleri keşfet"
        description="Bir üniteyi açınca o ünitenin konu listesi görünür. Hazır içerik ve test bağlantıları konu satırında yer alır."
      />

      <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-xs dark:border-slate-800 dark:bg-slate-900">
        <p className="leading-5 text-slate-600 dark:text-slate-300">
          Konu haritası OGM Materyal’in TYT Biyoloji içindekilerine göre düzenlenmiştir.
        </p>
        <Link
          href="https://ogmmateryal.eba.gov.tr/panel/upload/etkilesimli/kitap/konu-pekistirme/tyt/biyoloji/files/basic-html/page6.html"
          target="_blank"
          rel="noreferrer"
          className="inline-flex shrink-0 items-center gap-1.5 font-bold text-emerald-700 underline underline-offset-4 dark:text-emerald-300"
        >
          OGM kaynağı <ExternalLink className="h-3 w-3" />
        </Link>
      </div>
    </div>
  );
}
