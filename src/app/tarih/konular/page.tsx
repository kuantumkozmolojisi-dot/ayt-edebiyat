import Link from "next/link";
import { ArrowRight, BookOpenText } from "lucide-react";
import { getHistoryPeriods, getHistoryTopics } from "@/lib/history-queries";

export const metadata = { title: "Tarih Konu Anlatımları", description: "YKS Tarih konu anlatımları ve dönem arşivi." };

export default async function HistoryTopicsPage() {
  const [periods, topics] = await Promise.all([getHistoryPeriods(), getHistoryTopics()]);
  return <div className="mx-auto max-w-5xl space-y-6 pb-8">
    <header className="rounded-3xl border border-amber-100 bg-gradient-to-br from-[#fffaf0] via-white to-[#f2eee5] p-6 dark:border-slate-800 dark:from-slate-900 dark:via-slate-900 dark:to-slate-800 sm:p-8">
      <p className="text-[10px] font-black uppercase tracking-[.16em] text-amber-800 dark:text-amber-300">Tarih arşivi</p>
      <h1 className="mt-2 text-2xl font-black tracking-tight sm:text-3xl">Konu anlatımları</h1>
      <p className="mt-2 max-w-2xl text-sm leading-7 text-slate-600 dark:text-slate-300">Dönemleri ve konuları sırasıyla incele. Her başlık tarihsel bağlamı ve güvenilir kaynaklarıyla hazırlanır.</p>
      <div className="mt-4 inline-flex items-center gap-2 text-xs font-bold text-slate-500"><BookOpenText className="h-4 w-4" /> {topics.length.toLocaleString("tr-TR")} yayımlanmış konu</div>
    </header>
    {periods.length ? <div className="space-y-4">{periods.map((period,index) => { const rows = topics.filter((topic) => topic.period_id === period.id); return <section key={period.id} className="overflow-hidden rounded-2xl border border-slate-200 bg-white dark:border-slate-800 dark:bg-slate-900">
      <div className="flex items-start gap-3 border-b border-slate-100 bg-slate-50/80 p-4 dark:border-slate-800 dark:bg-slate-950/40 sm:p-5"><span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-amber-100 text-xs font-black text-amber-900 dark:bg-amber-400/10 dark:text-amber-200">{String(index+1).padStart(2,"0")}</span><div className="min-w-0 flex-1"><h2 className="font-black">{period.title}</h2>{period.summary ? <p className="mt-1 text-sm leading-6 text-slate-600 dark:text-slate-400">{period.summary}</p> : null}</div><span className="shrink-0 rounded-full border px-2.5 py-1 text-[10px] font-bold text-slate-500">{rows.length} konu</span></div>
      {rows.length ? <div className="divide-y divide-slate-100 dark:divide-slate-800">{rows.map((topic,index) => <Link key={topic.id} href={"/tarih/konular/"+topic.slug} className="flex min-h-14 items-center gap-3 px-4 py-3 transition hover:bg-amber-50/60 dark:hover:bg-amber-400/5 sm:px-5"><span className="text-xs font-bold tabular-nums text-slate-400">{String(index+1).padStart(2,"0")}</span><span className="min-w-0 flex-1"><span className="block text-sm font-bold">{topic.title}</span>{topic.summary ? <span className="mt-0.5 block line-clamp-2 text-xs leading-5 text-slate-500">{topic.summary}</span> : null}</span><ArrowRight className="h-4 w-4 shrink-0 text-amber-700 dark:text-amber-300" /></Link>)}</div> : <p className="p-5 text-sm text-slate-500">Bu dönem için henüz yayımlanmış konu yok.</p>}
    </section>; })}</div> : <section className="rounded-2xl border border-dashed border-amber-300 bg-amber-50/70 p-6 dark:border-amber-900 dark:bg-amber-950/20"><h2 className="font-black text-amber-950 dark:text-amber-100">Konu arşivi hazırlanıyor</h2><p className="mt-2 text-sm leading-7 text-amber-950/80 dark:text-amber-100/80">İlk dönemler ve konu başlıkları kaynak kontrolü tamamlandıktan sonra eklenecek.</p></section>}
  </div>;
}
