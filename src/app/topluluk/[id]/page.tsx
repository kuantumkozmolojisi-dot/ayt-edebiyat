import Link from "next/link";
import { notFound, redirect } from "next/navigation";
import { ArrowLeft, Crown, Medal, Trophy, Users, CalendarDays, ClipboardList } from "lucide-react";
import { getCurrentUser } from "@/lib/auth";
import { APPWRITE_DATABASE_ID, createAppwriteSessionClient, getAppwriteSessionSecret } from "@/lib/appwrite/server";
import { appwriteAdminFetch } from "@/lib/appwrite/admin";
import { Query, TablesDB } from "appwrite";
import { leaveStudyGroup, removeGroupMember } from "../actions";
import { ConfirmActionForm, CopyInviteCode } from "./group-controls";
import { StudyGroupChat } from "./group-chat";

export const metadata = { title: "Grup Detayı" };

type Props = {
  params: { id: string };
  searchParams?: { period?: string; error?: string };
};

export default async function StudyGroupPage({ params, searchParams }: Props) {
  const current = await getCurrentUser();
  if (!current) redirect("/giris");
  const secret = await getAppwriteSessionSecret();
  if (!secret) redirect("/giris");
  const user = { id: current.user.id };
  const tables = new TablesDB(createAppwriteSessionClient(secret));

  const groupRow = await tables.getRow({
    databaseId: APPWRITE_DATABASE_ID,
    tableId: "study_groups",
    rowId: params.id,
  }).catch(() => null);
  if (!groupRow) notFound();
  const group = { ...groupRow, id: groupRow.$id };

  const period = ["all", "week", "month"].includes(searchParams?.period ?? "")
    ? searchParams?.period ?? "all" : "all";

  const [memberResponse, chatResponse] = await Promise.all([
    tables.listRows({
      databaseId: APPWRITE_DATABASE_ID,
      tableId: "study_group_members",
      queries: [Query.equal("group_id", group.id), Query.orderAsc("created_at"), Query.limit(100)],
    }),
    tables.listRows({
      databaseId: APPWRITE_DATABASE_ID,
      tableId: "study_group_messages",
      queries: [Query.equal("group_id", group.id), Query.orderDesc("created_at"), Query.limit(100)],
    }),
  ]);

  const memberRows = (memberResponse.rows ?? []).map((row: any) => ({
    id: row.$id,
    user_id: row.user_id,
    display_name: row.display_name,
    member_role: row.member_role,
    joined_at: row.created_at,
  })) as Array<{ id: string; user_id: string; display_name: string; member_role: string; joined_at: string }>;
  const myRole = memberRows.find((member) => member.user_id === user.id)?.member_role;
  if (!myRole) notFound();

  const chatMessages = (chatResponse.rows ?? []).map((row: any) => ({
    id: row.$id,
    user_id: row.user_id,
    display_name: row.display_name,
    body: row.body,
    created_at: row.created_at,
  })).reverse();

  let leaderboardRows: Array<{ user_id: string; display_name: string; attempt_count: number; correct_total: number; net_total: number }> = [];
  let leaderboardError: any = null;
  try {
    const since = period === "week" ? Date.now() - 7 * 86400000 : period === "month" ? Date.now() - 30 * 86400000 : 0;
    leaderboardRows = await Promise.all(memberRows.map(async (member) => {
      const query = encodeURIComponent(JSON.stringify({ method: "equal", attribute: "user_id", values: [member.user_id] }));
      const limit = encodeURIComponent(JSON.stringify({ method: "limit", values: [100] }));
      const response = await appwriteAdminFetch<{ rows?: any[] }>(
        `/databases/${APPWRITE_DATABASE_ID}/tables/quiz_attempts/rows?queries%5B%5D=${query}&queries%5B%5D=${limit}`
      );
      const attempts = (response.rows ?? []).filter((attempt) => !since || new Date(attempt.completed_at).getTime() >= since);
      return {
        user_id: member.user_id,
        display_name: member.display_name,
        attempt_count: attempts.length,
        correct_total: attempts.reduce((sum, attempt) => sum + Number(attempt.correct_count ?? 0), 0),
        net_total: Number(attempts.reduce((sum, attempt) => sum + Number(attempt.net ?? 0), 0).toFixed(2)),
      };
    }));
    leaderboardRows.sort((a, b) => b.net_total - a.net_total || b.correct_total - a.correct_total);
  } catch (error) {
    leaderboardError = error;
  }
  const membersError = null;

  const leaveAction = leaveStudyGroup.bind(null, group.id);
  const periodLabel = period === "week" ? "Son 7 gün" : period === "month" ? "Son 30 gün" : "Tüm zamanlar";
  const totalAttempts = leaderboardRows.reduce((sum: number, row) => sum + Number(row.attempt_count || 0), 0);
  const totalCorrect = leaderboardRows.reduce((sum: number, row) => sum + Number(row.correct_total || 0), 0);
  const errorMessage = searchParams?.error === "permission" ? "Bu işlem için grup kurucusu olmalısın."
    : searchParams?.error === "remove" ? "Üye çıkarılamadı. Tekrar deneyebilirsin."
    : null;

  return (
    <div className="mx-auto max-w-4xl space-y-6">
      <Link href="/topluluk" className="inline-flex items-center gap-2 text-sm font-semibold text-muted-foreground hover:text-foreground"><ArrowLeft className="h-4 w-4" /> Topluluğa dön</Link>

      {errorMessage ? <p role="alert" className="rounded-xl border border-red-200 bg-red-50 p-3 text-sm text-red-700">{errorMessage}</p> : null}

      <section className="overflow-hidden rounded-3xl bg-gradient-to-br from-slate-950 via-indigo-950 to-violet-900 p-6 text-white shadow-xl shadow-indigo-950/10 sm:p-8">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-2 text-sm font-semibold text-indigo-200"><Users className="h-4 w-4" /> Özel çalışma grubu</div>
          <span className="rounded-full border border-white/15 bg-white/10 px-3 py-1 text-xs font-semibold">{myRole === "owner" ? "Grup kurucusu" : "Grup üyesi"}</span>
        </div>
        <h1 className="mt-3 text-3xl font-black tracking-tight sm:text-4xl">{group.name}</h1>
        <p className="mt-2 max-w-2xl text-sm leading-6 text-indigo-100">{group.description || "Birlikte çalışın, test çözün ve gelişiminizi takip edin."}</p>
        <div className="mt-6 flex flex-wrap items-center gap-3">
          <div className="rounded-xl border border-white/15 bg-white/10 px-4 py-2">
            <p className="text-[11px] font-semibold uppercase tracking-wider text-indigo-200">Davet kodu</p>
            <p className="font-mono text-xl font-black tracking-[0.2em]">{group.invite_code}</p>
          </div>
          <div className="space-y-1">
            <CopyInviteCode code={group.invite_code} />
            <p className="max-w-xs text-xs leading-5 text-indigo-200">Kodu arkadaşlarınla paylaş; yalnızca kodu bilenler katılabilir.</p>
          </div>
        </div>
      </section>

      <section className="grid gap-3 sm:grid-cols-3">
        <div className="rounded-2xl border bg-card p-4"><div className="flex items-center gap-2 text-sm text-muted-foreground"><Users className="h-4 w-4" /> Üye sayısı</div><p className="mt-2 text-2xl font-black tabular-nums">{members?.length ?? 0}</p></div>
        <div className="rounded-2xl border bg-card p-4"><div className="flex items-center gap-2 text-sm text-muted-foreground"><ClipboardList className="h-4 w-4" /> Çözülen test</div><p className="mt-2 text-2xl font-black tabular-nums">{totalAttempts}</p></div>
        <div className="rounded-2xl border bg-card p-4"><div className="flex items-center gap-2 text-sm text-muted-foreground"><CalendarDays className="h-4 w-4" /> Toplam doğru</div><p className="mt-2 text-2xl font-black tabular-nums">{totalCorrect}</p></div>
      </section>

      <section className="overflow-hidden rounded-2xl border bg-card">
        <div className="flex flex-wrap items-center justify-between gap-3 border-b p-5">
          <div className="flex items-center gap-3"><Trophy className="h-5 w-5 text-amber-500" /><div><h2 className="font-bold">Grup liderlik tablosu</h2><p className="text-sm text-muted-foreground">Üyelerin tamamlanmış testlerindeki net toplamı</p></div></div>
          <span className="rounded-full bg-muted px-3 py-1 text-xs font-semibold">{periodLabel}</span>
        </div>
        <div className="flex flex-wrap gap-2 border-b px-5 py-3">
          {[{ id: "week", label: "Son 7 gün" }, { id: "month", label: "Son 30 gün" }, { id: "all", label: "Tüm zamanlar" }].map((item) => (
            <Link key={item.id} href={item.id === "all" ? `/topluluk/${group.id}` : `/topluluk/${group.id}?period=${item.id}`}
              aria-current={period === item.id ? "page" : undefined}
              className={`rounded-lg px-3 py-2 text-xs font-semibold transition ${period === item.id ? "bg-violet-700 text-white" : "bg-muted text-muted-foreground hover:text-foreground"}`}>
              {item.label}
            </Link>
          ))}
        </div>
        {leaderboardError ? <p className="p-5 text-sm text-red-600">Sıralama şu anda yüklenemedi. Sayfayı yenileyebilirsin.</p> : <div className="divide-y">
          {leaderboardRows.map((row, index) => <div key={row.user_id} className="flex items-center gap-3 px-4 py-4 sm:px-5">
            <span className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-xl text-sm font-black ${index === 0 ? "bg-amber-100 text-amber-700" : index === 1 ? "bg-slate-100 text-slate-700" : index === 2 ? "bg-orange-100 text-orange-700" : "bg-muted text-muted-foreground"}`}>{index + 1}</span>
            <div className="min-w-0 flex-1"><p className="truncate font-semibold">{row.display_name}{row.user_id === user.id ? <span className="ml-2 text-xs text-violet-600">(Sen)</span> : null}</p><p className="text-xs text-muted-foreground">{row.attempt_count} test · {row.correct_total} doğru</p></div>
            <div className="text-right"><p className="font-black tabular-nums">{Number(row.net_total || 0).toFixed(2)}</p><p className="text-[11px] text-muted-foreground">net</p></div>
            {index === 0 ? <Medal className="h-5 w-5 shrink-0 text-amber-500" /> : null}
          </div>)}
          {!leaderboardRows.length && <p className="p-6 text-center text-sm text-muted-foreground">Bu dönemde henüz test sonucu yok. İlk testi çözen sen ol!</p>}
        </div>}
        <p className="border-t bg-muted/30 px-5 py-3 text-xs leading-5 text-muted-foreground">Sıralama yalnızca kaydedilmiş ve tamamlanmış testlerden hesaplanır. Sonuçlar sunucu tarafında hesaplanır; kullanıcılar kendilerine puan ekleyemez.</p>
      </section>

      <StudyGroupChat groupId={group.id} currentUserId={user.id} initialMessages={((chatMessages ?? []) as Array<{ id: string; user_id: string; display_name: string; body: string; created_at: string }>).reverse()} />

      <section className="rounded-2xl border bg-card p-5">
        <div className="flex flex-wrap items-center justify-between gap-3"><div><h2 className="font-bold">Grup üyeleri</h2><p className="text-sm text-muted-foreground">Bu özel gruba katılmış öğrenciler.</p></div><span className="text-sm font-semibold">{members?.length ?? 0} kişi</span></div>
        {membersError ? <p className="mt-3 text-sm text-red-600">Üyeler yüklenemedi.</p> : <div className="mt-4 divide-y">
          {memberRows.map((member) => {
            const removeAction = removeGroupMember.bind(null, group.id, member.user_id);
            return <div key={member.user_id} className="flex items-center justify-between gap-3 py-3">
              <div className="flex min-w-0 items-center gap-3"><span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-violet-50 text-sm font-bold text-violet-700">{member.display_name.slice(0,1).toUpperCase()}</span><div className="min-w-0"><p className="truncate text-sm font-semibold">{member.display_name}{member.user_id === user.id ? <span className="ml-1 text-xs text-violet-600">(Sen)</span> : null}</p><p className="text-xs text-muted-foreground">{member.member_role === "owner" ? "Grup kurucusu" : "Üye"}</p></div></div>
              <div className="flex shrink-0 items-center gap-2">{member.member_role === "owner" ? <Crown className="h-4 w-4 text-amber-500" /> : null}
                {myRole === "owner" && member.user_id !== user.id && member.member_role === "member" ? <ConfirmActionForm action={removeAction} label="Çıkar" message={`${member.display_name} adlı üyeyi bu gruptan çıkarmak istiyor musun?`} danger /> : null}
              </div>
            </div>;
          })}
        </div>}
      </section>

      <div className="flex justify-end">
        <ConfirmActionForm action={leaveAction}
          label={myRole === "owner" ? "Grubu sil" : "Gruptan ayrıl"}
          message={myRole === "owner" ? "Bu grubu ve tüm üyeliklerini silmek istediğine emin misin? Bu işlem geri alınamaz." : "Bu gruptan ayrılmak istediğine emin misin?"}
          danger />
      </div>
    </div>
  );
}
