import { redirect } from "next/navigation";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { getCurrentUser } from "@/lib/auth";
import { createSupabaseServerClient } from "@/lib/supabase/server";
import { updateMemberDisplayName } from "../uye-actions";

export const metadata = { title: "Kayıtlı Üyeler" };

type Member = {
  user_id: string;
  email: string;
  display_name: string | null;
  role: string;
  created_at: string;
  last_sign_in_at: string | null;
  email_confirmed: boolean;
};

export default async function AdminMembersPage() {
  const current = await getCurrentUser();
  if (!current) redirect("/giris");
  if (current.profile?.role !== "admin") redirect("/panel");

  const supabase = createSupabaseServerClient();
  const { data, error } = await supabase.rpc("list_site_members");
  const members = (data ?? []) as Member[];

  return (
    <div className="space-y-6">
      <div>
        <p className="text-sm font-semibold text-primary">YÖNETİM</p>
        <h1 className="mt-1 text-3xl font-bold">Kayıtlı Üyeler</h1>
        <p className="mt-2 text-sm text-muted-foreground">Üyelerin hesap durumlarını görüntüle ve görünen adlarını düzenle. Şifreler güvenlik nedeniyle görüntülenemez.</p>
      </div>
      {error ? (
        <Card><CardContent className="pt-6 text-sm text-destructive">Üye listesi yüklenemedi. Yetki veya bağlantı ayarlarını kontrol et.</CardContent></Card>
      ) : (
        <>
          <div className="grid gap-3 sm:grid-cols-3">
            <Card><CardHeader className="pb-2"><CardDescription>Toplam hesap</CardDescription><CardTitle className="text-3xl">{members.length}</CardTitle></CardHeader></Card>
            <Card><CardHeader className="pb-2"><CardDescription>E-postası doğrulanmış</CardDescription><CardTitle className="text-3xl">{members.filter((m) => m.email_confirmed).length}</CardTitle></CardHeader></Card>
            <Card><CardHeader className="pb-2"><CardDescription>Henüz giriş yapmamış</CardDescription><CardTitle className="text-3xl">{members.filter((m) => !m.last_sign_in_at).length}</CardTitle></CardHeader></Card>
          </div>
          <div className="grid gap-4">
            {members.map((member) => (
              <Card key={member.user_id}>
                <CardContent className="flex flex-col gap-4 p-4 sm:flex-row sm:items-center">
                  <div className="flex size-11 shrink-0 items-center justify-center rounded-2xl bg-primary/10 text-lg font-bold text-primary">
                    {(member.display_name || "Ü").trim().slice(0, 1).toLocaleUpperCase("tr-TR")}
                  </div>
                  <div className="min-w-0 flex-1">
                    <p className="truncate font-semibold">{member.display_name || "İsimsiz üye"}</p>
                    <p className="truncate text-sm text-muted-foreground">{member.email}</p>
                    <div className="mt-2 flex flex-wrap gap-2 text-xs">
                      <span className="rounded-full bg-muted px-2.5 py-1">{member.role === "admin" ? "Yönetici" : "Üye"}</span>
                      <span className={member.email_confirmed ? "rounded-full bg-emerald-500/10 px-2.5 py-1 text-emerald-700" : "rounded-full bg-amber-500/10 px-2.5 py-1 text-amber-700"}>
                        {member.email_confirmed ? "E-posta doğrulanmış" : "E-posta bekliyor"}
                      </span>
                      <span className="rounded-full bg-muted px-2.5 py-1">
                        {member.last_sign_in_at ? "Son giriş: " + new Date(member.last_sign_in_at).toLocaleDateString("tr-TR") : "Henüz giriş yok"}
                      </span>
                    </div>
                  </div>
                  <form action={updateMemberDisplayName} className="flex w-full gap-2 sm:w-auto sm:min-w-64">
                    <input type="hidden" name="user_id" value={member.user_id} />
                    <input name="display_name" defaultValue={member.display_name || ""} required minLength={2} maxLength={40} aria-label="Üyenin görünen adı" className="min-w-0 flex-1 rounded-xl border bg-background px-3 py-2 text-sm" />
                    <button type="submit" className="rounded-xl bg-primary px-3 py-2 text-sm font-semibold text-primary-foreground hover:opacity-90">Kaydet</button>
                  </form>
                </CardContent>
              </Card>
            ))}
            {!members.length && <Card><CardContent className="pt-6 text-sm text-muted-foreground">Henüz kayıtlı üye bulunmuyor.</CardContent></Card>}
          </div>
        </>
      )}
    </div>
  );
}
