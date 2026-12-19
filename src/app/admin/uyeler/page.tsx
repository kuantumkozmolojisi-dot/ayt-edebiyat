import { redirect } from "next/navigation";
import { Card, CardContent } from "@/components/ui/card";
import { getCurrentUser } from "@/lib/auth";
import { appwriteAdminFetch, appwritePath } from "@/lib/appwrite/admin";
import { APPWRITE_DATABASE_ID } from "@/lib/appwrite/schema";
import { MemberManagement, type ManagedMember } from "./member-management";

export const metadata = { title: "Üye Yönetimi" };
export const dynamic = "force-dynamic";
export const revalidate = 0;

export default async function AdminMembersPage() {
  const current = await getCurrentUser();
  if (!current) redirect("/giris?next=/admin/uyeler");
  if (current.profile?.role !== "admin") redirect("/panel");

  let members: ManagedMember[] = [];
  let loadError = "";
  try {
    const query = encodeURIComponent(JSON.stringify({ method: "limit", values: [100] }));
    const response = await appwriteAdminFetch<{ users?: any[] }>(`/users?queries%5B%5D=${query}`);
    members = await Promise.all((response.users ?? []).map(async (user: any) => {
      const profile = await appwriteAdminFetch<any>(
        `/databases/${APPWRITE_DATABASE_ID}/tables/profiles/rows/${appwritePath(user.$id)}`
      ).catch(() => null);
      return {
        user_id: user.$id,
        email: user.email ?? "",
        display_name: profile?.full_name || user.name || null,
        role: profile?.role || "student",
        created_at: user.$createdAt,
        last_sign_in_at: user.accessedAt || null,
        email_confirmed: Boolean(user.emailVerification),
      };
    }));
  } catch (error) {
    loadError = error instanceof Error ? error.message : "Üye kayıtları Appwrite üzerinden alınamadı.";
  }

  return (
    <div className="space-y-6">
      <div>
        <p className="text-sm font-semibold text-primary">YÖNETİM PANELİ</p>
        <h1 className="mt-1 text-3xl font-bold">Üye Yönetimi</h1>
        <p className="mt-2 max-w-3xl text-sm text-muted-foreground">Appwrite kullanıcıları ve profil kayıtları. E-posta adresleri yalnızca yönetici ekranında gösterilir; şifreler hiçbir koşulda görüntülenmez.</p>
      </div>
      {loadError ? (
        <Card><CardContent className="p-5 text-sm text-amber-800 dark:text-amber-200">{loadError}</CardContent></Card>
      ) : (
        <MemberManagement members={members} currentUserId={current.user.id} />
      )}
    </div>
  );
}
