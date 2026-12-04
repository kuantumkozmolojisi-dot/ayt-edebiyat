"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { CalendarDays, Crown, ExternalLink, Filter, Info, RotateCcw, Search, ShieldCheck, Star, TrendingUp } from "lucide-react";
import { HISTORY_RULER_GROUPS, type HistoryRuler } from "@/lib/history-rulers";
import { HISTORY_LEADER_RULER_LINKS } from "@/lib/history-leaders";

function normalize(value: string) {
  return value.toLocaleLowerCase("tr-TR").normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/ı/g, "i");
}
function formatYear(year: number) {
  return year < 0 ? "MÖ " + Math.abs(year) : "MS " + year;
}
type Era = "MÖ" | "MS";

export function HistoryRulerExplorer() {
  const [yearInput, setYearInput] = useState("");
  const [era, setEra] = useState<Era>("MS");
  const [query, setQuery] = useState("");
  const [stateFilter, setStateFilter] = useState("Tümü");
  const selectedYear = yearInput.trim() ? Number(yearInput) * (era === "MÖ" ? -1 : 1) : null;
  const validYear = selectedYear !== null && Number.isInteger(selectedYear) && Number.isFinite(selectedYear) && selectedYear !== 0;

  const filteredGroups = useMemo(() => {
    const needle = normalize(query.trim());
    return HISTORY_RULER_GROUPS.map((group) => {
      if (stateFilter !== "Tümü" && group.slug !== stateFilter) return { group, rulers: [] as HistoryRuler[] };
      const rulers = group.rulers.filter((ruler) => {
        const dateMatch = !validYear || ruler.periods.some((period) => selectedYear !== null && selectedYear >= period.fromYear && selectedYear <= period.toYear);
        if (!dateMatch) return false;
        if (!needle) return true;
        return normalize([group.name, ruler.name, ruler.title, ruler.note ?? "", ...ruler.periods.map((period) => period.label)].join(" ")).includes(needle);
      });
      return { group, rulers };
    }).filter((item) => item.rulers.length > 0);
  }, [query, selectedYear, validYear, stateFilter]);

  const resultCount = filteredGroups.reduce((total, item) => total + item.rulers.length, 0);
  const activeYear = validYear && selectedYear !== null ? formatYear(selectedYear) : null;

  function selectYear(value: string, selectedEra: Era = "MS") {
    setYearInput(value);
    setEra(selectedEra);
  }
  function resetFilters() {
    setYearInput("");
    setEra("MS");
    setQuery("");
    setStateFilter("Tümü");
  }
  function renderRuler(ruler: HistoryRuler, group: (typeof HISTORY_RULER_GROUPS)[number]) {
    const isPeriod = ruler.kind === "period";
    const isFeatured = ruler.slug === group.featured_ruler_slug;
    const isPeak = ruler.slug === group.peak_ruler_slug;
    const leaderSlug = HISTORY_LEADER_RULER_LINKS[group.slug + ":" + ruler.slug];
    return (
      <article key={ruler.slug} className={"rounded-2xl border p-4 transition " + (isPeriod ? "border-amber-200 bg-amber-50/60 dark:border-amber-400/20 dark:bg-amber-400/5" : "border-slate-200 bg-white hover:border-violet-200 hover:shadow-sm dark:border-slate-800 dark:bg-slate-900 dark:hover:border-violet-700")}>
        <div className="flex items-start justify-between gap-3">
          <div className="min-w-0">
            <p className={"text-[10px] font-black uppercase tracking-[.13em] " + (isPeriod ? "text-amber-800 dark:text-amber-200" : "text-violet-700 dark:text-violet-300")}>{ruler.title}</p>
            <div className="mt-1 flex flex-wrap gap-1.5">
              {isFeatured ? <span className="inline-flex items-center gap-1 rounded-full bg-amber-100 px-2 py-1 text-[9px] font-black text-amber-900 dark:bg-amber-400/15 dark:text-amber-200"><Star className="h-3 w-3" /> Öne çıkan hükümdar</span> : null}
              {isPeak ? <span className="inline-flex items-center gap-1 rounded-full bg-emerald-100 px-2 py-1 text-[9px] font-black text-emerald-900 dark:bg-emerald-400/15 dark:text-emerald-200"><TrendingUp className="h-3 w-3" /> Zirve dönemi</span> : null}
            </div>
            <h3 className="mt-1 text-base font-black leading-6 text-slate-950 dark:text-white">{ruler.name}</h3>
          </div>
          <span className={"flex h-9 w-9 shrink-0 items-center justify-center rounded-xl " + (isPeriod ? "bg-amber-100 text-amber-800 dark:bg-amber-400/10 dark:text-amber-200" : "bg-violet-50 text-violet-800 dark:bg-violet-400/10 dark:text-violet-200")}>
            {isPeriod ? <Info className="h-4 w-4" /> : <Crown className="h-4 w-4" />}
          </span>
        </div>
        <div className="mt-3 flex flex-wrap gap-1.5">
          {ruler.periods.map((period, index) => (
            <span key={index} className="inline-flex items-center gap-1 rounded-lg bg-slate-100 px-2.5 py-1.5 text-xs font-extrabold tabular-nums text-slate-700 dark:bg-slate-800 dark:text-slate-200">
              {period.label}
              {period.approximate ? <span className="text-[9px] font-bold text-amber-700 dark:text-amber-300">yaklaşık</span> : null}
            </span>
          ))}
        </div>
        {ruler.note ? <p className="mt-3 text-sm leading-6 text-slate-600 dark:text-slate-300">{ruler.note}</p> : null}
        {activeYear ? <p className="mt-3 text-[11px] font-bold text-violet-700 dark:text-violet-300">Aranan yıl: {activeYear}</p> : null}
        {leaderSlug ? <Link href={"/tarih/liderler/" + leaderSlug} className="mt-3 inline-flex min-h-9 items-center gap-1.5 rounded-lg border border-amber-200 px-3 py-2 text-xs font-extrabold text-amber-900 transition hover:bg-amber-50 dark:border-amber-400/20 dark:text-amber-200 dark:hover:bg-amber-400/10">Tarihî lider profilini incele <ExternalLink className="h-3.5 w-3.5" /></Link> : null}
      </article>
    );
  }

  return (
    <div className="mx-auto max-w-6xl space-y-6 pb-10 sm:space-y-8">
      <section className="relative isolate overflow-hidden rounded-[1.7rem] border border-violet-200/80 bg-gradient-to-br from-[#f8f5ff] via-white to-[#eef8ff] p-5 shadow-[0_20px_65px_-45px_rgba(91,65,180,.4)] dark:border-slate-700 dark:from-slate-900 dark:via-slate-900 dark:to-slate-800 sm:p-8">
        <div aria-hidden="true" className="pointer-events-none absolute -right-14 -top-16 -z-10 h-64 w-64 rounded-full border border-violet-300/60 shadow-[0_0_0_22px_rgba(139,92,246,.035),0_0_0_46px_rgba(139,92,246,.025)] dark:border-violet-300/10" />
        <div className="relative max-w-3xl">
          <div className="inline-flex items-center gap-2 rounded-full border border-violet-200 bg-white/80 px-3 py-1.5 text-[10px] font-black uppercase tracking-[.16em] text-violet-800 dark:border-violet-400/20 dark:bg-slate-900 dark:text-violet-200"><Crown className="h-3.5 w-3.5" /> Tarih çalışma araçları</div>
          <h1 className="mt-4 text-3xl font-black tracking-tight text-slate-950 dark:text-white sm:text-4xl">Devletler ve Hükümdarlar</h1>
          <p className="mt-3 max-w-2xl text-sm leading-7 text-slate-600 dark:text-slate-300 sm:text-base">Bir yıl seç: O sırada hangi Türk devletinde kim hüküm sürüyordu? Padişahları, sultanları, hanları ve kağanları devletleriyle birlikte bul.</p>
          <div className="mt-6 flex flex-wrap gap-2">
            <div className="rounded-xl border border-white/90 bg-white/80 px-3 py-2 dark:border-slate-700 dark:bg-slate-950/50"><p className="text-xl font-black tabular-nums text-slate-950 dark:text-white">{HISTORY_RULER_GROUPS.length}</p><p className="text-[10px] font-bold uppercase tracking-wide text-slate-500">Devlet / dönem</p></div>
            <div className="rounded-xl border border-white/90 bg-white/80 px-3 py-2 dark:border-slate-700 dark:bg-slate-950/50"><p className="text-xl font-black tabular-nums text-slate-950 dark:text-white">{HISTORY_RULER_GROUPS.reduce((total, group) => total + group.rulers.length, 0)}</p><p className="text-[10px] font-bold uppercase tracking-wide text-slate-500">Hükümdar ve dönem kaydı</p></div>
          </div>
        </div>
      </section>

      <aside role="note" className="flex items-start gap-3 rounded-2xl border border-sky-200 bg-sky-50 px-4 py-3 text-sm leading-6 text-sky-950 dark:border-sky-400/20 dark:bg-sky-400/5 dark:text-sky-100">
        <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0" />
        <p>Bu araç, YKS Tarih'te öne çıkan Türk devletleri ve hükümdarlar için kaynaklı bir çalışma seçkisidir; dünya tarihindeki bütün devletleri kapsamaz. İlk dönem tarihlerinde yaklaşık değerler, müşterek saltanatlar ve Fetret dönemleri ayrıca belirtilmiştir.</p>
      </aside>

      <section className="space-y-4 rounded-2xl border border-slate-200 bg-white p-4 dark:border-slate-800 dark:bg-slate-900 sm:p-5" aria-label="Hükümdar ve tarih arama">
        <div className="flex items-center gap-2"><CalendarDays className="h-5 w-5 text-violet-700 dark:text-violet-300" /><h2 className="font-black text-slate-950 dark:text-white">Tarihte kim vardı?</h2></div>
        <div className="grid gap-3 sm:grid-cols-[minmax(0,1fr)_auto]">
          <label className="min-w-0">
            <span className="mb-1.5 block text-xs font-bold text-slate-600 dark:text-slate-300">Yıl gir</span>
            <input type="number" min="1" max="3000" step="1" inputMode="numeric" value={yearInput} onChange={(event) => setYearInput(event.target.value)} placeholder="Örnek: 1453" className="h-12 w-full rounded-xl border border-slate-200 bg-slate-50 px-3.5 text-sm font-semibold outline-none transition focus:border-violet-400 focus:bg-white focus:ring-4 focus:ring-violet-500/10 dark:border-slate-700 dark:bg-slate-950 dark:text-white" />
          </label>
          <div className="flex items-end gap-2">
            {(["MÖ", "MS"] as Era[]).map((item) => <button key={item} type="button" onClick={() => setEra(item)} aria-pressed={era === item} className={era === item ? "h-12 min-w-16 rounded-xl bg-violet-600 px-4 text-sm font-black text-white" : "h-12 min-w-16 rounded-xl border border-slate-200 px-4 text-sm font-bold text-slate-600 hover:border-violet-300 dark:border-slate-700 dark:text-slate-300"}>{item}</button>)}
          </div>
        </div>
        <div className="flex flex-wrap gap-2">
          <span className="mr-1 self-center text-[10px] font-black uppercase tracking-wide text-slate-400">Örnek yıllar</span>
          {([["1071","MS"],["1077","MS"],["1453","MS"],["1517","MS"],["1922","MS"],["209","MÖ"]] as const).map(([value, selectedEra]) => <button key={value + selectedEra} type="button" onClick={() => selectYear(value, selectedEra)} className="rounded-lg border border-slate-200 px-2.5 py-1.5 text-xs font-bold text-slate-600 transition hover:border-violet-300 hover:bg-violet-50 dark:border-slate-700 dark:text-slate-300 dark:hover:bg-violet-400/10">{selectedEra === "MÖ" ? "MÖ " : ""}{value}</button>)}
        </div>
        <div className="grid gap-3 border-t border-slate-100 pt-4 dark:border-slate-800 sm:grid-cols-[minmax(0,1fr)_minmax(190px,.55fr)]">
          <label className="relative min-w-0">
            <span className="mb-1.5 block text-xs font-bold text-slate-600 dark:text-slate-300">Hükümdar veya devlet ara</span>
            <Search className="pointer-events-none absolute bottom-3.5 left-3.5 h-4 w-4 text-slate-400" />
            <input type="search" value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Ör. Fatih, Osmanlı, Selçuklu..." className="h-11 w-full rounded-xl border border-slate-200 bg-slate-50 pl-10 pr-3 text-sm outline-none transition focus:border-violet-400 focus:bg-white dark:border-slate-700 dark:bg-slate-950 dark:text-white" />
          </label>
          <label>
            <span className="mb-1.5 block text-xs font-bold text-slate-600 dark:text-slate-300">Devlet seç</span>
            <select value={stateFilter} onChange={(event) => setStateFilter(event.target.value)} className="h-11 w-full rounded-xl border border-slate-200 bg-slate-50 px-3 text-sm font-semibold outline-none focus:border-violet-400 dark:border-slate-700 dark:bg-slate-950 dark:text-white">
              <option value="Tümü">Bütün devletler</option>
              {HISTORY_RULER_GROUPS.map((group) => <option key={group.slug} value={group.slug}>{group.name}</option>)}
            </select>
          </label>
        </div>
        <div className="flex flex-wrap items-center justify-between gap-2">
          <p className="flex items-center gap-2 text-xs font-semibold text-slate-500" aria-live="polite"><Filter className="h-3.5 w-3.5" />{activeYear ? activeYear + " için " : ""}{resultCount} kayıt bulundu</p>
          <button type="button" onClick={resetFilters} className="inline-flex min-h-9 items-center gap-1.5 rounded-lg px-2.5 text-xs font-bold text-slate-500 transition hover:bg-slate-100 hover:text-slate-800 dark:hover:bg-slate-800 dark:hover:text-white"><RotateCcw className="h-3.5 w-3.5" /> Filtreleri temizle</button>
        </div>
      </section>

      {filteredGroups.length ? (
        <div className="space-y-7">
          {filteredGroups.map(({ group, rulers }) => (
            <section key={group.slug} className="space-y-3">
              <div className="flex flex-wrap items-end justify-between gap-2 border-b border-slate-200 pb-3 dark:border-slate-800">
                <div><p className="text-[10px] font-black uppercase tracking-[.14em] text-violet-700 dark:text-violet-300">{group.period_label}</p><h2 className="mt-1 text-xl font-black tracking-tight text-slate-950 dark:text-white">{group.name}</h2><p className="mt-1 max-w-3xl text-xs leading-5 text-slate-500 dark:text-slate-400">{group.description}</p></div>
                <span className="rounded-full bg-slate-100 px-3 py-1 text-[10px] font-bold text-slate-600 dark:bg-slate-800 dark:text-slate-300">{rulers.length} kayıt</span>
              </div>
              {(!activeYear && !query.trim()) || rulers.some((ruler) => ruler.slug === group.featured_ruler_slug || ruler.slug === group.peak_ruler_slug) ? (
                <div className="grid gap-3 md:grid-cols-2">
                  <article className="rounded-2xl border border-amber-200 bg-amber-50/70 p-4 dark:border-amber-400/20 dark:bg-amber-400/5">
                    <p className="inline-flex items-center gap-1.5 text-[10px] font-black uppercase tracking-[.13em] text-amber-900 dark:text-amber-200"><Star className="h-3.5 w-3.5" /> Öne çıkan hükümdar</p>
                    <h3 className="mt-2 text-lg font-black text-slate-950 dark:text-white">{group.rulers.find((ruler) => ruler.slug === group.featured_ruler_slug)?.name ?? "Kayıt eşleşmedi"}</h3>
                    <p className="mt-2 text-sm leading-6 text-slate-700 dark:text-slate-300">{group.featured_ruler_reason}</p>
                  </article>
                  <article className="rounded-2xl border border-emerald-200 bg-emerald-50/70 p-4 dark:border-emerald-400/20 dark:bg-emerald-400/5">
                    <p className="inline-flex items-center gap-1.5 text-[10px] font-black uppercase tracking-[.13em] text-emerald-900 dark:text-emerald-200"><TrendingUp className="h-3.5 w-3.5" /> Devletin zirve dönemi</p>
                    <p className="mt-2 text-sm font-black text-slate-950 dark:text-white">{group.peak_period_label}</p>
                    <h3 className="mt-1 text-base font-extrabold text-slate-800 dark:text-slate-100">{group.rulers.find((ruler) => ruler.slug === group.peak_ruler_slug)?.name ?? "Kayıt eşleşmedi"}</h3>
                    <p className="mt-2 text-sm leading-6 text-slate-700 dark:text-slate-300">{group.peak_reason}</p>
                  </article>
                </div>
              ) : null}
              <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">{[...rulers].sort((a, b) => {
                const priority = (ruler: HistoryRuler) =>
                  ruler.slug === group.featured_ruler_slug ? 0 :
                  ruler.slug === group.peak_ruler_slug ? 1 : 2;
                return priority(a) - priority(b) ||
                  (a.periods[0]?.fromYear ?? 0) - (b.periods[0]?.fromYear ?? 0);
              }).map((ruler) => renderRuler(ruler, group))}</div>
              {group.editorial_note ? <p className="rounded-xl bg-slate-50 px-3.5 py-2.5 text-xs leading-5 text-slate-600 dark:bg-slate-900/70 dark:text-slate-400"><strong>Not:</strong> {group.editorial_note}</p> : null}
              <div className="flex flex-wrap gap-x-4 gap-y-2">{group.sources.map((item) => <a key={item.url} href={item.url} target="_blank" rel="noreferrer" className="inline-flex items-start gap-1.5 text-[11px] font-semibold text-violet-700 underline decoration-violet-300 underline-offset-2 hover:text-violet-900 dark:text-violet-300"><ExternalLink className="mt-0.5 h-3 w-3 shrink-0" />{item.title}</a>)}</div>
            </section>
          ))}
        </div>
      ) : (
        <section className="rounded-2xl border border-dashed border-violet-200 bg-violet-50/50 p-7 text-center dark:border-violet-400/20 dark:bg-violet-400/5">
          <Search className="mx-auto h-8 w-8 text-violet-500" /><h3 className="mt-3 font-black text-slate-900 dark:text-white">Bu ölçütlerde kayıt bulunamadı</h3><p className="mt-1 text-sm leading-6 text-slate-600 dark:text-slate-400">Yılı, MÖ/MS seçimini veya devlet filtresini değiştir. Arşiv, kaynakları doğrulanabilen seçilmiş hükümdarları kapsar.</p><button type="button" onClick={resetFilters} className="mt-4 rounded-xl bg-violet-600 px-4 py-2.5 text-xs font-extrabold text-white hover:bg-violet-700">Filtreleri temizle</button>
        </section>
      )}
      <p className="text-center text-[11px] leading-5 text-slate-500 dark:text-slate-400">Öne çıkan hükümdar ve zirve dönemi etiketleri, tarih yazımında öne çıkan askerî-siyasî/kültürel safhayı eğitim amacıyla özetler; ölçüte göre değerlendirme değişebilir. Yıl bazlı arama, saltanatın başlangıç ve bitiş yıllarını kapsar. Tahta geçişin yıl içindeki günü verilmediğinden geçiş yıllarında iki hükümdar birlikte görünebilir; bu, gün düzeyinde eş zamanlı hükümdarlık iddiası değildir. Fetret kayıtları tek bir hükümdar yerine yönetim boşluğunu belirtir.</p>
    </div>
  );
}
