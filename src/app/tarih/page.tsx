import Link from "next/link";
import { ArrowRight, BookOpenText, Clock3, Crown, Landmark, Map, ScrollText } from "lucide-react";
import { HISTORY_LEVELS } from "@/lib/history-level";
import { HISTORY_RULER_ENTRY_COUNT } from "@/lib/history-rulers";
import { HISTORY_LEADERS } from "@/lib/history-leaders";
import { HISTORY_CURRICULUM_TOPIC_COUNT } from "@/lib/history-curriculum";
import { getHistoryOverview, getHistoryTopics } from "@/lib/history-queries";
import { HistoryCurriculumMap } from "@/components/history-curriculum-map";

export const dynamic = "force-dynamic";
export const revalidate = 0;
export const metadata = {
  title: "Tarih Öğrenme Alanı",
  description: "YKS Tarih için kaynak kontrollü konu anlatımları, kavramlar, kronoloji ve tarih haritaları."
};

export default async function HistoryHomePage() {
  const [overview, topics] = await Promise.all([getHistoryOverview(), getHistoryTopics()]);
  const modules = [
    { href: "/tarih/konular", title: "Konu anlatımları", text: "Dönem ve üniteler içinde düzenlenmiş dersleri çalış.", count: overview.topicCount, label: "yayımlanmış konu", icon: BookOpenText },
    { href: "/tarih/kavramlar", title: "Kavramlar", text: "Tarihî terimleri tanımları ve bağlamlarıyla öğren.", count: overview.conceptCount, label: "yayımlanmış kavram", icon: ScrollText },
    { href: "/tarih/kronoloji", title: "Kronoloji", text: "Olayların zaman içindeki sırasını ve ilişkilerini gör.", count: overview.eventCount, label: "yayımlanmış olay", icon: Clock3 },
    { href: "/tarih/hukumdarlar", title: "Devletler ve hükümdarlar", text: "Bir yıl seç; hangi Türk devletinde hangi hükümdarın bulunduğunu keşfet.", count: HISTORY_RULER_ENTRY_COUNT, label: "kronoloji kaydı", icon: Crown },
    { href: "/tarih/liderler", title: "Tarihî liderler", text: "Hükümdarları, devlet adamlarını ve kurucu liderleri kaynaklı profillerle tanı.", count: HISTORY_LEADERS.length, label: "kaynaklı profil", icon: Landmark },
    { href: "/tarih/haritalar", title: "Tarih haritaları", text: "Tarihî coğrafyayı görsel kaynaklarla incele.", count: overview.mapCount, label: "yayımlanmış harita", icon: Map }
  ];

  return (
    <div className="mx-auto max-w-6xl space-y-7 pb-8">
      <section className="dashboard-welcome relative overflow-hidden rounded-[1.65rem] border border-violet-100 bg-gradient-to-br from-[#faf8ff] via-white to-[#f0f8ff] p-5 shadow-[0_18px_55px_-38px_rgba(91,65,180,.38)] dark:border-slate-700 dark:from-slate-900 dark:via-slate-900 dark:to-slate-800 sm:p-8">
        <div aria-hidden="true" className="pointer-events-none absolute -right-10 -top-16 h-56 w-56 rounded-full border border-violet-200/70 shadow-[0_0_0_18px_rgba(139,92,246,.035),0_0_0_38px_rgba(139,92,246,.025)] dark:border-violet-400/10" />
        <div className="relative max-w-3xl">
          <div className="inline-flex items-center gap-2 rounded-full border border-violet-200 bg-white/80 px-3 py-1.5 text-[10px] font-black uppercase tracking-[.16em] text-violet-800 dark:border-violet-400/20 dark:bg-slate-900 dark:text-violet-200"><Landmark className="h-3.5 w-3.5" /> Tarih çalışma alanı</div>
          <h1 className="mt-4 text-2xl font-black tracking-tight text-slate-950 dark:text-white sm:text-4xl">Tarihi ezberleme, bağlantıları keşfet.</h1>
          <p className="mt-3 max-w-2xl text-sm leading-7 text-slate-600 dark:text-slate-300 sm:text-base">Temel bilgiden tarihsel yoruma ilerle. Konuları, kavramları, olayları ve tarihî coğrafyayı birbiriyle ilişkilendirerek öğren. Her ders kaynak ve editoryal inceleme kapısından geçer.</p>
          <Link href="/tarih/konular" className="mt-5 inline-flex min-h-11 items-center gap-2 rounded-xl bg-violet-600 px-4 py-2.5 text-sm font-extrabold text-white shadow-md shadow-violet-600/15 transition hover:bg-violet-700">Konu anlatımlarına başla <BookOpenText className="h-4 w-4" /></Link>
        </div>
      </section>

      <section className="grid gap-3 sm:grid-cols-2" aria-label="Sınav düzeyine göre Tarih">
        {HISTORY_LEVELS.map((level) => (
          <Link key={level.id} href={"/tarih/konular?duzey=" + level.id} className={`flex min-h-24 items-center justify-between gap-4 rounded-2xl p-5 text-white shadow-md transition hover:-translate-y-0.5 ${level.id === "tyt" ? "bg-sky-700 hover:bg-sky-800" : "bg-violet-600 hover:bg-violet-700"}`}>
            <span><span className="block text-xl font-black">{level.label}</span><span className="mt-1 block text-sm text-white/85">{level.caption}</span></span>
            <ArrowRight className="h-5 w-5 shrink-0" />
          </Link>
        ))}
      </section>

      <section className="grid grid-cols-2 gap-2 sm:grid-cols-5 sm:gap-3" aria-label="Yayımlanmış Tarih içerikleri">
        {[
          ["Dönem", overview.periodCount],
          ["Konu", overview.topicCount],
          ["Kavram", overview.conceptCount],
          ["Kronoloji", overview.eventCount],
          ["Harita", overview.mapCount]
        ].map(([label, value]) => (
          <div key={String(label)} className="rounded-2xl border border-slate-200 bg-white p-4 dark:border-slate-800 dark:bg-slate-900">
            <p className="text-2xl font-black tabular-nums text-slate-950 dark:text-white">{Number(value).toLocaleString("tr-TR")}</p>
            <p className="mt-1 text-xs font-semibold text-slate-500">{label} · yayında</p>
          </div>
        ))}
      </section>

      <section className="space-y-3">
        <div><p className="text-[10px] font-black uppercase tracking-[.16em] text-violet-700 dark:text-violet-300">Çalışma araçları</p><h2 className="mt-1 text-xl font-black tracking-tight">Nasıl çalışmak istersin?</h2></div>
        <div className="grid gap-3 sm:grid-cols-2">
          {modules.map((item) => { const Icon = item.icon; return (
            <Link key={item.href} href={item.href} className="group flex min-h-32 items-start gap-4 rounded-2xl border border-slate-200 bg-white p-5 transition hover:-translate-y-0.5 hover:border-violet-300 hover:shadow-lg dark:border-slate-800 dark:bg-slate-900 dark:hover:border-violet-700">
              <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-violet-50 text-violet-800 dark:bg-violet-400/10 dark:text-violet-200"><Icon className="h-6 w-6" /></span>
              <span className="min-w-0 flex-1"><span className="block font-black">{item.title}</span><span className="mt-1 block text-sm leading-6 text-slate-600 dark:text-slate-400">{item.text}</span><span className="mt-3 block text-xs font-bold text-violet-700 dark:text-violet-300">{item.count.toLocaleString("tr-TR")} {item.label}</span></span>
            </Link>
          ); })}
        </div>
      </section>

      {topics.length < HISTORY_CURRICULUM_TOPIC_COUNT ? <HistoryCurriculumMap publishedTopics={topics} /> : null}
      <p className="text-center text-xs text-slate-500">Temel Tarih öğrenme içerikleri ücretsiz erişim için hazırlanır. Yayınlanmamış başlıklar ders içeriği yerine geçmez.</p>
    </div>
  );
}
