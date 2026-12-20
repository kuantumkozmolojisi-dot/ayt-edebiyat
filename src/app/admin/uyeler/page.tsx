import { redirect } from "next/navigation";
import { Card, CardContent } from "@/components/ui/card";
import { getCurrentUser } from "@/lib/auth";
import { createSupabaseServerClient } from "@/lib/supabase/server";
import { MemberManagement, type ManagedMember } from "./member-management";

export const metadata = { title: "Üye Yönetimi" };
export const dynamic = "force-dynamic";
export const revalidate = 0;

export default async function AdminMembersPage() {
  const current = await getCurrentUser();
  if (!current) redirect("/giris?next=/admin/uyeler");
  if (current.profile?.role !== "admin") redirect("/panel");

  const supabase = await createSupabaseServerClient();
  const { data, error } = await supabase.rpc("list_site_members");
  const members = (data ?? []) as ManagedMember[];

  return (
    <div className="space-y-6">
      <div>
        <p className="text-sm font-semibold text-primary">YÖNETİM PANELİ</p>
        <h1 className="mt-1 text-3xl font-bold">Üye Yönetimi</h1>
        <p className="mt-2 max-w-3xl text-sm text-muted-foreground">Kayıtlı hesapları ara, giriş geçmişini incele ve eski sistemden kalan tamamlanmamış hesapları güvenli şekilde temizle. E-posta adresleri yalnızca yönetici ekranında gösterilir; şifreler hiçbir koşulda görüntülenmez.</p>
      </div>
      {error ? (
        <Card><CardContent className="p-6 text-sm text-destructive">Üye listesi yüklenemedi. Yönetici yetkisi ve veritabanı bağlantısı kontrol edilmeli.</CardContent></Card>
      ) : (
        <MemberManagement members={members} currentUserId={current.user.id} />
      )}
    </div>
  );
}
