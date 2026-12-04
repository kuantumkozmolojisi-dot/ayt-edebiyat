import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight, BookOpenText, CheckCircle2, ClipboardList } from "lucide-react";
import { PageHeading } from "@/components/page-heading";
import { ReadingMode } from "@/components/reading-mode";
import { TopicExamNotes, TopicLessonContent } from "@/components/topic-lesson-content";
import { getPhysicsYksComplement, getPhysicsYksComplementsByExam, physicsYksSourceLinks, type PhysicsYksExam } from "@/lib/physics-yks-complements";

export function generateStaticParams() {
  return (["TYT","AYT"] as const).flatMap((exam) =>
    getPhysicsYksComplementsByExam(exam).map((lesson)=>({
      exam: exam.toLowerCase(),
      topic: lesson.slug
    }))
  );
}

export const dynamicParams = false;

const priorityLabel = {
  yüksek: "Geçmiş YKS sıklığı · Yüksek",
  orta: "Geçmiş YKS sıklığı · Orta",
  temel: "Temel destek"
} as const;

const priorityTone = {
  yüksek: "border-rose-200 bg-rose-50 text-rose-800 dark:border-rose-400/20 dark:bg-rose-400/10 dark:text-rose-200",
  orta: "border-amber-200 bg-amber-50 text-amber-800 dark:border-amber-400/20 dark:bg-amber-400/10 dark:text-amber-200",
  temel: "border-sky-200 bg-sky-50 text-sky-800 dark:border-sky-400/20 dark:bg-sky-400/10 dark:text-sky-200"
} as const;

export async function generateMetadata({params}:{params:{exam:string;topic:string}}) {
  const lesson=getPhysicsYksComplement(params.topic);
  return {
    title: lesson ? `${lesson.title} | ${lesson.exam} Fizik tamamlayıcı konu` : "Konu bulunamadı",
    description: lesson?.summary
  };
}

export default function PhysicsYksComplementPage({
  params,searchParams
}:{
  params:{exam:string;topic:string};
  searchParams:{tab?:string};
}) {
  const exam=params.exam.toUpperCase() as PhysicsYksExam;
  const lesson=getPhysicsYksComplement(params.topic);
  if(!lesson || (exam!=="TYT" && exam!=="AYT") || lesson.exam!==exam) notFound();

  const requestedTab=searchParams.tab??"ozet";
  const tab=["ozet","detay","sinav"].includes(requestedTab)?requestedTab:"ozet";
  const topics=getPhysicsYksComplementsByExam(exam);
  const index=topics.findIndex(item=>item.slug===lesson.slug);
  const previous=topics[index-1];
  const next=topics[index+1];

  return (
    <article className="mx-auto max-w-5xl space-y-6 pb-8">
      <Link href="/fizik#yks-tamamlayici" className="inline-flex min-h-10 items-center gap-2 text-sm font-bold text-amber-800 hover:text-amber-900 dark:text-amber-300">
        <ArrowLeft className="h-4 w-4"/> Fizik çalışma alanına dön
      </Link>

      <PageHeading
        eyebrow={`${lesson.exam} FİZİK · YKS TAMAMLAYICI KONU`}
        title={lesson.title}
        description="Güncel MEB sınıf haritasından ayrı düzenlenmiş, geçmiş YKS konu kapsamını tamamlayan ders notu."
        icon={<BookOpenText/>}
        meta={`Tamamlayıcı konu ${index+1} / ${topics.length}`}
      />

      <section className="rounded-3xl border border-amber-200/70 bg-gradient-to-br from-amber-50 via-white to-orange-50 p-5 dark:border-amber-400/15 dark:from-amber-950/25 dark:via-slate-900 dark:to-orange-950/20 sm:p-7">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <span className="text-[10px] font-black tracking-[.14em] text-amber-900 dark:text-amber-200">{lesson.exam} · YKS KAPSAM TAMAMLAYICI</span>
          <span className={`rounded-full border px-3 py-1.5 text-[10px] font-extrabold ${priorityTone[lesson.priority]}`}>{priorityLabel[lesson.priority]}</span>
        </div>
        <h2 className="mt-4 text-xl font-black tracking-tight">Konu özeti</h2>
        <p className="mt-2 text-sm leading-7 text-slate-700 dark:text-slate-200">{lesson.summary}</p>
        <p className="mt-4 text-xs leading-6 text-slate-600 dark:text-slate-300">{lesson.priorityReason}</p>
      </section>

      <nav aria-label="Tamamlayıcı konu bölümleri" className="grid grid-cols-3 gap-2 rounded-2xl border border-slate-200 bg-white p-2 shadow-sm dark:border-slate-700 dark:bg-slate-900">
        {[
          {id:"ozet",label:"Konu Özeti",caption:"Önce büyük resim"},
          {id:"detay",label:"Ayrıntılı Anlatım",caption:"Adım adım öğren"},
          {id:"sinav",label:"YKS Notları",caption:"Sınav odağı"}
        ].map((item)=>(
          <Link key={item.id} href={`/fizik/yks/${exam.toLowerCase()}/${lesson.slug}?tab=${item.id}`} aria-current={tab===item.id?"page":undefined}
            className={`rounded-xl px-2 py-3 text-center transition sm:px-4 ${tab===item.id?"bg-amber-700 text-white shadow-md shadow-amber-700/15":"text-slate-600 hover:bg-amber-50 dark:text-slate-300 dark:hover:bg-slate-800"}`}>
            <span className="block text-xs font-extrabold sm:text-sm">{item.label}</span>
            <span className={`mt-1 hidden text-[11px] sm:block ${tab===item.id?"text-amber-100":"text-slate-400"}`}>{item.caption}</span>
          </Link>
        ))}
      </nav>

      {tab==="ozet" && (
        <ReadingMode title={`${lesson.title} · Konu özeti`}>
          <section className="rounded-3xl border border-slate-200 bg-white p-5 shadow-sm dark:border-slate-800 dark:bg-slate-900 sm:p-7">
            <div className="flex items-center gap-2 text-xs font-black tracking-[.14em] text-amber-700 dark:text-amber-300">
              <CheckCircle2 className="h-4 w-4"/> ÖĞRENME HEDEFLERİ
            </div>
            <h2 className="mt-2 text-xl font-black tracking-tight">Bu konunun sonunda</h2>
            <div className="mt-4 grid gap-2 sm:grid-cols-2">
              {lesson.objectives.map(objective=>(
                <div key={objective} className="flex items-start gap-2 rounded-xl border border-amber-100 bg-amber-50/70 p-3 text-xs leading-5 text-slate-700 dark:border-amber-400/10 dark:bg-amber-400/5 dark:text-slate-200">
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-amber-700 dark:text-amber-300"/>
                  <span>{objective}</span>
                </div>
              ))}
            </div>
            <div className="mt-5 flex flex-wrap gap-3">
              <Link href={`/fizik/yks/${exam.toLowerCase()}/${lesson.slug}?tab=detay`} className="inline-flex min-h-11 items-center gap-2 rounded-xl bg-amber-700 px-4 py-2.5 text-sm font-bold text-white hover:bg-amber-800">
                Ayrıntılı anlatıma geç <ArrowRight className="h-4 w-4"/>
              </Link>
              <Link href={`/fizik/yks/${exam.toLowerCase()}/${lesson.slug}?tab=sinav`} className="inline-flex min-h-11 items-center gap-2 rounded-xl border px-4 py-2.5 text-sm font-bold hover:bg-muted">
                YKS notlarını gör <ClipboardList className="h-4 w-4"/>
              </Link>
            </div>
          </section>
        </ReadingMode>
      )}

      {tab==="detay" && (
        <ReadingMode title={`${lesson.title} · Ayrıntılı konu anlatımı`}>
          <section className="space-y-4">
            <div>
              <p className="text-xs font-black tracking-[.16em] text-amber-700 dark:text-amber-300">DERS NOTU</p>
              <h2 className="mt-1 text-xl font-black tracking-tight">Konuyu adım adım öğren</h2>
              <p className="mt-1 text-xs leading-5 text-muted-foreground">Temel fikirleri, bağıntıları ve sık karıştırılan ayrımları sırayla çalış.</p>
            </div>
            <TopicLessonContent content={lesson.detail}/>
          </section>
        </ReadingMode>
      )}

      {tab==="sinav" && (
        <ReadingMode title={`${lesson.title} · YKS notları`}>
          <section className="space-y-4">
            <div>
              <p className="text-xs font-black tracking-[.16em] text-amber-700 dark:text-amber-300">SINAV ODAĞI</p>
              <h2 className="mt-1 text-xl font-black tracking-tight">YKS’de dikkat etmen gerekenler</h2>
            </div>
            <TopicExamNotes content={lesson.exam_note}/>
          </section>
        </ReadingMode>
      )}

      <section className="rounded-2xl border border-slate-200 bg-slate-50 p-4 text-xs leading-6 text-slate-600 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-300">
        <p className="font-bold">Kapsam ve kaynak notu</p>
        <p className="mt-1">Bu sayfa güncel MEB sınıf haritasından ayrı bir YKS tamamlayıcı başlıktır. Geçmiş soru dağılımları çalışma önceliğine yardımcı olur; ÖSYM'nin resmî konu bazlı olasılık açıklaması değildir.</p>
        <div className="mt-3 flex flex-wrap gap-4">
          <a href={lesson.sourceUrl} target="_blank" rel="noreferrer" className="font-bold text-amber-800 underline underline-offset-4 dark:text-amber-300">Geçmiş YKS konu dağılımı çizelgesi</a>
          <a href={physicsYksSourceLinks.independentAytDistribution} target="_blank" rel="noreferrer" className="font-bold text-amber-800 underline underline-offset-4 dark:text-amber-300">2018–2026 bağımsız AYT analizi</a>
          {exam==="AYT" && <a href={physicsYksSourceLinks.officialOgmAytBook} target="_blank" rel="noreferrer" className="font-bold text-amber-800 underline underline-offset-4 dark:text-amber-300">OGM AYT Fizik kaynağı</a>}
          <a href={physicsYksSourceLinks.officialOsym2026} target="_blank" rel="noreferrer" className="font-bold text-amber-800 underline underline-offset-4 dark:text-amber-300">ÖSYM 2026 resmî soru kitapçıkları</a>
        </div>
      </section>

      <nav aria-label="Tamamlayıcı konular arasında gezin" className="grid gap-3 sm:grid-cols-2">
        {previous ? (
          <Link href={`/fizik/yks/${exam.toLowerCase()}/${previous.slug}`} className="flex min-h-16 items-center gap-3 rounded-2xl border bg-white p-4 text-sm font-bold dark:border-slate-800 dark:bg-slate-900">
            <ArrowLeft className="h-4 w-4 shrink-0 text-amber-700 dark:text-amber-300"/>
            <span className="min-w-0"><span className="block text-[10px] font-semibold text-muted-foreground">ÖNCEKİ KONU</span><span className="block truncate">{previous.title}</span></span>
          </Link>
        ) : <div/>}
        {next ? (
          <Link href={`/fizik/yks/${exam.toLowerCase()}/${next.slug}`} className="flex min-h-16 items-center justify-end gap-3 rounded-2xl border bg-white p-4 text-right text-sm font-bold dark:border-slate-800 dark:bg-slate-900">
            <span className="min-w-0"><span className="block text-[10px] font-semibold text-muted-foreground">SONRAKİ KONU</span><span className="block truncate">{next.title}</span></span>
            <ArrowRight className="h-4 w-4 shrink-0 text-amber-700 dark:text-amber-300"/>
          </Link>
        ) : <div/>}
      </nav>
    </article>
  );
}
