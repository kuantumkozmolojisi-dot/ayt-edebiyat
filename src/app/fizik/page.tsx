import Link from "next/link";
import { ArrowRight, ClipboardList, FlaskConical } from "lucide-react";
import { PageHeading } from "@/components/page-heading";
import { SubjectCourseExplorer, type SubjectCatalogSection } from "@/components/subject-course-explorer";
import { physicsGrades } from "@/lib/subjects/physics";
import { physicsLessonCount } from "@/lib/physics-lessons";
import { PHYSICS_EXAM_PREVIEW_20 } from "@/lib/physics-assessment-20";
import { isAssessmentQuestionBankPublished } from "@/lib/assessment-question";

export const metadata = {
  title: "Fizik Öğrenme Alanı",
  description: "2027 YKS ve 9–12. sınıf fizik konularını sade bir katalogda keşfet."
};

const canShowPhysicsExam = isAssessmentQuestionBankPublished(PHYSICS_EXAM_PREVIEW_20);

const displayedGrades = [
  ...physicsGrades.filter((grade) => grade.id.startsWith("yks-2027")),
  ...physicsGrades.filter((grade) => !grade.id.startsWith("yks-2027"))
];

const shortLabels: Record<string, string> = {
  "yks-2027-tyt": "2027 TYT",
  "yks-2027-ayt": "2027 AYT",
  "9": "9. Sınıf",
  "10": "10. Sınıf",
  "11": "11. Sınıf",
  "12": "12. Sınıf"
};

export default function PhysicsHomePage() {
  const sections: SubjectCatalogSection[] = displayedGrades.map((grade) => ({
    id: grade.id,
    title: grade.title,
    shortLabel: shortLabels[grade.id] ?? grade.title,
    eyebrow: grade.levelLabel ?? grade.exam,
    description: grade.description,
    meta: grade.units.length + " ünite · " + grade.units.reduce(
      (sum, unit) => sum + unit.topics.length,
      0
    ) + " konu",
    sourceUrl: grade.sourceUrl,
    sourceLabel: grade.id.startsWith("yks-2027") ? "MEB 2026 YKS kazanım belgesi" : "MEB TYMM programı",
    units: grade.units.map((unit) => ({
      id: unit.slug,
      title: unit.title,
      sourceUrl: unit.sourceUrl,
      topics: unit.topics.map((topic) => ({
        id: topic.slug,
        title: topic.title,
        href: "/fizik/" + grade.id + "/" + unit.slug + "/" + topic.slug
      }))
    }))
  }));

  return (
    <div className="mx-auto max-w-5xl space-y-5 pb-8">
      <PageHeading
        eyebrow="FEN BİLİMLERİ · TYT + AYT"
        title="Fizik"
        description="Önce çalışma yolunu seç. Ardından üniteyi açıp çalışmak istediğin konuya geç."
        icon={<FlaskConical />}
        meta={displayedGrades.length + " çalışma yolu · " + physicsLessonCount + " konu anlatımı"}
      />

      <section className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-slate-200 bg-white p-3 shadow-sm dark:border-slate-800 dark:bg-slate-900 sm:p-4">
        <div className="flex min-w-0 items-center gap-3">
          <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-sky-50 text-sky-700 dark:bg-sky-400/10 dark:text-sky-200">
            <FlaskConical className="h-5 w-5" />
          </span>
          <div className="min-w-0">
            <h2 className="text-sm font-extrabold text-slate-900 dark:text-white">İnteraktif Fizik Laboratuvarı</h2>
            <p className="mt-0.5 text-xs leading-5 text-slate-500 dark:text-slate-400">
              25 deney, etkileşimli düzenekler ve canlı grafikler
            </p>
          </div>
        </div>
        <div className="flex flex-wrap gap-2">
          <Link
            href="/fizik/simulasyon"
            className="inline-flex min-h-10 items-center gap-2 rounded-xl bg-sky-700 px-3.5 text-xs font-bold text-white transition hover:bg-sky-800"
          >
            Laboratuvarı aç <ArrowRight className="h-3.5 w-3.5" />
          </Link>
          {canShowPhysicsExam ? (
            <Link
              href="/fizik/testler"
              className="inline-flex min-h-10 items-center gap-2 rounded-xl border border-slate-200 px-3.5 text-xs font-bold text-slate-700 transition hover:bg-slate-50 dark:border-slate-700 dark:text-slate-200 dark:hover:bg-slate-800"
            >
              <ClipboardList className="h-3.5 w-3.5" />
              Testler
            </Link>
          ) : null}
        </div>
      </section>

      <SubjectCourseExplorer
        sections={sections}
        theme="sky"
        sectionMode="tabs"
        initialSection="yks-2027-tyt"
        searchPlaceholder="Konu veya ünite adı yaz..."
        heading="Fizik konularını keşfet"
        description="TYT, AYT veya sınıf düzeyini seç. Arama, altı çalışma yolunun tamamındaki konu ve ünite adlarını tarar."
      />

      <details className="rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-xs leading-6 text-slate-600 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-300">
        <summary className="cursor-pointer font-bold text-slate-700 dark:text-slate-200">
          2027 YKS kapsamı ve çalışma öncelikleri hakkında
        </summary>
        <p className="mt-2">
          2027 YKS yolları, son yayımlanan MEB/TTKB 2026 sınav kazanım belgesindeki 2018 programını esas alır. MEB, yeni TYMM programına göre ilk YKS’nin 2028’de yapılacağını açıklamıştır. Yüksek, orta ve temel destek ifadeleri çalışma planı içindir; ÖSYM’nin resmî tahmini, kesin çıkma olasılığı veya garanti değildir.{" "}
          <a
            href="https://www.meb.gov.tr/yks-ve-lgsde-yeni-mufredata-uyumlu-soru-modeli-2028de-hayata-gececek/haber/39265/tr"
            target="_blank"
            rel="noreferrer"
            className="font-bold underline underline-offset-4"
          >
            MEB açıklamasını incele
          </a>
          .
        </p>
      </details>
    </div>
  );
}
