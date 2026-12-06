import Link from "next/link";
import { ArrowLeft, Atom, FlaskConical } from "lucide-react";
import { PageHeading } from "@/components/page-heading";
import { PhysicsSimulationLab } from "@/components/physics-simulation-lab";
import { AdvancedPhysicsLab } from "@/components/physics-advanced-lab";

export const metadata = {
  title: "25 Deneyli Fizik Simülasyon Laboratuvarı",
  description: "25 etkileşimli fizik deneyi: 3B mekanik, akışkanlar, termodinamik, dalgalar, optik, elektrik ve elektromanyetizma."
};

export default function PhysicsSimulationPage({ searchParams }: { searchParams?: { from?: string } }) {
  return (
    <div className="mx-auto max-w-7xl space-y-7 pb-10">
      <PageHeading
        eyebrow="FİZİK · 25 DENEY · 3B LABORATUVAR"
        title="Fizik Simülasyon Laboratuvarı"
        description="Yeni laboratuvar artık burada başlıyor: 15 yeni 3B deney ve önceki 10 deney. Deneyi seç, düzeneği döndür, parametreleri değiştir ve sonuçları canlı ölç."
        icon={<Atom />}
        meta="25 deney · 15 yeni deney · Canlı grafikler · Formüller · Keşif görevleri"
      />
      {searchParams?.from === "testler" && (
        <Link href="/testler?ders=fizik" className="inline-flex min-h-10 items-center gap-2 rounded-xl border border-sky-200 bg-white px-4 text-xs font-extrabold text-sky-900 transition hover:bg-sky-50 dark:border-sky-400/20 dark:bg-slate-900 dark:text-sky-100 dark:hover:bg-slate-800">
          <ArrowLeft className="h-4 w-4" /> Fizik testlerine geri dön
        </Link>
      )}

      <AdvancedPhysicsLab />

      <section id="onceki-fizik-deneyleri" className="scroll-mt-24 space-y-4 border-t border-slate-200 pt-7 dark:border-slate-800">
        <div className="flex items-start gap-3 rounded-2xl border border-slate-200 bg-slate-50 p-4 dark:border-slate-700 dark:bg-slate-900">
          <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-sky-100 text-sky-800 dark:bg-sky-400/10 dark:text-sky-200"><FlaskConical className="h-5 w-5" /></span>
          <div>
            <p className="text-[10px] font-black tracking-[.14em] text-sky-700 dark:text-sky-300">ÖNCEKİ LABORATUVAR · KORUNDU</p>
            <h2 className="mt-1 text-lg font-black">İlk 10 fizik deneyi</h2>
            <p className="mt-1 text-xs leading-5 text-slate-600 dark:text-slate-300">Daha önce kullandığın hareket, kuvvet, atış, yay, dalga, sarkaç, çarpışma ve yuvarlanma deneyleri burada aynen duruyor.</p>
          </div>
        </div>
        <PhysicsSimulationLab />
      </section>

      <p className="text-center text-[10px] leading-5 text-muted-foreground">
        Simülasyonlar açıklanan ideal fizik varsayımlarına dayanır. Sayısal deneyler eğitim içindir; gerçek sistemlerde ölçüm belirsizliği, rüzgâr, yüzey farklılıkları ve modele alınmayan kuvvetler sonucu değiştirebilir.
      </p>
    </div>
  );
}
