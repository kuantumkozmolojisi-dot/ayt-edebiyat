"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { Eye, EyeOff } from "lucide-react";
import { createSupabaseBrowserClient } from "@/lib/supabase/client";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";

function getEmailRateLimitMessage(error: { message?: string }) {
  const message = (error.message || "").toLowerCase();
  if (message.includes("only request this after")) {
    return "Doğrulama e-postası çok kısa süre önce istendi. Yeniden istemeden önce yaklaşık 60 saniye bekle.";
  }
  return "E-posta gönderim sınırına ulaşıldı. Biraz bekle; hesabın silinmedi. Daha sonra yeniden dene.";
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
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  async function signIn(event: React.FormEvent) {
    event.preventDefault();
    if (loading) return;

    setLoading(true);
    setError("");

    try {
      const supabase = createSupabaseBrowserClient();
      const { error: signInError } = await supabase.auth.signInWithPassword({
        email: email.trim().toLowerCase(),
        password
      });

      if (signInError) {
        if (signInError.code === "email_not_confirmed") {
          setError("Bu hesap e-posta onayı zorunluyken oluşturulmuş olabilir. Onay ayarını sonradan kapatmak eski hesabı otomatik doğrulamaz. Hesap sahibi, hesabın durumunu yöneticiyle kontrol etmeli.");
        } else if (signInError.code === "over_email_send_rate_limit" || signInError.status === 429) {
          setError(getEmailRateLimitMessage(signInError));
        } else {
          setError("E-posta veya şifre hatalı. Bilgilerini kontrol edip tekrar dene.");
        }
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

  return (
    <Card className="mx-auto max-w-md">
      <CardHeader>
        <CardTitle>Giriş Yap</CardTitle>
        <CardDescription>Test sonuçlarını ve ilerlemeni kaydetmek için hesabına giriş yap.</CardDescription>
      </CardHeader>
      <CardContent>
        <form onSubmit={signIn} className="space-y-4">
          <div className="space-y-1">
            <label htmlFor="login-email" className="text-sm font-medium">E-posta</label>
            <input
              id="login-email"
              className="w-full rounded-md border bg-background px-3 py-2"
              type="email"
              autoComplete="email"
              autoCapitalize="none"
              spellCheck={false}
              placeholder="E-posta adresin"
              value={email}
              onChange={(event) => { setEmail(event.target.value); setError(""); }}
              required
              maxLength={254}
            />
          </div>
          <div className="space-y-1">
            <label htmlFor="login-password" className="text-sm font-medium">Şifre</label>
            <div className="relative">
              <input
                id="login-password"
                className="w-full rounded-md border bg-background px-3 py-2 pr-12"
                type={showPassword ? "text" : "password"}
                autoComplete="current-password"
                placeholder="Şifren"
                value={password}
                onChange={(event) => { setPassword(event.target.value); setError(""); }}
                required
                maxLength={128}
              />
              <button
                type="button"
                aria-label={showPassword ? "Şifreyi gizle" : "Şifreyi göster"}
                aria-pressed={showPassword}
                onClick={() => setShowPassword((visible) => !visible)}
                className="absolute inset-y-0 right-0 inline-flex w-11 items-center justify-center rounded-r-md text-muted-foreground hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
              >
                {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
              </button>
            </div>
          </div>
          <div className="text-right">
            <Link className="text-sm text-primary underline-offset-4 hover:underline" href="/sifre-sifirla">Şifremi unuttum</Link>
          </div>
          {error && <p role="alert" aria-live="polite" className="rounded-md border border-destructive/30 bg-destructive/5 p-3 text-sm text-destructive">{error}</p>}
          <Button type="submit" className="w-full" disabled={loading}>
            {loading ? "Giriş yapılıyor..." : "Giriş Yap"}
          </Button>
          <p className="text-center text-xs text-muted-foreground">Giriş yaptıktan sonra oturumun bu cihazda korunur.</p>
        </form>
        <p className="mt-4 text-center text-sm text-muted-foreground">
          Hesabın yok mu? <Link className="underline" href="/kayit">Kayıt ol</Link>
        </p>
      </CardContent>
    </Card>
  );
}
