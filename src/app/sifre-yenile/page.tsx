"use client";

import { FormEvent, useState } from "react";
import Link from "next/link";
import { createSupabaseBrowserClient } from "@/lib/supabase/client";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

export default function ResetPasswordPage() {
  const [password, setPassword] = useState("");
  const [confirm, setConfirm] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (loading) return;
    setError("");

    if (password.length < 8 || password.length > 72) {
      setError("Şifren 8 ile 72 karakter arasında olmalı.");
      return;
    }
    if (password !== confirm) {
      setError("Şifreler eşleşmiyor.");
      return;
    }

    setLoading(true);
    try {
      const supabase = createSupabaseBrowserClient();
      const { data: current, error: sessionError } = await supabase.auth.getSession();
      if (sessionError || !current.session) {
        setError("Şifre yenileme oturumu bulunamadı veya bağlantının süresi dolmuş. Giriş sayfasından yeni bir bağlantı iste.");
        return;
      }

      const { error: updateError } = await supabase.auth.updateUser({ password });
      if (updateError) {
        setError("Bağlantı geçersiz veya süresi dolmuş olabilir. Giriş sayfasından yeni bağlantı iste.");
        return;
      }

      window.location.replace("/giris?password=updated");
    } catch {
      setError("Sunucuya ulaşılamadı. İnternet bağlantını kontrol edip tekrar dene.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <Card className="mx-auto max-w-md">
      <CardHeader>
        <CardTitle>Yeni Şifre Belirle</CardTitle>
        <CardDescription>Hesabın için yeni ve güçlü bir şifre oluştur.</CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        <form onSubmit={submit} className="space-y-3">
          <input className="w-full rounded-md border bg-background px-3 py-2" type="password" autoComplete="new-password" placeholder="Yeni şifre (en az 8 karakter)" value={password} onChange={(event) => setPassword(event.target.value)} required minLength={8} maxLength={72} />
          <input className="w-full rounded-md border bg-background px-3 py-2" type="password" autoComplete="new-password" placeholder="Yeni şifreyi tekrar yaz" value={confirm} onChange={(event) => setConfirm(event.target.value)} required minLength={8} maxLength={72} />
          {error ? <p role="alert" className="text-sm text-destructive">{error}</p> : null}
          <Button className="w-full" disabled={loading}>{loading ? "Kaydediliyor..." : "Şifremi Güncelle"}</Button>
        </form>
        <p className="text-center text-sm text-muted-foreground"><Link className="underline" href="/giris">Giriş sayfasına dön</Link></p>
      </CardContent>
    </Card>
  );
}
