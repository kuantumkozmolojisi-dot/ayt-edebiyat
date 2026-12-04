import Link from "next/link";
import { ArrowRight, ShieldCheck, Swords } from "lucide-react";

export const metadata = {
  title: "Tarih Düellosu",
  description: "Tarih'e özel düello deneyimi için ayrılmış çalışma alanı."
};

export default function HistoryDuelPage() {
  return (
    <div className="mx-auto max-w-3xl space-y-5 pb-10">
      <header className="relative overflow-hidden rounded-[1.6rem] border border-[#ebd8dc] bg-gradient-to-br from-[#fff1f2] via-white to-[#f4f1f6] p-6 shadow-[0_18px_55px_-38px_rgba(100,47,63,.27)] sm:p-8">
        <span aria-hidden="true" className="pointer-events-none absolute -right-8 -top-8 h-40 w-40 rounded-full border border-[#e8cbd1] shadow-[0_0_0_16px_rgba(180,70,90,.035)]" />
        <span className="relative flex h-14 w-14 items-center justify-center rounded-2xl bg-[#f7dfe3] text-[#984555]"><Swords className="h-7 w-7" /></span>
        <p className="relative mt-4 text-[10px] font-black uppercase tracking-[.15em] text-[#9a6670]">Tarihe özel oyun alanı</p>
        <h1 className="relative mt-1 text-2xl font-black tracking-tight text-[#27384e] sm:text-3xl">Tarih Düellosu</h1>
        <p className="relative mt-2 max-w-xl text-sm leading-6 text-[#687587]">Tarih sorularıyla bire bir karşılaşma alanı. Edebiyat düello odalarından ve Edebiyat soru bankasından tamamen ayrı çalışacak.</p>
      </header>
      <section className="rounded-2xl border border-[#e4e9ee] bg-white p-5 sm:p-6">
        <div className="flex items-start gap-3">
          <ShieldCheck className="mt-0.5 h-5 w-5 shrink-0 text-[#557b65]" />
          <div>
            <h2 className="font-black text-[#2e4057]">Tarih altyapısı hazırlanıyor</h2>
            <p className="mt-2 text-sm leading-6 text-[#697688]">Gerçek zamanlı eşleşme, Tarih’e özel onaylı soru havuzu ve ayrı maç kayıtları tamamlanmadan oyun başlatılmaz. Bu sayfa şu an bir hazırlık ekranıdır; canlı düello veya sahte rakip üretmez.</p>
          </div>
        </div>
      </section>
      <Link href="/tarih/konular" className="inline-flex min-h-11 items-center gap-2 rounded-xl bg-[#314c70] px-4 py-3 text-sm font-extrabold text-white shadow-sm transition hover:bg-[#253d5e]">Tarih derslerine dön <ArrowRight className="h-4 w-4" /></Link>
    </div>
  );
}
