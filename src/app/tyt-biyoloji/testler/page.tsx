import Link from "next/link";
import { ArrowLeft, ArrowRight, ClipboardList, Clock3 } from "lucide-react";
import { PageHeading } from "@/components/page-heading";
import { BRAND } from "@/lib/brand";
import { getBiologyQuizzes } from "@/lib/queries";

export const metadata = {
  title: "TYT Biyoloji Konu Testleri ve Önizleme",
  description: "TYT Biyoloji için açıklamalı konu testlerini çöz; Hücre Bölünmeleri başlığındaki 20 soruluk NetRota önizlemesini dene."
};

export default async function BiologyQuizzesPage() {
  const quizzes = await getBiologyQuizzes();

  return (
    <div className="mx-auto max-w-5xl space-y-6 pb-8">
      <Link href="/tyt-biyoloji" className="inline-flex min-h-10 items-center gap-2 text-sm font-bold text-emerald-700 dark:text-emerald-300">
        <ArrowLeft className="h-4 w-4" /> Biyoloji çalışma merkezine dön
      </Link>
      <PageHeading
        eyebrow="TYT BİYOLOJİ · ÜNİTE 1–2 + HÜCRE BÖLÜNMELERİ ÖNİZLEME"
        title="Yaşam Bilimi ve Hücre – Konu Testleri"
        description="Yaşam Bilimi ve Hücre ünitelerindeki yayımlanmış testleri çöz. Hücre Bölünmeleri için hazırlanan 20 soruluk yayın öncesi önizlemeyi de deneyebilirsin."
        icon={<ClipboardList />}
        meta={`${quizzes.length} yayımlanmış test · 1 önizleme · ${quizzes.reduce((sum: number, quiz: any) => sum + (quiz.quiz_questions?.[0]?.count ?? 0), 0)} yayımlanmış soru`}
      />
      <section className="relative overflow-hidden rounded-2xl border border-emerald-200 bg-gradient-to-br from-emerald-50 via-white to-teal-50 p-5 shadow-sm dark:border-emerald-400/20 dark:from-emerald-950/30 dark:via-slate-900 dark:to-teal-950/20">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <span className="inline-flex items-center gap-2 rounded-full border border-emerald-200 bg-white/80 px-3 py-1.5 text-[10px] font-black tracking-[.12em] text-emerald-800 dark:border-emerald-400/20 dark:bg-slate-950/60 dark:text-emerald-200">
            <span className="flex h-5 w-5 items-center justify-center rounded-full bg-emerald-800 text-[9px] font-black text-white">NR</span>
            {BRAND.name} üretimidir
          </span>
          <span className="rounded-full bg-amber-100 px-3 py-1 text-[10px] font-black tracking-[.1em] text-amber-800 dark:bg-amber-400/10 dark:text-amber-200">YAYIN ÖNCESİ ÖNİZLEME</span>
        </div>
        <h2 className="mt-4 text-lg font-black tracking-tight">Hücre Bölünmeleri – 20 Soru</h2>
        <p className="mt-2 max-w-2xl text-sm leading-6 text-slate-600 dark:text-slate-300">Mitoz ve mayoz konularını 20 özgün soruyla tekrar et. Bu soru seti NetRota için hazırlanmıştır; izinsiz kopyalanamaz veya başka platformlarda yayımlanamaz.</p>
        <div className="mt-4 flex flex-wrap gap-2 text-xs font-bold text-slate-600 dark:text-slate-300">
          <span className="rounded-lg border border-slate-200 bg-white/80 px-3 py-2 dark:border-slate-700 dark:bg-slate-900/70">20 soru</span>
          <span className="rounded-lg border border-slate-200 bg-white/80 px-3 py-2 dark:border-slate-700 dark:bg-slate-900/70">20 dakika</span>
          <span className="rounded-lg border border-slate-200 bg-white/80 px-3 py-2 dark:border-slate-700 dark:bg-slate-900/70">4 kolay · 12 orta · 4 zor</span>
        </div>
        <Link href="/tyt-biyoloji/testler/hucre-bolunmeleri-20-soru-onizleme" className="mt-5 inline-flex min-h-11 w-full items-center justify-center gap-2 rounded-xl bg-emerald-800 px-4 text-sm font-bold text-white hover:bg-emerald-900 sm:w-auto">
          Önizlemeyi çöz <ArrowRight className="h-4 w-4" />
        </Link>
      </section>
      {quizzes.length === 0 ? (
        <div className="rounded-2xl border bg-white p-5 text-sm text-muted-foreground dark:border-slate-800 dark:bg-slate-900">
          Testler henüz veritabanına aktarılmadı. Migration uygulandıktan sonra burada görünecek.
        </div>
      ) : (
        <div className="grid gap-3 sm:grid-cols-2">
          {quizzes.map((quiz: any, index: number) => {
            const count = quiz.quiz_questions?.[0]?.count ?? 0;
            return (
              <article key={quiz.id} className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm transition hover:border-emerald-300 dark:border-slate-800 dark:bg-slate-900">
                <div className="flex items-start justify-between gap-3">
                  <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-emerald-50 text-sm font-black text-emerald-800 dark:bg-emerald-400/10 dark:text-emerald-200">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <span className="rounded-full bg-emerald-50 px-2.5 py-1 text-[10px] font-bold text-emerald-800 dark:bg-emerald-400/10 dark:text-emerald-200">Konu testi</span>
                </div>
                <h2 className="mt-4 text-base font-extrabold leading-6">{quiz.title}</h2>
                <p className="mt-2 min-h-12 text-xs leading-5 text-muted-foreground">{quiz.description}</p>
                <div className="mt-4 flex flex-wrap gap-3 text-xs font-semibold text-slate-500 dark:text-slate-400">
                  <span className="inline-flex items-center gap-1.5"><ClipboardList className="h-3.5 w-3.5" /> {count} soru</span>
                  <span className="inline-flex items-center gap-1.5"><Clock3 className="h-3.5 w-3.5" /> {quiz.duration_minutes} dakika</span>
                </div>
                <p className="mt-3 text-[9px] font-black tracking-[.14em] text-emerald-700/70 dark:text-emerald-300/70" title={BRAND.contentNotice}>{BRAND.name} üretimidir</p>
                <Link href={`/tyt-biyoloji/testler/${quiz.slug}`} className="mt-5 inline-flex min-h-11 w-full items-center justify-center gap-2 rounded-xl bg-emerald-700 px-4 text-sm font-bold text-white hover:bg-emerald-800">
                  Teste başla <ArrowRight className="h-4 w-4" />
                </Link>
              </article>
            );
          })}
        </div>
      )}
      <div className="rounded-2xl border border-emerald-200 bg-emerald-50/70 p-4 text-xs leading-6 text-emerald-950 dark:border-emerald-400/15 dark:bg-emerald-400/5 dark:text-emerald-100">
        <p className="font-extrabold">Test sistemi</p>
        <p className="mt-1">Bu testler mevcut ortak test motorunu kullanır. Giriş yapmadan da çözebilirsin; oturum açtığında sonuçların mevcut kişisel deneme geçmişine kaydedilir. Dört yanlış bir doğruyu götürür.</p>
      </div>
    </div>
  );
}
