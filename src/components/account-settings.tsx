"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { CalendarDays, Eye, EyeOff, KeyRound, LogOut, Mail, ShieldCheck, UserRound } from "lucide-react";
import { updateProfileName } from "@/app/ayarlar/actions";
import { createSupabaseBrowserClient } from "@/lib/supabase/client";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";

type BusyAction = "profile" | "password" | "signout" | null;

function initials(value: string) {
  return (value.trim() || "Öğrenci")
    .split(/\s+/)
    .slice(0, 2)
    .map((part) => part.charAt(0).toLocaleUpperCase("tr-TR"))
    .join("");
}

export function AccountSettings({
  displayName,
  email,
  memberSince,
  role
}: {
  displayName: string;
  email: string;
  memberSince: string;
  role: string;
}) {
  const router = useRouter();
  const [name, setName] = useState(displayName);
  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");
  const [busyAction, setBusyAction] = useState<BusyAction>(null);
  const loading = busyAction !== null;
  const cleanName = name.trim().replace(/\s+/g, " ");
  const hasNameChanged = cleanName !== displayName;

  function clearFeedback() {
    setError("");
    setMessage("");
  }

  async function saveName(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (loading) return;

    if (cleanName.length < 2 || cleanName.length > 40) {
      setError("Görünen adın 2 ile 40 karakter arasında olmalı.");
      return;
    }
    if (!hasNameChanged) {
      setMessage("Profil adın zaten güncel.");
      setError("");
      return;
    }

    setBusyAction("profile");
    clearFeedback();
    try {
      const data = new FormData();
      data.set("display_name", cleanName);
      await updateProfileName(data);
      setName(cleanName);
      setMessage("Profil adın başarıyla kaydedildi.");
      router.refresh();
    } catch (err) {
      setError(err instanceof Error ? err.message : "Profil kaydedilemedi. Lütfen tekrar dene.");
    } finally {
      setBusyAction(null);
    }
  }

  async function changePassword(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (loading) return;

    if (newPassword.length < 8) {
      setError("Yeni şifren en az 8 karakter olmalı.");
      return;
    }
    if (newPassword.length > 128) {
      setError("Yeni şifren 128 karakterden kısa olmalı.");
      return;
    }
    if (newPassword !== confirmPassword) {
      setError("Girdiğin iki şifre birbiriyle eşleşmiyor.");
      return;
    }

    setBusyAction("password");
    clearFeedback();
    try {
      const supabase = createSupabaseBrowserClient();
      const { error: updateError } = await supabase.auth.updateUser({ password: newPassword });
      if (updateError) {
        setError(updateError.message.toLowerCase().includes("reauthentication")
          ? "Güvenlik nedeniyle yeniden giriş yapman gerekiyor. Çıkış yapıp tekrar giriş yaptıktan sonra şifreni değiştir."
          : "Şifre güncellenemedi. Bilgilerini kontrol edip tekrar dene.");
        return;
      }

      setNewPassword("");
      setConfirmPassword("");
      setShowPassword(false);
      setShowConfirmPassword(false);
      setMessage("Şifren başarıyla güncellendi.");
    } catch {
      setError("Şifre güncellenirken bağlantı hatası oluştu. Lütfen tekrar dene.");
    } finally {
      setBusyAction(null);
    }
  }

  async function signOut() {
    if (loading) return;
    setBusyAction("signout");
    clearFeedback();
    try {
      const supabase = createSupabaseBrowserClient();
      const { error: signOutError } = await supabase.auth.signOut({ scope: "local" });
      if (signOutError) {
        setError("Çıkış yapılamadı. İnternet bağlantını kontrol edip tekrar dene.");
        return;
      }
      router.replace("/");
      router.refresh();
    } catch {
      setError("Çıkış sırasında bağlantı hatası oluştu. Lütfen tekrar dene.");
    } finally {
      setBusyAction(null);
    }
  }

  return (
    <div className="mx-auto max-w-2xl space-y-5">
      <Card className="overflow-hidden rounded-2xl">
        <div className="bg-gradient-to-br from-violet-700 via-indigo-700 to-sky-700 p-5 text-white sm:p-7">
          <div className="flex flex-wrap items-center gap-4">
            <div aria-label={`${cleanName || "Öğrenci"} profil simgesi`} className="flex size-16 shrink-0 items-center justify-center rounded-2xl border border-white/30 bg-white/15 text-2xl font-black shadow-inner backdrop-blur">
              {initials(cleanName)}
            </div>
            <div className="min-w-0 flex-1">
              <p className="text-xs font-bold uppercase tracking-[0.16em] text-white/70">Öğrenci hesabı</p>
              <h2 className="mt-1 truncate text-xl font-extrabold sm:text-2xl">{cleanName || "Öğrenci"}</h2>
              <p className="mt-1 break-all text-sm text-white/75">{email}</p>
            </div>
            <span className="rounded-full border border-white/25 bg-white/10 px-3 py-1.5 text-xs font-semibold">
              {role === "admin" ? "Yönetici" : "Üye"}
            </span>
          </div>
          <div className="mt-5 flex flex-wrap gap-4 border-t border-white/15 pt-4 text-xs text-white/75">
            <span className="inline-flex items-center gap-1.5"><Mail className="size-3.5" /> Hesap e-postası</span>
            <span className="inline-flex items-center gap-1.5"><CalendarDays className="size-3.5" /> Katılım: {memberSince}</span>
          </div>
        </div>
        <CardContent className="p-5 sm:p-6">
          <div className="mb-4 flex items-center gap-2">
            <UserRound className="size-4 text-primary" />
            <h3 className="font-bold">Profil bilgileri</h3>
          </div>
          <p className="mb-4 text-sm text-muted-foreground">Toplulukta görünecek adını buradan düzenleyebilirsin. E-posta adresin giriş bilgindir.</p>
          <form onSubmit={saveName} className="space-y-4">
            <label htmlFor="display-name" className="block space-y-1.5 text-sm font-medium">
              Görünen ad
              <input id="display-name" className="w-full rounded-xl border bg-background px-3 py-2.5 outline-none transition focus-visible:ring-2 focus-visible:ring-ring" value={name} onChange={(event) => setName(event.target.value)} autoComplete="name" minLength={2} maxLength={40} required disabled={loading} />
              <span className="block text-right text-xs font-normal text-muted-foreground">{cleanName.length}/40 karakter</span>
            </label>
            <Button type="submit" disabled={loading || !hasNameChanged}>{busyAction === "profile" ? "Kaydediliyor..." : "Profilimi Kaydet"}</Button>
          </form>
        </CardContent>
      </Card>

      <Card className="rounded-2xl">
        <CardHeader>
          <CardTitle className="flex items-center gap-2"><KeyRound className="size-5 text-primary" /> Şifre güvenliği</CardTitle>
          <CardDescription>Hesabını korumak için güçlü ve başka yerde kullanmadığın bir şifre seç.</CardDescription>
        </CardHeader>
        <CardContent>
          <form onSubmit={changePassword} className="space-y-3">
            <label className="block space-y-1.5 text-sm font-medium">
              Yeni şifre
              <span className="relative block">
                <input className="w-full rounded-xl border bg-background px-3 py-2.5 pr-12" type={showPassword ? "text" : "password"} autoComplete="new-password" placeholder="En az 8 karakter" value={newPassword} onChange={(event) => setNewPassword(event.target.value)} minLength={8} maxLength={128} required disabled={loading} />
                <button type="button" aria-label={showPassword ? "Şifreyi gizle" : "Şifreyi göster"} onClick={() => setShowPassword((value) => !value)} className="absolute inset-y-0 right-0 flex w-11 items-center justify-center text-muted-foreground hover:text-foreground">{showPassword ? <EyeOff className="size-4" /> : <Eye className="size-4" />}</button>
              </span>
            </label>
            <label className="block space-y-1.5 text-sm font-medium">
              Yeni şifreyi tekrar yaz
              <span className="relative block">
                <input className="w-full rounded-xl border bg-background px-3 py-2.5 pr-12" type={showConfirmPassword ? "text" : "password"} autoComplete="new-password" placeholder="Şifreni tekrar gir" value={confirmPassword} onChange={(event) => setConfirmPassword(event.target.value)} minLength={8} maxLength={128} required disabled={loading} />
                <button type="button" aria-label={showConfirmPassword ? "Şifreyi gizle" : "Şifreyi göster"} onClick={() => setShowConfirmPassword((value) => !value)} className="absolute inset-y-0 right-0 flex w-11 items-center justify-center text-muted-foreground hover:text-foreground">{showConfirmPassword ? <EyeOff className="size-4" /> : <Eye className="size-4" />}</button>
              </span>
            </label>
            <p className="text-xs text-muted-foreground">Şifren en az 8, en fazla 128 karakter olabilir.</p>
            <Button type="submit" variant="outline" disabled={loading}>{busyAction === "password" ? "Güncelleniyor..." : "Şifremi Değiştir"}</Button>
          </form>
        </CardContent>
      </Card>

      {error && <p role="alert" aria-live="polite" className="rounded-xl border border-destructive p-3 text-sm text-destructive">{error}</p>}
      {message && <p role="status" aria-live="polite" className="rounded-xl border border-green-600/30 bg-green-600/5 p-3 text-sm">{message}</p>}

      <Card className="rounded-2xl">
        <CardHeader>
          <CardTitle className="flex items-center gap-2"><ShieldCheck className="size-5 text-primary" /> Oturum güvenliği</CardTitle>
          <CardDescription>Yalnızca bu cihazdaki hesabından çıkış yaparsın.</CardDescription>
        </CardHeader>
        <CardContent>
          <Button type="button" variant="destructive" onClick={signOut} disabled={loading}>
            <LogOut className="mr-2 size-4" /> {busyAction === "signout" ? "Çıkış yapılıyor..." : "Bu cihazdan çıkış yap"}
          </Button>
        </CardContent>
      </Card>
    </div>
  );
}
