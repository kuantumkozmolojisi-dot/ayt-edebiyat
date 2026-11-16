import { WorkDetectiveGame } from "@/components/work-detective-game";
import { getCurrentUser } from "@/lib/auth";
import { createSupabaseServerClient } from "@/lib/supabase/server";

export const metadata = {
  title: "Eser Dedektifi",
  description: "Yazarı tanı, eserini bul. AYT Edebiyat için özgün yazar-eser hafıza oyunu."
};

export default async function WorkDetectivePage() {
  const supabase = createSupabaseServerClient();
  const current = await getCurrentUser();
  const { data } = await supabase
    .from("works")
    .select("id, title, authors!inner(id, name)")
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
      <div className="space-y-2">
        <p className="text-sm font-semibold text-primary">EDEBİYAT OYUNLARI · YENİ MOD</p>
        <h1 className="text-3xl font-bold tracking-tight">Eser Dedektifi</h1>
        <p className="text-muted-foreground">Yazar adından yola çık, doğru eseri bul. 10 dosyada hafızanı ve hızını değil, edebiyat bilgini sınayalım.</p>
      </div>
      <WorkDetectiveGame works={works} isAuthenticated={Boolean(current)} initialBestScore={bestScore} initialTotalGames={totalGames} />
    </div>
  );
}
