import { BookMarked } from "lucide-react";
import { PageHeading } from "@/components/page-heading";
import { getHistoryConcepts } from "@/lib/history-queries";

export const dynamic = "force-dynamic";
export const revalidate = 0;
export const metadata = { title: "Tarih Kavramları", description: "Tarih terimleri ve kavramlarının açıklamalı sözlüğü." };

export default async function HistoryConceptsPage() {
  const concepts = await getHistoryConcepts();
  return (
    <div className="mx-auto max-w-5xl space-y-6 pb-8">
      <PageHeading
        eyebrow="TARİH ÇALIŞMA ARAÇLARI"
        title="Kavramlar ve Terimler"
        description="Tarihî kavramları yalnızca tanımlarıyla değil, kullanıldıkları dönem ve bağlamlarla birlikte öğren."
        icon={<BookMarked />}
        meta={concepts.length.toLocaleString("tr-TR") + " yayımlanmış kavram"}
      />
      {concepts.length ? <div className="grid gap-3 sm:grid-cols-2">
        {concepts.map((item) => (
          <article key={item.id} className="rounded-2xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-slate-900">
            <div className="flex items-start gap-3">
              <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-violet-50 text-violet-800 dark:bg-violet-400/10 dark:text-violet-200"><BookMarked className="h-5 w-5" /></span>
              <div><h2 className="font-black">{item.term}</h2>{item.period?.title ? <p className="mt-1 text-[11px] font-bold text-violet-700 dark:text-violet-300">{item.period.title}</p> : null}</div>
            </div>
            <p className="mt-4 whitespace-pre-line text-sm leading-7 text-slate-700 dark:text-slate-300">{item.definition}</p>
            {item.context_note ? <p className="mt-3 rounded-xl bg-slate-50 p-3 text-xs leading-6 text-slate-600 dark:bg-slate-800 dark:text-slate-300">{item.context_note}</p> : null}
            {item.alternate_terms?.length ? <div className="mt-3 flex flex-wrap gap-1.5">{item.alternate_terms.map((term) => <span key={term} className="rounded-full border border-slate-200 px-2.5 py-1 text-[10px] font-semibold text-slate-500 dark:border-slate-700">{term}</span>)}</div> : null}
            {item.sources?.length ? <div className="mt-4 border-t border-slate-100 pt-3 dark:border-slate-800">{item.sources.map((source) => <a key={source.url} href={source.url} target="_blank" rel="noreferrer" className="block text-xs font-semibold text-violet-700 underline dark:text-violet-300">{source.title}</a>)}</div> : null}
          </article>
        ))}
      </div> : <section className="rounded-2xl border border-dashed border-violet-200 bg-violet-50/60 p-6 dark:border-violet-400/20 dark:bg-violet-400/5">
        <h2 className="font-black">Kavram arşivi hazırlanıyor</h2>
        <p className="mt-2 text-sm leading-7 text-slate-600 dark:text-slate-300">Terimler, tanımları ve tarihsel bağlamları kaynak kontrolü ve editoryal inceleme tamamlandıktan sonra yayımlanacak. Şu anda yayımlanmış kavram kaydı bulunmuyor.</p>
        <p className="mt-3 text-xs font-semibold text-slate-500">Bu bölüm boş olduğu için kavramlar uydurulup yayımlanmamıştır.</p>
      </section>}
    </div>
  );
}
