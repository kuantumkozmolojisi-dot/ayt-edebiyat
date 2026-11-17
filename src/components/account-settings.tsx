"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { updateProfileName } from "@/app/ayarlar/actions";
import { createSupabaseBrowserClient } from "@/lib/supabase/client";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";

type BusyAction = "profile" | "password" | "signout" | null;

export function AccountSettings({ displayName, email }: { displayName: string; email: string }) {
  const router = useRouter();
  const [name, setName] = useState(displayName);
  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");
  const [busyAction, setBusyAction] = useState<BusyAction>(null);
  const loading = busyAction !== null;

  function clearFeedback() {
    setError("");
    setMessage("");
  }

  async function saveName(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (loading) return;

    const cleanName = name.trim().replace(/\s+/g, " ");
    if (cleanName.length < 2 || cleanName.length > 40) {
      setError("Görünen adın 2 ile 40 karakter arasında olmalı.");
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
      <Card>
        <CardHeader>
          <CardTitle>Profil bilgileri</CardTitle>
          <CardDescription>Hesabında görünen adı düzenle. E-posta adresin giriş bilgindir.</CardDescription>
        </CardHeader>
        <CardContent>
          <form onSubmit={saveName} className="space-y-4">
            <div className="flex items-center gap-3 rounded-lg bg-muted p-4">
              <div aria-hidden="true" className="flex size-12 shrink-0 items-center justify-center rounded-full bg-primary text-lg font-bold text-primary-foreground">
                {(name.trim() || "Ö").charAt(0).toLocaleUpperCase("tr-TR")}
              </div>
              <div className="min-w-0">
                <p className="truncate font-semibold">{name.trim() || "Öğrenci"}</p>
                <p className="break-all text-sm text-muted-foreground">{email}</p>
              </div>
            </div>
            <label htmlFor="display-name" className="block space-y-1 text-sm font-medium">
              Görünen ad
              <input id="display-name" className="w-full rounded-md border bg-background px-3 py-2" value={name} onChange={(event) => setName(event.target.value)} autoComplete="name" minLength={2} maxLength={40} required disabled={loading} />
            </label>
            <Button type="submit" disabled={loading}>{busyAction === "profile" ? "Kaydediliyor..." : "Profilimi Kaydet"}</Button>
          </form>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Şifre güvenliği</CardTitle>
          <CardDescription>Hesabını korumak için güçlü ve başka yerde kullanmadığın bir şifre seç.</CardDescription>
        </CardHeader>
        <CardContent>
          <form onSubmit={changePassword} className="space-y-3">
            <input className="w-full rounded-md border bg-background px-3 py-2" type="password" autoComplete="new-password" placeholder="Yeni şifre (en az 8 karakter)" value={newPassword} onChange={(event) => setNewPassword(event.target.value)} minLength={8} maxLength={128} required disabled={loading} />
            <input className="w-full rounded-md border bg-background px-3 py-2" type="password" autoComplete="new-password" placeholder="Yeni şifreyi tekrar yaz" value={confirmPassword} onChange={(event) => setConfirmPassword(event.target.value)} minLength={8} maxLength={128} required disabled={loading} />
            <Button type="submit" variant="outline" disabled={loading}>{busyAction === "password" ? "Güncelleniyor..." : "Şifremi Değiştir"}</Button>
          </form>
        </CardContent>
      </Card>

      {error && <p role="alert" aria-live="polite" className="rounded-md border border-destructive p-3 text-sm text-destructive">{error}</p>}
      {message && <p role="status" aria-live="polite" className="rounded-md border border-green-600/30 bg-green-600/5 p-3 text-sm">{message}</p>}

      <Card>
        <CardHeader>
          <CardTitle>Oturum</CardTitle>
          <CardDescription>Bu cihazdaki hesabından güvenli şekilde çıkış yap.</CardDescription>
        </CardHeader>
        <CardContent>
          <Button type="button" variant="destructive" onClick={signOut} disabled={loading}>
            {busyAction === "signout" ? "Çıkış yapılıyor..." : "Çıkış Yap"}
          </Button>
        </CardContent>
      </Card>
    </div>
  );
}
