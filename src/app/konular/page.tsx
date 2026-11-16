import Link from "next/link";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { getTopics } from "@/lib/queries";

export const metadata = { title: "Konular" };

export default async function TopicsPage() {
  const topics = await getTopics();

  return (
    <div className="space-y-6">
      <h1 className="text-3xl font-bold">Konular</h1>
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        {topics.map((topic: any) => (
          <Card key={topic.id}>
            <CardHeader>
              <CardTitle><Link href={`/konular/${topic.slug}`}>{topic.title}</Link></CardTitle>
              <CardDescription>{topic.periods?.name ?? "Genel"}</CardDescription>
            </CardHeader>
            <CardContent className="line-clamp-3 text-sm text-muted-foreground">{topic.summary}</CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}
