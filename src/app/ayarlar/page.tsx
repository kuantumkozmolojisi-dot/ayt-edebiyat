import { redirect } from "next/navigation";
import { AccountSettings } from "@/components/account-settings";
import { getCurrentUser } from "@/lib/auth";

export const metadata = { title: "Profil ve Ayarlar" };

export default async function SettingsPage() {
  const current = await getCurrentUser();
  if (!current) redirect("/giris");

  return (
    <div className="space-y-6">
      <div className="mx-auto max-w-2xl space-y-2">
        <p className="text-sm font-semibold text-primary">HESABIM</p>
        <h1 className="text-3xl font-bold">Profil ve Ayarlar</h1>
        <p className="text-muted-foreground">Kişisel bilgilerini ve hesap güvenliğini yönet.</p>
      </div>
      <AccountSettings displayName={current.profile?.display_name ?? ""} email={current.user.email ?? ""} />
    </div>
  );
}
