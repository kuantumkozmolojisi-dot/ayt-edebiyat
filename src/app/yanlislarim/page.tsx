import Link from "next/link";
import { redirect } from "next/navigation";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { ClipboardX } from "lucide-react";
import { PageHeading } from "@/components/page-heading";
import { getCurrentUser } from "@/lib/auth";
import { APPWRITE_DATABASE_ID, createAppwritePublicClient, createAppwriteSessionClient, getAppwriteSessionSecret } from "@/lib/appwrite/server";
import { Query, TablesDB } from "node-appwrite";

export const metadata = { title: "Yanlışlarım" };

const optionLabels: Record<string, string> = { A: "A", B: "B", C: "C", D: "D", E: "E" };

export default async function WrongAnswersPage() {
  const current = await getCurrentUser();
  if (!current) redirect("/giris");
  const secret = await getAppwriteSessionSecret();
  if (!secret) redirect("/giris");

  let wrongAnswers: any[] = [];
  let failed = false;
  try {
    const tables = new TablesDB(createAppwriteSessionClient(secret));
    const publicTables = new TablesDB(createAppwritePublicClient());
    const attempts = await tables.listRows({
      databaseId: APPWRITE_DATABASE_ID,
      tableId: "quiz_attempts",
      queries: [Query.equal("user_id", current.user.id), Query.orderDesc("completed_at"), Query.limit(100)],
    });
    const answerLists = await Promise.all((attempts.rows ?? []).map((attempt: any) =>
      tables.listRows({
        databaseId: APPWRITE_DATABASE_ID,
        tableId: "attempt_answers",
        queries: [Query.equal("attempt_id", attempt.$id), Query.equal("is_correct", false), Query.equal("is_blank", false), Query.limit(100)],
      })
    ));
    const attemptById = new Map((attempts.rows ?? []).map((attempt: any) => [attempt.$id, attempt]));
    const candidates = answerLists.flatMap((response: any) => response.rows ?? []);
    wrongAnswers = await Promise.all(candidates.map(async (answer: any) => {
      const attempt = attemptById.get(answer.attempt_id) as any;
      if (!attempt) return null;
      const [question, quiz] = await Promise.all([
        publicTables.getRow({ databaseId: APPWRITE_DATABASE_ID, tableId: "questions", rowId: answer.question_id }).catch(() => null),
        publicTables.getRow({ databaseId: APPWRITE_DATABASE_ID, tableId: "tests", rowId: attempt.test_id }).catch(() => null),
      ]);
      if (!question) return null;
      const topic = question.topic_id
        ? await publicTables.getRow({ databaseId: APPWRITE_DATABASE_ID, tableId: "topics", rowId: question.topic_id }).catch(() => null)
        : null;
      const period = topic?.parent_id
        ? await publicTables.getRow({ databaseId: APPWRITE_DATABASE_ID, tableId: "literary_periods", rowId: topic.parent_id }).catch(() => null)
        : null;
      return {
        id: answer.$id,
        selected_option: answer.selected_option,
        attempts: { id: attempt.$id, finished_at: attempt.completed_at, quizzes: quiz ? { title: quiz.title, slug: quiz.$id } : null },
        questions: {
          ...question,
          id: question.$id,
          topics: topic ? { title: topic.title, slug: topic.slug } : null,
          periods: period ? { name: period.name, slug: period.slug } : null,
        },
      };
    }));
    wrongAnswers = wrongAnswers.filter(Boolean).sort((a, b) =>
      new Date(b.attempts?.finished_at ?? 0).getTime() - new Date(a.attempts?.finished_at ?? 0).getTime()
    );
  } catch (error) {
    console.error("Appwrite yanlış cevapları alınamadı:", error);
    failed = true;
  }

  return (
    <div className="mx-auto max-w-4xl space-y-6">
      <PageHeading eyebrow="KİŞİSEL TEKRAR ALANI" title="Hata Defteri" description="Testlerde yanlış işaretlediğin sorular burada hesabına özel olarak birikir. Açıklamaları incele, doğru seçeneği öğren ve eksiklerini tekrar et." icon={<ClipboardX />} meta="YANLIŞLARIN · KİŞİYE ÖZEL TEKRAR" />

      {!failed && wrongAnswers.length > 0 && (
        <Card className="border-violet-200 bg-violet-50/60 dark:border-violet-400/20 dark:bg-violet-400/5">
          <CardContent className="flex flex-col items-start justify-between gap-3 p-5 sm:flex-row sm:items-center">
            <div><p className="font-bold">Yanlışlarını yeniden çöz</p><p className="mt-1 text-sm text-muted-foreground">Sadece daha önce yanlış cevapladığın sorularla kısa bir tekrar turu yap.</p></div>
            <Link href="/yanlislarim/tekrar" className="inline-flex min-h-11 items-center rounded-xl bg-violet-700 px-5 py-2 text-sm font-bold text-white hover:bg-violet-800">Tekrar turuna başla</Link>
          </CardContent>
        </Card>
      )}

      {failed ? (
        <Card><CardContent className="p-6 text-sm text-destructive">Yanlışların yüklenirken bir sorun oluştu. Lütfen sayfayı yenileyerek tekrar dene.</CardContent></Card>
      ) : (
        <>
          <div className="grid gap-3 sm:grid-cols-2">
            <Card><CardHeader className="pb-2"><CardDescription>Yanlış cevap sayısı</CardDescription><CardTitle className="text-3xl tabular-nums">{wrongAnswers.length}</CardTitle></CardHeader></Card>
            <Card><CardHeader className="pb-2"><CardDescription>Tekrar önerisi</CardDescription><CardTitle className="text-lg">Önce açıklamaları oku</CardTitle></CardHeader></Card>
          </div>
          {wrongAnswers.length ? (
            <div className="space-y-4">
              {wrongAnswers.map((answer, index) => {
                const question = answer.questions;
                const attempt = answer.attempts;
                const quiz = attempt?.quizzes;
                const topic = question?.topics;
                const period = question?.periods;
                const options = [["A", question?.option_a], ["B", question?.option_b], ["C", question?.option_c], ["D", question?.option_d], ["E", question?.option_e]].filter((item) => item[1]);
                return (
                  <Card key={answer.id} className="study-content-card">
                    <CardHeader>
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <CardDescription>Soru {wrongAnswers.length - index}{topic?.title ? ` · ${topic.title}` : ""}{period?.name ? ` · ${period.name}` : ""}</CardDescription>
                        {attempt?.finished_at && <span className="text-xs text-muted-foreground">{new Date(attempt.finished_at).toLocaleDateString("tr-TR", { timeZone: "Europe/Istanbul" })}</span>}
                      </div>
                      <CardTitle className="text-base leading-relaxed">{question?.body}</CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-3">
                      <div className="grid gap-2">
                        {options.map(([key, value]) => {
                          const optionKey = String(key);
                          const isCorrect = optionKey === question?.correct_option?.trim();
                          const isSelected = optionKey === answer.selected_option?.trim();
                          return <div key={optionKey} className={`rounded-md border p-3 text-sm ${isCorrect ? "border-green-600 bg-green-600/10" : isSelected ? "border-red-500 bg-red-500/10" : "border-border"}`}>
                            <span className="font-semibold">{optionLabels[optionKey]})</span> {value}
                            {isCorrect && <span className="ml-2 text-xs font-semibold text-green-700 dark:text-green-400">Doğru cevap</span>}
                            {isSelected && !isCorrect && <span className="ml-2 text-xs font-semibold text-red-600 dark:text-red-400">Senin cevabın</span>}
                          </div>;
                        })}
                      </div>
                      {question?.explanation && <div className="rounded-lg bg-muted p-4 text-sm"><p className="mb-1 font-semibold">Çözüm açıklaması</p><p className="whitespace-pre-wrap text-muted-foreground">{question.explanation}</p></div>}
                      {quiz?.slug && <Link href={`/testler/${quiz.slug}`} className="inline-flex min-h-10 items-center rounded-md border px-4 py-2 text-sm font-medium hover:bg-accent">Testi yeniden çöz</Link>}
                    </CardContent>
                  </Card>
                );
              })}
            </div>
          ) : (
            <Card><CardHeader><CardTitle>Henüz yanlışın yok 🎉</CardTitle><CardDescription>Giriş yaparak çözdüğün testlerde yanlış cevap verdiğinde soruların burada birikecek.</CardDescription></CardHeader><CardContent><Link href="/testler" className="inline-flex min-h-10 items-center rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground hover:opacity-90">Test çözmeye başla</Link></CardContent></Card>
          )}
        </>
      )}
    </div>
  );
}
