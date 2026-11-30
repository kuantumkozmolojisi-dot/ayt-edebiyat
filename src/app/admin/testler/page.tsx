import Link from "next/link";
import { redirect } from "next/navigation";
import { ArrowLeft, ClipboardList } from "lucide-react";
import { getCurrentUser } from "@/lib/auth";
import { createSupabaseServerClient } from "@/lib/supabase/server";
import { QuizPublicationManager, type QuizAdminRow } from "@/components/admin/quiz-publication-manager";

export const metadata = { title: "Test Yayın Yönetimi" };
export const dynamic = "force-dynamic";
export const revalidate = 0;

export default async function AdminQuizzesPage() {
  const current = await getCurrentUser();
  if (!current) redirect("/giris?next=/admin/testler");
  if (current.profile?.role !== "admin") redirect("/panel");

  const supabase = createSupabaseServerClient();
  const { data: quizRows, error: quizError } = await supabase
    .from("quizzes")
    .select("id, title, slug, description, duration_minutes, kind, subject, published, quiz_questions(question_id)")
    .order("created_at", { ascending: false })
    .limit(200);

  if (quizError) {
    return <div className="rounded-2xl border p-6"><h1 className="text-2xl font-black">Test Yayın Yönetimi</h1><p className="mt-3 text-sm text-destructive">Testler yüklenemedi. Yönetici RLS izinlerini ve veritabanı bağlantısını kontrol et.</p></div>;
  }

  const rawQuizzes = quizRows ?? [];
  const questionIds = Array.from(new Set(rawQuizzes.flatMap((quiz: any) =>
    (quiz.quiz_questions ?? []).map((link: any) => link.question_id).filter(Boolean)
  )));
  const { data: questionRows, error: questionError } = questionIds.length
    ? await supabase.from("questions")
        .select("id, published, source_verified, needs_review, reviewed_at, source_title, source_url")
        .in("id", questionIds)
    : { data: [], error: null };

  const statusById = new Map((questionRows ?? []).map((question: any) => [question.id, question]));
  const quizzes: QuizAdminRow[] = rawQuizzes.map((quiz: any) => {
    const ids = (quiz.quiz_questions ?? []).map((link: any) => link.question_id).filter(Boolean);
    const statuses = ids.map((id: string) => statusById.get(id) as any).filter(Boolean);
    const readyQuestionCount = statuses.filter((question: any) =>
      question.published === true &&
      question.source_verified === true &&
      question.needs_review === false &&
      Boolean(question.reviewed_at) &&
      Boolean(String(question.source_title ?? "").trim()) &&
      /^https:\/\//i.test(String(question.source_url ?? ""))
    ).length;
    return {
      id: quiz.id,
      title: quiz.title,
      slug: quiz.slug,
      description: quiz.description,
      duration_minutes: quiz.duration_minutes,
      kind: quiz.kind,
      subject: quiz.subject ?? "ayt_edebiyat",
      published: quiz.published,
      questionCount: ids.length,
      readyQuestionCount
    };
  });

  return (
    <div className="mx-auto max-w-4xl space-y-6">
      <Link href="/admin" className="inline-flex min-h-10 items-center gap-2 text-sm font-bold text-muted-foreground hover:text-foreground"><ArrowLeft className="size-4" /> Yönetim paneli</Link>
      <div>
        <p className="text-xs font-black tracking-[.16em] text-primary">YAYIN KONTROLÜ</p>
        <h1 className="mt-2 flex items-center gap-2 text-3xl font-black"><ClipboardList className="size-7" /> Test Yayın Yönetimi</h1>
        <p className="mt-2 text-sm leading-6 text-muted-foreground">Testleri derslerine göre ara, yayımla veya yayından kaldır. Yayımlama öncesinde testteki her sorunun kaynak doğrulaması ve editoryal incelemesi tamamlanmış olmalı.</p>
      </div>
      {questionError ? <p role="alert" className="rounded-xl border border-rose-200 bg-rose-50 p-4 text-sm text-rose-800 dark:border-rose-400/20 dark:bg-rose-400/10 dark:text-rose-200">Soru yayın durumları tam okunamadı. Güvenlik gereği yayın düğmeleri kapalı kabul edilmeli; RLS izinlerini denetle.</p> : null}
      <QuizPublicationManager quizzes={questionError ? quizzes.map((quiz) => ({ ...quiz, readyQuestionCount: 0 })) : quizzes} />
      <p className="text-xs leading-5 text-muted-foreground">Bir testin yayımlanması yalnızca test kaydını etkinleştirir. Öğrenci ekranında doğru cevap anahtarları gösterilmez; mevcut ortak test motoru ve sunucu tarafı puanlama korunur.</p>
    </div>
  );
}
