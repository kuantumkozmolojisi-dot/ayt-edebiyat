import Link from "next/link";
import { ArrowRight, Bell, BookOpenText, Crown, Landmark, Map, ScrollText, Swords, UserRound } from "lucide-react";
import { HISTORY_RULER_ENTRY_COUNT } from "@/lib/history-rulers";
import { HISTORY_LEADERS } from "@/lib/history-leaders";
import { getHistoryOverview } from "@/lib/history-queries";
import { HistoryNotificationBell } from "@/components/history-notification-bell";

export const dynamic = "force-dynamic";
export const revalidate = 0;
export const metadata = {
  title: "Tarih Platformu",
  description: "NetRota Tarih çalışma alanı: dersler, kavramlar, tarihî liderler ve kaynaklı çalışma araçları."
};

export default async function HistoryHomePage() {
  const overview = await getHistoryOverview();
  const leaderArchiveLink = { href: "/tarih/liderler" };
  const cards = [
    { href: "/tarih/konular", title: "Tarih Dersleri", text: "TYT ve AYT konularını adım adım çalış.", icon: BookOpenText, tone: "parchment", tag: overview.topicCount + " yayımlanmış konu" },
    { href: "/tarih/kavramlar", title: "Kazandıran Notlar", text: "Önemli kavramları kısa ve bağlamlı tanımlarla tekrar et.", icon: ScrollText, tone: "green", tag: overview.conceptCount + " yayımlanmış kavram" },
    { href: "/tarih/duello", title: "Tarih Düellosu", text: "Tarih alanına özel düello modu hazırlanıyor.", icon: Swords, tone: "rose", tag: "Yakında" },
    { href: "/tarih/haritalar", title: "Seyyah · Harita", text: "Tarihî coğrafya ve harita arşivini keşfet.", icon: Map, tone: "blue", tag: overview.mapCount + " yayımlanmış harita", fresh: true }
  ];

  return (
    <div className="mx-auto max-w-6xl space-y-6 pb-8">
      <div className="flex items-center justify-between gap-3 rounded-2xl border border-slate-200/80 bg-white/90 px-4 py-3 shadow-sm dark:border-slate-800 dark:bg-slate-900/90">
        <Link href="/tarih" className="flex min-w-0 items-center gap-3">
          <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-2xl bg-[#172b4d] text-[#f5e8c8]"><Landmark className="h-5 w-5" /></span>
          <span className="min-w-0"><span className="block truncate text-sm font-black text-slate-950 dark:text-white">NetRota</span><span className="block text-[10px] font-bold uppercase tracking-[.16em] text-slate-500">Tarih Platformu</span></span>
        </Link>
        <div className="flex items-center gap-2">
          <HistoryNotificationBell />
          <Link href="/panel" aria-label="Profilim" className="flex h-10 w-10 items-center justify-center rounded-xl border border-slate-200 bg-slate-50 text-slate-600 transition hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200"><UserRound className="h-5 w-5" /></Link>
        </div>
      </div>

      <section className="relative overflow-hidden rounded-[1.7rem] border border-[#e8dcc2] bg-gradient-to-br from-[#fffaf0] via-[#fffdf8] to-[#f1f4fa] p-5 shadow-[0_18px_55px_-40px_rgba(44,55,76,.35)] dark:border-slate-700 dark:from-slate-900 dark:via-slate-900 dark:to-slate-800 sm:p-7">
        <div aria-hidden="true" className="pointer-events-none absolute -right-12 -top-20 h-64 w-64 rounded-full border border-amber-200/70 shadow-[0_0_0_20px_rgba(180,140,75,.035),0_0_0_42px_rgba(180,140,75,.025)] dark:border-amber-300/10" />
        <p className="relative text-[10px] font-black uppercase tracking-[.18em] text-[#8b6b35] dark:text-amber-300">Tarih çalışma alanı</p>
        <h1 className="relative mt-2 max-w-2xl text-2xl font-black tracking-tight text-[#172b4d] dark:text-white sm:text-3xl">Geçmişi keşfet, bağlantıları kur.</h1>
        <p className="relative mt-2 max-w-2xl text-sm leading-7 text-slate-600 dark:text-slate-300">Derslerden kavramlara, hükümdarlardan tarihî liderlere uzanan kaynaklı öğrenme alanın.</p>
        <div className="relative mt-5 grid grid-cols-3 gap-2">
          {[[overview.topicCount, "Konu"], [overview.conceptCount, "Kavram"], [HISTORY_RULER_ENTRY_COUNT, "Hükümdar kaydı"]].map(([value, label]) => <div key={String(label)} className="rounded-xl border border-white/80 bg-white/75 px-3 py-2.5 dark:border-slate-700 dark:bg-slate-950/50"><p className="text-xl font-black tabular-nums text-[#172b4d] dark:text-white">{Number(value).toLocaleString("tr-TR")}</p><p className="mt-0.5 text-[10px] font-bold text-slate-500">{label}</p></div>)}
        </div>
      </section>

      <section className="space-y-3" aria-label="Tarih çalışma araçları">
        <div className="flex items-end justify-between gap-3"><div><p className="text-[10px] font-black uppercase tracking-[.16em] text-[#9b7943] dark:text-amber-300">Çalışma alanın</p><h2 className="mt-1 text-xl font-black text-slate-950 dark:text-white">Bugün ne çalışalım?</h2></div><span className="text-xs font-semibold text-slate-500">4 ana araç</span></div>
        <div className="grid grid-cols-2 gap-3">
          {cards.map((item) => { const Icon = item.icon; return <Link key={item.href} href={item.href} className={"group relative flex min-h-48 flex-col overflow-hidden rounded-[1.35rem] border p-4 shadow-[0_12px_30px_-24px_rgba(15,23,42,.4)] transition hover:-translate-y-1 hover:shadow-lg sm:min-h-56 sm:p-5 " + (item.tone === "parchment" ? "border-[#eadfc9] bg-gradient-to-br from-[#fff8e9] to-[#f5ead5] text-[#57452d] dark:border-amber-900/40 dark:from-[#332b20] dark:to-[#29251f] dark:text-amber-100" : item.tone === "green" ? "border-emerald-100 bg-gradient-to-br from-[#eff9f0] to-[#e1f1e3] text-[#285a3d] dark:border-emerald-900/40 dark:from-[#1c3327] dark:to-[#1b2b24] dark:text-emerald-100" : item.tone === "rose" ? "border-rose-100 bg-gradient-to-br from-[#fff1f0] to-[#f8e5e4] text-[#743c46] dark:border-rose-900/40 dark:from-[#382329] dark:to-[#2d2027] dark:text-rose-100" : "border-sky-100 bg-gradient-to-br from-[#edf7fb] to-[#dcecf4] text-[#28546c] dark:border-sky-900/40 dark:from-[#1c303b] dark:to-[#1b2934] dark:text-sky-100")}>
            {item.fresh ? <span className="absolute right-3 top-3 rounded-full bg-[#b8323e] px-2 py-1 text-[9px] font-black tracking-wider text-white">YENİ</span> : null}
            <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-white/75 shadow-sm dark:bg-slate-950/35"><Icon className="h-6 w-6" /></span>
            <span className="mt-4 block text-base font-black leading-tight sm:text-lg">{item.title}</span>
            <span className="mt-1 block text-xs leading-5 opacity-80">{item.text}</span>
            <span className="mt-auto flex items-center justify-between gap-2 pt-4 text-[10px] font-extrabold"><span>{item.tag}</span><ArrowRight className="h-4 w-4 shrink-0 transition group-hover:translate-x-1" /></span>
          </Link>; })}
        </div>
      </section>

      <section className="grid gap-3 sm:grid-cols-3">
        <Link href={leaderArchiveLink.href} className="flex items-center gap-3 rounded-2xl border border-slate-200 bg-white p-4 transition hover:border-amber-300 dark:border-slate-800 dark:bg-slate-900"><span className="flex h-11 w-11 items-center justify-center rounded-xl bg-amber-50 text-amber-800 dark:bg-amber-400/10 dark:text-amber-200"><Crown className="h-5 w-5" /></span><span className="min-w-0 flex-1"><strong className="block text-sm">Tarihî Liderler</strong><span className="text-xs text-slate-500">{HISTORY_LEADERS.length} kaynaklı profil</span></span><ArrowRight className="h-4 w-4 text-slate-400" /></Link>
        <Link href="/tarih/hukumdarlar" className="flex items-center gap-3 rounded-2xl border border-slate-200 bg-white p-4 transition hover:border-amber-300 dark:border-slate-800 dark:bg-slate-900"><span className="flex h-11 w-11 items-center justify-center rounded-xl bg-amber-50 text-amber-800 dark:bg-amber-400/10 dark:text-amber-200"><Landmark className="h-5 w-5" /></span><span className="min-w-0 flex-1"><strong className="block text-sm">Devletler ve Hükümdarlar</strong><span className="text-xs text-slate-500">{HISTORY_RULER_ENTRY_COUNT} kronoloji kaydı</span></span><ArrowRight className="h-4 w-4 text-slate-400" /></Link>
        <Link href="/tarih/kronoloji" className="flex items-center gap-3 rounded-2xl border border-slate-200 bg-white p-4 transition hover:border-amber-300 dark:border-slate-800 dark:bg-slate-900"><span className="flex h-11 w-11 items-center justify-center rounded-xl bg-sky-50 text-sky-800 dark:bg-sky-400/10 dark:text-sky-200"><Bell className="h-5 w-5" /></span><span className="min-w-0 flex-1"><strong className="block text-sm">Kronoloji</strong><span className="text-xs text-slate-500">{overview.eventCount} yayımlanmış olay</span></span><ArrowRight className="h-4 w-4 text-slate-400" /></Link>
      </section>
      <Link href="/tarih/liderler" className="flex items-center gap-3 rounded-2xl border border-slate-200 bg-white p-4 transition hover:border-amber-300 dark:border-slate-800 dark:bg-slate-900"><span className="flex h-11 w-11 items-center justify-center rounded-xl bg-amber-50 text-amber-800 dark:bg-amber-400/10 dark:text-amber-200"><Crown className="h-5 w-5" /></span><span className="min-w-0 flex-1"><strong className="block text-sm">Tarihî Liderler Arşivi</strong><span className="text-xs text-slate-500">{HISTORY_LEADERS.length} kaynaklı profil</span></span><ArrowRight className="h-4 w-4 text-slate-400" /></Link>
      <p className="text-center text-[11px] leading-5 text-slate-500">Tarih içerikleri ayrı bir öğrenme alanında tutulur. Edebiyat testleri, puanları ve kişisel kayıtlarıyla birleştirilmez.</p>
    </div>
  );
}
