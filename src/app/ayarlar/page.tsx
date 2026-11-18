import { redirect } from "next/navigation";
import { ShieldCheck, UserRound } from "lucide-react";
import { AccountSettings } from "@/components/account-settings";
import { getCurrentUser } from "@/lib/auth";

export const metadata = { title: "Profil ve Ayarlar" };

export default async function SettingsPage() {
  const current = await getCurrentUser();
  if (!current) redirect("/giris");

  return (
    <div className="mx-auto max-w-5xl space-y-6">
      <div className="rounded-3xl border border-violet-200/60 bg-gradient-to-br from-white via-violet-50/70 to-sky-50/70 p-6 dark:border-violet-300/10 dark:from-slate-900 dark:via-violet-950/20 dark:to-sky-950/20 sm:p-8">
        <div className="mb-4 flex h-11 w-11 items-center justify-center rounded-2xl bg-violet-100 text-violet-700 dark:bg-violet-400/15 dark:text-violet-200">
          <UserRound className="h-5 w-5" />
        </div>
        <p className="text-xs font-extrabold uppercase tracking-[0.16em] text-violet-700 dark:text-violet-300">Hesabım</p>
        <h1 className="mt-2 text-3xl font-extrabold tracking-tight">Profil ve Ayarlar</h1>
        <p className="mt-2 max-w-2xl text-sm leading-7 text-muted-foreground">
          Profilini düzenle, e-posta doğrulama durumunu kontrol et ve şifreni güvenli şekilde yenile.
        </p>
        <div className="mt-4 inline-flex items-center gap-2 text-xs font-medium text-muted-foreground">
          <ShieldCheck className="h-4 w-4 text-emerald-600 dark:text-emerald-300" />
          Hesap bilgilerin kişisel çalışma alanında korunur.
        </div>
      </div>

      <AccountSettings
        displayName={current.profile?.display_name ?? ""}
        email={current.user.email ?? ""}
        emailConfirmed={Boolean(current.user.email_confirmed_at)}
        createdAt={current.user.created_at}
      />
    </div>
  );
}
