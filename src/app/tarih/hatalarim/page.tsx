import Link from "next/link";
import { AlertCircle, ArrowRight, ShieldCheck } from "lucide-react";

export const metadata = {
  title: "Tarih Hatalarım",
  description: "Tarih alıştırmalarında yapılan yanlışların ayrı ve güvenli takip alanı."
};

export default function HistoryMistakesPage() {
  return (
    <div className="mx-auto max-w-3xl space-y-5 pb-10">
      <header className="rounded-[1.5rem] border border-[#eadde0] bg-gradient-to-br from-[#fff5f5] via-white to-[#f4f6fb] p-5 shadow-[0_16px_48px_-35px_rgba(70,39,50,.22)] sm:p-7">
        <span className="inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-[#f8e6e8] text-[#974553]"><AlertCircle className="h-6 w-6" /></span>
        <p className="mt-4 text-[10px] font-black uppercase tracking-[.15em] text-[#9a6670]">Kişisel tekrar alanı</p>
        <h1 className="mt-1 text-2xl font-black tracking-tight text-[#27384e]">Tarih Hatalarım</h1>
        <p className="mt-2 text-sm leading-6 text-[#687587]">Tarih’e ait yanlış cevapların ayrı bir alanda saklanması için bu ekran hazırlandı; kalıcı kayıt altyapısı henüz etkin değil.</p>
      </header>
      <section className="rounded-2xl border border-[#e4e9ee] bg-white p-5 sm:p-6">
        <div className="flex items-start gap-3">
          <ShieldCheck className="mt-0.5 h-5 w-5 shrink-0 text-[#557b65]" />
          <div>
            <h2 className="font-black text-[#2e4057]">Verilerin birbirine karışmaması için</h2>
            <p className="mt-2 text-sm leading-6 text-[#697688]">Mevcut Tarih alıştırmalarında cevaplar ve puan yalnızca oturum sırasında tarayıcıda tutulur. Henüz kullanıcıya özel Tarih yanlış kaydı bulunmadığı için bu sayfada Edebiyat yanlışları gösterilmez ve Tarih cevapları Edebiyat deneme geçmişine yazılmaz.</p>
            <p className="mt-3 text-xs leading-5 text-[#8791a0]">Kalıcı takip, yalnızca ayrı Tarih tabloları ve kullanıcıya özel RLS kurallarıyla eklenecektir.</p>
          </div>
        </div>
      </section>
      <Link href="/tarih/testler" className="inline-flex min-h-11 items-center gap-2 rounded-xl bg-[#314c70] px-4 py-3 text-sm font-extrabold text-white shadow-sm transition hover:bg-[#253d5e]">Tarih alıştırmalarına dön <ArrowRight className="h-4 w-4" /></Link>
    </div>
  );
}
