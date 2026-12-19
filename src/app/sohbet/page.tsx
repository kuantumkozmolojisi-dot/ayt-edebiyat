import { redirect } from "next/navigation";
import { MessageCircle, ShieldCheck, Users } from "lucide-react";
import { GlobalChat, type ChatMessage } from "./global-chat";
import { PageHeading } from "@/components/page-heading";
import { getCurrentUser } from "@/lib/auth";
import { APPWRITE_DATABASE_ID, createAppwritePublicTables } from "@/lib/appwrite/server";
import { Query } from "appwrite";

export const metadata = { title: "Genel Sohbet" };

export default async function GeneralChatPage() {
  const current = await getCurrentUser();
  if (!current) redirect("/giris?next=/sohbet");

  const response = await createAppwritePublicTables().listRows({
    databaseId: APPWRITE_DATABASE_ID,
    tableId: "global_chat_messages",
    queries: [Query.orderDesc("created_at"), Query.limit(50)],
  });
  const messages = response.rows.map((row: any) => ({
    id: row.$id,
    user_id: row.user_id,
    display_name: row.display_name,
    body: row.body,
    created_at: row.created_at,
  })).reverse() as ChatMessage[];

  return (
    <div className="mx-auto max-w-4xl space-y-6">
      <PageHeading eyebrow="AYT EDEBİYAT TOPLULUĞU" title="Genel Sohbet" description="Diğer öğrencilerle konuş, soru sor ve çalışma motivasyonunu paylaş." icon={<MessageCircle />} meta="Üyelere açık ortak sohbet odası" />
      <div className="grid gap-3 sm:grid-cols-2">
        <div className="flex items-center gap-3 rounded-2xl border bg-card p-4"><span className="flex size-10 items-center justify-center rounded-xl bg-violet-100 text-violet-700 dark:bg-violet-950 dark:text-violet-300"><MessageCircle className="size-5" /></span><div><p className="text-sm font-bold">Tek ortak oda</p><p className="text-xs text-muted-foreground">Herkes aynı sohbeti görür.</p></div></div>
        <div className="flex items-center gap-3 rounded-2xl border bg-card p-4"><span className="flex size-10 items-center justify-center rounded-xl bg-emerald-100 text-emerald-700 dark:bg-emerald-950 dark:text-emerald-300"><ShieldCheck className="size-5" /></span><div><p className="text-sm font-bold">Üyelere özel yazma</p><p className="text-xs text-muted-foreground">Yalnızca giriş yapanlar mesaj gönderir.</p></div></div>
      </div>
      <GlobalChat currentUserId={current.user.id} isAdmin={current.profile?.role === "admin"} initialMessages={messages} initialHasMore={response.rows.length === 50} />
    </div>
  );
}
