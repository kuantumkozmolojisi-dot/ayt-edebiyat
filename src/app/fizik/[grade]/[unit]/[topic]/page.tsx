import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight, BookOpenText, CheckCircle2, ClipboardList, GraduationCap } from "lucide-react";
import { PageHeading } from "@/components/page-heading";
import { ReadingMode } from "@/components/reading-mode";
import { TopicExamNotes, TopicLessonContent } from "@/components/topic-lesson-content";
import { getPhysicsLesson } from "@/lib/physics-lessons";
import { physicsGrades } from "@/lib/subjects/physics";

export function generateStaticParams() {
  return physicsGrades.flatMap((grade) =>
    grade.units.flatMap((unit) =>
      unit.topics.map((topic) => ({
        grade: grade.id,
        unit: unit.slug,
        topic: topic.slug
      }))
    )
  );
}

export const dynamicParams = false;

export async function generateMetadata({ params }: { params: { grade: string; unit: string; topic: string } }) {
  const grade = physicsGrades.find((item) => item.id === params.grade);
  const unit = grade?.units.find((item) => item.slug === params.unit);
  const topic = unit?.topics.find((item) => item.slug === params.topic);
  const lesson = topic ? getPhysicsLesson(topic.slug) : null;
  return {
    title: topic ? `${topic.title} | ${grade?.title} | Fizik` : "Konu bulunamadı",
    description: lesson ? lesson.summary : topic ? `${topic.title} fizik konu anlatımı hazırlanıyor.` : undefined
  };
}

const priorityLabel = {
  yüksek: "Çalışma odağı · Yüksek",
  orta: "Çalışma odağı · Orta",
  temel: "Temel destek"
} as const;

const priorityTone = {
  yüksek: "border-rose-200 bg-rose-50 text-rose-800 dark:border-rose-400/20 dark:bg-rose-400/10 dark:text-rose-200",
  orta: "border-amber-200 bg-amber-50 text-amber-800 dark:border-amber-400/20 dark:bg-amber-400/10 dark:text-amber-200",
  temel: "border-sky-200 bg-sky-50 text-sky-800 dark:border-sky-400/20 dark:bg-sky-400/10 dark:text-sky-200"
} as const;

export default function PhysicsTopicPage({
  params,
  searchParams
}: {
  params: { grade: string; unit: string; topic: string };
  searchParams: { tab?: string };
}) {
  const gradeIndex = physicsGrades.findIndex((item) => item.id === params.grade);
  const grade = physicsGrades[gradeIndex];
  const unitIndex = grade?.units.findIndex((item) => item.slug === params.unit) ?? -1;
  const unit = grade?.units[unitIndex];
  const topicIndex = unit?.topics.findIndex((item) => item.slug === params.topic) ?? -1;
  const topic = unit?.topics[topicIndex];
  if (!grade || !unit || !topic || unitIndex < 0 || topicIndex < 0) notFound();

  const lesson = getPhysicsLesson(topic.slug);
  const isLegacyYksPath = grade.id.startsWith("yks-2027");
  const requestedTab = searchParams.tab ?? "ozet";
  const tab = ["ozet", "detay", "sinav"].includes(requestedTab) ? requestedTab : "ozet";

  const allTopics = grade.units.flatMap((unitItem) =>
    unitItem.topics.map((topicItem) => ({
      ...topicItem,
      grade,
      unit: unitItem
    }))
  );
  const currentIndex = allTopics.findIndex((item) =>
    item.grade.id === grade.id && item.unit.slug === unit.slug && item.slug === topic.slug
  );
  const previous = allTopics[currentIndex - 1];
  const next = allTopics[currentIndex + 1];

  return (
    <article className="mx-auto max-w-5xl space-y-6 pb-8">
      <Link href="/fizik" replace className="inline-flex min-h-10 items-center gap-2 text-sm font-bold text-sky-700 hover:text-sky-800 dark:text-sky-300">
        <ArrowLeft className="h-4 w-4" /> Fizik çalışma alanına dön
      </Link>

      <PageHeading
        eyebrow={`${grade.exam} FİZİK · ${grade.levelLabel ?? `${grade.id}. SINIF`} · ÜNİTE ${unitIndex + 1}`}
        title={topic.title}
        description={unit.title}
        icon={<BookOpenText />}
        meta={`Konu ${topicIndex + 1} / ${unit.topics.length}`}
      />

      {lesson ? (
        <>
          <section className="relative overflow-hidden rounded-3xl border border-sky-200/70 bg-gradient-to-br from-sky-50 via-white to-indigo-50 p-5 dark:border-sky-400/15 dark:from-sky-950/30 dark:via-slate-900 dark:to-indigo-950/20 sm:p-7">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div className="flex items-center gap-2 text-[10px] font-black tracking-[.14em] text-sky-800 dark:text-sky-200">
                <GraduationCap className="h-4 w-4" /> {grade.exam} · {grade.title}
              </div>
              <span className={`rounded-full border px-3 py-1.5 text-[10px] font-extrabold ${priorityTone[lesson.priority]}`}>
                {priorityLabel[lesson.priority]}
              </span>
            </div>
            <ReadingMode title={topic.title + " · Konu özeti"}>
              <h2 className="mt-4 text-xl font-black tracking-tight">Konu özeti</h2>
              <p className="mt-2 text-sm leading-7 text-slate-700 dark:text-slate-200">{lesson.summary}</p>
              <p className="mt-4 text-xs leading-6 text-slate-600 dark:text-slate-300">{lesson.priorityReason}</p>
            </ReadingMode>
          </section>

          <nav aria-label="Fizik konu çalışma bölümleri" className="grid grid-cols-3 gap-2 rounded-2xl border border-slate-200 bg-white p-2 shadow-sm dark:border-slate-700 dark:bg-slate-900">
            {[
              { id: "ozet", label: "Konu Özeti", caption: "Önce büyük resim" },
              { id: "detay", label: "Ayrıntılı Anlatım", caption: "Adım adım öğren" },
              { id: "sinav", label: "Sınav Notları", caption: "Sınav odağı" }
            ].map((item) => (
              <Link
                key={item.id}
                href={`/fizik/${grade.id}/${unit.slug}/${topic.slug}?tab=${item.id}`}
                aria-current={tab === item.id ? "page" : undefined}
                className={`rounded-xl px-2 py-3 text-center transition sm:px-4 ${tab === item.id ? "bg-sky-700 text-white shadow-md shadow-sky-700/15" : "text-slate-600 hover:bg-sky-50 dark:text-slate-300 dark:hover:bg-slate-800"}`}
              >
                <span className="block text-xs font-extrabold sm:text-sm">{item.label}</span>
                <span className={`mt-1 hidden text-[11px] sm:block ${tab === item.id ? "text-sky-100" : "text-slate-400"}`}>{item.caption}</span>
              </Link>
            ))}
          </nav>

          {tab === "ozet" && (
            <ReadingMode title={`${topic.title} · Konu özeti`}>
              <section className="rounded-3xl border border-slate-200 bg-white p-5 shadow-sm dark:border-slate-800 dark:bg-slate-900 sm:p-7">
                <div className="flex items-center gap-2 text-xs font-black tracking-[.14em] text-sky-700 dark:text-sky-300">
                  <CheckCircle2 className="h-4 w-4" /> ÖĞRENME HEDEFLERİ
                </div>
                <h2 className="mt-2 text-xl font-black tracking-tight">Bu konunun sonunda</h2>
                <div className="mt-4 grid gap-2 sm:grid-cols-2">
                  {lesson.objectives.map((objective) => (
                    <div key={objective} className="flex items-start gap-2 rounded-xl border border-sky-100 bg-sky-50/70 p-3 text-xs leading-5 text-slate-700 dark:border-sky-400/10 dark:bg-sky-400/5 dark:text-slate-200">
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-sky-700 dark:text-sky-300" />
                      <span>{objective}</span>
                    </div>
                  ))}
                </div>
                <div className="mt-5 flex flex-wrap gap-3">
                  <Link href={`/fizik/${grade.id}/${unit.slug}/${topic.slug}?tab=detay`} className="inline-flex min-h-11 items-center gap-2 rounded-xl bg-sky-700 px-4 py-2.5 text-sm font-bold text-white hover:bg-sky-800">
                    Ayrıntılı anlatıma geç <ArrowRight className="h-4 w-4" />
                  </Link>
                  <Link href={`/fizik/${grade.id}/${unit.slug}/${topic.slug}?tab=sinav`} className="inline-flex min-h-11 items-center gap-2 rounded-xl border px-4 py-2.5 text-sm font-bold hover:bg-muted">
                    YKS notlarını gör <ClipboardList className="h-4 w-4" />
                  </Link>
                </div>
              </section>
            </ReadingMode>
          )}

          {tab === "detay" && (
            <ReadingMode title={`${topic.title} · Ayrıntılı konu anlatımı`}>
              <section className="space-y-4">
                <div>
                  <p className="text-xs font-black tracking-[.16em] text-sky-700 dark:text-sky-300">DERS NOTU</p>
                  <h2 className="mt-1 text-xl font-black tracking-tight">Konuyu adım adım öğren</h2>
                  <p className="mt-1 text-xs leading-5 text-muted-foreground">Temel fikirleri, bağıntıları ve sınavda karıştırılabilecek ayrımları sırayla çalış.</p>
                </div>
                <TopicLessonContent content={lesson.detail} />
              </section>
            </ReadingMode>
          )}

          {tab === "sinav" && (
            <ReadingMode title={`${topic.title} · YKS notları`}>
              <section className="space-y-4">
                <div>
                  <p className="text-xs font-black tracking-[.16em] text-amber-700 dark:text-amber-300">SINAV ODAĞI</p>
                  <h2 className="mt-1 text-xl font-black tracking-tight">{isLegacyYksPath ? "YKS’de dikkat etmen gerekenler" : "Konu ve sınav notları"}</h2>
                </div>
                <TopicExamNotes content={lesson.exam_note} />
              </section>
            </ReadingMode>
          )}

          <section className="rounded-2xl border border-slate-200 bg-slate-50 p-4 text-xs leading-6 text-slate-600 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-300">
            <p className="font-bold">Kaynak ve öncelik notu</p>
            <p className="mt-1">{isLegacyYksPath ? "Bu çalışma yolu 2027 YKS için son yayımlanan MEB/TTKB 2026 sınav kazanım belgesindeki 2018 fizik programını esas alır. 2027 yılına özel belge yayımlanırsa kapsam yeniden kontrol edilerek güncellenecektir." : "Bu sınıf yolu Türkiye Yüzyılı Maarif Modeli fizik programına dayanır. MEB, TYMM ile uyumlu ilk YKS’nin 2028’de yapılacağını açıklamıştır. Bu sayfadaki öncelik etiketleri çalışma planı içindir; resmî soru olasılığı veya garanti değildir."} Çalışma önceliği; MEB kazanımları, konu ön koşulları ve geçmiş soru sınıflandırmalarından yararlanır. Sınıflandırmalar değişebilir; ÖSYM resmî konu bazlı olasılık yayımlamaz.</p>
            <div className="mt-3 flex flex-wrap gap-4">
              <a href={unit.sourceUrl} target="_blank" rel="noreferrer" className="font-bold text-sky-700 underline underline-offset-4 dark:text-sky-300">{isLegacyYksPath ? "MEB/TTKB ünite kazanımları" : "MEB ünite programı"}</a>
              <a href={grade.sourceUrl} target="_blank" rel="noreferrer" className="font-bold text-sky-700 underline underline-offset-4 dark:text-sky-300">{isLegacyYksPath ? "MEB 2026 YKS kazanım belgesi" : "MEB TYMM ders programı"}</a>
              {grade.exam === "AYT" && <a href="https://ogmmateryal.eba.gov.tr/panel/upload/etkilesimli/kitap/3adim/ayt/fizik/fizik.pdf" target="_blank" rel="noreferrer" className="font-bold text-sky-700 underline underline-offset-4 dark:text-sky-300">OGM AYT Fizik çalışma kaynağı</a>}
              {grade.exam === "AYT" && <a href="https://muhtesemfizik.com/ayt-fizik/soru-dagilimi/" target="_blank" rel="noreferrer" className="font-bold text-sky-700 underline underline-offset-4 dark:text-sky-300">2018–2025 bağımsız AYT dağılım analizi</a>}
              {grade.exam === "AYT" && <a href="https://www.osym.gov.tr/2026yks-tyt-ayt-ve-ydt-temel-soru-kitapciklari-ve-cevap-anahtarlari" target="_blank" rel="noreferrer" className="font-bold text-sky-700 underline underline-offset-4 dark:text-sky-300">ÖSYM 2026 resmî soru kitapçıkları</a>}
            </div>
          </section>
        </>
      ) : (
        <section className="rounded-3xl border border-amber-200 bg-amber-50 p-5 dark:border-amber-400/15 dark:bg-amber-400/5">
          <h2 className="text-lg font-black">Bu konunun içeriği hazırlanıyor.</h2>
          <p className="mt-2 text-sm leading-6 text-muted-foreground">Bu başlık için kaynak kontrolü tamamlandığında özet ve konu anlatımı eklenecek.</p>
        </section>
      )}

      <nav aria-label="Fizik konuları arasında gezin" className="grid gap-3 sm:grid-cols-2">
        {previous ? (
          <Link href={`/fizik/${previous.grade.id}/${previous.unit.slug}/${previous.slug}`} className="flex min-h-16 items-center gap-3 rounded-2xl border bg-white p-4 text-sm font-bold transition hover:border-sky-300 dark:border-slate-800 dark:bg-slate-900">
            <ArrowLeft className="h-4 w-4 shrink-0 text-sky-700 dark:text-sky-300" />
            <span className="min-w-0"><span className="block text-[10px] font-semibold text-muted-foreground">ÖNCEKİ KONU</span><span className="block truncate">{previous.title}</span></span>
          </Link>
        ) : <div />}
        {next ? (
          <Link href={`/fizik/${next.grade.id}/${next.unit.slug}/${next.slug}`} className="flex min-h-16 items-center justify-end gap-3 rounded-2xl border bg-white p-4 text-right text-sm font-bold transition hover:border-sky-300 dark:border-slate-800 dark:bg-slate-900">
            <span className="min-w-0"><span className="block text-[10px] font-semibold text-muted-foreground">SONRAKİ KONU</span><span className="block truncate">{next.title}</span></span>
            <ArrowRight className="h-4 w-4 shrink-0 text-sky-700 dark:text-sky-300" />
          </Link>
        ) : <div />}
      </nav>
    </article>
  );
}
