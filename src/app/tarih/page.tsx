import Link from "next/link";
import { BookOpenText, Clock3, Landmark, Map, ScrollText } from "lucide-react";
import { getHistoryOverview } from "@/lib/history-queries";
import { HISTORY_CURRICULUM } from "@/lib/history-curriculum";

export const metadata = {
  title: "Tarih Öğrenme Alanı",
  description: "YKS Tarih için konu anlatımları, kavramlar, kronoloji ve tarih haritaları."
};

export default async function HistoryHomePage() {
  const overview = await getHistoryOverview();
  const modules = [
    { href: "/tarih/konular", title: "Konu anlatımları", text: "Dönem ve üniteler içinde düzenlenmiş tarih dersleri.", count: overview.topicCount, label: "yayındaki konu", icon: BookOpenText },
    { href: "/tarih/kavramlar", title: "Kavramlar", text: "Tarihî terimleri dönemleri ve bağlamlarıyla öğren.", count: overview.conceptCount, label: "yayındaki kavram", icon: ScrollText },
    { href: "/tarih/kronoloji", title: "Kronoloji", text: "Olayların zaman içindeki sırasını ve ilişkilerini gör.", count: overview.eventCount, label: "yayındaki olay", icon: Clock3 },
    { href: "/tarih/haritalar", title: "Tarih haritaları", text: "Tarihî coğrafyayı görsel kaynaklarla incele.", count: overview.mapCount, label: "yayındaki harita", icon: Map }
  ];

  return <div className="mx-auto max-w-6xl space-y-6 pb-8">
    <section className="relative overflow-hidden rounded-[2rem] border border-slate-800 bg-gradient-to-br from-[#101b2a] via-[#182638] to-[#49341e] p-6 text-white shadow-xl sm:p-9">
      <div aria-hidden="true" className="pointer-events-none absolute -right-14 -top-20 h-64 w-64 rounded-full border border-amber-100/15 shadow-[0_0_0_24px_rgba(245,190,100,.035),0_0_0_50px_rgba(245,190,100,.025)]" />
      <div className="relative max-w-3xl">
        <div className="inline-flex items-center gap-2 rounded-full border border-amber-100/20 bg-white/5 px-3 py-1.5 text-[10px] font-black uppercase tracking-[.18em] text-amber-100"><Landmark className="h-3.5 w-3.5" /> Tarih çalışma alanı</div>
        <h1 className="mt-5 text-3xl font-black tracking-tight sm:text-4xl">Tarihi ezberleme, bağlantıları keşfet.</h1>
        <p className="mt-3 max-w-2xl text-sm leading-7 text-slate-200 sm:text-base">Konuları, kavramları, olayları ve tarihî coğrafyayı birbiriyle ilişkilendirerek öğren. İçerikler kaynak kontrolünden geçmeden yayımlanmaz.</p>
        <Link href="/tarih/konular" className="mt-6 inline-flex min-h-11 items-center gap-2 rounded-xl bg-amber-300 px-4 py-2.5 text-sm font-black text-slate-950 transition hover:bg-amber-200">Konulara göz at <BookOpenText className="h-4 w-4" /></Link>
      </div>
    </section>
    <section className="grid grid-cols-2 gap-3 sm:grid-cols-5">
      {[["Dönem",overview.periodCount],["Konu",overview.topicCount],["Kavram",overview.conceptCount],["Kronoloji",overview.eventCount],["Harita",overview.mapCount]].map(([label,value]) => <div key={String(label)} className="rounded-2xl border border-slate-200 bg-white p-4 dark:border-slate-800 dark:bg-slate-900"><p className="text-2xl font-black tabular-nums">{Number(value).toLocaleString("tr-TR")}</p><p className="mt-1 text-xs font-semibold text-slate-500">{label}</p></div>)}
    </section>
    <section>
      <div className="mb-3"><p className="text-[10px] font-black uppercase tracking-[.16em] text-amber-800 dark:text-amber-300">Keşfet</p><h2 className="mt-1 text-xl font-black">Nasıl çalışmak istersin?</h2></div>
      <div className="grid gap-3 sm:grid-cols-2">{modules.map((item) => { const Icon = item.icon; return <Link key={item.href} href={item.href} className="group flex min-h-36 items-start gap-4 rounded-2xl border border-slate-200 bg-white p-5 transition hover:-translate-y-0.5 hover:border-amber-300 hover:shadow-lg dark:border-slate-800 dark:bg-slate-900 dark:hover:border-amber-700"><span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-amber-50 text-amber-800 dark:bg-amber-400/10 dark:text-amber-200"><Icon className="h-6 w-6" /></span><span className="min-w-0 flex-1"><span className="block font-black">{item.title}</span><span className="mt-1 block text-sm leading-6 text-slate-600 dark:text-slate-400">{item.text}</span><span className="mt-3 block text-xs font-bold text-amber-800 dark:text-amber-300">{item.count.toLocaleString("tr-TR")} {item.label}</span></span></Link>; })}</div>
    </section>
    {overview.topicCount === 0 ? <section className="space-y-4"><div><p className="text-[10px] font-black uppercase tracking-[.16em] text-amber-800 dark:text-amber-300">Çalışma haritası</p><h2 className="mt-1 text-xl font-black">TYT–AYT tarih konu rotası</h2><p className="mt-1 text-sm leading-6 text-slate-600 dark:text-slate-400">MEB/OGM kaynaklarıyla karşılaştırılmış başlık planı. Bu liste konu anlatımı yerine geçmez; özgün metin ve kaynak incelemesi tamamlandıkça başlıklar açılır.</p></div><div className="grid gap-3 sm:grid-cols-2">{HISTORY_CURRICULUM.map((section,index) => <article key={section.title} className="rounded-2xl border border-slate-200 bg-white p-4 dark:border-slate-800 dark:bg-slate-900"><div className="flex items-start gap-3"><span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-amber-50 text-xs font-black text-amber-900 dark:bg-amber-400/10 dark:text-amber-200">{String(index+1).padStart(2,"0")}</span><div className="min-w-0 flex-1"><p className="text-[10px] font-black uppercase tracking-[.12em] text-amber-800 dark:text-amber-300">{section.group}</p><h3 className="mt-1 font-black">{section.title}</h3><ul className="mt-2 space-y-1.5">{section.topics.map((topic) => <li key={topic} className="flex gap-2 text-xs leading-5 text-slate-600 dark:text-slate-400"><span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-amber-600"/>{topic}</li>)}</ul></div></div></article>)}</div><p className="text-xs leading-5 text-slate-500">Başlık planı 2025–2026 YKS konu dağılımı ve OGM Materyal materyalleriyle karşılaştırılmıştır. Gelecek sınav yılı için resmî kapsam ayrıca kontrol edilir.</p></section> : null}
    <p className="text-center text-xs text-slate-500">Temel Tarih öğrenme içerikleri ücretsiz erişim için tasarlanmıştır.</p>
  </div>;
}
