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
  const [loading, setLoading] = useState(false);

  async function signIn(event: React.FormEvent) {
    event.preventDefault();
    setLoading(true);
    setError("");

    const supabase = createSupabaseBrowserClient();
    const { error } = await supabase.auth.signInWithPassword({ email, password });

    setLoading(false);
    if (error) {
      setError(error.message === "Invalid login credentials"
        ? "E-posta veya şifre hatalı. Henüz hesabın yoksa önce Kayıt Ol bölümünden hesap oluştur."
        : error.message);
      return;
    }

    router.push("/panel");
    router.refresh();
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
          {error && <p className="text-sm text-destructive">{error}</p>}
          <Button className="w-full" disabled={loading}>{loading ? "Giriş yapılıyor..." : "Giriş Yap"}</Button>
        </form>
        <p className="mt-4 text-center text-sm text-muted-foreground">
          Hesabın yok mu? <Link className="underline" href="/kayit">Kayıt ol</Link>
        </p>
      </CardContent>
    </Card>
  );
}
