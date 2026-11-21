import Link from "next/link";
import { BookOpenText } from "lucide-react";
import { PageHeading } from "@/components/page-heading";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { getTopics } from "@/lib/queries";

export const metadata = { title: "Konular" };

export default async function TopicsPage() {
  const topics = await getTopics();

  return (
    <div className="space-y-6">
      <PageHeading eyebrow="KONU ARŞİVİ" title="Konular" description="AYT Edebiyat konularını düzenli bir sırayla keşfet; çalışmak istediğin başlığı seçerek konu anlatımına ve ilgili testlere geç." icon={<BookOpenText />} meta={`${topics.length} konu`} />
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        {topics.map((topic: any) => (
          <Card key={topic.id} className="study-directory-card group">
            <CardHeader>
              <CardTitle><Link href={`/konular/${topic.slug}`}>{topic.title}</Link></CardTitle>
              
            </CardHeader>
            <CardContent className="relative z-10 mt-1 p-0"><p className="line-clamp-3 text-sm text-muted-foreground">{topic.summary}</p><Link className="directory-link inline-flex items-center gap-2" href={`/konular/${topic.slug}`}>Konuyu incele <span aria-hidden="true">→</span></Link></CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}
