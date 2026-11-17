"use client";

import { FormEvent, useState } from "react";
import Link from "next/link";
import { createSupabaseBrowserClient } from "@/lib/supabase/client";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

export default function ForgotPasswordPage() {
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (loading) return;
    setLoading(true);
    setError("");
    setMessage("");
    try {
      const supabase = createSupabaseBrowserClient();
      const baseUrl = process.env.NEXT_PUBLIC_SITE_URL || window.location.origin;
      const { error: resetError } = await supabase.auth.resetPasswordForEmail(email.trim().toLowerCase(), {
        redirectTo: baseUrl + "/sifre-yenile"
      });
      if (resetError) {
        setError("Sıfırlama e-postası gönderilemedi. Biraz sonra tekrar dene.");
        return;
      }
      setMessage("Eğer bu e-posta ile kayıtlı bir hesap varsa şifre yenileme bağlantısı gönderildi. Gelen kutunu ve Spam klasörünü kontrol et.");
    } catch {
      setError("Sunucuya bağlanılamadı. İnternet bağlantını kontrol edip tekrar dene.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <Card className="mx-auto max-w-md">
      <CardHeader>
        <CardTitle>Şifremi Unuttum</CardTitle>
        <CardDescription>Hesabına ait e-posta adresini yaz. Sana güvenli bir yenileme bağlantısı gönderelim.</CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        <form onSubmit={submit} className="space-y-4">
          <div className="space-y-1">
            <label htmlFor="reset-email" className="text-sm font-medium">E-posta</label>
            <input id="reset-email" className="w-full rounded-md border bg-background px-3 py-2" type="email" autoComplete="email" placeholder="E-posta adresin" value={email} onChange={(event) => setEmail(event.target.value)} required maxLength={254} />
          </div>
          {error ? <p role="alert" aria-live="polite" className="text-sm text-destructive">{error}</p> : null}
          {message ? <p role="status" aria-live="polite" className="rounded-xl border border-green-600/30 bg-green-600/5 p-3 text-sm">{message}</p> : null}
          <Button className="w-full" disabled={loading}>{loading ? "Gönderiliyor..." : "Yenileme Bağlantısı Gönder"}</Button>
        </form>
        <p className="text-center text-sm text-muted-foreground"><Link className="underline" href="/giris">Giriş sayfasına dön</Link></p>
      </CardContent>
    </Card>
  );
}
