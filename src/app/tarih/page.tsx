import Link from "next/link";
import { ArrowLeft, BookOpenText, ShieldCheck } from "lucide-react";
import { PageHeading } from "@/components/page-heading";

export const metadata = {
  title: "Tarih Çalışma Merkezi",
  description: "Tarih dersi için bağımsız çalışma alanı."
};

export default function HistoryPage() {
  return (
    <div className="mx-auto max-w-5xl space-y-6 pb-8">
      <Link href="/" className="inline-flex min-h-10 items-center gap-2 text-sm font-bold text-amber-700 hover:text-amber-800 dark:text-amber-300">
        <ArrowLeft className="h-4 w-4" /> Ders seçimine dön
      </Link>
      <PageHeading
        eyebrow="TYT · AYT"
        title="Tarih Çalışma Merkezi"
        description="Tarih dersi, Edebiyat ve Biyoloji'den bağımsız bir çalışma alanı olarak burada yer alacak."
        icon={<BookOpenText />}
        meta="Hazırlanıyor"
      />
      <section className="rounded-3xl border border-amber-200/70 bg-gradient-to-br from-amber-50 to-white p-5 dark:border-amber-400/15 dark:from-amber-950/30 dark:to-slate-900 sm:p-7">
        <div className="flex items-center gap-2 text-sm font-extrabold text-amber-900 dark:text-amber-100">
          <ShieldCheck className="h-5 w-5" /> Kaynak ve doğrulama aşaması
        </div>
        <h2 className="mt-3 text-xl font-black tracking-tight">Tarih çalışma alanı hazırlanıyor.</h2>
        <p className="mt-2 max-w-2xl text-sm leading-6 text-muted-foreground">
          Konu anlatımları ve sorular, güvenilir kaynaklarla doğrulanıp editoryal incelemeden geçtikten sonra bu alana eklenecek.
          Mevcut Edebiyat çalışma alanı ve test sistemi bundan bağımsız kalacak.
        </p>
      </section>
    </div>
  );
}
