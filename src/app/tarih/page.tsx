import Link from "next/link";
import {
  ArrowRight,
  BookOpenText,
  Clock3,
  Crown,
  Landmark,
  MapPinned,
  ScrollText,
  Swords
} from "lucide-react";
import { HISTORY_LEVELS } from "@/lib/history-level";
import { HISTORY_RULER_ENTRY_COUNT } from "@/lib/history-rulers";
import { HISTORY_LEADERS } from "@/lib/history-leaders";
import { HISTORY_CURRICULUM_TOPIC_COUNT } from "@/lib/history-curriculum";
import { getHistoryOverview, getHistoryTopics } from "@/lib/history-queries";
import { HistoryCurriculumMap } from "@/components/history-curriculum-map";

export const dynamic = "force-dynamic";
export const revalidate = 0;
export const metadata = {
  title: "Tarih Platformu",
  description: "NetRota Tarih Platformu: kaynakları kontrol edilmiş konu anlatımları, kavramlar, hükümdarlar ve tarihî liderler."
};

export default async function HistoryHomePage() {
  const [overview, topics] = await Promise.all([getHistoryOverview(), getHistoryTopics()]);
  const featureCards = [
    {
      href: "/tarih/konular",
      title: "Tarih Dersleri",
      text: "TYT ve AYT konularını ünite ünite çalış.",
      detail: overview.topicCount.toLocaleString("tr-TR") + " yayımlanmış ders",
      icon: BookOpenText,
      style: "from-[#fff7e7] via-[#fffdf7] to-[#f6ead5] border-[#ead9b9]",
      iconStyle: "bg-[#f4e4c6] text-[#76552b]",
      label: "TYT · AYT"
    },
    {
      href: "/tarih/kavramlar",
      title: "Kazandıran Notlar",
      text: "Kavramları ve derslerin sınav notlarını hızlıca tekrar et.",
      detail: overview.conceptCount.toLocaleString("tr-TR") + " yayımlanmış kavram",
      icon: ScrollText,
      style: "from-[#eef5ff] via-[#fbfdff] to-[#e8f0fb] border-[#d7e3f2]",
      iconStyle: "bg-[#dce9fa] text-[#314f78]",
      label: "HIZLI TEKRAR"
    },
    {
      href: "/tarih/duello",
      title: "Düello",
      text: "Tarih'e özel bilgi karşılaşması alanı.",
      detail: "Tarih düello altyapısı hazırlanıyor",
      icon: Swords,
      style: "from-[#fff0f1] via-[#fffafa] to-[#f8e7e9] border-[#efd2d6]",
      iconStyle: "bg-[#f6dfe2] text-[#963d4d]",
      label: "YAKINDA"
    },
    {
      href: "/tarih/haritalar",
      title: "Seyyah / Harita",
      text: "Tarihî coğrafyayı kaynak kontrolü yapılmış haritalarla keşfet.",
      detail: overview.mapCount.toLocaleString("tr-TR") + " yayımlanmış harita",
      icon: MapPinned,
      style: "from-[#edf7ef] via-[#fbfefa] to-[#e5f1e7] border-[#d1e3d4]",
      iconStyle: "bg-[#dcecdf] text-[#326545]",
      label: "YENİ",
      isNew: true
    }
  ];

  const archiveLinks = [
    { href: "/tarih/hukumdarlar", title: "Devletler ve hükümdarlar", detail: HISTORY_RULER_ENTRY_COUNT.toLocaleString("tr-TR") + " hükümdarlık kaydı", icon: Crown },
    { href: "/tarih/liderler", title: "Tarihî liderler", detail: HISTORY_LEADERS.length.toLocaleString("tr-TR") + " kaynaklı profil", icon: Landmark },
    { href: "/tarih/kronoloji", title: "Kronoloji", detail: overview.eventCount.toLocaleString("tr-TR") + " yayımlanmış olay", icon: Clock3 },
    { href: "/tarih/haritalar", title: "Harita arşivi", detail: overview.mapCount.toLocaleString("tr-TR") + " yayımlanmış harita", icon: MapPinned },
    { href: "/tarih/kavramlar", title: "Kavram sözlüğü", detail: overview.conceptCount.toLocaleString("tr-TR") + " kavram", icon: ScrollText },
    { href: "/tarih/testler", title: "Tarih testleri", detail: "Mevcut konu alıştırmaları", icon: BookOpenText }
  ];

  return (
    <div className="history-screen mx-auto max-w-6xl space-y-6 pb-10">
      <section className="relative overflow-hidden rounded-[1.8rem] border border-[#e8dfd0] bg-gradient-to-br from-[#fffaf0] via-white to-[#f0f4fb] p-5 shadow-[0_18px_55px_-38px_rgba(48,58,78,.24)] sm:p-8">
        <div aria-hidden="true" className="pointer-events-none absolute -right-12 -top-20 h-64 w-64 rounded-full border border-[#e7d9c1] shadow-[0_0_0_18px_rgba(181,145,89,.035),0_0_0_42px_rgba(181,145,89,.025)]" />
        <div className="relative max-w-3xl">
          <span className="inline-flex items-center gap-2 rounded-full border border-[#e8dcc7] bg-white/80 px-3 py-1.5 text-[10px] font-black uppercase tracking-[.16em] text-[#755b36]">
            <Landmark className="h-3.5 w-3.5" /> NetRota · Tarih Platformu
          </span>
          <h1 className="mt-4 text-2xl font-black tracking-tight text-[#1d2b43] sm:text-4xl">Geçmişi keşfet, bağlantıları kur.</h1>
          <p className="mt-3 max-w-2xl text-sm leading-7 text-[#596579] sm:text-base">
            Konu anlatımlarından tarihî şahsiyetlere, kavramlardan haritalara kadar Tarih çalışma alanın. Kaynak ve inceleme kontrolleri tamamlanmış içeriklerle ilerle.
          </p>
          <div className="mt-5 flex flex-wrap gap-2">
            {HISTORY_LEVELS.map((level) => (
              <Link key={level.id} href={"/tarih/konular?duzey=" + level.id} className={"inline-flex min-h-11 items-center gap-2 rounded-xl px-4 py-2.5 text-sm font-extrabold text-white shadow-sm transition hover:-translate-y-0.5 " + (level.id === "tyt" ? "bg-[#314c70] hover:bg-[#253d5e]" : "bg-[#6d4852] hover:bg-[#593943]")}>
                {level.label} konularına git <ArrowRight className="h-4 w-4" />
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section aria-label="Tarih çalışma araçları" className="grid grid-cols-2 gap-3 sm:gap-4">
        {featureCards.map((item) => {
          const Icon = item.icon;
          return (
            <Link key={item.href} href={item.href} className={"group relative flex min-h-[190px] flex-col overflow-hidden rounded-[1.45rem] border bg-gradient-to-br p-4 shadow-[0_10px_28px_-22px_rgba(31,41,55,.32)] transition duration-200 hover:-translate-y-1 hover:shadow-[0_20px_38px_-25px_rgba(31,41,55,.3)] sm:min-h-[220px] sm:p-5 " + item.style}>
              {item.isNew ? <span className="absolute right-3 top-3 rounded-full bg-[#bd3d4b] px-2.5 py-1 text-[9px] font-black tracking-[.12em] text-white shadow-sm">YENİ</span> : null}
              {!item.isNew ? <span className="absolute right-3 top-3 rounded-full bg-white/75 px-2 py-1 text-[8px] font-black tracking-[.12em] text-[#718096]">{item.label}</span> : null}
              <span className={"flex h-12 w-12 items-center justify-center rounded-2xl shadow-sm transition group-hover:scale-105 " + item.iconStyle}>
                <Icon className="h-6 w-6" />
              </span>
              <span className="mt-auto block pt-5">
                <span className="block text-base font-black leading-5 text-[#24334b] sm:text-lg">{item.title}</span>
                <span className="mt-1.5 block text-xs leading-5 text-[#5d6879] sm:text-sm">{item.text}</span>
                <span className="mt-3 flex items-center justify-between gap-2 text-[10px] font-extrabold text-[#45556d] sm:text-xs">
                  <span>{item.detail}</span><ArrowRight className="h-4 w-4 shrink-0 transition group-hover:translate-x-1" />
                </span>
              </span>
            </Link>
          );
        })}
      </section>

      <section className="rounded-[1.45rem] border border-[#e0e5eb] bg-white/90 p-4 shadow-[0_8px_28px_-24px_rgba(31,41,55,.28)] sm:p-5">
        <div className="flex items-center justify-between gap-3">
          <div>
            <p className="text-[10px] font-black uppercase tracking-[.16em] text-[#8b6d4b]">İçerik arşivi</p>
            <h2 className="mt-1 text-lg font-black text-[#26364c]">Tarih kütüphanen</h2>
          </div>
          <span className="rounded-full bg-[#f5f1e9] px-3 py-1.5 text-[10px] font-bold text-[#78664b]">Tüm araçlar</span>
        </div>
        <div className="mt-4 grid grid-cols-2 gap-2 sm:grid-cols-3">
          {archiveLinks.map((item) => {
            const Icon = item.icon;
            return (
              <Link key={item.href + item.title} href={item.href} className="flex min-h-[82px] items-center gap-3 rounded-xl border border-[#edf0f3] bg-[#fbfcfd] p-3 transition hover:border-[#d7c6a8] hover:bg-[#fffaf1]">
                <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[#f2eee7] text-[#756144]"><Icon className="h-4 w-4" /></span>
                <span className="min-w-0"><span className="block text-xs font-black leading-4 text-[#2c3a50]">{item.title}</span><span className="mt-1 block text-[10px] leading-4 text-[#788394]">{item.detail}</span></span>
              </Link>
            );
          })}
        </div>
      </section>

      <section className="grid grid-cols-2 gap-2 sm:grid-cols-5" aria-label="Yayımlanmış Tarih içerikleri">
        {[
          ["Dönem", overview.periodCount],
          ["Ders", overview.topicCount],
          ["Kavram", overview.conceptCount],
          ["Hükümdar kaydı", HISTORY_RULER_ENTRY_COUNT],
          ["Lider profili", HISTORY_LEADERS.length]
        ].map(([label, value]) => (
          <div key={String(label)} className="rounded-2xl border border-[#e5e8ec] bg-white px-3 py-3 shadow-[0_5px_20px_-18px_rgba(31,41,55,.28)]">
            <p className="text-xl font-black tabular-nums text-[#26364c] sm:text-2xl">{Number(value).toLocaleString("tr-TR")}</p>
            <p className="mt-1 text-[10px] font-semibold text-[#788394]">{label}</p>
          </div>
        ))}
      </section>

      {topics.length < HISTORY_CURRICULUM_TOPIC_COUNT ? <HistoryCurriculumMap publishedTopics={topics} /> : null}
      <p className="px-2 text-center text-[11px] leading-5 text-[#8993a1]">Yayımlanmamış konu, harita veya kronoloji taslakları arşiv sayısına dâhil edilmez. Tarih’in temel öğrenme içerikleri ücretsiz erişim için hazırlanır.</p>
    </div>
  );
}
