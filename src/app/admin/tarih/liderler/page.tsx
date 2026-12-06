import { redirect } from "next/navigation";
import { ExternalLink, Landmark, ShieldCheck } from "lucide-react";
import { getCurrentUser } from "@/lib/auth";
import { HISTORY_LEADERS } from "@/lib/history-leaders";

export const metadata = { title: "Tarihî Liderler · Yönetim" };
export const dynamic = "force-dynamic";
export const revalidate = 0;

export default async function HistoryLeadersAdminPage() {
  const current = await getCurrentUser();
  if (!current) redirect("/giris?next=/admin/tarih/liderler");
  if (current.profile?.role !== "admin") redirect("/panel");

  return (
    <div className="mx-auto max-w-6xl space-y-6 pb-8">
      <header className="rounded-3xl border border-slate-800 bg-gradient-to-br from-[#101b2a] via-[#1b2a3b] to-[#49341e] p-6 text-white sm:p-8">
        <p className="text-[10px] font-black uppercase tracking-[.16em] text-amber-200">Yönetim alanı · Tarih</p>
        <h1 className="mt-2 text-2xl font-black sm:text-3xl">Tarihî Liderler Kataloğu</h1>
        <p className="mt-2 max-w-2xl text-sm leading-7 text-slate-200">{HISTORY_LEADERS.length} kaynaklı profil · Hükümdarlar, devlet adamları ve kurucu liderler.</p>
      </header>
      <div className="grid gap-3 sm:grid-cols-2">
        {HISTORY_LEADERS.map((leader) => <article key={leader.slug} className="rounded-2xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-slate-900">
          <div className="flex items-start gap-3">
            <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-amber-50 text-amber-900 dark:bg-amber-400/10 dark:text-amber-200"><Landmark className="h-5 w-5" /></span>
            <div className="min-w-0 flex-1"><p className="text-[10px] font-bold uppercase tracking-wide text-amber-800 dark:text-amber-300">{leader.state} · {leader.period}</p><h2 className="mt-1 font-black">{leader.name}</h2><p className="mt-1 text-xs text-slate-500">{leader.role} · {leader.category}</p></div>
          </div>
          <p className="mt-3 text-sm leading-6 text-slate-600 dark:text-slate-300">{leader.summary}</p>
          <ul className="mt-3 space-y-1.5">{leader.sources.map((source) => <li key={source.url}><a href={source.url} target="_blank" rel="noreferrer" className="inline-flex items-start gap-1.5 text-xs font-semibold text-violet-700 underline dark:text-violet-300"><ExternalLink className="mt-0.5 h-3 w-3 shrink-0" />{source.title}</a></li>)}</ul>
        </article>)}
      </div>
      <p className="flex items-start gap-2 text-xs leading-6 text-slate-500"><ShieldCheck className="mt-0.5 h-4 w-4 shrink-0" /> Bu katalog salt okunurdur ve kod deposunda sürümlenir. Yönetici yetkisi sunucu tarafında doğrulanır; doğrudan düzenleme formu veya veritabanı tablosu yoktur.</p>
    </div>
  );
}
