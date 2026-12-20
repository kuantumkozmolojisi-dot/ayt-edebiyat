import { notFound } from "next/navigation";
import { createSupabaseServerClient } from "@/lib/supabase/server";
import { DuelShareCard } from "@/components/duel-share-card";

export const dynamic = "force-dynamic";
export const metadata = {
  title: "Düello Sonucu | AYT Edebiyat",
  description: "AYT Edebiyat canlı düello sonuç kartı.",
  robots: { index: false, follow: false }
};

export default async function DuelResultPage({ params }: { params: Promise<{ token: string }> }) {
  const { token } = await params;
  const pattern = /^[0-9a-f]{8}-[0-9a-f]{4}-[1-8][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i;
  if (!pattern.test(token)) notFound();
  const supabase = await createSupabaseServerClient();
  const { data, error } = await supabase.rpc("get_public_duel_result", { p_token: token });
  if (error || !data) notFound();
  return <div className="mx-auto max-w-4xl space-y-6 pb-10"><DuelShareCard result={data}/></div>;
}
