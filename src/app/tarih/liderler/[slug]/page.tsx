import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, BookOpenText, ExternalLink, Landmark, ShieldCheck } from "lucide-react";
import { PageHeading } from "@/components/page-heading";
import { getHistoryLeader, HISTORY_LEADERS } from "@/lib/history-leaders";

export const dynamic = "force-static";
export const dynamicParams = false;

export function generateStaticParams() {
  return HISTORY_LEADERS.map((leader) => ({ slug: leader.slug }));
}

export function generateMetadata({ params }: { params: { slug: string } }) {
  const leader = getHistoryLeader(params.slug);
  return {
    title: leader ? leader.name + " | Tarihî Liderler" : "Tarihî lider bulunamadı",
    description: leader?.summary ?? "Kaynaklı tarihî şahsiyet profili."
  };
}

export default function HistoryLeaderDetailPage({ params }: { params: { slug: string } }) {
  const leader = getHistoryLeader(params.slug);
  if (!leader) notFound();

  return (
    <article className="mx-auto max-w-5xl space-y-6 pb-10">
      <PageHeading
        eyebrow={leader.category.toLocaleUpperCase("tr-TR") + " · " + leader.role.toLocaleUpperCase("tr-TR")}
        title={leader.name}
        description={leader.epithet}
        icon={<Landmark />}
        meta={leader.state + " · " + leader.period}
      />

      <section className="rounded-3xl border border-amber-200 bg-gradient-to-br from-[#fff9ed] via-white to-[#f4f1ff] p-5 dark:border-slate-700 dark:from-slate-900 dark:via-slate-900 dark:to-slate-800 sm:p-7">
        <p className="text-[10px] font-black uppercase tracking-[.15em] text-amber-800 dark:text-amber-300">Tarihsel portre</p>
        <p className="mt-3 text-base leading-8 text-slate-800 dark:text-slate-200">{leader.summary}</p>
      </section>

      <section className="rounded-2xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-slate-900 sm:p-6">
        <div className="flex items-center gap-2"><BookOpenText className="h-5 w-5 text-amber-700 dark:text-amber-300" /><h2 className="font-black">Tarihsel önemi</h2></div>
        <p className="mt-3 text-sm leading-7 text-slate-700 dark:text-slate-300">{leader.significance}</p>
      </section>

      <section className="rounded-2xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-slate-900 sm:p-6">
        <h2 className="font-black">Öne çıkan bilgiler</h2>
        <ol className="mt-4 space-y-3">
          {leader.highlights.map((item, index) => <li key={index} className="flex gap-3 text-sm leading-7 text-slate-700 dark:text-slate-300"><span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-amber-50 text-xs font-black text-amber-900 dark:bg-amber-400/10 dark:text-amber-200">{index + 1}</span><span>{item}</span></li>)}
        </ol>
      </section>

      <section className="rounded-2xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-slate-900 sm:p-6">
        <div className="flex items-center gap-2"><ShieldCheck className="h-5 w-5 text-emerald-700 dark:text-emerald-300" /><h2 className="font-black">Kaynaklar ve ileri okuma</h2></div>
        <ul className="mt-3 space-y-3">
          {leader.sources.map((source) => <li key={source.url}><a href={source.url} target="_blank" rel="noreferrer" className="inline-flex items-start gap-2 text-sm font-semibold leading-6 text-violet-700 underline underline-offset-2 dark:text-violet-300"><ExternalLink className="mt-1 h-4 w-4 shrink-0" />{source.title}</a></li>)}
        </ul>
      </section>

      <div className="flex flex-wrap items-center justify-between gap-3 border-t border-slate-200 pt-5 dark:border-slate-800">
        <Link href="/tarih/liderler" className="inline-flex min-h-11 items-center gap-2 rounded-xl px-3 text-sm font-bold text-slate-600 hover:bg-slate-100 dark:text-slate-300 dark:hover:bg-slate-800"><ArrowLeft className="h-4 w-4" /> Lider arşivine dön</Link>
        <Link href="/tarih/hukumdarlar" className="inline-flex min-h-11 items-center gap-2 rounded-xl border border-violet-200 px-4 text-sm font-bold text-violet-700 hover:bg-violet-50 dark:border-violet-900 dark:text-violet-300 dark:hover:bg-violet-950/30">Devletler ve hükümdarlar</Link>
      </div>
    </article>
  );
}
