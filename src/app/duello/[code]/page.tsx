import { redirect } from "next/navigation";
import { getCurrentUser } from "@/lib/auth";
import { DuelRoom } from "@/components/duel-room";
import { Swords } from "lucide-react";
import { PageHeading } from "@/components/page-heading";

export const dynamic = "force-dynamic";

export async function generateMetadata() {
  return {
    title: "Canlı Düello Odası | AYT Edebiyat",
    description: "Davet koduyla katıl, aynı soruları çöz ve rakibinle yarış.",
    robots: { index: false, follow: false }
  };
}

export default async function DuelRoomPage({ params: paramsPromise }: { params: Promise<{ code: string }> }) {
  const params = await paramsPromise;
  const current = await getCurrentUser();
  if (!current) redirect("/giris?next=" + encodeURIComponent("/duello/" + params.code));
  return <div className="mx-auto max-w-5xl space-y-6 pb-10">
    <DuelRoom code={params.code.toUpperCase()} userId={current.user.id} displayName={current.profile?.display_name || "Oyuncu"}/>
  </div>;
}
