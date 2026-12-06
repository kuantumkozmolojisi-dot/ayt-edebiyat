import { Clock3 } from "lucide-react";
import { PageHeading } from "@/components/page-heading";
import { getHistoryEvents } from "@/lib/history-queries";
import { HistoryChronologyExplorer } from "@/components/history-chronology-explorer";

export const dynamic = "force-dynamic";
export const revalidate = 0;
export const metadata = {
  title: "Tarih Kronolojisi",
  description: "Önemli tarihî olayları dönem ve tarihe göre ara; her olayın doğrulama kaynaklarını incele."
};

export default async function HistoryChronologyPage() {
  const events = await getHistoryEvents();
  return (
    <div className="mx-auto max-w-5xl space-y-6 pb-8">
      <PageHeading
        eyebrow="TARİH ÇALIŞMA ARAÇLARI"
        title="Tarih Kronolojisi"
        description="Olayları MÖ ve MS ayrımına, döneme veya arama terimine göre keşfet. Yalnızca tarih ve kaynak kontrolü tamamlanan kayıtlar gösterilir."
        icon={<Clock3 />}
        meta={events.length.toLocaleString("tr-TR") + " yayımlanmış olay"}
      />
      {events.length ? <HistoryChronologyExplorer events={events} /> : <section className="rounded-2xl border border-dashed border-violet-200 bg-violet-50/60 p-6 dark:border-violet-400/20 dark:bg-violet-400/5">
        <h2 className="font-black">Kronoloji arşivi hazırlanıyor</h2>
        <p className="mt-2 text-sm leading-7 text-slate-600 dark:text-slate-300">Önemli olaylar, tarihleri ve neden-sonuç ilişkileri doğrulandıktan sonra bu zaman çizelgesine eklenecek. Henüz yayımlanmış olay kaydı bulunmuyor.</p>
      </section>}
    </div>
  );
}
