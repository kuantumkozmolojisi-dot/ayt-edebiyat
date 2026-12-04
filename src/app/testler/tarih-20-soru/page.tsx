import Link from "next/link";
import { ArrowLeft, Landmark } from "lucide-react";
import { SubjectPracticeTest } from "@/components/subject-practice-test";
import { HISTORY_PRACTICE_TEST_QUESTIONS } from "@/lib/subject-practice-question-bank";

export const metadata = {
  title: "Tarih · 20 Soruluk Özgün Deneme",
  description: "YKS Tarih konularından 20 özgün soruluk süreli önizleme denemesi."
};

export default function HistoryPracticeTestPage() {
  return (
    <main className="mx-auto max-w-4xl space-y-5 pb-8">
      <Link href="/testler?ders=tarih" className="inline-flex min-h-10 items-center gap-2 text-sm font-bold text-muted-foreground transition hover:text-foreground">
        <ArrowLeft className="h-4 w-4" /> Test kataloğuna dön
      </Link>

      <section className="rounded-3xl border border-amber-200 bg-gradient-to-br from-amber-50 via-white to-yellow-50 p-5 dark:border-amber-400/20 dark:from-amber-950/30 dark:via-slate-900 dark:to-yellow-950/10 sm:p-6">
        <span className="inline-flex items-center gap-2 rounded-full border border-amber-200 bg-white/80 px-3 py-1.5 text-[10px] font-black tracking-[.12em] text-amber-900 dark:border-amber-400/20 dark:bg-slate-950/50 dark:text-amber-200">
          <Landmark className="h-3.5 w-3.5" /> TARİH · ÖNİZLEME
        </span>
        <h1 className="mt-3 text-2xl font-black tracking-tight text-slate-950 dark:text-white">20 soruluk Tarih denemesi</h1>
        <p className="mt-2 text-sm leading-6 text-slate-600 dark:text-slate-300">
          Anadolu Selçuklu tarihinden Millî Mücadele kronolojisine uzanan özgün sorularla bilgini ölç. Mevcut konu içi 50 Tarih alıştırması bu denemeden ayrı tutulur.
        </p>
        <div className="mt-4 flex flex-wrap gap-2 text-xs font-bold text-amber-950 dark:text-amber-100">
          <span className="rounded-lg border border-amber-200 bg-white/80 px-3 py-2 dark:border-amber-400/20 dark:bg-slate-950/40">20 soru</span>
          <span className="rounded-lg border border-amber-200 bg-white/80 px-3 py-2 dark:border-amber-400/20 dark:bg-slate-950/40">25 dakika</span>
          <span className="rounded-lg border border-amber-200 bg-white/80 px-3 py-2 dark:border-amber-400/20 dark:bg-slate-950/40">4 kolay · 12 orta · 4 zor</span>
        </div>
      </section>

      <SubjectPracticeTest
        subject="Tarih"
        title="Tarih · Genel Değerlendirme"
        description="Soruların arasında geçiş yapabilir, yanıtlarını değiştirebilir ve süre bitmeden testi teslim edebilirsin."
        questions={HISTORY_PRACTICE_TEST_QUESTIONS}
        durationMinutes={25}
        accent="amber"
      />

      <p className="text-center text-xs leading-5 text-muted-foreground">
        Editoryal güvenlik: kaynak doğrulaması ve içerik incelemesi tamamlanana kadar sorular yalnızca bu önizlemede gösterilir; yayımlanmış soru bankasına veya kalıcı öğrenci geçmişine eklenmez.
      </p>
    </main>
  );
}
