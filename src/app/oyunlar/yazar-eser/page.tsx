import { AuthorWorkGame } from "@/components/author-work-game";
import { createSupabaseServerClient } from "@/lib/supabase/server";

export const metadata = {
  title: "Yazar-Eser Eşleştirme Oyunu",
  description: "AYT Edebiyat yazar-eser eşleştirme oyunu. Bilgini test et, puan kazan ve rekorunu geliştir."
};

export default async function AuthorWorkGamePage() {
  const supabase = createSupabaseServerClient();
  const { data } = await supabase
    .from("works")
    .select("id, title, authors(name)")
    .eq("published", true)
    .order("title");

  const works = (data ?? [])
    .map((item: any) => ({
      id: item.id,
      title: item.title,
      author: Array.isArray(item.authors) ? item.authors[0]?.name : item.authors?.name
    }))
    .filter((item: any) => item.title && item.author);

  return (
    <div className="mx-auto max-w-3xl space-y-6">
      <div className="space-y-2">
        <p className="text-sm font-semibold text-primary">EDEBİYAT OYUNLARI</p>
        <h1 className="text-3xl font-bold tracking-tight">Yazar-Eser Eşleştirme</h1>
        <p className="text-muted-foreground">Eserleri doğru yazarlarla eşleştir, serini koru ve kendi puan rekorunu kır.</p>
      </div>
      <AuthorWorkGame works={works} />
    </div>
  );
}
