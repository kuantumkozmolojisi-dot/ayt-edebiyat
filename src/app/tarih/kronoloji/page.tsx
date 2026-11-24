import { Clock3 } from "lucide-react";
import { getHistoryEvents } from "@/lib/history-queries";

export const metadata = { title: "Tarih Kronolojisi", description: "Önemli tarihî olayların kaynak kontrollü kronolojik sıralaması." };

export default async function HistoryChronologyPage() {
  const events = await getHistoryEvents();
  return <div className="mx-auto max-w-4xl space-y-6 pb-8">
    <header><p className="text-[10px] font-black uppercase tracking-[.16em] text-amber-800 dark:text-amber-300">Zaman çizgisi</p><h1 className="mt-1 text-2xl font-black tracking-tight sm:text-3xl">Tarih kronolojisi</h1><p className="mt-2 text-sm leading-7 text-slate-600 dark:text-slate-400">Olayları tarih sırasıyla takip et. Kesin olmayan tarihler kaynaklarda belirtildiği biçimde gösterilir.</p></header>
    {events.length ? <ol className="relative space-y-4 border-l-2 border-amber-200 pl-5 dark:border-amber-900">{events.map((event) => <li key={event.id} className="relative"><span aria-hidden="true" className="absolute -left-[1.72rem] top-5 h-3 w-3 rounded-full border-2 border-white bg-amber-600 dark:border-slate-950" /><article className="rounded-2xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-slate-900"><div className="flex flex-wrap items-center gap-2 text-xs font-bold text-amber-800 dark:text-amber-300"><Clock3 className="h-3.5 w-3.5" /><time>{event.date_label}</time>{event.period?.title ? <span className="text-slate-400">· {event.period.title}</span> : null}</div><h2 className="mt-2 font-black">{event.title}</h2>{event.summary ? <p className="mt-2 text-sm leading-7 text-slate-600 dark:text-slate-300">{event.summary}</p> : null}</article></li>)}</ol> : <section className="rounded-2xl border border-dashed border-amber-300 bg-amber-50/70 p-6 dark:border-amber-900 dark:bg-amber-950/20"><h2 className="font-black text-amber-950 dark:text-amber-100">Kronoloji hazırlanıyor</h2><p className="mt-2 text-sm leading-7 text-amber-950/80 dark:text-amber-100/80">Tarihî olaylar tarih sırası ve kaynak doğrulaması tamamlandıktan sonra eklenecek.</p></section>}
  </div>;
}
