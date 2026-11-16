import Link from "next/link";
import { notFound, redirect } from "next/navigation";
import { ArrowLeft, Copy, Crown, Medal, Trophy, Users } from "lucide-react";
import { createSupabaseServerClient } from "@/lib/supabase/server";
import { leaveStudyGroup } from "../actions";

export const metadata = { title: "Grup Detayı" };

export default async function StudyGroupPage({ params }: { params: { id: string } }) {
  const supabase = createSupabaseServerClient();
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) redirect("/giris");

  const { data: group } = await supabase.from("study_groups")
    .select("id, name, description, invite_code, owner_id, created_at")
    .eq("id", params.id).maybeSingle();
  if (!group) notFound();

  const [{ data: members, error: membersError }, { data: leaderboard, error: leaderboardError }] = await Promise.all([
    supabase.from("study_group_members").select("user_id, display_name, member_role, joined_at")
      .eq("group_id", group.id).order("joined_at", { ascending: true }),
    supabase.rpc("get_study_group_leaderboard", { p_group_id: group.id })
  ]);

  const myRole = members?.find((member: any) => member.user_id === user.id)?.member_role;
  if (!myRole) notFound();

  const leaveAction = leaveStudyGroup.bind(null, group.id);

  return (
    <div className="mx-auto max-w-4xl space-y-6">
      <Link href="/topluluk" className="inline-flex items-center gap-2 text-sm font-semibold text-muted-foreground hover:text-foreground"><ArrowLeft className="h-4 w-4" /> Topluluğa dön</Link>
      <section className="rounded-3xl bg-gradient-to-br from-slate-950 via-indigo-950 to-violet-900 p-6 text-white sm:p-8">
        <div className="flex items-center gap-2 text-sm font-semibold text-indigo-200"><Users className="h-4 w-4" /> Çalışma grubu</div>
        <h1 className="mt-3 text-3xl font-black">{group.name}</h1>
        <p className="mt-2 max-w-2xl text-sm leading-6 text-indigo-100">{group.description || "Birlikte çalışın, test çözün ve sıralamada yükselin."}</p>
        <div className="mt-6 flex flex-wrap items-center gap-3">
          <div className="rounded-xl border border-white/15 bg-white/10 px-4 py-2"><p className="text-[11px] font-semibold uppercase tracking-wider text-indigo-200">Davet kodu</p><p className="font-mono text-xl font-black tracking-[0.2em]">{group.invite_code}</p></div>
          <p className="max-w-xs text-xs leading-5 text-indigo-200">Arkadaşların bu kodu Topluluk sayfasına girerek gruba katılabilir.</p>
        </div>
      </section>

      <section className="grid gap-4 sm:grid-cols-3">
        <div className="rounded-2xl border bg-card p-4"><p className="text-sm text-muted-foreground">Üye sayısı</p><p className="mt-1 text-2xl font-black">{members?.length ?? 0}</p></div>
        <div className="rounded-2xl border bg-card p-4"><p className="text-sm text-muted-foreground">Tamamlanan test</p><p className="mt-1 text-2xl font-black">{(leaderboard ?? []).reduce((sum: number, row: any) => sum + Number(row.attempt_count || 0), 0)}</p></div>
        <div className="rounded-2xl border bg-card p-4"><p className="text-sm text-muted-foreground">Senin rolün</p><p className="mt-1 text-2xl font-black">{myRole === "owner" ? "Kurucu" : "Üye"}</p></div>
      </section>

      <section className="overflow-hidden rounded-2xl border bg-card">
        <div className="flex items-center gap-3 border-b p-5"><Trophy className="h-5 w-5 text-amber-500" /><div><h2 className="font-bold">Grup liderlik tablosu</h2><p className="text-sm text-muted-foreground">Üyelerin kayıtlı test netlerinin toplamına göre sıralama.</p></div></div>
        {leaderboardError ? <p className="p-5 text-sm text-red-600">Sıralama şu anda yüklenemedi.</p> : <div className="divide-y">
          {(leaderboard ?? []).map((row: any, index: number) => <div key={index} className="flex items-center gap-3 px-5 py-4">
            <span className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-xl text-sm font-black ${index === 0 ? "bg-amber-100 text-amber-700" : index === 1 ? "bg-slate-100 text-slate-700" : index === 2 ? "bg-orange-100 text-orange-700" : "bg-muted text-muted-foreground"}`}>{index + 1}</span>
            <div className="min-w-0 flex-1"><p className="truncate font-semibold">{row.display_name}{row.display_name === members?.find((m: any) => m.user_id === user.id)?.display_name ? <span className="ml-2 text-xs text-violet-600">(Sen)</span> : null}</p><p className="text-xs text-muted-foreground">{row.attempt_count} test · {row.correct_total} doğru</p></div>
            <div className="text-right"><p className="font-black tabular-nums">{Number(row.net_total || 0).toFixed(2)}</p><p className="text-[11px] text-muted-foreground">toplam net</p></div>
            {index === 0 ? <Medal className="h-5 w-5 text-amber-500" /> : null}
          </div>)}
          {!leaderboard?.length && <p className="p-6 text-center text-sm text-muted-foreground">Henüz test sonucu yok. İlk testi çözen sen ol!</p>}
        </div>}
      </section>

      <section className="rounded-2xl border bg-card p-5">
        <div className="flex items-center justify-between gap-3"><div><h2 className="font-bold">Grup üyeleri</h2><p className="text-sm text-muted-foreground">Bu gruba katılmış öğrenciler.</p></div><span className="text-sm font-semibold">{members?.length ?? 0} kişi</span></div>
        {membersError ? <p className="mt-3 text-sm text-red-600">Üyeler yüklenemedi.</p> : <div className="mt-4 flex flex-wrap gap-2">{(members ?? []).map((member: any) => <span key={member.user_id} className="inline-flex items-center gap-2 rounded-full bg-muted px-3 py-2 text-sm"><span className="h-2 w-2 rounded-full bg-emerald-500" />{member.display_name}{member.member_role === "owner" ? <Crown className="h-3.5 w-3.5 text-amber-500" /> : null}</span>)}</div>}
      </section>

      <form action={leaveAction} className="flex justify-end"><button className="rounded-xl border px-4 py-2 text-sm font-semibold text-muted-foreground hover:border-red-300 hover:text-red-600">{myRole === "owner" ? "Grubu sil" : "Gruptan ayrıl"}</button></form>
    </div>
  );
}
