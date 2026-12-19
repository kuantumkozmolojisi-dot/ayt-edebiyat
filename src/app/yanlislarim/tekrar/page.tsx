import { redirect } from "next/navigation";
import { ClipboardCheck } from "lucide-react";
import { PageHeading } from "@/components/page-heading";
import { WrongAnswerPractice } from "@/components/wrong-answer-practice";
import { getCurrentUser } from "@/lib/auth";
import { APPWRITE_DATABASE_ID, createAppwritePublicTables, createAppwriteSessionClient, getAppwriteSessionSecret } from "@/lib/appwrite/server";
import { getTopics } from "@/lib/queries";
import { Query, TablesDB } from "node-appwrite";

export const metadata = { title: "Yanlış Soruları Tekrar Çöz" };
export const dynamic = "force-dynamic";

export default async function WrongAnswerPracticePage() {
  const current = await getCurrentUser();
  if (!current) redirect("/giris");
  const secret = await getAppwriteSessionSecret();
  if (!secret) redirect("/giris");

  const tables = new TablesDB(createAppwriteSessionClient(secret));
  const publicTables = createAppwritePublicTables();
  const [attemptResponse, topics] = await Promise.all([
    tables.listRows({
      databaseId: APPWRITE_DATABASE_ID,
      tableId: "quiz_attempts",
      queries: [Query.equal("user_id", current.user.id), Query.orderDesc("completed_at"), Query.limit(100)],
    }),
    getTopics(),
  ]);

  const attempts = attemptResponse.rows ?? [];
  const answerResponses = await Promise.all(attempts.map((attempt: any) =>
    tables.listRows({
      databaseId: APPWRITE_DATABASE_ID,
      tableId: "attempt_answers",
      queries: [
        Query.equal("attempt_id", attempt.$id),
        Query.equal("is_correct", false),
        Query.equal("is_blank", false),
        Query.limit(100),
      ],
    })
  ));
  const answerRows = answerResponses.flatMap((response: any) => response.rows ?? []);
  const questionIds = [...new Set(answerRows.map((answer: any) => answer.question_id))];
  const questionRows = await Promise.all(questionIds.map((id: string) =>
    publicTables.getRow({ databaseId: APPWRITE_DATABASE_ID, tableId: "questions", rowId: id }).catch(() => null)
  ));
  const topicById = new Map(topics.map((topic: any) => [topic.id, topic]));
  const uniqueQuestions = new Map<string, any>();

  for (const question of questionRows.filter(Boolean) as any[]) {
    const topic = question.topic_id ? topicById.get(question.topic_id) as any : null;
    const period = topic?.periods;
    uniqueQuestions.set(question.$id, {
      id: question.$id,
      body: question.body,
      option_a: question.option_a,
      option_b: question.option_b,
      option_c: question.option_c,
      option_d: question.option_d,
      option_e: question.option_e,
      topicTitle: topic?.title ?? null,
      periodName: period?.name ?? null,
    });
  }

  const questions = Array.from(uniqueQuestions.values());
  return (
    <div className="mx-auto max-w-3xl space-y-6">
      <PageHeading
        eyebrow="KİŞİSEL TEKRAR"
        title="Yanlış Sorularını Çöz"
        description="Daha önce yanlış cevapladığın soruları tek tek yeniden çöz. Cevabını kontrol ettiğinde doğru seçeneği ve açıklamayı göreceksin."
        icon={<ClipboardCheck />}
        meta={`${questions.length} farklı soru`}
      />
      <WrongAnswerPractice questions={questions} />
    </div>
  );
}
