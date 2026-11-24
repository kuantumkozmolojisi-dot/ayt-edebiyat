import { redirect } from "next/navigation";
import { ShieldCheck, UserRound } from "lucide-react";
import { AccountSettings } from "@/components/account-settings";
import { PageHeading } from "@/components/page-heading";
import { getCurrentUser } from "@/lib/auth";

export const metadata = { title: "Profil ve Ayarlar" };

export default async function SettingsPage() {
  const current = await getCurrentUser();
  if (!current) redirect("/giris");

  return (
    <div className="mx-auto max-w-5xl space-y-6">
      <PageHeading eyebrow="HESABIM" title="Profil ve Ayarlar" description="Profilini düzenle, e-posta doğrulama durumunu kontrol et ve şifreni güvenli şekilde yenile." icon={<UserRound />} meta="Hesap bilgilerin kişisel çalışma alanında korunur." />

      <AccountSettings
        displayName={current.profile?.display_name ?? ""}
        email={current.user.email ?? ""}
        emailConfirmed={Boolean(current.user.email_confirmed_at)}
        createdAt={current.user.created_at}
      />
    </div>
  );
}
