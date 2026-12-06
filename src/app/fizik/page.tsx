import Link from "next/link";
import { ArrowRight, Atom, FlaskConical } from "lucide-react";
import { PageHeading } from "@/components/page-heading";
import { SubjectCourseExplorer, type SubjectCatalogSection } from "@/components/subject-course-explorer";
import { physicsGrades } from "@/lib/subjects/physics";
import { physicsLessonCount } from "@/lib/physics-lessons";
import { PHYSICS_EXAM_PREVIEW_20 } from "@/lib/physics-assessment-20";
import { isAssessmentQuestionBankPublished } from "@/lib/assessment-question";

export const metadata = {
  title: "Fizik Öğrenme Alanı",
  description: "2027 YKS için 2018 MEB programı ve 2028+ için Türkiye Yüzyılı Maarif Modeli fizik anlatımları."
};

const canShowPhysicsExam = isAssessmentQuestionBankPublished(PHYSICS_EXAM_PREVIEW_20);

const displayedGrades = [
  ...physicsGrades.filter((grade) => grade.id.startsWith("yks-2027")),
  ...physicsGrades.filter((grade) => !grade.id.startsWith("yks-2027"))
];

export default function PhysicsHomePage() {
  const sections: SubjectCatalogSection[] = displayedGrades.map((grade) => ({
    id: grade.id,
    title: grade.title,
    eyebrow: grade.exam + " · " + (grade.levelLabel ?? grade.id.toUpperCase()),
    description: grade.description,
    meta: grade.units.length + " ünite · " + grade.units.reduce((sum, unit) => sum + unit.topics.length, 0) + " konu",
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
    <div className="mx-auto max-w-6xl space-y-6 pb-8">
      <PageHeading
        eyebrow="FEN BİLİMLERİ · TYT + AYT"
        title="Fizik Öğrenme Alanı"
        description="2027 YKS için son yayımlanan MEB sınav kazanımlarına dayalı TYT–AYT çalışma yollarını ve 2028+ için TYMM sınıf anlatımlarını birlikte keşfet."
        icon={<Atom />}
        meta={"6 çalışma yolu · " + physicsLessonCount + " konu anlatımı"}
      />

      <section className="relative overflow-hidden rounded-3xl border border-sky-200/80 bg-gradient-to-br from-[#082c48] via-[#123e70] to-[#264c9a] p-5 text-white shadow-lg shadow-sky-950/10 sm:p-7">
        <div aria-hidden="true" className="pointer-events-none absolute -right-10 -top-14 h-52 w-52 rounded-full border border-white/15 shadow-[0_0_0_18px_rgba(255,255,255,.035),0_0_0_38px_rgba(255,255,255,.025)]" />
        <div className="relative max-w-2xl">
          <span className="inline-flex items-center gap-2 rounded-full border border-sky-100/20 bg-white/10 px-3 py-1 text-[10px] font-black tracking-[.14em] text-sky-100">
            <Atom className="h-3.5 w-3.5" /> NETROTA · FİZİK
          </span>
          <h2 className="mt-4 text-2xl font-black tracking-tight sm:text-3xl">Aradığın fizik konusunu kolayca bul.</h2>
          <p className="mt-2 max-w-xl text-sm leading-6 text-sky-50/90">
            2027 TYT–AYT çalışma yolları ile 2028+ TYMM sınıf programları ayrı filtrelenir. Üniteyi aç, konu adına dokun ve özet, ayrıntılı anlatım veya sınav notlarına geç.
          </p>
          <div className="mt-5 flex flex-wrap gap-2 text-xs font-semibold text-sky-50">
            <span className="rounded-lg border border-white/15 bg-white/10 px-3 py-2">2027 YKS · 2018 MEB programı</span>
            <span className="rounded-lg border border-white/15 bg-white/10 px-3 py-2">2028+ · TYMM</span>
            <span className="rounded-lg border border-white/15 bg-white/10 px-3 py-2">Ünite ve konu filtresi</span>
          </div>
        </div>
      </section>

      <section className="flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-sky-200 bg-gradient-to-r from-sky-50 to-indigo-50 p-4 dark:border-sky-400/20 dark:from-sky-400/5 dark:to-indigo-400/5">
        <div className="flex min-w-0 items-center gap-3">
          <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-white text-sky-800 shadow-sm dark:bg-slate-900 dark:text-sky-200"><FlaskConical className="h-5 w-5" /></span>
          <div><h2 className="text-sm font-extrabold">İnteraktif Fizik Laboratuvarı</h2><p className="mt-1 text-xs text-slate-600 dark:text-slate-300">25 fizik deneyini; döndürülebilir 3B düzenekler, etkileşimli parametreler, canlı grafikler, ölçümler ve keşif görevleriyle incele.</p></div>
        </div>
        <Link href="/fizik/simulasyon" className="inline-flex min-h-10 items-center gap-2 rounded-xl bg-sky-800 px-4 text-xs font-extrabold text-white transition hover:bg-sky-900">Fizik simülasyonlarını aç <ArrowRight className="h-3.5 w-3.5" /></Link>
      </section>

      {canShowPhysicsExam && <section className="flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-sky-200 bg-sky-50/70 p-4 dark:border-sky-400/15 dark:bg-sky-400/5">
        <div><h2 className="text-sm font-extrabold">Bilgini denemeyle ölç</h2><p className="mt-1 text-xs text-slate-600 dark:text-slate-300">AYT Fizik için 20 özgün, açıklamalı soru.</p></div>
        <Link href="/fizik/testler" className="inline-flex min-h-10 items-center gap-2 rounded-xl bg-sky-800 px-4 text-xs font-extrabold text-white hover:bg-sky-900">Fizik testleri <ArrowRight className="h-3.5 w-3.5" /></Link>
      </section>}

      <SubjectCourseExplorer
        sections={sections}
        theme="sky"
        searchPlaceholder="Fizik konusu, ünite veya sınıf ara..."
        heading="Çalışma yolunu seç, konunu bul"
        description="2027 TYT–AYT yolunu veya sınıf düzeyini seç. Konuyu arayabilir, ünite filtresiyle listeyi daraltabilir ve resmî MEB kaynaklarına ulaşabilirsin."
      />

      <section className="rounded-2xl border border-sky-200/70 bg-sky-50/70 p-4 text-xs leading-6 text-sky-950 dark:border-sky-400/15 dark:bg-sky-400/5 dark:text-sky-100">
        <p className="font-extrabold">YKS öncelik etiketleri nasıl okunmalı?</p>
        <p className="mt-1">Yüksek, orta ve temel destek etiketleri çalışma planı oluşturmaya yardımcı olur. AYT’de geçmiş soru konu dağılımları ve MEB kazanımları dikkate alınır; bunlar ÖSYM’nin resmî tahmini, kesin çıkma olasılığı veya garanti değildir. Temel destek konuları da diğer başlıkları anlamak için önemlidir.</p>
      </section>

      <p className="text-center text-[10px] leading-5 text-muted-foreground">2027 YKS yolları, son yayımlanan MEB/TTKB 2026 sınav kazanım belgesindeki 2018 programını esas alır. MEB, yeni TYMM programına göre ilk YKS’nin 2028’de yapılacağını açıklamıştır. 2027’ye özel yeni kazanım belgesi yayımlanırsa bu yol güncellenecektir. <a href="https://www.meb.gov.tr/yks-ve-lgsde-yeni-mufredata-uyumlu-soru-modeli-2028de-hayata-gececek/haber/39265/tr" target="_blank" rel="noreferrer" className="font-bold underline">MEB açıklaması</a>.</p>
    </div>
  );
}
