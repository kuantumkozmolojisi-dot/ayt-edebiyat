"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { ArrowUpRight, BookOpenText, Crown, Landmark, Search, ShieldCheck, Sparkles, Swords } from "lucide-react";
import { HISTORY_LEADERS } from "@/lib/history-leaders";

const CATEGORIES = ["Tümü", ...Array.from(new Set(HISTORY_LEADERS.map((leader) => leader.category)))];
const FEATURED_LEADER_SLUGS = ["teoman", "mete-han", "bilge-kagan", "alp-arslan", "selahaddin-eyyubi", "fatih-sultan-mehmed"];

function normalize(value: string) {
  return value.toLocaleLowerCase("tr-TR").normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/ı/g, "i");
}

export function HistoryLeaderExplorer() {
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState("Tümü");
  const [role, setRole] = useState("Tümü");

  const showFeatured = !query.trim() && category === "Tümü" && role === "Tümü";
  const featured = FEATURED_LEADER_SLUGS.flatMap((slug) => { const leader = HISTORY_LEADERS.find((item) => item.slug === slug); return leader ? [leader] : []; });

  const results = useMemo(() => {
    const needle = normalize(query.trim());
    return HISTORY_LEADERS.filter((leader) => category === "Tümü" || leader.category === category)
      .filter((leader) => role === "Tümü" || leader.role === role)
      .filter((leader) => !needle || normalize([leader.name, leader.epithet, leader.state, leader.period, leader.summary, leader.significance, ...leader.highlights].join(" ")).includes(needle));
  }, [query, category, role]);

  return (
    <div className="mx-auto max-w-6xl space-y-6 pb-10">
      <section className="relative isolate overflow-hidden rounded-[1.7rem] border border-amber-200/80 bg-gradient-to-br from-[#fff9ed] via-white to-[#f4f1ff] p-5 shadow-[0_20px_65px_-45px_rgba(146,90,30,.35)] dark:border-slate-700 dark:from-slate-900 dark:via-slate-900 dark:to-slate-800 sm:p-8">
        <div aria-hidden="true" className="pointer-events-none absolute -right-14 -top-16 -z-10 h-64 w-64 rounded-full border border-amber-300/50 shadow-[0_0_0_22px_rgba(217,119,6,.035),0_0_0_46px_rgba(217,119,6,.025)] dark:border-amber-300/10" />
        <div className="relative max-w-3xl">
          <span className="inline-flex items-center gap-2 rounded-full border border-amber-200 bg-white/80 px-3 py-1.5 text-[10px] font-black uppercase tracking-[.16em] text-amber-900 dark:border-amber-400/20 dark:bg-slate-900 dark:text-amber-200"><Crown className="h-3.5 w-3.5" /> Kazandıran notlar · Tarihî şahsiyetler</span>
          <h1 className="mt-4 text-3xl font-black tracking-tight text-slate-950 dark:text-white sm:text-4xl">Tarihî Liderler</h1>
          <p className="mt-3 max-w-2xl text-sm leading-7 text-slate-600 dark:text-slate-300 sm:text-base">Hükümdarları, devlet adamlarını ve kurucu liderleri dönemleri, tarihsel rolleri ve kaynaklarıyla tanı. Bir kişiyi yalnızca unvanıyla değil, yaşadığı çağın siyasi ve toplumsal koşullarıyla birlikte değerlendir.</p>
          <div className="mt-6 grid max-w-sm grid-cols-2 gap-2">
            <div className="rounded-xl border border-white bg-white/80 px-3 py-2 dark:border-slate-700 dark:bg-slate-950/50"><p className="text-xl font-black tabular-nums text-slate-950 dark:text-white">{HISTORY_LEADERS.length}</p><p className="text-[10px] font-bold uppercase tracking-wide text-slate-500">Kaynaklı profil</p></div>
            <div className="rounded-xl border border-white bg-white/80 px-3 py-2 dark:border-slate-700 dark:bg-slate-950/50"><p className="text-xl font-black tabular-nums text-slate-950 dark:text-white">{new Set(HISTORY_LEADERS.map((leader) => leader.category)).size}</p><p className="text-[10px] font-bold uppercase tracking-wide text-slate-500">Tarih alanı</p></div>
          </div>
        </div>
      </section>

      {showFeatured ? (
        <section className="space-y-3" aria-label="Öne çıkan tarihî liderler">
          <div className="flex flex-wrap items-end justify-between gap-2"><div><p className="inline-flex items-center gap-1.5 text-[10px] font-black uppercase tracking-[.15em] text-amber-800 dark:text-amber-300"><Sparkles className="h-3.5 w-3.5" /> Kazandıran lider notları</p><h2 className="mt-1 text-xl font-black text-slate-950 dark:text-white">Önce önemli isimleri tanı</h2><p className="mt-1 text-sm text-slate-500">Sınav tarih anlatımında sık karşılaşılan altı tarihî şahsiyet.</p></div><span className="text-xs font-semibold text-slate-500">{featured.length} seçilmiş profil</span></div>
          <div className="grid grid-cols-2 gap-2 sm:grid-cols-3 lg:grid-cols-6">
            {featured.map((leader, index) => <Link key={leader.slug} href={"/tarih/liderler/" + leader.slug} className="group overflow-hidden rounded-2xl border border-amber-100 bg-white transition hover:-translate-y-0.5 hover:border-amber-300 hover:shadow-md dark:border-slate-800 dark:bg-slate-900">
              <div className={"relative flex h-24 items-center justify-center overflow-hidden bg-gradient-to-br " + (index % 3 === 0 ? "from-amber-100 via-orange-50 to-rose-100 dark:from-amber-950/50 dark:to-rose-950/30" : index % 3 === 1 ? "from-violet-100 via-indigo-50 to-sky-100 dark:from-violet-950/50 dark:to-sky-950/30" : "from-emerald-100 via-teal-50 to-cyan-100 dark:from-emerald-950/50 dark:to-cyan-950/30")}>
                <span className="flex h-14 w-14 items-center justify-center rounded-full border border-white/80 bg-white/70 text-xl font-black text-slate-800 shadow-sm dark:border-slate-600 dark:bg-slate-900/70 dark:text-white">{leader.name.split(/\s+/).filter(Boolean).slice(0,2).map((part) => part[0]).join("").replace(/[().]/g, "")}</span>
                <span className="absolute bottom-2 right-2 rounded-full bg-white/85 p-1.5 text-amber-800 shadow-sm dark:bg-slate-900/80 dark:text-amber-200"><Crown className="h-3.5 w-3.5" /></span>
              </div>
              <div className="p-3"><p className="line-clamp-1 text-[9px] font-black uppercase tracking-wide text-amber-800 dark:text-amber-300">{leader.state}</p><h3 className="mt-1 line-clamp-2 min-h-10 text-xs font-black leading-5 text-slate-950 dark:text-white">{leader.name}</h3><p className="mt-1 text-[10px] font-semibold text-slate-500">{leader.period}</p></div>
            </Link>)}
          </div>
        </section>
      ) : null}

      <section className="space-y-3 rounded-2xl border border-slate-200 bg-white p-4 dark:border-slate-800 dark:bg-slate-900 sm:p-5" aria-label="Lider arama ve filtreleri">
        <label className="relative block">
          <span className="sr-only">Lider ara</span>
          <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
          <input type="search" value={query} onChange={(event) => setQuery(event.target.value)} placeholder="İsim, devlet veya tarihsel rol ara..." className="h-12 w-full rounded-xl border border-slate-200 bg-slate-50 pl-10 pr-3 text-sm outline-none transition focus:border-amber-400 focus:bg-white dark:border-slate-700 dark:bg-slate-950 dark:text-white" />
        </label>
        <div className="space-y-2">
          <p className="text-[10px] font-black uppercase tracking-[.14em] text-slate-500">Dönem / tarih alanı</p>
          <div className="flex gap-2 overflow-x-auto pb-1">
            {CATEGORIES.map((item) => <button key={item} type="button" onClick={() => setCategory(item)} aria-pressed={category === item} className={category === item ? "shrink-0 rounded-full bg-amber-600 px-3.5 py-2 text-xs font-extrabold text-white" : "shrink-0 rounded-full border border-slate-200 px-3.5 py-2 text-xs font-bold text-slate-600 hover:border-amber-300 dark:border-slate-700 dark:text-slate-300"}>{item}</button>)}
          </div>
        </div>
        <div className="flex flex-wrap gap-2 border-t border-slate-100 pt-3 dark:border-slate-800">
          <span className="self-center text-[10px] font-black uppercase tracking-wide text-slate-500">Rol</span>
          {["Tümü", "Hükümdar", "Devlet adamı", "Kurucu lider", "Komutan"].map((item) => <button key={item} type="button" onClick={() => setRole(item)} aria-pressed={role === item} className={role === item ? "rounded-lg bg-slate-900 px-3 py-1.5 text-xs font-black text-white dark:bg-white dark:text-slate-900" : "rounded-lg px-3 py-1.5 text-xs font-bold text-slate-500 hover:bg-slate-100 dark:hover:bg-slate-800"}>{item}</button>)}
          <p className="ml-auto self-center text-xs font-semibold text-slate-500" aria-live="polite">{results.length} profil bulundu</p>
        </div>
      </section>

      {results.length ? (
        <section className="space-y-3" aria-label="Tarihî liderler"><div className="flex items-center justify-between gap-2"><h2 className="text-lg font-black text-slate-950 dark:text-white">Lider arşivi</h2><span className="text-xs font-semibold text-slate-500">Ayrıntılı profiller ve kaynaklar</span></div><div className="grid gap-3 grid-cols-1 sm:grid-cols-2">
          {results.map((leader) => (
            <Link key={leader.slug} href={"/tarih/liderler/" + leader.slug} className="group flex min-h-60 flex-col rounded-2xl border border-slate-200 bg-white p-5 transition hover:-translate-y-0.5 hover:border-amber-300 hover:shadow-lg dark:border-slate-800 dark:bg-slate-900 dark:hover:border-amber-500/40">
              <div className="flex items-start justify-between gap-3">
                <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-amber-50 text-amber-900 dark:bg-amber-400/10 dark:text-amber-200">{leader.role === "Devlet adamı" ? <Landmark className="h-5 w-5" /> : leader.role === "Komutan" ? <Swords className="h-5 w-5" /> : <Crown className="h-5 w-5" />}</span>
                <span className="rounded-full bg-slate-100 px-2.5 py-1 text-[10px] font-bold text-slate-600 dark:bg-slate-800 dark:text-slate-300">{leader.role}</span>
              </div>
              <div className="mt-4">
                <p className="text-[10px] font-black uppercase tracking-[.12em] text-amber-800 dark:text-amber-300">{leader.state}</p>
                <h2 className="mt-1 text-lg font-black leading-6 text-slate-950 dark:text-white">{leader.name}</h2>
                <p className="mt-1 text-xs font-semibold text-slate-500">{leader.epithet}</p>
              </div>
              <p className="mt-3 text-sm leading-6 text-slate-600 dark:text-slate-300">{leader.summary}</p>
              <ul className="mt-3 flex-1 space-y-1.5">
                {leader.highlights.slice(0, 2).map((highlight) => (
                  <li key={highlight} className="flex gap-2 text-xs leading-5 text-slate-500 dark:text-slate-400">
                    <span aria-hidden="true" className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-emerald-500" />
                    <span>{highlight}</span>
                  </li>
                ))}
              </ul>
              <div className="mt-4 flex items-center justify-between gap-2 border-t border-slate-100 pt-3 dark:border-slate-800">
                <span className="text-xs font-bold tabular-nums text-slate-500">{leader.period}</span>
                <span className="inline-flex items-center gap-1 text-xs font-extrabold text-amber-800 group-hover:gap-2 dark:text-amber-300">Profili incele <ArrowUpRight className="h-3.5 w-3.5" /></span>
              </div>
            </Link>
          ))}
        </div></section>
      ) : (
        <div className="rounded-2xl border border-dashed border-amber-200 bg-amber-50/50 p-7 text-center dark:border-amber-400/20 dark:bg-amber-400/5"><Search className="mx-auto h-8 w-8 text-amber-600" /><h2 className="mt-3 font-black">Eşleşen profil bulunamadı</h2><p className="mt-1 text-sm text-slate-600 dark:text-slate-300">Arama kelimesini veya tarih alanını değiştir.</p></div>
      )}

      <p className="text-xs leading-6 text-slate-500"><BookOpenText className="mr-1 inline h-3.5 w-3.5" /> Her profil; kısa tarihsel portre, önem değerlendirmesi, öne çıkan bilgiler ve doğrulanabilir kaynaklarla ayrı bir okuma sayfası sunar. <ShieldCheck className="mr-1 inline h-3.5 w-3.5" /> Bu arşiv seçilmiş tarihî şahsiyet profillerinden oluşur; tüm liderlerin eksiksiz biyografik listesi değildir. Tarihler, otorite kaynaklarıyla farklılık görülen yerlerde yaklaşık veya yüzyıl düzeyinde verilmiştir.</p>
    </div>
  );
}
