import Link from "next/link";
import { ArrowLeft, Atom } from "lucide-react";
import { SubjectPracticeTest } from "@/components/subject-practice-test";
import { PHYSICS_PRACTICE_TEST_QUESTIONS } from "@/lib/subject-practice-question-bank";

export const metadata = {
  title: "Fizik · 20 Soruluk Özgün Deneme",
  description: "TYT ve AYT fizik kazanımlarından 20 özgün soruluk süreli önizleme denemesi."
};

export default function PhysicsPracticeTestPage() {
  return (
    <main className="mx-auto max-w-4xl space-y-5 pb-8">
      <Link href="/testler?ders=fizik" className="inline-flex min-h-10 items-center gap-2 text-sm font-bold text-muted-foreground transition hover:text-foreground">
        <ArrowLeft className="h-4 w-4" /> Test kataloğuna dön
      </Link>

      <section className="rounded-3xl border border-sky-200 bg-gradient-to-br from-sky-50 via-white to-indigo-50 p-5 dark:border-sky-400/20 dark:from-sky-950/30 dark:via-slate-900 dark:to-indigo-950/10 sm:p-6">
        <span className="inline-flex items-center gap-2 rounded-full border border-sky-200 bg-white/80 px-3 py-1.5 text-[10px] font-black tracking-[.12em] text-sky-900 dark:border-sky-400/20 dark:bg-slate-950/50 dark:text-sky-200">
          <Atom className="h-3.5 w-3.5" /> FİZİK · ÖNİZLEME
        </span>
        <h1 className="mt-3 text-2xl font-black tracking-tight text-slate-950 dark:text-white">20 soruluk Fizik denemesi</h1>
        <p className="mt-2 text-sm leading-6 text-slate-600 dark:text-slate-300">
          Vektörler ve hareketten elektrik, dalgalar ve transformatörlere uzanan özgün sorularla temel bağıntıları ve kavramları pekiştir. Mevcut 100 Fizik konu anlatımı korunur.
        </p>
        <div className="mt-4 flex flex-wrap gap-2 text-xs font-bold text-sky-950 dark:text-sky-100">
          <span className="rounded-lg border border-sky-200 bg-white/80 px-3 py-2 dark:border-sky-400/20 dark:bg-slate-950/40">20 soru</span>
          <span className="rounded-lg border border-sky-200 bg-white/80 px-3 py-2 dark:border-sky-400/20 dark:bg-slate-950/40">25 dakika</span>
          <span className="rounded-lg border border-sky-200 bg-white/80 px-3 py-2 dark:border-sky-400/20 dark:bg-slate-950/40">4 kolay · 12 orta · 4 zor</span>
        </div>
      </section>

      <SubjectPracticeTest
        subject="Fizik"
        title="Fizik · Genel Değerlendirme"
        description="İşlem basamaklarını düşünerek ilerle; soru haritasıyla yanıtladığın ve boş bıraktığın sorular arasında geçiş yap."
        questions={PHYSICS_PRACTICE_TEST_QUESTIONS}
        durationMinutes={25}
        accent="sky"
      />

      <p className="text-center text-xs leading-5 text-muted-foreground">
        Editoryal güvenlik: kaynak doğrulaması ve içerik incelemesi tamamlanana kadar sorular yalnızca bu önizlemede gösterilir; yayımlanmış soru bankasına veya kalıcı öğrenci geçmişine eklenmez.
      </p>
    </main>
  );
}
