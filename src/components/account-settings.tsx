"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { updateProfileName } from "@/app/ayarlar/actions";
import { createSupabaseBrowserClient } from "@/lib/supabase/client";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";

export function AccountSettings({ displayName, email }: { displayName: string; email: string }) {
  const router = useRouter();
  const [name, setName] = useState(displayName);
  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  async function saveName(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setLoading(true);
    setError("");
    setMessage("");
    try {
      const data = new FormData();
      data.set("display_name", name);
      await updateProfileName(data);
      setMessage("Profil adın kaydedildi.");
      router.refresh();
    } catch (err) {
      setError(err instanceof Error ? err.message : "Profil kaydedilemedi.");
    } finally {
      setLoading(false);
    }
  }

  async function changePassword(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setLoading(true);
    setError("");
    setMessage("");
    if (newPassword.length < 8) {
      setError("Yeni şifren en az 8 karakter olmalı.");
      setLoading(false);
      return;
    }
    if (newPassword !== confirmPassword) {
      setError("Şifreler birbiriyle eşleşmiyor.");
      setLoading(false);
      return;
    }
    const supabase = createSupabaseBrowserClient();
    const { error: updateError } = await supabase.auth.updateUser({ password: newPassword });
    setLoading(false);
    if (updateError) {
      setError("Şifre güncellenemedi: " + updateError.message);
      return;
    }
    setNewPassword("");
    setConfirmPassword("");
    setMessage("Şifren başarıyla güncellendi.");
  }

  async function signOut() {
    setLoading(true);
    const supabase = createSupabaseBrowserClient();
    const { error: signOutError } = await supabase.auth.signOut();
    setLoading(false);
    if (signOutError) {
      setError("Çıkış yapılamadı: " + signOutError.message);
      return;
    }
    router.push("/");
    router.refresh();
  }

  return (
    <div className="mx-auto max-w-2xl space-y-5">
      <Card>
        <CardHeader><CardTitle>Profil bilgileri</CardTitle><CardDescription>Hesabında görünen adını düzenle.</CardDescription></CardHeader>
        <CardContent>
          <form onSubmit={saveName} className="space-y-4">
            <div className="flex items-center gap-3 rounded-lg bg-muted p-4">
              <div className="flex size-12 items-center justify-center rounded-full bg-primary text-lg font-bold text-primary-foreground">{(name || "Ö").trim().charAt(0).toLocaleUpperCase("tr-TR")}</div>
              <div><p className="font-semibold">{name || "Öğrenci"}</p><p className="text-sm text-muted-foreground">{email}</p></div>
            </div>
            <label className="block space-y-1 text-sm font-medium">Görünen ad
              <input className="w-full rounded-md border bg-background px-3 py-2" value={name} onChange={(event) => setName(event.target.value)} minLength={2} maxLength={40} required />
            </label>
            <Button disabled={loading}>{loading ? "Kaydediliyor..." : "Profilimi Kaydet"}</Button>
          </form>
        </CardContent>
      </Card>

      <Card>
        <CardHeader><CardTitle>Şifre güvenliği</CardTitle><CardDescription>Hesabının şifresini buradan değiştirebilirsin.</CardDescription></CardHeader>
        <CardContent>
          <form onSubmit={changePassword} className="space-y-3">
            <input className="w-full rounded-md border bg-background px-3 py-2" type="password" autoComplete="new-password" placeholder="Yeni şifre (en az 8 karakter)" value={newPassword} onChange={(event) => setNewPassword(event.target.value)} minLength={8} required />
            <input className="w-full rounded-md border bg-background px-3 py-2" type="password" autoComplete="new-password" placeholder="Yeni şifreyi tekrar yaz" value={confirmPassword} onChange={(event) => setConfirmPassword(event.target.value)} minLength={8} required />
            <Button type="submit" variant="outline" disabled={loading}>{loading ? "Güncelleniyor..." : "Şifremi Değiştir"}</Button>
          </form>
        </CardContent>
      </Card>

      {error && <p role="alert" className="rounded-md border border-destructive p-3 text-sm text-destructive">{error}</p>}
      {message && <p role="status" className="rounded-md border border-green-600/30 bg-green-600/5 p-3 text-sm">{message}</p>}

      <Card>
        <CardHeader><CardTitle>Oturum</CardTitle><CardDescription>Bu cihazdaki hesabından güvenli şekilde çıkış yap.</CardDescription></CardHeader>
        <CardContent><Button type="button" variant="destructive" onClick={signOut} disabled={loading}>Çıkış Yap</Button></CardContent>
      </Card>
    </div>
  );
}
