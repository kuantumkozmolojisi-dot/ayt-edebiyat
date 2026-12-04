import Link from "next/link";
import { ArrowRight, BookOpenText, ClipboardList, ShieldCheck } from "lucide-react";
import { getHistoryTopics } from "@/lib/history-queries";
import { HISTORY_QUESTION_BANK } from "@/lib/history-question-bank";

export const dynamic = "force-dynamic";
export const revalidate = 0;
export const metadata = {
  title: "Tarih Testleri",
  description: "Tarih derslerine ait bağımsız konu alıştırmaları ve soru paketleri."
};

export default async function HistoryTestsPage() {
  const topics = await getHistoryTopics();
  const topicBySlug = new Map(topics.map((topic) => [topic.slug, topic]));
  const packs = Object.entries(HISTORY_QUESTION_BANK).flatMap(([slug, questions]) => {
    const topic = topicBySlug.get(slug);
    return topic && questions.length ? [{ topic, questionCount: questions.length }] : [];
  });
  const totalQuestions = packs.reduce((total, pack) => total + pack.questionCount, 0);

  return (
    <div className="mx-auto max-w-5xl space-y-6 pb-10">
      <header className="rounded-[1.5rem] border border-[#dce5ef] bg-gradient-to-br from-[#f1f6fc] via-white to-[#f7f2ed] p-5 shadow-[0_16px_48px_-35px_rgba(31,48,72,.25)] sm:p-7">
        <span className="inline-flex items-center gap-2 rounded-full border border-[#dce5ef] bg-white/80 px-3 py-1.5 text-[10px] font-black uppercase tracking-[.15em] text-[#5a6d85]"><ClipboardList className="h-3.5 w-3.5" /> Tarih çalışma araçları</span>
        <h1 className="mt-3 text-2xl font-black tracking-tight text-[#24354d] sm:text-3xl">Tarih Testleri</h1>
        <p className="mt-2 max-w-2xl text-sm leading-6 text-[#657286]">Yalnızca Tarih için hazırlanmış ve mevcut derslerle eşleştirilmiş alıştırma paketleri listelenir. Her paketi ilgili dersin içinden çözebilirsin.</p>
        <div className="mt-4 flex flex-wrap gap-2">
          <span className="rounded-xl bg-white px-3 py-2 text-xs font-bold text-[#344b69] shadow-sm">{packs.length} konu paketi</span>
          <span className="rounded-xl bg-white px-3 py-2 text-xs font-bold text-[#344b69] shadow-sm">{totalQuestions} soru</span>
        </div>
      </header>

      {packs.length ? (
        <section className="grid gap-3 sm:grid-cols-2" aria-label="Tarih konu alıştırmaları">
          {packs.map(({ topic, questionCount }, index) => (
            <Link key={topic.slug} href={"/tarih/konular/" + topic.slug + "#history-practice"} className="group flex min-h-32 items-center gap-4 rounded-2xl border border-[#e5e9ee] bg-white p-4 shadow-[0_8px_25px_-22px_rgba(31,41,55,.35)] transition hover:-translate-y-0.5 hover:border-[#c9d5e3] hover:shadow-md">
              <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-[#f3eee5] text-[#816847]"><BookOpenText className="h-6 w-6" /></span>
              <span className="min-w-0 flex-1">
                <span className="block text-[10px] font-black uppercase tracking-[.13em] text-[#8a7354]">PAKET {String(index + 1).padStart(2, "0")}</span>
                <span className="mt-1 block text-sm font-black leading-5 text-[#27384f]">{topic.title}</span>
                <span className="mt-1 block text-xs text-[#768294]">{questionCount} özgün soru · ders içi alıştırma</span>
              </span>
              <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#f3f6f9] text-[#5d7088] transition group-hover:translate-x-1"><ArrowRight className="h-4 w-4" /></span>
            </Link>
          ))}
        </section>
      ) : (
        <section className="rounded-2xl border border-dashed border-[#d9e1ea] bg-white p-6 text-sm leading-6 text-[#657286]">Şu anda yayımlanmış Tarih alıştırma paketi bulunmuyor.</section>
      )}

      <aside className="flex gap-3 rounded-2xl border border-[#d9e4d9] bg-[#f3f8f2] p-4 text-sm leading-6 text-[#526953]">
        <ShieldCheck className="mt-0.5 h-5 w-5 shrink-0" />
        <p>Bu paketler Edebiyat soru bankasından ayrıdır. Yanıtlar ve puan mevcut sürümde yalnızca çözüm oturumu boyunca tarayıcıda tutulur; Edebiyat deneme geçmişine veya yanlışlar defterine aktarılmaz.</p>
      </aside>
    </div>
  );
}
