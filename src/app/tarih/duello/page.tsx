import Link from "next/link";
import { ArrowLeftRight, ShieldCheck, Swords } from "lucide-react";

export const metadata = { title: "Tarih Düellosu", description: "Tarih soru ve oyun verileri için ayrı geliştirilecek düello alanı." };

export default function HistoryDuelPage() {
  return <div className="mx-auto max-w-3xl space-y-5 pb-8">
    <header className="rounded-3xl border border-rose-100 bg-gradient-to-br from-[#fff1f0] to-[#f8e5e4] p-6 dark:border-rose-900/40 dark:from-[#382329] dark:to-[#2d2027]">
      <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-white/80 text-rose-800 dark:bg-slate-950/40 dark:text-rose-200"><Swords className="h-6 w-6" /></span>
      <p className="mt-4 text-[10px] font-black uppercase tracking-[.16em] text-rose-800 dark:text-rose-200">Tarih'e özel oyun alanı</p>
      <h1 className="mt-2 text-2xl font-black text-slate-950 dark:text-white">Tarih Düellosu</h1>
      <p className="mt-2 text-sm leading-7 text-slate-700 dark:text-slate-300">Bu alan, yalnızca doğrulanmış Tarih soruları ve ayrı oyun oturumlarıyla geliştirilecek. Şu an canlı bir Tarih düellosu başlatılmaz.</p>
    </header>
    <section className="rounded-2xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-slate-900">
      <div className="flex items-center gap-2"><ShieldCheck className="h-5 w-5 text-emerald-700 dark:text-emerald-300" /><h2 className="font-black">Veri sınırı korunuyor</h2></div>
      <p className="mt-2 text-sm leading-7 text-slate-600 dark:text-slate-300">Edebiyat'ın canlı düello odaları, soru havuzu, puanlaması ve maç geçmişi bu modüle bağlanmaz. Tarih düellosu ancak kendi soru kaynağı, oturum akışı ve güvenli sunucu tarafı puanlaması hazır olduğunda açılacak.</p>
      <Link href="/tarih" className="mt-4 inline-flex min-h-10 items-center gap-2 rounded-xl border border-slate-200 px-3 py-2 text-sm font-bold text-slate-700 dark:border-slate-700 dark:text-slate-200"><ArrowLeftRight className="h-4 w-4" /> Tarih ana sayfasına dön</Link>
    </section>
  </div>;
}
