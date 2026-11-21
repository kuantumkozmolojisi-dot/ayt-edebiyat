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
      <header className="overflow-hidden rounded-3xl border border-violet-100 bg-gradient-to-br from-violet-50 via-white to-sky-50 p-6 sm:p-9">
        <p className="text-xs font-bold uppercase tracking-[0.18em] text-violet-700">AYT yazar arşivi</p>
        <h1 className="mt-3 text-3xl font-bold tracking-tight text-slate-950 sm:text-4xl">Yazarlar ve Şairler</h1>
        <p className="mt-3 max-w-3xl text-sm leading-7 text-slate-700 sm:text-base">
          Yazarları dönemlerine ve edebî akımlarına göre bul; önemli eserlerini tek tabloda karşılaştır.
        </p>
      </header>
      <AuthorDirectory authors={authors} />
    </div>
  );
}
