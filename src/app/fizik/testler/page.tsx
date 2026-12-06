import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight, Atom, Clock3, ClipboardList, LockKeyhole } from "lucide-react";
import { PageHeading } from "@/components/page-heading";
import { PHYSICS_EXAM_PREVIEW_20 } from "@/lib/physics-assessment-20";
import { isAssessmentQuestionBankPublished } from "@/lib/assessment-question";

export const metadata = {
  title: "Fizik Testleri",
  description: "AYT Fizik için kaynaklı ve özgün soru denemeleri."
};

export default function PhysicsTestsPage() {
  if (!isAssessmentQuestionBankPublished(PHYSICS_EXAM_PREVIEW_20)) notFound();
  return (
    <div className="mx-auto max-w-4xl space-y-6 pb-8">
      <PageHeading
        eyebrow="AYT FİZİK · ÖLÇ VE PEKİŞTİR"
        title="Fizik Testleri"
        description="Konu bilgisini yorum ve işlem becerisiyle birleştiren özgün denemeler."
        icon={<Atom />}
      />
      <section className="overflow-hidden rounded-3xl border border-sky-200 bg-gradient-to-br from-[#082c48] via-[#123e70] to-[#264c9a] p-5 text-white shadow-lg shadow-sky-950/10 sm:p-7">
        <span className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-3 py-1.5 text-[10px] font-black tracking-[.12em] text-sky-100">
          <Atom className="h-4 w-4" /> NETROTA · AYT FİZİK
        </span>
        <h2 className="mt-4 text-2xl font-black tracking-tight">AYT Fizik · 20 Özgün Soru</h2>
        <p className="mt-2 max-w-2xl text-sm leading-6 text-sky-50/90">Vektörlerden modern fiziğe uzanan 20 yeni soru. Her soruda beş seçenek, kazanım odağı, cevap açıklaması ve MEB OGM kaynak bağlantısı bulunur.</p>
        <div className="mt-5 flex flex-wrap gap-2 text-xs font-bold text-sky-50">
          <span className="rounded-lg border border-white/15 bg-white/10 px-3 py-2">{PHYSICS_EXAM_PREVIEW_20.length} soru</span>
          <span className="inline-flex items-center gap-1 rounded-lg border border-white/15 bg-white/10 px-3 py-2"><Clock3 className="h-3.5 w-3.5" /> 35 dakika</span>
          <span className="inline-flex items-center gap-1 rounded-lg border border-white/15 bg-white/10 px-3 py-2"><ClipboardList className="h-3.5 w-3.5" /> 4 kolay · 12 orta · 4 zor</span>
        </div>
        <Link href="/fizik/testler/ayt-fizik-20-soru" className="mt-6 inline-flex min-h-11 items-center justify-center gap-2 rounded-xl bg-white px-5 text-sm font-extrabold text-sky-950 transition hover:bg-sky-50">
          Denemeyi başlat <ArrowRight className="h-4 w-4" />
        </Link>
      </section>
      <aside className="flex gap-3 rounded-2xl border border-slate-200 bg-slate-50 p-4 text-xs leading-5 text-slate-600 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-300">
        <LockKeyhole className="h-4 w-4 shrink-0" />
        Cevap anahtarı yalnızca test gönderildiğinde sunucu tarafında değerlendirilir. Bu sürümde deneme sonucu oturum sonunda gösterilir; kalıcı deneme geçmişine yazılmaz.
      </aside>
    </div>
  );
}
