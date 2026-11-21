import { AuthorDirectory, type AuthorDirectoryEntry } from "@/components/author-directory";
import { UsersRound } from "lucide-react";
import { PageHeading } from "@/components/page-heading";
import { getAuthors, getWorks } from "@/lib/queries";

export const metadata = {
  title: "Yazarlar ve Şairler",
  description: "Türk edebiyatı yazarlarını dönemleri, edebî akımları ve eserleriyle birlikte keşfet."
};

export default async function AuthorsPage() {
  const [authorRows, workRows] = await Promise.all([getAuthors(), getWorks()]);
  const authors = authorRows.map((author: any) => ({
    ...author,
    works: workRows
      .filter((work: any) => work.authors?.slug === author.slug)
      .map((work: any) => ({ id: work.id, title: work.title, slug: work.slug, genre: work.genre }))
  })) as AuthorDirectoryEntry[];

  return (
    <div className="mx-auto max-w-6xl space-y-6">
      <PageHeading eyebrow="AYT YAZAR ARŞİVİ" title="Yazarlar ve Şairler" description="Yazarları dönemlerine ve edebî akımlarına göre bul; önemli eserlerini tek yerde incele ve eser bağlantıları üzerinden keşfet." icon={<UsersRound />} meta={`${authors.length} yazar · ${workRows.length} eser bağlantısı`} />
      <AuthorDirectory authors={authors} />
    </div>
  );
}
