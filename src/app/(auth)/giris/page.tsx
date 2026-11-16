"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { createSupabaseBrowserClient } from "@/lib/supabase/client";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";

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
    setLoading(true);
    setError("");
    setMessage("");
    setCanResend(false);

    const supabase = createSupabaseBrowserClient();
    const { error } = await supabase.auth.signInWithPassword({ email: email.trim(), password });

    setLoading(false);
    if (error) {
      const unconfirmed = error.message.toLowerCase().includes("email not confirmed");
      setCanResend(unconfirmed);
      setError(unconfirmed
        ? "E-posta adresin henüz doğrulanmamış. Yeni doğrulama e-postası isteyebilirsin."
        : error.message === "Invalid login credentials"
          ? "E-posta veya şifre hatalı. Henüz hesabın yoksa önce Kayıt Ol bölümünden hesap oluştur."
          : error.message);
      return;
    }

    router.push("/panel");
    router.refresh();
  }

  async function resendConfirmation() {
    if (!email.trim()) {
      setError("Önce e-posta adresini yaz.");
      return;
    }
    setLoading(true);
    setError("");
    setMessage("");
    const supabase = createSupabaseBrowserClient();
    const { error } = await supabase.auth.resend({
      type: "signup",
      email: email.trim(),
      options: { emailRedirectTo: (process.env.NEXT_PUBLIC_SITE_URL || window.location.origin) + "/auth/callback?next=/panel" }
    });
    setLoading(false);
    if (error) {
      const rateLimited = error.message.toLowerCase().includes("rate limit") || error.message.toLowerCase().includes("too many requests");
      setError(rateLimited
        ? "Supabase e-posta gönderim sınırına ulaşıldı. Bir süre beklemeden tekrar deneme; daha sonra tek seferlik yeniden gönderme yap. Hesabın silinmedi."
        : "Doğrulama e-postası gönderilemedi: " + error.message);
      return;
    }
    setMessage("Yeni doğrulama e-postası gönderildi. Gelen kutunu ve Spam klasörünü kontrol et.");
    setCanResend(false);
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
              Doğrulama e-postasını yeniden gönder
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
