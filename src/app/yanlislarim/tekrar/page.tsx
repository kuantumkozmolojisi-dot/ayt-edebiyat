import { redirect } from "next/navigation";
import { ClipboardCheck } from "lucide-react";
import { PageHeading } from "@/components/page-heading";
import { WrongAnswerPractice } from "@/components/wrong-answer-practice";
import { getCurrentUser } from "@/lib/auth";
import { createSupabaseServerClient } from "@/lib/supabase/server";

export const metadata = { title: "Yanlış Soruları Tekrar Çöz" };

function firstRelation(value: any) {
  return Array.isArray(value) ? value[0] : value;
}

export default async function WrongAnswerPracticePage() {
  const current = await getCurrentUser();
  if (!current) redirect("/giris");

  const supabase = createSupabaseServerClient();
  const { data, error } = await supabase
    .from("answers")
    .select(`
      id,
      attempts!inner(finished_at),
      questions!inner(
        id, body, option_a, option_b, option_c, option_d, option_e,
        published, topics(title), periods(name)
      )
    `)
    .eq("attempts.user_id", current.user.id)
    .eq("is_correct", false)
    .not("selected_option", "is", null)
    .eq("questions.published", true)
    .eq("questions.source_verified", true)
    .eq("questions.needs_review", false)
    .not("questions.reviewed_at", "is", null)
    .not("questions.source_title", "is", null)
    .neq("questions.source_title", "")
    .ilike("questions.source_url", "https://%")
    .limit(1000);

  const records = (data ?? []).slice().sort((a: any, b: any) => {
    const aAttempt = firstRelation(a.attempts);
    const bAttempt = firstRelation(b.attempts);
    return new Date(aAttempt?.finished_at ?? 0).getTime() - new Date(bAttempt?.finished_at ?? 0).getTime();
  });

  const uniqueQuestions = new Map<string, any>();
  for (const record of records as any[]) {
    const question = firstRelation(record.questions);
    if (!question?.id) continue;
    const topic = firstRelation(question.topics);
    const period = firstRelation(question.periods);
    uniqueQuestions.set(question.id, {
      id: question.id,
      body: question.body,
      option_a: question.option_a,
      option_b: question.option_b,
      option_c: question.option_c,
      option_d: question.option_d,
      option_e: question.option_e,
      topicTitle: topic?.title ?? null,
      periodName: period?.name ?? null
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
      {error ? (
        <div role="alert" className="rounded-xl border border-destructive p-5 text-sm text-destructive">
          Yanlış sorular yüklenemedi. Lütfen sayfayı yenileyerek tekrar dene.
        </div>
      ) : (
        <WrongAnswerPractice questions={questions} />
      )}
    </div>
  );
}
