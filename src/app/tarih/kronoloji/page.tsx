import { getHistoryEvents } from "@/lib/history-queries";
import { HistoryChronologyExplorer } from "@/components/history-chronology-explorer";

export const metadata = {
  title: "Tarih Kronolojisi",
  description: "Önemli tarihî olayları dönem ve tarihe göre ara; her olayın doğrulama kaynaklarını incele."
};

export default async function HistoryChronologyPage() {
  const events = await getHistoryEvents();

  return (
    <div className="mx-auto max-w-4xl space-y-6 pb-8">
      <header>
        <p className="text-[10px] font-black uppercase tracking-[.16em] text-amber-800 dark:text-amber-300">Zaman çizgisi</p>
        <h1 className="mt-1 text-2xl font-black tracking-tight sm:text-3xl">Tarih kronolojisi</h1>
        <p className="mt-2 text-sm leading-7 text-slate-600 dark:text-slate-400">
          Olayları MÖ ve MS ayrımına, döneme veya arama terimine göre keşfet.
          Her kayıt yalnızca kaynak doğrulaması ve editoryal inceleme tamamlandığında gösterilir.
        </p>
      </header>
      <HistoryChronologyExplorer events={events} />
    </div>
  );
}
