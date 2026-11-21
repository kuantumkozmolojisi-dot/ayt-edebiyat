import Link from "next/link";
import { ClipboardList, Clock3, Target } from "lucide-react";
import { PageHeading } from "@/components/page-heading";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { getQuizzes } from "@/lib/queries";

export const metadata = { title: "Testler ve Denemeler" };

export default async function QuizzesPage() {
  const quizzes = await getQuizzes();

  return (
    <div className="space-y-6">
      <PageHeading eyebrow="SORU BANKASI" title="Testler ve Denemeler" description="Konu testleriyle bilgini ölç, çözümlerini incele ve AYT hazırlığını denemelerle takip et." icon={<ClipboardList />} meta={`${quizzes.length} test ve deneme`} />
      <div className="grid gap-4 md:grid-cols-2">
        {quizzes.map((quiz: any) => (
          <Card key={quiz.id} className="study-directory-card group">
            <CardHeader>
              <CardTitle><Link href={`/testler/${quiz.slug}`}>{quiz.title}</Link></CardTitle>
              <CardDescription>
                {quiz.kind === "deneme" ? "AYT Denemesi" : "Konu Testi"} · {quiz.quiz_questions?.[0]?.count ?? 0} soru · {quiz.duration_minutes} dakika
              </CardDescription>
            </CardHeader>
            <CardContent className="relative z-10 mt-1 p-0"><p className="text-sm leading-6 text-muted-foreground">{quiz.description}</p><Link className="directory-link inline-flex items-center gap-2" href={`/testler/${quiz.slug}`}>Teste başla <Target className="h-4 w-4"/></Link></CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}
