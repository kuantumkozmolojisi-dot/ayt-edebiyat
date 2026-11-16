import Link from "next/link";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { getQuizzes } from "@/lib/queries";

export const metadata = { title: "Testler ve Denemeler" };

export default async function QuizzesPage() {
  const quizzes = await getQuizzes();

  return (
    <div className="space-y-6">
      <h1 className="text-3xl font-bold">Testler ve Denemeler</h1>
      <div className="grid gap-4 md:grid-cols-2">
        {quizzes.map((quiz: any) => (
          <Card key={quiz.id}>
            <CardHeader>
              <CardTitle><Link href={`/testler/${quiz.slug}`}>{quiz.title}</Link></CardTitle>
              <CardDescription>
                {quiz.kind === "deneme" ? "AYT Denemesi" : "Konu Testi"} · {quiz.quiz_questions?.[0]?.count ?? 0} soru · {quiz.duration_minutes} dakika
              </CardDescription>
            </CardHeader>
            <CardContent className="text-sm text-muted-foreground">{quiz.description}</CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}
