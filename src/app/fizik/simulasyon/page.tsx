import Link from "next/link";
import { Activity, ArrowLeft, Download, ExternalLink } from "lucide-react";
import { PageHeading } from "@/components/page-heading";

export const metadata = {
  title: "Fizik Simülasyon Laboratuvarı",
  description: "Hareket ve kuvvet için altı etkileşimli fizik deneyi, canlı ölçümler ve grafikler."
};

const experiments = ["Yatay düzlem", "Eğik düzlem", "Serbest düşme", "Eğik atış", "Çarpışma", "Dairesel hareket"];

export default function PhysicsSimulationPage() {
  return (
    <div className="mx-auto max-w-[1500px] space-y-5 pb-8">
      <PageHeading
        eyebrow="FİZİK · ETKİLEŞİMLİ LABORATUVAR"
        title="Fizik Simülasyon Laboratuvarı"
        description="Hareket ve kuvvet konularını deneyerek öğren. Parametreleri değiştir, hareketi çalıştır veya adım adım ilerlet; ölçümleri ve grafikleri aynı anda incele."
        icon={<Activity />}
        action={<Link href="/fizik" className="inline-flex min-h-10 items-center gap-2 rounded-xl border px-3 text-xs font-bold transition hover:bg-muted"><ArrowLeft className="h-4 w-4" /> Fizik alanına dön</Link>}
      />
      <section className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border bg-card p-4">
        <div className="min-w-0">
          <p className="text-xs font-extrabold">Laboratuvardaki deneyler</p>
          <div className="mt-2 flex flex-wrap gap-1.5">
            {experiments.map((experiment, index) => <span key={experiment} className="rounded-full border bg-muted/50 px-2.5 py-1 text-[10px] font-semibold text-muted-foreground">{String(index + 1).padStart(2, "0")} · {experiment}</span>)}
          </div>
        </div>
        <div className="flex flex-wrap gap-2">
          <a href="/fizik-horizontal-verileri.csv" download className="inline-flex min-h-10 items-center justify-center gap-2 rounded-xl border px-3 text-xs font-bold transition hover:bg-muted"><Download className="h-4 w-4" /> Örnek CSV verisini indir</a>
          <a href="/fizik-laboratuvari.html" target="_blank" rel="noreferrer" className="inline-flex min-h-10 items-center justify-center gap-2 rounded-xl bg-slate-900 px-3 text-xs font-bold text-white transition hover:bg-slate-700 dark:bg-slate-100 dark:text-slate-950 dark:hover:bg-white"><ExternalLink className="h-4 w-4" /> Ayrı sekmede aç</a>
        </div>
      </section>
      <section className="overflow-hidden rounded-3xl border border-slate-800 bg-[#0a1220] shadow-xl shadow-slate-950/10">
        <iframe src="/fizik-laboratuvari.html" title="Etkileşimli Fizik Laboratuvarı — Hareket ve Kuvvet" className="block h-[2800px] w-full border-0 sm:h-[2350px] md:h-[1450px] xl:h-[1320px]" sandbox="allow-scripts allow-downloads" loading="eager" />
      </section>
      <p className="px-1 text-center text-[10px] leading-5 text-muted-foreground">
        Simülasyon ideal fizik modellerini kullanır; hava direnci ve ayrıca belirtilmeyen dış etkiler hesaba katılmaz. Deney ekranındaki CSV ve PNG düğmeleri mevcut sahneye ait çıktıyı indirir.
      </p>
    </div>
  );
}
