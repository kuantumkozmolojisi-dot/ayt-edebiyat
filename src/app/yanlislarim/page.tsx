import Link from "next/link";
import { redirect } from "next/navigation";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { ClipboardX } from "lucide-react";
import { PageHeading } from "@/components/page-heading";
import { getCurrentUser } from "@/lib/auth";
import { createSupabaseServerClient } from "@/lib/supabase/server";

export const metadata = { title: "Yanlışlarım" };

const optionLabels: Record<string, string> = {
  A: "A", B: "B", C: "C", D: "D", E: "E"
};

type WrongAnswer = {
  id: string;
  selected_option: string | null;
  attempts: any;
  questions: any;
};

export default async function WrongAnswersPage() {
  const current = await getCurrentUser();
  if (!current) redirect("/giris");

  const supabase = createSupabaseServerClient();
  const { data: answerRows, error: answerRowsError } = await supabase
    .from("answers")
    .select(`
      id,
      selected_option,
      is_correct,
      attempts!inner(id, finished_at, quizzes(title, slug)),
      questions!inner(
        id, body, option_a, option_b, option_c, option_d, option_e,
        topics(title, slug), periods(name, slug)
      )
    `)
    .eq("attempts.user_id", current.user.id)
    .eq("is_correct", false)
    .not("selected_option", "is", null)
    .limit(1000);

  const questionIds = [...new Set((answerRows ?? []).map((answer: any) => {
    const question = Array.isArray(answer.questions) ? answer.questions[0] : answer.questions;
    return question?.id;
  }).filter(Boolean))] as string[];

  const { data: feedbackRows, error: feedbackError } = questionIds.length
    ? await supabase.rpc("get_wrong_answer_feedback", { p_question_ids: questionIds })
    : { data: [], error: null };

  const feedbackById = new Map<string, any>(
    (feedbackRows ?? []).map((feedback: any) => [feedback.question_id, feedback])
  );
  const error = answerRowsError || feedbackError;

  const wrongAnswers = ((answerRows ?? []) as unknown as WrongAnswer[])
    .map((answer) => {
      const question = Array.isArray(answer.questions) ? answer.questions[0] : answer.questions;
      const feedback = question?.id ? feedbackById.get(question.id) : null;
      return {
        ...answer,
        questions: question ? {
          ...question,
          correct_option: feedback?.correct_option ?? null,
          explanation: feedback?.explanation ?? null
        } : null
      };
    })
    .sort((a, b) => new Date(b.attempts?.finished_at ?? 0).getTime() - new Date(a.attempts?.finished_at ?? 0).getTime());

  return (
    <div className="mx-auto max-w-4xl space-y-6">
      <PageHeading eyebrow="KİŞİSEL TEKRAR ALANI" title="Hata Defteri" description="Testlerde yanlış işaretlediğin sorular burada hesabına özel olarak birikir. Açıklamaları incele, doğru seçeneği öğren ve eksiklerini tekrar et." icon={<ClipboardX />} meta={`YANLIŞLARIN · KİŞİYE ÖZEL TEKRAR`} />

      {!error && wrongAnswers.length > 0 && (
        <Card className="border-violet-200 bg-violet-50/60 dark:border-violet-400/20 dark:bg-violet-400/5">
          <CardContent className="flex flex-col items-start justify-between gap-3 p-5 sm:flex-row sm:items-center">
            <div>
              <p className="font-bold">Yanlışlarını yeniden çöz</p>
              <p className="mt-1 text-sm text-muted-foreground">Sadece daha önce yanlış cevapladığın sorularla kısa bir tekrar turu yap.</p>
            </div>
            <Link href="/yanlislarim/tekrar" className="inline-flex min-h-11 items-center rounded-xl bg-violet-700 px-5 py-2 text-sm font-bold text-white hover:bg-violet-800">Tekrar turuna başla</Link>
          </CardContent>
        </Card>
      )}

      {error ? (
        <Card>
          <CardContent className="p-6 text-sm text-destructive">
            Yanlışların yüklenirken bir sorun oluştu. Lütfen sayfayı yenileyerek tekrar dene.
          </CardContent>
        </Card>
      ) : (
        <>
          <div className="grid gap-3 sm:grid-cols-2">
            <Card>
              <CardHeader className="pb-2">
                <CardDescription>Yanlış cevap sayısı</CardDescription>
                <CardTitle className="text-3xl tabular-nums">{wrongAnswers.length}</CardTitle>
              </CardHeader>
            </Card>
            <Card>
              <CardHeader className="pb-2">
                <CardDescription>Tekrar önerisi</CardDescription>
                <CardTitle className="text-lg">Önce açıklamaları oku</CardTitle>
              </CardHeader>
            </Card>
          </div>

          {wrongAnswers.length ? (
            <div className="space-y-4">
              {wrongAnswers.map((answer, index) => {
                const question = Array.isArray(answer.questions) ? answer.questions[0] : answer.questions;
                const attempt = Array.isArray(answer.attempts) ? answer.attempts[0] : answer.attempts;
                const quiz = Array.isArray(attempt?.quizzes) ? attempt.quizzes[0] : attempt?.quizzes;
                const topic = Array.isArray(question?.topics) ? question.topics[0] : question?.topics;
                const period = Array.isArray(question?.periods) ? question.periods[0] : question?.periods;
                const options = [
                  ["A", question?.option_a], ["B", question?.option_b],
                  ["C", question?.option_c], ["D", question?.option_d],
                  ["E", question?.option_e]
                ].filter((item) => item[1]);

                return (
                  <Card key={answer.id} className="study-content-card">
                    <CardHeader>
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <CardDescription>
                          Soru {wrongAnswers.length - index}
                          {topic?.title ? ` · ${topic.title}` : ""}
                          {period?.name ? ` · ${period.name}` : ""}
                        </CardDescription>
                        {attempt?.finished_at && (
                          <span className="text-xs text-muted-foreground">
                            {new Date(attempt.finished_at).toLocaleDateString("tr-TR", { timeZone: "Europe/Istanbul" })}
                          </span>
                        )}
                      </div>
                      <CardTitle className="text-base leading-relaxed">{question?.body}</CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-3">
                      <div className="grid gap-2">
                        {options.map(([key, value]) => {
                          const optionKey = String(key);
                          const isCorrect = optionKey === question?.correct_option?.trim();
                          const isSelected = optionKey === answer.selected_option?.trim();
                          return (
                            <div key={optionKey} className={`rounded-md border p-3 text-sm ${isCorrect ? "border-green-600 bg-green-600/10" : isSelected ? "border-red-500 bg-red-500/10" : "border-border"}`}>
                              <span className="font-semibold">{optionLabels[optionKey]})</span> {value}
                              {isCorrect && <span className="ml-2 text-xs font-semibold text-green-700 dark:text-green-400">Doğru cevap</span>}
                              {isSelected && !isCorrect && <span className="ml-2 text-xs font-semibold text-red-600 dark:text-red-400">Senin cevabın</span>}
                            </div>
                          );
                        })}
                      </div>
                      {question?.explanation && (
                        <div className="rounded-lg bg-muted p-4 text-sm">
                          <p className="mb-1 font-semibold">Çözüm açıklaması</p>
                          <p className="whitespace-pre-wrap text-muted-foreground">{question.explanation}</p>
                        </div>
                      )}
                      {quiz?.slug && (
                        <Link href={`/testler/${quiz.slug}`} className="inline-flex min-h-10 items-center rounded-md border px-4 py-2 text-sm font-medium hover:bg-accent">
                          Testi yeniden çöz
                        </Link>
                      )}
                    </CardContent>
                  </Card>
                );
              })}
            </div>
          ) : (
            <Card>
              <CardHeader>
                <CardTitle>Henüz yanlışın yok 🎉</CardTitle>
                <CardDescription>
                  Giriş yaparak çözdüğün testlerde yanlış cevap verdiğinde soruların burada birikecek.
                </CardDescription>
              </CardHeader>
              <CardContent>
                <Link href="/testler" className="inline-flex min-h-10 items-center rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground hover:opacity-90">
                  Test çözmeye başla
                </Link>
              </CardContent>
            </Card>
          )}
        </>
      )}
    </div>
  );
}
