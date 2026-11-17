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
    return "Doğrulama e-postası çok kısa süre önce istendi. Yeniden istemeden önce yaklaşık 60 saniye bekle.";
  }
  return "E-posta gönderim sınırına ulaşıldı. Biraz bekle; hesabın silinmedi. Daha sonra yeniden iste.";
}

function getSafeNextPath() {
  const requested = new URLSearchParams(window.location.search).get("next");
  if (!requested || !requested.startsWith("/") || requested.startsWith("//") || requested.includes("\\")) {
    return "/panel";
  }
  try {
    const target = new URL(requested, window.location.origin);
    return target.origin === window.location.origin
      ? target.pathname + target.search + target.hash
      : "/panel";
  } catch {
    return "/panel";
  }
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
      const { error: signInError } = await supabase.auth.signInWithPassword({
        email: email.trim().toLowerCase(),
        password
      });

      if (signInError) {
        const unconfirmed = signInError.code === "email_not_confirmed" || signInError.message.toLowerCase().includes("email not confirmed");
        const rateLimited = signInError.code === "over_email_send_rate_limit" || signInError.status === 429;
        setCanResend(unconfirmed);
        setError(unconfirmed
          ? "E-posta adresin henüz doğrulanmamış. Doğrulama e-postasını yeniden isteyebilirsin."
          : rateLimited
            ? getEmailRateLimitMessage(signInError)
            : signInError.message === "Invalid login credentials"
              ? "E-posta veya şifre hatalı. Bilgilerini kontrol et ya da şifreni sıfırla."
              : "Giriş yapılamadı. Bilgilerini kontrol edip tekrar dene.");
        return;
      }

      router.replace(getSafeNextPath());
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
        options: { emailRedirectTo: `${siteUrl}/auth/callback?next=${encodeURIComponent(getSafeNextPath())}` }
      });

      if (resendError) {
        const rateLimited = resendError.code === "over_email_send_rate_limit" || resendError.status === 429 || resendError.message.toLowerCase().includes("rate limit");
        setError(rateLimited
          ? getEmailRateLimitMessage(resendError)
          : "Doğrulama e-postası gönderilemedi. Biraz sonra tekrar dene.");
        return;
      }

      setMessage("Yeniden doğrulama isteğin alındı. Gelen kutunu ve Spam klasörünü kontrol et.");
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
          <div className="space-y-1">
            <label htmlFor="login-email" className="text-sm font-medium">E-posta</label>
            <input id="login-email" className="w-full rounded-md border bg-background px-3 py-2" type="email" autoComplete="email" placeholder="E-posta adresin" value={email} onChange={(event) => setEmail(event.target.value)} required maxLength={254} />
          </div>
          <div className="space-y-1">
            <label htmlFor="login-password" className="text-sm font-medium">Şifre</label>
            <input id="login-password" className="w-full rounded-md border bg-background px-3 py-2" type="password" autoComplete="current-password" placeholder="Şifren" value={password} onChange={(event) => setPassword(event.target.value)} required maxLength={128} />
          </div>
          <div className="text-right"><Link className="text-sm text-primary underline-offset-4 hover:underline" href="/sifre-sifirla">Şifremi unuttum</Link></div>
          {error && <p role="alert" aria-live="polite" className="rounded-md border border-destructive/30 bg-destructive/5 p-3 text-sm text-destructive">{error}</p>}
          {message && <p role="status" aria-live="polite" className="rounded-md border border-green-600/30 bg-green-600/5 p-3 text-sm text-green-700">{message}</p>}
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
