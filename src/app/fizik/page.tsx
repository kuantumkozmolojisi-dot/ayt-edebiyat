import Link from "next/link";
import { ArrowRight, Atom, BookOpenText, Info } from "lucide-react";
import { PageHeading } from "@/components/page-heading";
import { physicsGrades } from "@/lib/subjects/physics";
import { getPhysicsLesson } from "@/lib/physics-lessons";

export const metadata = {
  title: "Fizik Öğrenme Alanı | NetRota",
  description: "MEB 2027 YKS fizik kazanımlarına göre TYT ve AYT konu haritası, anlaşılır özetler, ayrıntılı anlatım ve tam ekran okuma."
};

const examPaths = physicsGrades.filter((grade) => grade.id === "yks-2027-tyt" || grade.id === "yks-2027-ayt");
const classPaths = physicsGrades.filter((grade) => ["9", "10", "11", "12"].includes(grade.id));
const pathTone: Record<string, string> = {
  "yks-2027-tyt": "border-cyan-200 bg-cyan-50 text-cyan-950 dark:border-cyan-400/20 dark:bg-cyan-400/5 dark:text-cyan-100",
  "yks-2027-ayt": "border-indigo-200 bg-indigo-50 text-indigo-950 dark:border-indigo-400/20 dark:bg-indigo-400/5 dark:text-indigo-100"
};

function topicHref(gradeId: string, unitSlug: string, topicSlug: string) {
  return `/fizik/${gradeId}/${unitSlug}/${topicSlug}`;
}

function TopicLink({ gradeId, unitSlug, topic }: { gradeId: string; unitSlug: string; topic: { slug: string; title: string } }) {
  const lesson = getPhysicsLesson(topic.slug);
  const isHigh = lesson?.priority === "yüksek";
  return (
    <Link href={topicHref(gradeId, unitSlug, topic.slug)} className="group flex min-h-12 items-center gap-3 rounded-xl px-3 py-2.5 transition hover:bg-sky-50 dark:hover:bg-sky-400/10">
      <BookOpenText className="h-4 w-4 shrink-0 text-sky-700 dark:text-sky-300" />
      <span className="min-w-0 flex-1 text-sm font-semibold leading-5 text-slate-800 dark:text-slate-100">{topic.title}</span>
      {isHigh ? <span className="shrink-0 rounded-lg border border-rose-200 bg-rose-50 px-2 py-1 text-[9px] font-extrabold text-rose-800 dark:border-rose-400/20 dark:bg-rose-400/10 dark:text-rose-200">ÖNCELİKLİ</span> : null}
      <ArrowRight className="h-4 w-4 shrink-0 text-slate-400 transition group-hover:translate-x-0.5 group-hover:text-sky-700" />
    </Link>
  );
}

function ExamMap({ grade }: { grade: (typeof examPaths)[number] }) {
  const topicCount = grade.units.reduce((sum, unit) => sum + unit.topics.length, 0);
  return (
    <section id={grade.id} className="scroll-mt-24 space-y-4">
      <div className={`flex flex-wrap items-center justify-between gap-3 rounded-2xl border p-4 ${pathTone[grade.id]}`}>
        <div>
          <p className="text-[10px] font-black tracking-[.16em]">{grade.levelLabel}</p>
          <h2 className="mt-1 text-xl font-black">{grade.title}</h2>
          <p className="mt-1 text-xs leading-5 opacity-80">{grade.description}</p>
        </div>
        <div className="rounded-xl border border-current/15 bg-white/70 px-3 py-2 text-center dark:bg-slate-950/40">
          <span className="block text-xl font-black tabular-nums">{topicCount}</span>
          <span className="text-[9px] font-bold tracking-wide">KONU</span>
        </div>
      </div>
      <div className="grid gap-3 lg:grid-cols-2">
        {grade.units.map((unit, index) => (
          <article key={unit.slug} className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm dark:border-slate-800 dark:bg-slate-900">
            <div className="flex items-start gap-3 border-b border-slate-100 bg-slate-50/80 px-4 py-3 dark:border-slate-800 dark:bg-slate-900/80">
              <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-sky-100 text-xs font-black text-sky-900 dark:bg-sky-400/10 dark:text-sky-200">{String(index + 1).padStart(2, "0")}</span>
              <div className="min-w-0">
                <h3 className="text-sm font-extrabold leading-5">{unit.title}</h3>
                <p className="mt-1 text-[10px] text-muted-foreground">{unit.topics.length} konu başlığı</p>
              </div>
            </div>
            <div className="divide-y divide-slate-100 p-1 dark:divide-slate-800">
              {unit.topics.map((topic) => <TopicLink key={topic.slug} gradeId={grade.id} unitSlug={unit.slug} topic={topic} />)}
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}

export default function PhysicsHomePage() {
  const priorityByExam = examPaths.map((grade) => ({
    grade,
    topics: grade.units.flatMap((unit) => unit.topics.map((topic) => ({ ...topic, unit })))
      .filter(({ slug }) => getPhysicsLesson(slug)?.priority === "yüksek")
  }));

  return (
    <main className="mx-auto max-w-6xl space-y-8 pb-12">
      <PageHeading
        eyebrow="FEN BİLİMLERİ · 2027 YKS"
        title="Fizik Öğrenme Alanı"
        description="TYT ve AYT fizik konularını ayrı çalışma yollarında öğren. Her başlıkta anlaşılır konu özeti, adım adım anlatım, sınav notları ve tam ekran okuma modu bulunur."
        icon={<Atom />}
        meta="MEB TTKB 2027 YKS kazanımları · TYT + AYT · Tam ekran okuma"
      />

      <section className="relative overflow-hidden rounded-3xl border border-sky-200/70 bg-gradient-to-br from-[#092b45] via-[#10446e] to-[#28549a] p-5 text-white shadow-lg shadow-sky-950/10 sm:p-8">
        <div aria-hidden="true" className="pointer-events-none absolute -right-16 -top-16 h-64 w-64 rounded-full border border-white/10 shadow-[0_0_0_18px_rgba(255,255,255,.03),0_0_0_38px_rgba(255,255,255,.02)]" />
        <div className="relative max-w-3xl">
          <span className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-3 py-1.5 text-[10px] font-black tracking-[.14em] text-sky-100"><Atom className="h-3.5 w-3.5" /> NETROTA · FİZİK</span>
          <h2 className="mt-4 text-2xl font-black tracking-tight sm:text-3xl">Ezberlemeden anla, mantığını kur.</h2>
          <p className="mt-3 max-w-2xl text-sm leading-7 text-sky-50/90">Önce konunun ne anlattığını sade bir özetle gör. Sonra temel kavramların birbirine nasıl bağlandığını ve bağıntıların hangi koşullarda kullanıldığını öğren. Okuma ekranını büyüt, dikkatini yalnızca derse ver.</p>
          <div className="mt-5 flex flex-wrap gap-2 text-xs font-bold text-sky-50">
            <span className="rounded-lg border border-white/15 bg-white/10 px-3 py-2">Resmî MEB kazanımları</span>
            <span className="rounded-lg border border-white/15 bg-white/10 px-3 py-2">Ayrı TYT / AYT yolları</span>
            <span className="rounded-lg border border-white/15 bg-white/10 px-3 py-2">Tam ekran okuma</span>
            <span className="rounded-lg border border-white/15 bg-white/10 px-3 py-2">Ücretsiz konu notları</span>
          </div>
        </div>
      </section>

      <section className="grid gap-3 sm:grid-cols-2">
        {examPaths.map((grade) => (
          <a key={grade.id} href={`#${grade.id}`} className={`flex min-h-28 items-center justify-between gap-4 rounded-2xl border p-5 transition hover:-translate-y-0.5 hover:shadow-md ${pathTone[grade.id]}`}>
            <div>
              <p className="text-[10px] font-black tracking-[.15em]">{grade.levelLabel}</p>
              <h2 className="mt-1 text-lg font-black">{grade.title}</h2>
              <p className="mt-1 text-xs opacity-80">{grade.units.length} ünite · {grade.units.reduce((n, u) => n + u.topics.length, 0)} konu</p>
            </div>
            <ArrowRight className="h-5 w-5 shrink-0" />
          </a>
        ))}
      </section>

      <section className="space-y-4">
        <div>
          <p className="text-[10px] font-black tracking-[.16em] text-rose-700 dark:text-rose-300">GEÇMİŞ SORU DAĞILIMINA GÖRE</p>
          <h2 className="mt-1 text-xl font-black tracking-tight">Öncelikli çalışılabilecek konular</h2>
          <p className="mt-1 max-w-3xl text-xs leading-6 text-muted-foreground">Bu liste 2017–2025 TYT ve 2019–2025 AYT fizik soru dağılımındaki tekrar sıklığına göre bir çalışma rehberidir. ÖSYM’nin yayımladığı bir tahmin veya kesin çıkış garantisi değildir.</p>
        </div>
        <div className="grid gap-3 lg:grid-cols-2">
          {priorityByExam.map(({ grade, topics }) => (
            <article key={grade.id} className="rounded-2xl border border-rose-200/80 bg-white p-4 shadow-sm dark:border-rose-400/15 dark:bg-slate-900">
              <h3 className="mb-2 text-sm font-black">{grade.exam} · Öncelikli tekrar</h3>
              <div className="divide-y divide-slate-100 dark:divide-slate-800">
                {topics.map(({ slug, title, unit }) => (
                  <Link key={slug} href={topicHref(grade.id, unit.slug, slug)} className="flex min-h-11 items-center justify-between gap-3 py-2.5 text-sm font-semibold text-slate-800 transition hover:text-sky-700 dark:text-slate-100 dark:hover:text-sky-300">
                    <span>{title}</span><ArrowRight className="h-4 w-4 shrink-0 text-slate-400" />
                  </Link>
                ))}
              </div>
            </article>
          ))}
        </div>
      </section>

      {examPaths.map((grade) => <ExamMap key={grade.id} grade={grade} />)}

      <section className="space-y-4">
        <div>
          <p className="text-[10px] font-black tracking-[.16em] text-slate-500">EK ÇALIŞMA HARİTASI</p>
          <h2 className="mt-1 text-xl font-black tracking-tight">MEB sınıf düzeyine göre öğrenme yolları</h2>
          <p className="mt-1 text-xs leading-6 text-muted-foreground">Bu bölüm, okulda takip edilen sınıf öğretim programına göre konu sırasını gösterir. 2027 YKS için yukarıdaki TYT ve AYT haritalarını esas al.</p>
        </div>
        <div className="grid gap-3 sm:grid-cols-2">
          {classPaths.map((grade) => (
            <details key={grade.id} className="group rounded-2xl border border-slate-200 bg-white p-4 dark:border-slate-800 dark:bg-slate-900">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-3">
                <div><span className="text-[10px] font-black tracking-[.12em] text-sky-700 dark:text-sky-300">{grade.levelLabel}</span><h3 className="mt-1 font-extrabold">{grade.title}</h3><p className="mt-1 text-xs text-muted-foreground">{grade.units.length} ünite · {grade.units.reduce((n,u)=>n+u.topics.length,0)} başlık</p></div>
                <ArrowRight className="h-4 w-4 shrink-0 rotate-90 transition group-open:rotate-[270deg]" />
              </summary>
              <div className="mt-4 space-y-3 border-t border-slate-100 pt-3 dark:border-slate-800">
                {grade.units.map((unit) => <div key={unit.slug}><p className="text-xs font-bold">{unit.title}</p><div className="mt-1 grid gap-1 sm:grid-cols-2">{unit.topics.map((topic) => <TopicLink key={topic.slug} gradeId={grade.id} unitSlug={unit.slug} topic={topic} />)}</div></div>)}
              </div>
            </details>
          ))}
        </div>
      </section>

      <section className="rounded-2xl border border-sky-200/80 bg-sky-50/70 p-4 text-xs leading-6 text-sky-950 dark:border-sky-400/15 dark:bg-sky-400/5 dark:text-sky-100">
        <div className="flex items-start gap-2"><Info className="mt-0.5 h-4 w-4 shrink-0" /><div><p className="font-extrabold">Kaynak ve sınav kapsamı</p><p>2027 YKS kapsamı, TTKB’nin 17 Aralık 2026 tarihli resmî kazanım belgesine göre düzenlenmiştir. Öncelik etiketleri yalnızca geçmiş soru dağılımını ve öğrenme ön koşullarını yansıtır; ÖSYM tarafından yayımlanmış tahmin değildir.</p>
        <div className="mt-2 flex flex-wrap gap-4"><a className="font-bold underline underline-offset-4" href="https://ttkb.meb.gov.tr/dosyalar/duyurular/ekler/tytaytveydtsinav.pdf" target="_blank" rel="noreferrer">MEB TTKB · 2027 YKS kazanımları</a><a className="font-bold underline underline-offset-4" href="https://aksarayram.meb.k12.tr/meb_iys_dosyalar/68/01/270420/dosyalar/2026_06/6a215d19eaa57464387331_2027_yks_kariyer_dosyam.pdf" target="_blank" rel="noreferrer">MEB RAM · 2017–2025 soru dağılımı</a></div></div></div>
      </section>
    </main>
  );
}
