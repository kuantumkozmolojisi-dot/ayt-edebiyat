"use client";

import { useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import { setQuizPublication } from "@/app/admin/actions";

export type QuizAdminRow = {
  id: string;
  title: string;
  slug: string;
  description: string | null;
  duration_minutes: number;
  kind: string;
  subject: string;
  published: boolean;
  questionCount: number;
  readyQuestionCount: number;
};

function subjectLabel(subject: string) {
  if (subject === "tyt_biyoloji") return "TYT Biyoloji";
  if (subject === "tyt_tarih") return "TYT Tarih";
  return "AYT Edebiyat";
}

export function QuizPublicationManager({ quizzes }: { quizzes: QuizAdminRow[] }) {
  const router = useRouter();
  const [search, setSearch] = useState("");
  const [pendingId, setPendingId] = useState<string | null>(null);
  const [error, setError] = useState("");
  const [notice, setNotice] = useState("");

  const filtered = useMemo(() => {
    const term = search.trim().toLocaleLowerCase("tr-TR");
    return quizzes.filter((quiz) => !term || [
      quiz.title, quiz.slug, quiz.subject, quiz.description ?? ""
    ].join(" ").toLocaleLowerCase("tr-TR").includes(term));
  }, [quizzes, search]);

  async function toggle(quiz: QuizAdminRow) {
    if (pendingId) return;
    const next = !quiz.published;
    if (next && (quiz.questionCount < 1 || quiz.questionCount !== quiz.readyQuestionCount)) {
      setError("Bu testte yayın koşullarını karşılamayan sorular var. Önce soru yönetiminden tamamını incele.");
      return;
    }
    setPendingId(quiz.id);
    setError("");
    setNotice("");
    try {
      await setQuizPublication(quiz.id, next);
      setNotice(next ? "Test yayınlandı." : "Test yayından kaldırıldı.");
      router.refresh();
    } catch (cause) {
      setError(cause instanceof Error ? cause.message : "Test yayın durumu değiştirilemedi.");
    } finally {
      setPendingId(null);
    }
  }

  const publishedCount = quizzes.filter((quiz) => quiz.published).length;
  const draftCount = quizzes.length - publishedCount;

  return (
    <div className="space-y-4">
      <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
        <div className="rounded-2xl border bg-card p-4"><p className="text-xs text-muted-foreground">Toplam test</p><p className="mt-1 text-2xl font-black tabular-nums">{quizzes.length}</p></div>
        <div className="rounded-2xl border bg-card p-4"><p className="text-xs text-muted-foreground">Yayında</p><p className="mt-1 text-2xl font-black tabular-nums">{publishedCount}</p></div>
        <div className="col-span-2 rounded-2xl border bg-card p-4 sm:col-span-1"><p className="text-xs text-muted-foreground">Taslak / kapalı</p><p className="mt-1 text-2xl font-black tabular-nums">{draftCount}</p></div>
      </div>

      {notice ? <p role="status" className="rounded-xl border border-emerald-200 bg-emerald-50 px-4 py-3 text-sm text-emerald-800 dark:border-emerald-400/20 dark:bg-emerald-400/10 dark:text-emerald-200">{notice}</p> : null}
      {error ? <p role="alert" className="rounded-xl border border-rose-200 bg-rose-50 px-4 py-3 text-sm text-rose-800 dark:border-rose-400/20 dark:bg-rose-400/10 dark:text-rose-200">{error}</p> : null}

      <div>
        <label htmlFor="quiz-admin-search" className="mb-2 block text-sm font-bold">Test ara</label>
        <input id="quiz-admin-search" value={search} onChange={(event) => setSearch(event.target.value)} placeholder="Test adı, ders veya slug..." className="h-11 w-full rounded-xl border border-input bg-background px-3 text-sm outline-none focus-visible:ring-2 focus-visible:ring-ring" />
      </div>

      <div className="space-y-3">
        {filtered.map((quiz) => {
          const ready = quiz.questionCount > 0 && quiz.questionCount === quiz.readyQuestionCount;
          return (
            <article key={quiz.id} className="rounded-2xl border bg-card p-4">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="rounded-full bg-primary/10 px-2.5 py-1 text-xs font-bold text-primary">{subjectLabel(quiz.subject)}</span>
                <span className={"rounded-full px-2.5 py-1 text-xs font-bold " + (quiz.published ? "bg-emerald-500/10 text-emerald-700 dark:text-emerald-300" : "bg-muted text-muted-foreground")}>{quiz.published ? "Yayında" : "Taslak"}</span>
              </div>
              <h2 className="mt-3 font-extrabold leading-6">{quiz.title}</h2>
              <p className="mt-1 text-xs text-muted-foreground">{quiz.slug} · {quiz.duration_minutes} dk · {quiz.kind === "deneme" ? "Deneme" : "Konu testi"}</p>
              <div className="mt-3 flex flex-wrap gap-x-4 gap-y-1 text-xs text-muted-foreground">
                <span>{quiz.questionCount} atanmış soru</span>
                <span className={ready ? "font-semibold text-emerald-700 dark:text-emerald-300" : "font-semibold text-amber-700 dark:text-amber-300"}>{quiz.readyQuestionCount}/{quiz.questionCount} yayın koşulunu karşılıyor</span>
              </div>
              <button
                type="button"
                onClick={() => void toggle(quiz)}
                disabled={pendingId !== null || (!quiz.published && !ready)}
                className={"mt-4 min-h-10 w-full rounded-xl px-4 py-2 text-sm font-bold disabled:cursor-not-allowed disabled:opacity-45 sm:w-auto " + (quiz.published ? "border border-rose-200 text-rose-700 hover:bg-rose-50 dark:border-rose-400/20 dark:text-rose-300" : "bg-primary text-primary-foreground hover:opacity-90")}
              >
                {pendingId === quiz.id ? "Güncelleniyor..." : quiz.published ? "Yayından kaldır" : ready ? "Yayımla" : "Yayın koşulları eksik"}
              </button>
            </article>
          );
        })}
        {filtered.length === 0 ? <div className="rounded-2xl border border-dashed p-8 text-center text-sm text-muted-foreground">Eşleşen test bulunamadı.</div> : null}
      </div>
    </div>
  );
}
