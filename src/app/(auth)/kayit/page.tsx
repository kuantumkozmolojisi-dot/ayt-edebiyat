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
    return "Kayıt hizmeti şu anda çok fazla istek aldı. Birkaç dakika bekleyip tekrar dene.";
  }
  if (error.code === "email_address_not_authorized" || message.includes("email address not authorized")) {
    return "E-posta gönderim ayarı henüz tamamlanmamış. Site yöneticisinin e-posta ayarlarını kontrol etmesi gerekiyor.";
  }
  if (message.includes("user already registered") || message.includes("already been registered")) {
    return "İstek alındı. Bu e-posta adresiyle kayıt yapılabiliyorsa doğrulama adımları gönderilecektir. Gelen kutunu ve Spam klasörünü kontrol et.";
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

    const cleanName = fullName.trim().replace(/\s+/g, " ");
    const cleanEmail = email.trim().toLowerCase();

    if (cleanName.length < 2) {
      setError("Lütfen adını ve soyadını gir.");
      return;
    }
    if (password.length < 8) {
      setError("Şifren en az 8 karakter olmalı.");
      return;
    }

    setLoading(true);
    setError("");
    setMessage("");

    try {
      const supabase = createSupabaseBrowserClient();
      const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || window.location.origin;
      const { data, error: signupError } = await supabase.auth.signUp({
        email: cleanEmail,
        password,
        options: {
          data: { full_name: cleanName },
          emailRedirectTo: `${siteUrl}/auth/callback?next=/panel`
        }
      });

      if (signupError) {
        setError(getSignupError(signupError));
        return;
      }

      if (data.user && data.user.identities?.length === 0) {
        setMessage("İstek alındı. Bu e-posta adresiyle kayıt yapılabiliyorsa doğrulama adımları gönderilecektir. Gelen kutunu ve Spam klasörünü kontrol et.");
        return;
      }

      if (data.session) {
        router.replace("/panel");
        router.refresh();
        return;
      }

      setMessage("Kayıt isteğin alındı. E-posta adresini doğrulaman gerekiyorsa gelen kutunu ve Spam klasörünü kontrol et.");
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
        <CardDescription>Ücretsiz hesabını oluştur, test sonuçlarını ve çalışma ilerlemeni kaydet.</CardDescription>
      </CardHeader>
      <CardContent>
        <form onSubmit={signUp} className="space-y-4">
          <div className="space-y-1">
            <label htmlFor="register-name" className="text-sm font-medium">Ad Soyad</label>
            <input id="register-name" className="w-full rounded-md border px-3 py-2" placeholder="Adın ve soyadın" autoComplete="name" value={fullName} onChange={(e) => setFullName(e.target.value)} required minLength={2} maxLength={80} />
          </div>
          <div className="space-y-1">
            <label htmlFor="register-email" className="text-sm font-medium">E-posta</label>
            <input id="register-email" className="w-full rounded-md border px-3 py-2" type="email" autoComplete="email" placeholder="ornek@eposta.com" value={email} onChange={(e) => setEmail(e.target.value)} required maxLength={254} />
          </div>
          <div className="space-y-1">
            <label htmlFor="register-password" className="text-sm font-medium">Şifre</label>
            <input id="register-password" className="w-full rounded-md border px-3 py-2" type="password" autoComplete="new-password" placeholder="En az 8 karakter" value={password} onChange={(e) => setPassword(e.target.value)} required minLength={8} maxLength={128} />
            <p className="text-xs text-muted-foreground">Şifreni başka sitelerde kullandığın şifrelerden farklı seç.</p>
          </div>
          {error && <p role="alert" aria-live="polite" className="rounded-md border border-destructive/30 bg-destructive/5 p-3 text-sm text-destructive">{error}</p>}
          {message && <p role="status" className="rounded-md border border-green-600/30 bg-green-600/5 p-3 text-sm">{message}</p>}
          <Button className="w-full" disabled={loading}>{loading ? "Hesabın oluşturuluyor..." : "Ücretsiz Hesap Oluştur"}</Button>
        </form>
        <p className="mt-4 text-center text-sm text-muted-foreground">
          Hesabın var mı? <Link className="underline" href="/giris">Giriş yap</Link>
        </p>
      </CardContent>
    </Card>
  );
}
