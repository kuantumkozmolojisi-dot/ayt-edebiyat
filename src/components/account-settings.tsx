"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import {
  BadgeCheck, CalendarDays, Eye, EyeOff, KeyRound, LogOut,
  ShieldCheck, UserRound
} from "lucide-react";
import { updateProfileName } from "@/app/ayarlar/actions";
import { createSupabaseBrowserClient } from "@/lib/supabase/client";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";

type AccountSettingsProps = {
  displayName: string;
  email: string;
  emailConfirmed: boolean;
  createdAt: string;
};

const inputClass = "w-full rounded-xl border border-slate-200 bg-white/80 px-3.5 py-3 text-sm text-slate-900 shadow-sm outline-none transition placeholder:text-slate-400 focus:border-violet-400 focus:ring-4 focus:ring-violet-500/10 dark:border-slate-700 dark:bg-slate-950/60 dark:text-white dark:placeholder:text-slate-500";

export function AccountSettings({ displayName, email, emailConfirmed, createdAt }: AccountSettingsProps) {
  const router = useRouter();
  const [name, setName] = useState(displayName);
  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [showNewPassword, setShowNewPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const initial = (name.trim() || "Ö").charAt(0).toLocaleUpperCase("tr-TR");
  const joinedDate = new Date(createdAt);
  const joinedLabel = Number.isNaN(joinedDate.getTime())
    ? "—"
    : joinedDate.toLocaleDateString("tr-TR", { day: "numeric", month: "long", year: "numeric", timeZone: "Europe/Istanbul" });

  async function saveName(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setLoading(true);
    setError("");
    setMessage("");
    try {
      const data = new FormData();
      data.set("display_name", name.trim().replace(/\s+/g, " "));
      await updateProfileName(data);
      setMessage("Görünen adın başarıyla kaydedildi.");
      router.refresh();
    } catch (err) {
      setError(err instanceof Error ? err.message : "Profil bilgisi kaydedilemedi. Lütfen tekrar dene.");
    } finally {
      setLoading(false);
    }
  }

  async function changePassword(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError("");
    setMessage("");

    if (newPassword.length < 8) {
      setError("Yeni şifren en az 8 karakter olmalı.");
      return;
    }
    if (newPassword !== confirmPassword) {
      setError("Şifreler birbiriyle eşleşmiyor.");
      return;
    }

    setLoading(true);
    try {
      const supabase = createSupabaseBrowserClient();
      const { error: updateError } = await supabase.auth.updateUser({ password: newPassword });
      if (updateError) {
        setError("Şifre güncellenemedi. Oturumunu yenileyip tekrar dene.");
        return;
      }
      setNewPassword("");
      setConfirmPassword("");
      setShowNewPassword(false);
      setShowConfirmPassword(false);
      setMessage("Şifren başarıyla güncellendi.");
    } catch {
      setError("Bağlantı kurulamadı. Biraz sonra tekrar dene.");
    } finally {
      setLoading(false);
    }
  }

  async function signOut() {
    setLoading(true);
    setError("");
    try {
      const supabase = createSupabaseBrowserClient();
      const { error: signOutError } = await supabase.auth.signOut();
      if (signOutError) {
        setError("Çıkış yapılamadı. Lütfen tekrar dene.");
        return;
      }
      router.push("/");
      router.refresh();
    } catch {
      setError("Bağlantı kurulamadı. Lütfen tekrar dene.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="mx-auto max-w-3xl space-y-5">
      <Card className="overflow-hidden rounded-3xl">
        <div className="h-1.5 bg-gradient-to-r from-violet-600 via-indigo-500 to-sky-400" />
        <CardContent className="p-5 sm:p-7">
          <div className="flex flex-wrap items-center gap-4">
            <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br from-violet-600 to-sky-500 text-2xl font-extrabold text-white shadow-lg shadow-violet-600/20">
              {initial}
            </div>
            <div className="min-w-0 flex-1">
              <h2 className="truncate text-xl font-extrabold">{name || "Öğrenci"}</h2>
              <p className="mt-1 break-all text-sm text-muted-foreground">{email}</p>
              <div className="mt-2 flex flex-wrap items-center gap-2">
                {emailConfirmed ? (
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-50 px-2.5 py-1 text-xs font-semibold text-emerald-700 dark:bg-emerald-400/10 dark:text-emerald-300">
                    <BadgeCheck className="h-3.5 w-3.5" /> E-posta doğrulandı
                  </span>
                ) : (
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-amber-50 px-2.5 py-1 text-xs font-semibold text-amber-800 dark:bg-amber-400/10 dark:text-amber-200">
                    <ShieldCheck className="h-3.5 w-3.5" /> E-posta doğrulaması bekleniyor
                  </span>
                )}
                <span className="inline-flex items-center gap-1.5 text-xs text-muted-foreground">
                  <CalendarDays className="h-3.5 w-3.5" /> Katılım: {joinedLabel}
                </span>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      <Card className="rounded-3xl">
        <CardHeader className="flex flex-row items-center gap-3 space-y-0 p-5 sm:p-6">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-violet-100 text-violet-700 dark:bg-violet-400/15 dark:text-violet-200">
            <UserRound className="h-5 w-5" />
          </div>
          <div>
            <CardTitle className="text-lg">Profil bilgileri</CardTitle>
            <CardDescription className="mt-1">Hesabında görünecek ismi düzenle.</CardDescription>
          </div>
        </CardHeader>
        <CardContent className="px-5 pb-5 sm:px-6 sm:pb-6">
          <form onSubmit={saveName} className="space-y-4">
            <div className="space-y-1.5">
              <label htmlFor="profile-name" className="text-sm font-semibold">Görünen ad</label>
              <input
                id="profile-name"
                className={inputClass}
                value={name}
                onChange={(event) => setName(event.target.value)}
                minLength={2}
                maxLength={40}
                autoComplete="name"
                required
              />
              <p className="text-xs text-muted-foreground">Bu isim profilinde ve çalışma gruplarında görünür.</p>
            </div>
            <Button disabled={loading}>{loading ? "Kaydediliyor..." : "Profilimi Kaydet"}</Button>
          </form>
        </CardContent>
      </Card>

      <Card className="rounded-3xl">
        <CardHeader className="flex flex-row items-center gap-3 space-y-0 p-5 sm:p-6">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-sky-100 text-sky-700 dark:bg-sky-400/15 dark:text-sky-200">
            <KeyRound className="h-5 w-5" />
          </div>
          <div>
            <CardTitle className="text-lg">Şifre güvenliği</CardTitle>
            <CardDescription className="mt-1">Hesabını korumak için güçlü ve benzersiz bir şifre kullan.</CardDescription>
          </div>
        </CardHeader>
        <CardContent className="px-5 pb-5 sm:px-6 sm:pb-6">
          <form onSubmit={changePassword} className="space-y-3">
            <div className="space-y-1.5">
              <label htmlFor="new-password" className="text-sm font-semibold">Yeni şifre</label>
              <div className="relative">
                <input
                  id="new-password"
                  className={inputClass + " pr-12"}
                  type={showNewPassword ? "text" : "password"}
                  autoComplete="new-password"
                  placeholder="En az 8 karakter"
                  value={newPassword}
                  onChange={(event) => setNewPassword(event.target.value)}
                  minLength={8}
                  required
                />
                <button
                  type="button"
                  aria-label={showNewPassword ? "Şifreyi gizle" : "Şifreyi göster"}
                  aria-pressed={showNewPassword}
                  onClick={() => setShowNewPassword((value) => !value)}
                  className="absolute right-2 top-1/2 inline-flex h-9 w-9 -translate-y-1/2 items-center justify-center rounded-lg text-slate-500 hover:bg-violet-50 hover:text-violet-700 dark:hover:bg-violet-400/10 dark:hover:text-violet-200"
                >
                  {showNewPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                </button>
              </div>
            </div>
            <div className="space-y-1.5">
              <label htmlFor="confirm-password" className="text-sm font-semibold">Yeni şifreyi tekrar yaz</label>
              <div className="relative">
                <input
                  id="confirm-password"
                  className={inputClass + " pr-12"}
                  type={showConfirmPassword ? "text" : "password"}
                  autoComplete="new-password"
                  placeholder="Şifreni tekrar gir"
                  value={confirmPassword}
                  onChange={(event) => setConfirmPassword(event.target.value)}
                  minLength={8}
                  required
                />
                <button
                  type="button"
                  aria-label={showConfirmPassword ? "Şifreyi gizle" : "Şifreyi göster"}
                  aria-pressed={showConfirmPassword}
                  onClick={() => setShowConfirmPassword((value) => !value)}
                  className="absolute right-2 top-1/2 inline-flex h-9 w-9 -translate-y-1/2 items-center justify-center rounded-lg text-slate-500 hover:bg-violet-50 hover:text-violet-700 dark:hover:bg-violet-400/10 dark:hover:text-violet-200"
                >
                  {showConfirmPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                </button>
              </div>
            </div>
            <Button type="submit" variant="outline" disabled={loading}>{loading ? "Güncelleniyor..." : "Şifremi Değiştir"}</Button>
          </form>
        </CardContent>
      </Card>

      {(error || message) && (
        <div
          role={error ? "alert" : "status"}
          className={error
            ? "rounded-xl border border-rose-200 bg-rose-50 px-4 py-3 text-sm leading-6 text-rose-800 dark:border-rose-400/20 dark:bg-rose-400/10 dark:text-rose-200"
            : "rounded-xl border border-emerald-200 bg-emerald-50 px-4 py-3 text-sm leading-6 text-emerald-800 dark:border-emerald-400/20 dark:bg-emerald-400/10 dark:text-emerald-200"}
        >
          {error || message}
        </div>
      )}

      <Card className="rounded-3xl border-rose-200/70 dark:border-rose-400/20">
        <CardHeader className="flex flex-row items-center gap-3 space-y-0 p-5 sm:p-6">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-rose-50 text-rose-700 dark:bg-rose-400/10 dark:text-rose-200">
            <LogOut className="h-5 w-5" />
          </div>
          <div>
            <CardTitle className="text-lg">Oturumu kapat</CardTitle>
            <CardDescription className="mt-1">Bu cihazdaki hesabından güvenli şekilde çıkış yap.</CardDescription>
          </div>
        </CardHeader>
        <CardContent className="px-5 pb-5 sm:px-6 sm:pb-6">
          <Button type="button" variant="destructive" onClick={signOut} disabled={loading}>
            {loading ? "Çıkış yapılıyor..." : "Çıkış Yap"}
          </Button>
        </CardContent>
      </Card>
    </div>
  );
}
