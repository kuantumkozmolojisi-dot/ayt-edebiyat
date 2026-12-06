import Image from "next/image";
import { Map } from "lucide-react";
import { PageHeading } from "@/components/page-heading";
import { getHistoryMaps } from "@/lib/history-queries";

export const dynamic = "force-dynamic";
export const revalidate = 0;
export const metadata = { title: "Tarih Haritaları", description: "Tarihî coğrafya, devletler ve sınır değişimlerini gösteren harita arşivi." };

export default async function HistoryMapsPage() {
  const maps = await getHistoryMaps();
  return (
    <div className="mx-auto max-w-6xl space-y-6 pb-8">
      <PageHeading
        eyebrow="TARİH ÇALIŞMA ARAÇLARI"
        title="Tarih Haritaları"
        description="Devletlerin yayıldığı alanları, siyasi sınırları ve tarihî coğrafyayı görseller üzerinden incele."
        icon={<Map />}
        meta={maps.length.toLocaleString("tr-TR") + " yayımlanmış harita"}
      />
      {maps.length ? <div className="grid gap-4 sm:grid-cols-2">
        {maps.map((item) => (
          <article key={item.id} className="overflow-hidden rounded-2xl border border-slate-200 bg-white dark:border-slate-800 dark:bg-slate-900">
            {item.image_url ? <a href={item.image_url} target="_blank" rel="noreferrer" className="relative block aspect-[16/10] bg-slate-100 dark:bg-slate-800">
              <Image src={item.image_url} alt={item.image_alt} fill unoptimized sizes="(max-width: 640px) 100vw, 50vw" className="object-contain" />
            </a> : <div className="flex aspect-[16/10] items-center justify-center bg-slate-50 text-slate-400 dark:bg-slate-800"><Map className="h-12 w-12" /></div>}
            <div className="p-5">
              {item.period?.title ? <p className="text-[10px] font-black uppercase tracking-[.14em] text-violet-700 dark:text-violet-300">{item.period.title}</p> : null}
              <h2 className="mt-1 font-black">{item.title}</h2>
              {item.summary ? <p className="mt-2 text-sm leading-6 text-slate-600 dark:text-slate-300">{item.summary}</p> : null}
              {item.caption ? <p className="mt-3 text-xs leading-5 text-slate-500 dark:text-slate-400">{item.caption}</p> : null}
              {item.sources?.length ? <div className="mt-3 border-t border-slate-100 pt-3 dark:border-slate-800">{item.sources.map((source) => <a key={source.url} href={source.url} target="_blank" rel="noreferrer" className="block text-xs font-semibold text-violet-700 underline dark:text-violet-300">{source.title}</a>)}</div> : null}
            </div>
          </article>
        ))}
      </div> : <section className="rounded-2xl border border-dashed border-violet-200 bg-violet-50/60 p-6 dark:border-violet-400/20 dark:bg-violet-400/5">
        <h2 className="font-black">Harita arşivi hazırlanıyor</h2>
        <p className="mt-2 text-sm leading-7 text-slate-600 dark:text-slate-300">Kaynağı, tarihsel doğruluğu ve kullanım hakkı kontrol edilmiş haritalar eklendikçe burada görünecek. Henüz yayımlanmış harita kaydı bulunmuyor.</p>
      </section>}
    </div>
  );
}
