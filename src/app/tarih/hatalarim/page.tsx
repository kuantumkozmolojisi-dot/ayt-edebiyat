import Link from "next/link";
import { AlertCircle, BookOpenText, ShieldCheck } from "lucide-react";

export const metadata = { title: "Tarih Hatalarım", description: "Tarih alıştırmaları için hata tekrar alanı." };

export default function HistoryMistakesPage() {
  return <div className="mx-auto max-w-3xl space-y-5 pb-8">
    <header><p className="text-[10px] font-black uppercase tracking-[.16em] text-rose-700 dark:text-rose-300">Kişisel tekrar alanı</p><h1 className="mt-2 text-2xl font-black">Tarih Hatalarım</h1><p className="mt-2 text-sm leading-7 text-slate-600 dark:text-slate-300">Tarih alıştırmalarında kaçırdığın soruları tekrar gözden geçirmek için ayrılmış alan.</p></header>
    <section className="rounded-3xl border border-dashed border-rose-200 bg-rose-50/60 p-6 dark:border-rose-400/20 dark:bg-rose-400/5">
      <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-white text-rose-700 shadow-sm dark:bg-slate-900 dark:text-rose-200"><AlertCircle className="h-6 w-6" /></span>
      <h2 className="mt-4 font-black">Henüz kalıcı Tarih hata geçmişi yok</h2>
      <p className="mt-2 text-sm leading-7 text-slate-600 dark:text-slate-300">Mevcut Tarih alıştırmaları cevapları ve puanı yalnızca açık oturumda tutuyor. Bu nedenle burada geçmiş varmış gibi soru veya istatistik göstermiyoruz. Kalıcı kayıt, Edebiyat denemelerinden ayrı History tablosu ve RLS kuralları hazırlandıktan sonra etkinleştirilecek.</p>
      <Link href="/tarih/testler" className="mt-4 inline-flex min-h-11 items-center gap-2 rounded-xl bg-rose-700 px-4 py-2.5 text-sm font-bold text-white">Tarih testlerine git <BookOpenText className="h-4 w-4" /></Link>
    </section>
    <p className="flex items-center gap-2 text-xs text-slate-500"><ShieldCheck className="h-4 w-4" /> Edebiyat yanlışlar defteri ve deneme geçmişi bu alana bağlanmaz.</p>
  </div>;
}
