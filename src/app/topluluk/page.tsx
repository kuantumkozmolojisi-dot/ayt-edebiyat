import Link from "next/link";
import { redirect } from "next/navigation";
import { Users, Trophy, UserPlus, Plus, ArrowRight } from "lucide-react";
import { getCurrentUser } from "@/lib/auth";
import { APPWRITE_DATABASE_ID, createAppwriteSessionClient, getAppwriteSessionSecret } from "@/lib/appwrite/server";
import { Query, TablesDB } from "node-appwrite";
import { createStudyGroup, joinStudyGroup } from "./actions";
import { PageHeading } from "@/components/page-heading";

export const metadata = { title: "Çalışma Grupları" };

export default async function CommunityPage({ searchParams: searchParamsPromise }: { searchParams?: Promise<{ error?: string }> }) {
  const searchParams = searchParamsPromise ? await searchParamsPromise : undefined;
  const current = await getCurrentUser();
  if (!current) redirect("/giris");
  const secret = await getAppwriteSessionSecret();
  if (!secret) redirect("/giris");
  const tables = new TablesDB(createAppwriteSessionClient(secret));
  const membershipResponse = await tables.listRows({
    databaseId: APPWRITE_DATABASE_ID,
    tableId: "study_group_members",
    queries: [Query.equal("user_id", current.user.id), Query.orderDesc("created_at"), Query.limit(100)],
  });

  const groups = (await Promise.all((membershipResponse.rows ?? []).map(async (membership: any) => {
    const group = await tables.getRow({
      databaseId: APPWRITE_DATABASE_ID,
      tableId: "study_groups",
      rowId: membership.group_id,
    }).catch(() => null);
    return group ? { ...group, id: group.$id, member_role: membership.member_role } : null;
  }))).filter(Boolean);
  const error = null;

  const errorMessage = searchParams?.error === "code" ? "Davet kodu 8 karakter olmalı."
    : searchParams?.error === "join" ? "Bu kodla grup bulunamadı veya katılım başarısız oldu."
    : searchParams?.error === "validation" ? "Grup adı 3–40 karakter, açıklama en fazla 240 karakter olmalı."
    : searchParams?.error === "create" ? "Grup oluşturulamadı. Lütfen tekrar dene."
    : searchParams?.error ? "İşlem tamamlanamadı. Bilgileri kontrol edip tekrar dene." : null;

  return (
    <div className="mx-auto max-w-5xl space-y-8">
      <PageHeading eyebrow="AYT EDEBİYAT TOPLULUĞU" title="Birlikte çalış, birlikte yüksel." description="Arkadaşlarınla özel çalışma grubu kur, davet koduyla katılın ve çözdüğünüz testlerin grup sıralamasını görün." icon={<Users />} meta={`${groups.length} katıldığın grup`} action={<Link href="/sohbet" className="inline-flex h-11 items-center gap-2 rounded-xl bg-violet-700 px-4 text-sm font-extrabold text-white shadow-lg shadow-violet-700/15 hover:bg-violet-800">Sohbete git <ArrowRight className="h-4 w-4"/></Link>} />

      {errorMessage && <p role="alert" className="rounded-xl border border-red-200 bg-red-50 p-3 text-sm text-red-700">{errorMessage}</p>}
      {error && <p role="alert" className="rounded-xl border border-red-200 bg-red-50 p-3 text-sm text-red-700">Grupların yüklenmesinde sorun oldu. Sayfayı yenileyebilirsin.</p>}

      <section className="grid gap-5 md:grid-cols-2">
        <form action={createStudyGroup} className="space-y-4 rounded-2xl border bg-card p-5 shadow-sm study-content-card">
          <div className="flex items-center gap-3"><span className="flex h-11 w-11 items-center justify-center rounded-xl bg-violet-100 text-violet-700"><Plus className="h-5 w-5" /></span><div><h2 className="font-bold">Yeni grup kur</h2><p className="text-sm text-muted-foreground">Grubun yöneticisi sen olursun.</p></div></div>
          <label className="block text-sm font-medium">Grup adı<input name="name" required minLength={3} maxLength={40} placeholder="Örn. Edebiyatın Yıldızları" className="mt-1.5 h-11 w-full rounded-xl border bg-background px-3 outline-none focus:ring-2 focus:ring-violet-500" /></label>
          <label className="block text-sm font-medium">Kısa açıklama <span className="font-normal text-muted-foreground">(isteğe bağlı)</span><textarea name="description" maxLength={240} rows={2} placeholder="Hedefimiz: her gün 30 soru!" className="mt-1.5 w-full rounded-xl border bg-background px-3 py-2 outline-none focus:ring-2 focus:ring-violet-500" /></label>
          <button className="inline-flex h-11 w-full items-center justify-center gap-2 rounded-xl bg-violet-700 px-4 text-sm font-bold text-white transition hover:bg-violet-800"><Plus className="h-4 w-4" /> Grubumu oluştur</button>
        </form>

        <form action={joinStudyGroup} className="space-y-4 rounded-2xl border bg-card p-5 shadow-sm study-content-card">
          <div className="flex items-center gap-3"><span className="flex h-11 w-11 items-center justify-center rounded-xl bg-blue-100 text-blue-700"><UserPlus className="h-5 w-5" /></span><div><h2 className="font-bold">Bir gruba katıl</h2><p className="text-sm text-muted-foreground">Arkadaşının paylaştığı kodu gir.</p></div></div>
          <label className="block text-sm font-medium">8 karakterli davet kodu<input name="invite_code" required minLength={8} maxLength={8} pattern="[A-Za-z0-9]{8}" placeholder="Örn. EDEB2026" className="mt-1.5 h-12 w-full rounded-xl border bg-background px-4 text-center font-mono text-lg font-bold uppercase tracking-[0.25em] outline-none focus:ring-2 focus:ring-blue-500" /></label>
          <p className="text-sm leading-6 text-muted-foreground">Davet kodu yalnızca grup üyeleri tarafından paylaşılır. Grubun içeriği ve sıralaması dışarıya açık değildir.</p>
          <button className="inline-flex h-11 w-full items-center justify-center gap-2 rounded-xl border border-blue-200 bg-blue-50 px-4 text-sm font-bold text-blue-800 transition hover:bg-blue-100"><UserPlus className="h-4 w-4" /> Gruba katıl</button>
        </form>
      </section>

      <section className="grid gap-3 sm:grid-cols-3">
        <div className="rounded-2xl border bg-card p-4"><p className="text-sm font-semibold">1. Grubunu kur</p><p className="mt-1 text-xs leading-5 text-muted-foreground">Bir isim belirle, çalışma hedefini yaz ve grubunu oluştur.</p></div>
        <div className="rounded-2xl border bg-card p-4"><p className="text-sm font-semibold">2. Davet kodunu paylaş</p><p className="mt-1 text-xs leading-5 text-muted-foreground">Arkadaşların yalnızca davet koduyla özel grubuna katılır.</p></div>
        <div className="rounded-2xl border bg-card p-4"><p className="text-sm font-semibold">3. Gelişimini karşılaştır</p><p className="mt-1 text-xs leading-5 text-muted-foreground">Tamamlanan testlerden hesaplanan haftalık, aylık ve genel sıralamayı takip et.</p></div>
      </section>

      <section className="space-y-4">
        <div className="flex items-end justify-between gap-3"><div><h2 className="text-xl font-bold">Gruplarım</h2><p className="mt-1 text-sm text-muted-foreground">Üyesi olduğun çalışma grupları.</p></div><span className="rounded-full bg-muted px-3 py-1 text-sm font-semibold">{groups.length} grup</span></div>
        {groups.length ? <div className="grid gap-3 sm:grid-cols-2">
          {groups.map((group: any) => <Link key={group.id} href={`/topluluk/${group.id}`} className="group rounded-2xl border bg-card p-5 transition hover:-translate-y-0.5 hover:border-violet-300 hover:shadow-md">
            <div className="flex items-start justify-between gap-3"><span className="flex h-10 w-10 items-center justify-center rounded-xl bg-violet-50 text-violet-700"><Users className="h-5 w-5" /></span><span className="rounded-full bg-muted px-2.5 py-1 text-xs font-semibold">{group.member_role === "owner" ? "Kurucu" : "Üye"}</span></div>
            <h3 className="mt-4 font-bold">{group.name}</h3><p className="mt-1 line-clamp-2 min-h-10 text-sm text-muted-foreground">{group.description || "Bu grup için henüz açıklama eklenmemiş."}</p>
            <div className="mt-4 flex items-center justify-between text-sm"><span className="font-medium text-violet-700">Grubu aç</span><ArrowRight className="h-4 w-4 transition group-hover:translate-x-1" /></div>
          </Link>)}
        </div> : <div className="rounded-2xl border border-dashed p-8 text-center"><Trophy className="mx-auto h-8 w-8 text-muted-foreground" /><h3 className="mt-3 font-semibold">Henüz bir grubun yok</h3><p className="mt-1 text-sm text-muted-foreground">İlk grubunu kur veya arkadaşından davet kodu iste.</p></div>}
      </section>
    </div>
  );
}
