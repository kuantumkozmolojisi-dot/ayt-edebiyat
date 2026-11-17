"use client";

import { FormEvent, useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { createSupabaseBrowserClient } from "@/lib/supabase/client";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

export default function ResetPasswordPage() {
  const router = useRouter();
  const [password, setPassword] = useState("");
  const [confirm, setConfirm] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (loading) return;
    setError("");
    if (password.length < 8) {
      setError("Şifren en az 8 karakter olmalı.");
      return;
    }
    if (password.length > 128) {
      setError("Şifren 128 karakterden kısa olmalı.");
      return;
    }
    if (password !== confirm) {
      setError("Şifreler eşleşmiyor.");
      return;
    }
    setLoading(true);
    try {
      const supabase = createSupabaseBrowserClient();
      const { error: updateError } = await supabase.auth.updateUser({ password });
      if (updateError) {
        setError("Bağlantı geçersiz veya süresi dolmuş olabilir. Giriş sayfasından yeni bağlantı iste.");
        return;
      }
      router.replace("/giris?password=updated");
      router.refresh();
    } catch {
      setError("Şifre güncellenirken bağlantı hatası oluştu. Biraz sonra tekrar dene.");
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
          <div className="space-y-1">
            <label htmlFor="new-password" className="text-sm font-medium">Yeni şifre</label>
            <input id="new-password" className="w-full rounded-md border bg-background px-3 py-2" type="password" autoComplete="new-password" placeholder="En az 8 karakter" value={password} onChange={(event) => setPassword(event.target.value)} required minLength={8} maxLength={128} />
          </div>
          <div className="space-y-1">
            <label htmlFor="confirm-password" className="text-sm font-medium">Yeni şifreyi tekrar yaz</label>
            <input id="confirm-password" className="w-full rounded-md border bg-background px-3 py-2" type="password" autoComplete="new-password" placeholder="Şifreni tekrar yaz" value={confirm} onChange={(event) => setConfirm(event.target.value)} required minLength={8} maxLength={128} />
          </div>
          {error ? <p role="alert" aria-live="polite" className="text-sm text-destructive">{error}</p> : null}
          <Button className="w-full" disabled={loading}>{loading ? "Kaydediliyor..." : "Şifremi Güncelle"}</Button>
        </form>
        <p className="text-center text-sm text-muted-foreground"><Link className="underline" href="/giris">Giriş sayfasına dön</Link></p>
      </CardContent>
    </Card>
  );
}
