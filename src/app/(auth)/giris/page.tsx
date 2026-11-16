"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { createSupabaseBrowserClient } from "@/lib/supabase/client";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";

function getEmailRateLimitMessage(error: { message?: string }) {
  const message = (error.message || "").toLowerCase();
  if (message.includes("only request this after")) {
    return "Doğrulama e-postası çok kısa süre önce istendi. Güvenlik nedeniyle yeniden istemeden önce yaklaşık 60 saniye bekle.";
  }
  return "E-posta gönderim sınırına ulaşıldı. Biraz beklemeden tekrar deneme; hesabın silinmedi. Daha sonra yeniden iste.";
}

export default function LoginPage() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [message, setMessage] = useState("");
  const [canResend, setCanResend] = useState(false);
  const [loading, setLoading] = useState(false);

  async function signIn(event: React.FormEvent) {
    event.preventDefault();
    if (loading) return;
    setLoading(true);
    setError("");
    setMessage("");
    setCanResend(false);

    try {
      const supabase = createSupabaseBrowserClient();
      const { error: signInError } = await supabase.auth.signInWithPassword({ email: email.trim().toLowerCase(), password });

      if (signInError) {
        const unconfirmed = signInError.code === "email_not_confirmed" || signInError.message.toLowerCase().includes("email not confirmed");
        setCanResend(unconfirmed);
        setError(unconfirmed
          ? "E-posta adresin henüz doğrulanmamış. Doğrulama e-postasını yeniden isteyebilirsin."
          : signInError.message === "Invalid login credentials"
            ? "E-posta veya şifre hatalı. Bilgilerini kontrol et ya da şifreni sıfırla."
            : signInError.message);
        return;
      }

      router.push("/panel");
      router.refresh();
    } catch {
      setError("Giriş sırasında sunucuya bağlanılamadı. İnternet bağlantını kontrol edip tekrar dene.");
    } finally {
      setLoading(false);
    }
  }

  async function resendConfirmation() {
    if (!email.trim()) {
      setError("Önce e-posta adresini yaz.");
      return;
    }
    if (loading) return;
    setLoading(true);
    setError("");
    setMessage("");

    try {
      const supabase = createSupabaseBrowserClient();
      const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || window.location.origin;
      const { error: resendError } = await supabase.auth.resend({
        type: "signup",
        email: email.trim().toLowerCase(),
        options: { emailRedirectTo: `${siteUrl}/auth/callback?next=/panel` }
      });

      if (resendError) {
        const rateLimited = resendError.code === "over_email_send_rate_limit" || resendError.status === 429 || resendError.message.toLowerCase().includes("rate limit");
        setError(rateLimited
          ? getEmailRateLimitMessage(resendError)
          : "Doğrulama e-postası gönderilemedi: " + resendError.message);
        return;
      }

      setMessage("Yeniden doğrulama isteğin alındı. Gelen kutunu ve Spam klasörünü kontrol et. E-posta gelmezse site yöneticisinin e-posta gönderim altyapısını kontrol etmesi gerekir.");
      setCanResend(false);
    } catch {
      setError("Doğrulama e-postası istenirken bağlantı hatası oluştu. Biraz sonra tekrar dene.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <Card className="mx-auto max-w-md">
      <CardHeader>
        <CardTitle>Giriş Yap</CardTitle>
        <CardDescription>Test sonuçlarını ve ilerlemeni kaydetmek için giriş yap.</CardDescription>
      </CardHeader>
      <CardContent>
        <form onSubmit={signIn} className="space-y-4">
          <input className="w-full rounded-md border px-3 py-2" type="email" autoComplete="email" placeholder="E-posta" value={email} onChange={(e) => setEmail(e.target.value)} required />
          <input className="w-full rounded-md border px-3 py-2" type="password" autoComplete="current-password" placeholder="Şifre" value={password} onChange={(e) => setPassword(e.target.value)} required />
          <div className="text-right"><Link className="text-sm text-primary underline-offset-4 hover:underline" href="/sifre-sifirla">Şifremi unuttum</Link></div>
          {error && <p role="alert" className="text-sm text-destructive">{error}</p>}
          {message && <p role="status" className="text-sm text-green-700">{message}</p>}
          {canResend && (
            <Button type="button" variant="outline" className="w-full" onClick={resendConfirmation} disabled={loading}>
              {loading ? "Gönderiliyor..." : "Doğrulama e-postasını yeniden gönder"}
            </Button>
          )}
          <Button className="w-full" disabled={loading}>{loading ? "İşleniyor..." : "Giriş Yap"}</Button>
        </form>
        <p className="mt-4 text-center text-sm text-muted-foreground">
          Hesabın yok mu? <Link className="underline" href="/kayit">Kayıt ol</Link>
        </p>
      </CardContent>
    </Card>
  );
}
