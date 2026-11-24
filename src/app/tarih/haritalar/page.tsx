import Image from "next/image";
import { Map } from "lucide-react";
import { getHistoryMaps } from "@/lib/history-queries";

export const metadata = { title: "Tarih Haritaları", description: "Tarihî coğrafya, devletler ve sınır değişimlerini gösteren harita arşivi." };

export default async function HistoryMapsPage() {
  const maps = await getHistoryMaps();
  return <div className="mx-auto max-w-6xl space-y-6 pb-8">
    <header><p className="text-[10px] font-black uppercase tracking-[.16em] text-amber-800 dark:text-amber-300">Görsel arşiv</p><h1 className="mt-1 text-2xl font-black tracking-tight sm:text-3xl">Tarih haritaları</h1><p className="mt-2 text-sm leading-7 text-slate-600 dark:text-slate-400">Devletlerin yayıldığı alanları, siyasi sınırları ve tarihî coğrafyayı görseller üzerinden incele.</p></header>
    {maps.length ? <div className="grid gap-4 sm:grid-cols-2">{maps.map((item) => <article key={item.id} className="overflow-hidden rounded-2xl border border-slate-200 bg-white dark:border-slate-800 dark:bg-slate-900">{item.image_url ? <a href={item.image_url} target="_blank" rel="noreferrer" className="relative block aspect-[16/10] bg-slate-100 dark:bg-slate-800"><Image src={item.image_url} alt={item.image_alt} fill unoptimized sizes="(max-width: 640px) 100vw, 50vw" className="object-contain" /></a> : <div className="flex aspect-[16/10] items-center justify-center bg-slate-50 text-slate-400 dark:bg-slate-800"><Map className="h-12 w-12" /></div>}<div className="p-5">{item.period?.title ? <p className="text-[10px] font-black uppercase tracking-[.14em] text-amber-800 dark:text-amber-300">{item.period.title}</p> : null}<h2 className="mt-1 font-black">{item.title}</h2>{item.summary ? <p className="mt-2 text-sm leading-6 text-slate-600 dark:text-slate-300">{item.summary}</p> : null}{item.caption ? <p className="mt-3 text-xs leading-5 text-slate-500 dark:text-slate-400">{item.caption}</p> : null}</div></article>)}</div> : <section className="rounded-2xl border border-dashed border-amber-300 bg-amber-50/70 p-6 dark:border-amber-900 dark:bg-amber-950/20"><h2 className="font-black text-amber-950 dark:text-amber-100">Harita arşivi hazırlanıyor</h2><p className="mt-2 text-sm leading-7 text-amber-950/80 dark:text-amber-100/80">Kaynağı ve kullanım hakkı kontrol edilmiş haritalar hazırlandıkça eklenecek.</p></section>}
  </div>;
}
