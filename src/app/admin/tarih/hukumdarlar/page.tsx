import Link from "next/link";
import { redirect } from "next/navigation";
import { ArrowLeft, Crown, ExternalLink, Star, TrendingUp } from "lucide-react";
import { getCurrentUser } from "@/lib/auth";
import { HISTORY_RULER_GROUPS, HISTORY_RULER_ENTRY_COUNT } from "@/lib/history-rulers";

export const metadata = { title: "Hükümdar Kronolojisi · Yönetim" };
export const dynamic = "force-dynamic";
export const revalidate = 0;

export default async function AdminHistoryRulersPage() {
  const current = await getCurrentUser();
  if (!current) redirect("/giris?next=/admin/tarih/hukumdarlar");
  if (current.profile?.role !== "admin") redirect("/panel");

  return (
    <div className="mx-auto max-w-6xl space-y-6 pb-8">
      <Link href="/admin/tarih" className="inline-flex min-h-10 items-center gap-2 rounded-xl px-2 text-sm font-bold text-slate-600 hover:bg-amber-50 hover:text-amber-900 dark:text-slate-300 dark:hover:bg-amber-400/10">
        <ArrowLeft className="h-4 w-4" /> Tarih içerik stüdyosu
      </Link>
      <header className="rounded-3xl border border-slate-800 bg-gradient-to-br from-[#101b2a] via-[#1b2a3b] to-[#49341e] p-6 text-white sm:p-8">
        <p className="text-[10px] font-black uppercase tracking-[.16em] text-amber-200">Yönetim alanı · Tarih</p>
        <h1 className="mt-2 text-2xl font-black sm:text-3xl">Devletler ve hükümdarlar</h1>
        <p className="mt-2 max-w-3xl text-sm leading-7 text-slate-200">Öğrenci ekranındaki hükümdar arşivinin yönetim görünümü. Her devlet için öne çıkan hükümdar, zirve dönemi, hükümdarların saltanat aralıkları ve editoryal kaynakları burada birlikte gösterilir.</p>
        <div className="mt-5 flex flex-wrap gap-2">
          <div className="rounded-xl border border-white/15 bg-white/10 px-3 py-2"><p className="text-xl font-black tabular-nums">{HISTORY_RULER_GROUPS.length}</p><p className="text-[10px] font-bold uppercase tracking-wide text-slate-200">Devlet / kol</p></div>
          <div className="rounded-xl border border-white/15 bg-white/10 px-3 py-2"><p className="text-xl font-black tabular-nums">{HISTORY_RULER_ENTRY_COUNT}</p><p className="text-[10px] font-bold uppercase tracking-wide text-slate-200">Hükümdar / dönem kaydı</p></div>
        </div>
      </header>
      <aside className="rounded-2xl border border-sky-200 bg-sky-50 px-4 py-3 text-sm leading-6 text-sky-950 dark:border-sky-400/20 dark:bg-sky-400/5 dark:text-sky-100">
        Bu sayfa, öğrenci ekranıyla aynı sürümlenen kronoloji verisini salt okunur biçimde gösterir. Hükümdar listesi veritabanındaki History konu/kavram kayıtlarından ayrı tutulur; tarih düzeltmeleri kaynak kontrolüyle kod deposunda sürümlenir. Burada düzenleme veya yayın durumunu değiştirme işlemi yapılmaz.
      </aside>
      <section className="space-y-4">
        {HISTORY_RULER_GROUPS.map((group) => {
          const featured = group.rulers.find((ruler) => ruler.slug === group.featured_ruler_slug);
          const peak = group.rulers.find((ruler) => ruler.slug === group.peak_ruler_slug);
          return (
            <details key={group.slug} open className="overflow-hidden rounded-2xl border border-slate-200 bg-white dark:border-slate-800 dark:bg-slate-900">
              <summary className="flex cursor-pointer list-none flex-wrap items-center gap-3 p-4 sm:p-5">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-amber-50 text-amber-800 dark:bg-amber-400/10 dark:text-amber-200"><Crown className="h-5 w-5" /></span>
                <span className="min-w-0 flex-1"><span className="block font-black text-slate-950 dark:text-white">{group.name}</span><span className="mt-1 block text-xs text-slate-500">{group.period_label} · {group.rulers.length} hükümdar / dönem kaydı</span></span>
                <span className="rounded-full bg-slate-100 px-3 py-1 text-[10px] font-bold text-slate-600 dark:bg-slate-800 dark:text-slate-300">Kaynaklı katalog</span>
              </summary>
              <div className="space-y-4 border-t border-slate-100 p-4 dark:border-slate-800 sm:p-5">
                <p className="text-sm leading-6 text-slate-600 dark:text-slate-300">{group.description}</p>
                <div className="grid gap-3 md:grid-cols-2">
                  <article className="rounded-xl border border-amber-200 bg-amber-50/70 p-3.5 dark:border-amber-400/20 dark:bg-amber-400/5">
                    <p className="inline-flex items-center gap-1.5 text-[10px] font-black uppercase tracking-wide text-amber-900 dark:text-amber-200"><Star className="h-3.5 w-3.5" /> Öne çıkan hükümdar</p>
                    <p className="mt-1 font-black text-slate-950 dark:text-white">{featured?.name ?? "Eksik hükümdar bağlantısı"}</p>
                    <p className="mt-1 text-xs leading-5 text-slate-600 dark:text-slate-300">{group.featured_ruler_reason}</p>
                  </article>
                  <article className="rounded-xl border border-emerald-200 bg-emerald-50/70 p-3.5 dark:border-emerald-400/20 dark:bg-emerald-400/5">
                    <p className="inline-flex items-center gap-1.5 text-[10px] font-black uppercase tracking-wide text-emerald-900 dark:text-emerald-200"><TrendingUp className="h-3.5 w-3.5" /> Zirve dönemi</p>
                    <p className="mt-1 font-black text-slate-950 dark:text-white">{group.peak_period_label}</p>
                    <p className="mt-1 text-xs font-bold text-slate-700 dark:text-slate-200">{peak?.name ?? "Eksik hükümdar bağlantısı"}</p>
                    <p className="mt-1 text-xs leading-5 text-slate-600 dark:text-slate-300">{group.peak_reason}</p>
                  </article>
                </div>
                <div className="overflow-hidden rounded-xl border border-slate-200 dark:border-slate-800">
                  <div className="grid grid-cols-[minmax(0,1fr)_minmax(150px,.45fr)] gap-3 bg-slate-50 px-3 py-2 text-[10px] font-black uppercase tracking-wide text-slate-500 dark:bg-slate-950 sm:grid-cols-[minmax(0,1fr)_minmax(190px,.5fr)]">
                    <span>Hükümdar / yönetim dönemi</span><span>Tarih aralığı</span>
                  </div>
                  {group.rulers.map((ruler) => (
                    <div key={ruler.slug} className="grid grid-cols-[minmax(0,1fr)_minmax(150px,.45fr)] gap-3 border-t border-slate-100 px-3 py-2.5 text-xs dark:border-slate-800 sm:grid-cols-[minmax(0,1fr)_minmax(190px,.5fr)]">
                      <span className="min-w-0">
                        <span className="block font-bold text-slate-900 dark:text-slate-100">{ruler.name}</span>
                        <span className="mt-0.5 block text-[10px] text-slate-500">{ruler.title}</span>
                        {ruler.note ? <span className="mt-1 block text-[11px] leading-5 text-slate-500">{ruler.note}</span> : null}
                        {ruler.slug === group.featured_ruler_slug ? <span className="mt-1 inline-flex rounded-full bg-amber-100 px-2 py-0.5 text-[9px] font-black text-amber-900 dark:bg-amber-400/10 dark:text-amber-200">Öne çıkan</span> : null}
                        {ruler.slug === group.peak_ruler_slug ? <span className="ml-1 mt-1 inline-flex rounded-full bg-emerald-100 px-2 py-0.5 text-[9px] font-black text-emerald-900 dark:bg-emerald-400/10 dark:text-emerald-200">Zirve dönemi</span> : null}
                      </span>
                      <span className="font-semibold tabular-nums text-slate-600 dark:text-slate-300">{ruler.periods.map((period) => period.label).join(" · ")}</span>
                    </div>
                  ))}
                </div>
                <div className="flex flex-wrap gap-x-4 gap-y-2">
                  {group.sources.map((source) => <a key={source.url} href={source.url} target="_blank" rel="noreferrer" className="inline-flex items-center gap-1.5 text-[11px] font-semibold text-amber-800 underline underline-offset-2 dark:text-amber-300"><ExternalLink className="h-3 w-3" />{source.title}</a>)}
                </div>
                {group.editorial_note ? <p className="rounded-lg bg-slate-50 px-3 py-2 text-xs leading-5 text-slate-600 dark:bg-slate-950/60 dark:text-slate-400"><strong>Editoryal not:</strong> {group.editorial_note}</p> : null}
              </div>
            </details>
          );
        })}
      </section>
      <p className="text-xs leading-5 text-slate-500">Öne çıkan hükümdar ve zirve dönemi seçimi, kaynaklarda açıkça belgelenen devlet kuruculuğu, askerî-siyasî genişleme veya kurumsal/kültürel etki esas alınarak yapılmıştır; mutlak bir başarı sıralaması değildir.</p>
    </div>
  );
}
