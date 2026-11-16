"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { createSupabaseBrowserClient } from "@/lib/supabase/client";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";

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
    setLoading(true);
    setError("");

    const supabase = createSupabaseBrowserClient();
    const { data, error } = await supabase.auth.signUp({
      email: email.trim(),
      password,
      options: {
        data: { full_name: fullName.trim() },
        emailRedirectTo: (process.env.NEXT_PUBLIC_SITE_URL || window.location.origin) + "/auth/callback?next=/panel"
      }
    });

    setLoading(false);
    if (error) {
      const rateLimited = error.message.toLowerCase().includes("rate limit") || error.message.toLowerCase().includes("too many requests");
      setError(rateLimited
        ? "E-posta gönderim sınırına ulaşıldı. Hesabın varsa yeniden kayıt olmana gerek yok. Bir süre sonra giriş sayfasından doğrulama e-postasını yeniden iste."
        : error.message);
      return;
    }

    if (data.session) {
      router.push("/panel");
      router.refresh();
      return;
    }

    setMessage("Hesabın oluşturuldu. E-posta adresine gönderdiğimiz doğrulama bağlantısına tıkla. Ardından giriş yapabilirsin.");
  }

  return (
    <Card className="mx-auto max-w-md">
      <CardHeader>
        <CardTitle>Kayıt Ol</CardTitle>
        <CardDescription>Ücretsiz hesap oluştur ve ilerlemeni takip et.</CardDescription>
      </CardHeader>
      <CardContent>
        <form onSubmit={signUp} className="space-y-4">
          <input className="w-full rounded-md border px-3 py-2" placeholder="Ad Soyad" value={fullName} onChange={(e) => setFullName(e.target.value)} required />
          <input className="w-full rounded-md border px-3 py-2" type="email" placeholder="E-posta" value={email} onChange={(e) => setEmail(e.target.value)} required />
          <input className="w-full rounded-md border px-3 py-2" type="password" placeholder="Şifre (en az 8 karakter)" value={password} onChange={(e) => setPassword(e.target.value)} required minLength={8} />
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
