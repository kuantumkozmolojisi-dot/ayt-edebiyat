"use client";

import { FormEvent, Suspense, useState } from "react";
import { useSearchParams } from "next/navigation";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { completePasswordRecovery } from "@/app/(auth)/actions";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

function ResetPasswordForm() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const [password, setPassword] = useState("");
  const [confirm, setConfirm] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError("");
    if (password.length < 8) {
      setError("Şifren en az 8 karakter olmalı.");
      return;
    }
    if (password !== confirm) {
      setError("Şifreler eşleşmiyor.");
      return;
    }
    setLoading(true);
    const userId = searchParams.get("userId") ?? "";
    const secret = searchParams.get("secret") ?? "";
    const result = await completePasswordRecovery(userId, secret, password);
    setLoading(false);
    if (!result.ok) {
      setError(result.message);
      return;
    }
    router.push("/giris?password=updated");
    router.refresh();
  }

  return (
    <Card className="mx-auto max-w-md">
      <CardHeader>
        <CardTitle>Yeni Şifre Belirle</CardTitle>
        <CardDescription>Hesabın için yeni ve güçlü bir şifre oluştur.</CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        <form onSubmit={submit} className="space-y-3">
          <input className="w-full rounded-md border bg-background px-3 py-2" type="password" autoComplete="new-password" placeholder="Yeni şifre (en az 8 karakter)" value={password} onChange={(event) => setPassword(event.target.value)} required minLength={8} />
          <input className="w-full rounded-md border bg-background px-3 py-2" type="password" autoComplete="new-password" placeholder="Yeni şifreyi tekrar yaz" value={confirm} onChange={(event) => setConfirm(event.target.value)} required minLength={8} />
          {error ? <p role="alert" className="text-sm text-destructive">{error}</p> : null}
          <Button className="w-full" disabled={loading}>{loading ? "Kaydediliyor..." : "Şifremi Güncelle"}</Button>
        </form>
        <p className="text-center text-sm text-muted-foreground"><Link className="underline" href="/giris">Giriş sayfasına dön</Link></p>
      </CardContent>
    </Card>
  );
}

export default function ResetPasswordPage() {
  return (
    <Suspense fallback={null}>
      <ResetPasswordForm />
    </Suspense>
  );
}
