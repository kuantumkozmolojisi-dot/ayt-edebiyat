import Link from "next/link";
import { ArrowRight, ClipboardList, LockKeyhole } from "lucide-react";
import { getHistoryTopics } from "@/lib/history-queries";
import { HISTORY_QUESTION_BANK, HISTORY_EXAM_PREVIEW_20 } from "@/lib/history-question-bank";
import { isAssessmentQuestionBankPublished } from "@/lib/assessment-question";

export const dynamic = "force-dynamic";
export const revalidate = 0;
export const metadata = { title: "Tarih Testleri", description: "Yalnızca Tarih modülüne ait kaynak kontrollü konu alıştırmaları." };

const canShowHistoryExam = isAssessmentQuestionBankPublished(HISTORY_EXAM_PREVIEW_20);

export default async function HistoryPracticePage() {
  const topics = await getHistoryTopics();
  const packs = Object.entries(HISTORY_QUESTION_BANK)
    .filter(([, questions]) => questions.length > 0)
    .map(([slug, questions]) => ({ topic: topics.find((item) => item.slug === slug), slug, count: questions.length }))
    .filter((item) => item.topic);

  return <div className="mx-auto max-w-5xl space-y-6 pb-8">
    <header className="rounded-3xl border border-[#eadfc9] bg-gradient-to-br from-[#fff8e9] to-[#f4f0e8] p-5 dark:border-slate-700 dark:from-slate-900 dark:to-slate-800 sm:p-7">
      <p className="text-[10px] font-black uppercase tracking-[.16em] text-amber-800 dark:text-amber-300">Yalnızca Tarih soru paketleri</p>
      <h1 className="mt-2 text-2xl font-black text-slate-950 dark:text-white">Tarih Testleri</h1>
      <p className="mt-2 max-w-2xl text-sm leading-7 text-slate-600 dark:text-slate-300">Yalnızca mevcut, ayrı History soru kaynağında bulunan konu alıştırmaları listelenir. Bu testler Edebiyat test havuzuna veya Edebiyat deneme geçmişine bağlanmaz.</p>
      <p className="mt-4 text-xs font-bold text-amber-900 dark:text-amber-200">{packs.reduce((sum, item) => sum + item.count, 0)} mevcut soru · {packs.length} konu paketi</p>
    </header>
    {canShowHistoryExam && <section className="flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-amber-200 bg-gradient-to-r from-amber-50 to-white p-4 dark:border-amber-400/20 dark:from-amber-950/20 dark:to-slate-900">
      <div>
        <p className="text-[10px] font-black tracking-[.14em] text-amber-800 dark:text-amber-300">YENİ · AYT DENEMESİ</p>
        <h2 className="mt-1 text-base font-black">20 Özgün Tarih Sorusu</h2>
        <p className="mt-1 text-xs text-slate-600 dark:text-slate-300">{HISTORY_EXAM_PREVIEW_20.length} soru · 30 dakika · kaynak bağlantılı açıklamalar</p>
      </div>
      <Link href="/tarih/testler/ayt-tarih-20-soru" className="inline-flex min-h-10 items-center gap-2 rounded-xl bg-amber-800 px-4 text-xs font-extrabold text-white hover:bg-amber-900">Denemeyi çöz <ArrowRight className="h-4 w-4" /></Link>
    </section>}
    {packs.length ? <section className="grid gap-3 sm:grid-cols-2">{packs.map((pack) => <Link key={pack.slug} href={"/tarih/konular/" + pack.slug + "?tab=detay"} className="group flex items-center gap-4 rounded-2xl border border-slate-200 bg-white p-4 transition hover:-translate-y-0.5 hover:border-amber-300 hover:shadow-md dark:border-slate-800 dark:bg-slate-900"><span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-amber-50 text-amber-900 dark:bg-amber-400/10 dark:text-amber-200"><ClipboardList className="h-6 w-6" /></span><span className="min-w-0 flex-1"><strong className="block text-sm">{pack.topic?.title}</strong><span className="mt-1 block text-xs text-slate-500">{pack.count} soru · konu anlatımı içinde çöz</span></span><ArrowRight className="h-4 w-4 shrink-0 text-slate-400 transition group-hover:translate-x-1" /></Link>)}</section> : <p className="rounded-2xl border border-dashed p-6 text-sm text-slate-500">Şu anda yayımlanmış Tarih soru paketi bulunmuyor.</p>}
    <aside className="flex gap-3 rounded-2xl border border-slate-200 bg-slate-50 p-4 text-xs leading-5 text-slate-600 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-300"><LockKeyhole className="h-4 w-4 shrink-0" /> Bu sürümde cevaplar ve puan yalnızca alıştırma oturumu sırasında tarayıcıda tutulur; kalıcı öğrenci deneme geçmişine yazılmaz.</aside>
  </div>;
}
