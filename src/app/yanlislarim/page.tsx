import Link from "next/link";
import { redirect } from "next/navigation";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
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
  const { data, error } = await supabase
    .from("answers")
    .select(`
      id,
      selected_option,
      is_correct,
      attempts!inner(id, finished_at, quizzes(title, slug)),
      questions!inner(
        id, body, option_a, option_b, option_c, option_d, option_e,
        correct_option, explanation, topics(title, slug), periods(name, slug)
      )
    `)
    .eq("attempts.user_id", current.user.id)
    .eq("is_correct", false)
    .not("selected_option", "is", null)
    .limit(1000);

  const wrongAnswers = ((data ?? []) as unknown as WrongAnswer[])
    .sort((a, b) => new Date(b.attempts?.finished_at ?? 0).getTime() - new Date(a.attempts?.finished_at ?? 0).getTime());

  return (
    <div className="mx-auto max-w-4xl space-y-6">
      <header className="space-y-2">
        <p className="text-sm font-semibold uppercase tracking-wider text-primary">Kişisel tekrar alanı</p>
        <h1 className="text-3xl font-bold sm:text-4xl">Yanlışlarım</h1>
        <p className="text-muted-foreground">
          Testlerde yanlış işaretlediğin sorular burada hesabına özel olarak listelenir. Açıklamaları inceleyerek eksiklerini tamamlayabilirsin.
        </p>
      </header>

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
                  <Card key={answer.id}>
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
