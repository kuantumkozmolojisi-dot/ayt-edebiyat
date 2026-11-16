"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { createSupabaseBrowserClient } from "@/lib/supabase/client";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";

function getSignupError(error: { message?: string; code?: string; status?: number }) {
  const message = (error.message || "").toLowerCase();
  if (error.code === "over_email_send_rate_limit" || error.status === 429 || message.includes("email rate limit")) {
    if (message.includes("only request this after")) {
      return "Doğrulama e-postası çok kısa süre önce istendi. Güvenlik nedeniyle yeniden istemeden önce yaklaşık 60 saniye bekle.";
    }
    return "E-posta gönderim sınırına ulaşıldı. Biraz bekle ve tekrar dene. Bu sırada aynı e-posta ile art arda kayıt oluşturma.";
  }
  if (error.code === "email_address_not_authorized" || message.includes("email address not authorized")) {
    return "E-posta gönderimi henüz herkese açık şekilde yapılandırılmamış. Site yöneticisinin e-posta gönderim hizmetini etkinleştirmesi gerekiyor.";
  }
  if (message.includes("password") && (message.includes("weak") || message.includes("length"))) {
    return "Şifren en az 8 karakter olmalı ve güvenlik kurallarını karşılamalı.";
  }
  if (message.includes("invalid email")) return "Lütfen geçerli bir e-posta adresi yaz.";
  return error.message || "Kayıt sırasında beklenmeyen bir hata oluştu. Lütfen tekrar dene.";
}

export default function RegisterPage() {
  const router = useRouter();
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);

  async function signUp(event: React.FormEvent) {
    event.preventDefault();
    if (loading) return;
    setLoading(true);
    setError("");
    setMessage("");

    try {
      const supabase = createSupabaseBrowserClient();
      const { data, error: signupError } = await supabase.auth.signUp({
        email: email.trim().toLowerCase(),
        password,
        options: {
          data: { full_name: fullName.trim() },
          // Use the current host so Netlify preview confirmations return to the preview.
          emailRedirectTo: `${window.location.origin}/auth/callback?next=/panel`
        }
      });

      if (signupError) {
        setError(getSignupError(signupError));
        return;
      }

      // Supabase deliberately returns an empty identities array for an existing email.
      // Do not tell returning users that a new account was created.
      if (data.user && data.user.identities?.length === 0) {
        setMessage("Bu e-posta adresiyle daha önce hesap oluşturulmuş. Giriş sayfasına geç; doğrulanmamışsa doğrulama e-postasını yeniden isteyebilirsin.");
        return;
      }

      if (data.session) {
        router.push("/panel");
        router.refresh();
        return;
      }

      setMessage("Kayıt isteğin alındı. Doğrulama bağlantısı geldiyse gelen kutunu ve Spam klasörünü kontrol et. E-posta ulaşmazsa biraz bekleyip Giriş Yap sayfasından yeniden iste.");
    } catch {
      setError("Sunucuya bağlanırken bir sorun oluştu. İnternet bağlantını kontrol edip tekrar dene.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <Card className="mx-auto max-w-md">
      <CardHeader>
        <CardTitle>Kayıt Ol</CardTitle>
        <CardDescription>Ücretsiz hesap oluştur ve ilerlemeni takip et.</CardDescription>
      </CardHeader>
      <CardContent>
        <form onSubmit={signUp} className="space-y-4">
          <input className="w-full rounded-md border px-3 py-2" placeholder="Ad Soyad" autoComplete="name" value={fullName} onChange={(e) => setFullName(e.target.value)} required />
          <input className="w-full rounded-md border px-3 py-2" type="email" autoComplete="email" placeholder="E-posta" value={email} onChange={(e) => setEmail(e.target.value)} required />
          <input className="w-full rounded-md border px-3 py-2" type="password" autoComplete="new-password" placeholder="Şifre (en az 8 karakter)" value={password} onChange={(e) => setPassword(e.target.value)} required minLength={8} />
          {error && <p role="alert" className="text-sm text-destructive">{error}</p>}
          {message && <p role="status" className="rounded-md border border-green-600/30 bg-green-600/5 p-3 text-sm">{message}</p>}
          <Button className="w-full" disabled={loading}>{loading ? "Kayıt oluşturuluyor..." : "Kayıt Ol"}</Button>
        </form>
        <p className="mt-4 text-center text-sm text-muted-foreground">
          Hesabın var mı? <Link className="underline" href="/giris">Giriş yap</Link>
        </p>
      </CardContent>
    </Card>
  );
}
