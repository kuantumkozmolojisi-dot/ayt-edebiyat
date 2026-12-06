import { notFound } from "next/navigation";
import { QuizEngine } from "@/components/quiz-engine";
import { PHYSICS_EXAM_PREVIEW_20 } from "@/lib/physics-assessment-20";
import { isAssessmentQuestionBankPublished } from "@/lib/assessment-question";
import { gradePhysicsAssessmentPreview } from "../actions";

const TEST_SLUG = "ayt-fizik-20-soru";

export function generateStaticParams() {
  return [{ slug: TEST_SLUG }];
}

export async function generateMetadata({ params }: { params: { slug: string } }) {
  return params.slug === TEST_SLUG
    ? { title: "AYT Fizik · 20 Özgün Soru", description: "MEB OGM kaynaklarına dayalı 20 soruluk AYT Fizik denemesi." }
    : { title: "Test bulunamadı" };
}

export default function PhysicsAssessmentPage({ params }: { params: { slug: string } }) {
  if (!isAssessmentQuestionBankPublished(PHYSICS_EXAM_PREVIEW_20) || params.slug !== TEST_SLUG) notFound();

  const quiz = {
    id: "physics-preview-ayt-20",
    title: "AYT Fizik · 20 Özgün Soru",
    description: "Hareket, enerji, momentum, elektrik, manyetizma ve modern fizik konularından karma deneme.",
    duration_minutes: 35,
    subject: "ayt_fizik",
    questions: PHYSICS_EXAM_PREVIEW_20.map((question) => ({
      id: question.id,
      body: question.body,
      option_a: question.options[0],
      option_b: question.options[1],
      option_c: question.options[2],
      option_d: question.options[3],
      option_e: question.options[4],
      explanation: "Yanıt açıklaması test tamamlandığında gösterilir.",
      source_title: question.sourceTitle,
      source_url: question.sourceUrl
    }))
  };

  return (
    <div className="mx-auto max-w-5xl pb-8">
      <QuizEngine
        quiz={quiz}
        returnHref="/testler?ders=fizik"
        previewOnly
        showPreviewNotice={false}
        previewGrader={gradePhysicsAssessmentPreview}
      />
    </div>
  );
}
