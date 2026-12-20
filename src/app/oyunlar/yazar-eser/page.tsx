import { AuthorWorkGame } from "@/components/author-work-game";
import { Puzzle } from "lucide-react";
import { PageHeading } from "@/components/page-heading";
import { getCurrentUser } from "@/lib/auth";
import { createSupabaseServerClient } from "@/lib/supabase/server";

export const metadata = {
  title: "Yazar-Eser Eşleştirme Oyunu",
  description: "AYT Edebiyat yazar-eser eşleştirme oyunu. Bilgini test et, puan kazan ve rekorunu geliştir."
};

export default async function AuthorWorkGamePage() {
  const supabase = await createSupabaseServerClient();
  const current = await getCurrentUser();
  const { data } = await supabase
    .from("works")
    .select("id, title, authors!inner(name)")
    .eq("published", true)
    .eq("authors.published", true)
    .order("title");

  const works = (data ?? [])
    .map((item: any) => ({
      id: item.id,
      title: item.title,
      author: Array.isArray(item.authors) ? item.authors[0]?.name : item.authors?.name
    }))
    .filter((item: any) => item.title && item.author);

  let bestScore = 0;
  let totalGames = 0;
  if (current) {
    const [{ data: best }, { count }] = await Promise.all([
      supabase.from("game_scores").select("score").eq("user_id", current.user.id).order("score", { ascending: false }).limit(1).maybeSingle(),
      supabase.from("game_scores").select("id", { count: "exact", head: true }).eq("user_id", current.user.id)
    ]);
    bestScore = best?.score ?? 0;
    totalGames = count ?? 0;
  }

  return (
    <div className="mx-auto max-w-3xl space-y-6">
      <PageHeading eyebrow="EDEBİYAT OYUNLARI" title="Yazar–Eser Eşleştirme" description="Eserleri doğru yazarlarla eşleştir, serini koru ve kendi puan rekorunu geliştir." icon={<Puzzle />} meta={`${works.length} yayımlanmış eser havuzu`} />
      <AuthorWorkGame works={works} isAuthenticated={Boolean(current)} initialBestScore={bestScore} initialTotalGames={totalGames} />
    </div>
  );
}
