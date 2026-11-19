"use client";

import { FormEvent, useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import {
  ArrowRight, BookOpen, Eye, EyeOff, GraduationCap, LockKeyhole,
  Mail, ShieldCheck, Sparkles
} from "lucide-react";
import { createSupabaseBrowserClient } from "@/lib/supabase/client";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";

const inputClass = "w-full rounded-xl border border-slate-200 bg-white/80 px-3.5 py-3 text-sm text-slate-900 shadow-sm outline-none transition placeholder:text-slate-400 focus:border-violet-400 focus:ring-4 focus:ring-violet-500/10 dark:border-slate-700 dark:bg-slate-950/60 dark:text-white dark:placeholder:text-slate-500";

function getSafeNextPath() {
  const next = new URLSearchParams(window.location.search).get("next");
  return next && next.startsWith("/") && !next.startsWith("//") && !next.includes("\\")
    ? next
    : "/panel";
}

function friendlyLoginError(message: string) {
  const value = message.toLowerCase();
  if (value.includes("email not confirmed")) return "E-posta adresin henüz doğrulanmamış. Yeni doğrulama e-postası isteyebilirsin.";
  if (value.includes("invalid login credentials")) return "E-posta veya şifre hatalı. Bilgilerini kontrol edip tekrar dene.";
  if (value.includes("rate limit") || value.includes("too many requests")) return "Çok fazla deneme yapıldı. Güvenliğin için biraz bekleyip tekrar dene.";
  return "Giriş sırasında bir sorun oluştu. Lütfen bilgilerini kontrol edip tekrar dene.";
}

export default function LoginPage() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState("");
  const [message, setMessage] = useState("");
  const [canResend, setCanResend] = useState(false);
  const [loading, setLoading] = useState(false);

  async function signIn(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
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
        const unconfirmed = signInError.message.toLowerCase().includes("email not confirmed");
        setCanResend(unconfirmed);
        setError(friendlyLoginError(signInError.message));
        return;
      }

      router.push(getSafeNextPath());
      router.refresh();
    } catch {
      setError("Bağlantı kurulamadı. İnternet bağlantını kontrol edip tekrar dene.");
    } finally {
      setLoading(false);
    }
  }

  async function resendConfirmation() {
    const normalizedEmail = email.trim().toLowerCase();
    if (!normalizedEmail) {
      setError("Önce e-posta adresini yaz.");
      return;
    }

    setLoading(true);
    setError("");
    setMessage("");

    try {
      const supabase = createSupabaseBrowserClient();
      const { error: resendError } = await supabase.auth.resend({
        type: "signup",
        email: normalizedEmail,
        options: {
          emailRedirectTo: (process.env.NEXT_PUBLIC_SITE_URL || window.location.origin) + "/auth/callback?next=/panel"
        }
      });

      if (resendError) {
        const rateLimited = resendError.message.toLowerCase().includes("rate limit") ||
          resendError.message.toLowerCase().includes("too many requests");
        setError(rateLimited
          ? "E-posta gönderim sınırına ulaşıldı. Bir süre bekleyip yeniden dene."
          : "Doğrulama e-postası şu anda gönderilemedi. Lütfen daha sonra tekrar dene.");
        return;
      }

      setMessage("Doğrulama e-postası istendi. Gelen kutunu ve Spam klasörünü kontrol et.");
      setCanResend(false);
    } catch {
      setError("Bağlantı kurulamadı. Biraz sonra tekrar dene.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="mx-auto grid min-h-[68vh] max-w-5xl items-center gap-8 lg:grid-cols-[1fr_440px]">
      <section className="hidden space-y-6 lg:block">
        <div className="inline-flex items-center gap-2 rounded-full border border-violet-200/70 bg-white/75 px-3 py-1.5 text-xs font-bold text-violet-700 shadow-sm dark:border-violet-300/15 dark:bg-slate-900/70 dark:text-violet-200">
          <Sparkles className="h-4 w-4" /> Kişisel çalışma alanın
        </div>
        <div className="space-y-3">
          <h1 className="max-w-xl text-4xl font-extrabold leading-tight tracking-tight text-slate-950 dark:text-white xl:text-5xl">
            Edebiyat yolculuğuna <span className="hero-title-accent">kaldığın yerden</span> devam et.
          </h1>
          <p className="max-w-lg text-base leading-8 text-slate-600 dark:text-slate-300">
            Test sonuçların, favorilerin ve çalışma ilerlemen tek bir yerde saklansın.
          </p>
        </div>
        <div className="grid max-w-lg gap-3 sm:grid-cols-2">
          <div className="rounded-2xl border bg-white/75 p-4 shadow-sm dark:bg-slate-900/70">
            <BookOpen className="mb-3 h-5 w-5 text-violet-600 dark:text-violet-300" />
            <p className="font-bold">Kaldığın yerden çalış</p>
            <p className="mt-1 text-sm text-muted-foreground">Konu ve test geçmişini kaybetme.</p>
          </div>
          <div className="rounded-2xl border bg-white/75 p-4 shadow-sm dark:bg-slate-900/70">
            <ShieldCheck className="mb-3 h-5 w-5 text-emerald-600 dark:text-emerald-300" />
            <p className="font-bold">Hesabın güvende</p>
            <p className="mt-1 text-sm text-muted-foreground">E-posta doğrulama ve şifre yenileme.</p>
          </div>
        </div>
      </section>

      <Card className="overflow-hidden rounded-3xl border-white/70 bg-white/90 shadow-xl shadow-violet-950/10 dark:border-slate-700 dark:bg-slate-900/90">
        <CardHeader className="space-y-3 p-6 pb-2 sm:p-8 sm:pb-3">
          <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br from-violet-600 to-sky-500 text-white shadow-lg shadow-violet-600/20">
            <GraduationCap className="h-6 w-6" />
          </div>
          <div>
            <CardTitle className="text-2xl font-extrabold tracking-tight">Tekrar hoş geldin</CardTitle>
            <CardDescription className="mt-2 leading-6">Çalışma alanına erişmek için hesabına giriş yap.</CardDescription>
          </div>
        </CardHeader>
        <CardContent className="p-6 pt-4 sm:p-8 sm:pt-5">
          <form onSubmit={signIn} className="space-y-4">
            <div className="space-y-1.5">
              <label htmlFor="login-email" className="text-sm font-semibold">E-posta adresi</label>
              <div className="relative">
                <Mail className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
                <input
                  id="login-email"
                  className={inputClass + " pl-10"}
                  type="email"
                  inputMode="email"
                  autoComplete="email"
                  placeholder="ornek@eposta.com"
                  value={email}
                  onChange={(event) => setEmail(event.target.value)}
                  required
                />
              </div>
            </div>

            <div className="space-y-1.5">
              <div className="flex items-center justify-between gap-3">
                <label htmlFor="login-password" className="text-sm font-semibold">Şifre</label>
                <Link className="text-xs font-semibold text-violet-700 hover:underline dark:text-violet-300" href="/sifre-sifirla">Şifremi unuttum</Link>
              </div>
              <div className="relative">
                <LockKeyhole className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
                <input
                  id="login-password"
                  className={inputClass + " pl-10 pr-12"}
                  type={showPassword ? "text" : "password"}
                  autoComplete="current-password"
                  placeholder="Şifren"
                  value={password}
                  onChange={(event) => setPassword(event.target.value)}
                  required
                />
                <button
                  type="button"
                  aria-label={showPassword ? "Şifreyi gizle" : "Şifreyi göster"}
                  aria-pressed={showPassword}
                  onClick={() => setShowPassword((value) => !value)}
                  className="absolute right-2 top-1/2 inline-flex h-9 w-9 -translate-y-1/2 items-center justify-center rounded-lg text-slate-500 transition hover:bg-violet-50 hover:text-violet-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-500 dark:hover:bg-violet-400/10 dark:hover:text-violet-200"
                >
                  {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                </button>
              </div>
            </div>

            {error && <p role="alert" className="rounded-xl border border-rose-200 bg-rose-50 px-3.5 py-3 text-sm leading-6 text-rose-800 dark:border-rose-400/20 dark:bg-rose-400/10 dark:text-rose-200">{error}</p>}
            {message && <p role="status" className="rounded-xl border border-emerald-200 bg-emerald-50 px-3.5 py-3 text-sm leading-6 text-emerald-800 dark:border-emerald-400/20 dark:bg-emerald-400/10 dark:text-emerald-200">{message}</p>}

            {canResend && (
              <Button type="button" variant="outline" className="w-full" onClick={resendConfirmation} disabled={loading}>
                Doğrulama e-postasını yeniden gönder
              </Button>
            )}

            <Button className="h-12 w-full rounded-xl" disabled={loading}>
              {loading ? "Giriş yapılıyor..." : <>Giriş Yap <ArrowRight className="h-4 w-4" /></>}
            </Button>
          </form>

          <div className="my-6 flex items-center gap-3">
            <div className="h-px flex-1 bg-border" />
            <span className="text-xs text-muted-foreground">veya</span>
            <div className="h-px flex-1 bg-border" />
          </div>

          <p className="text-center text-sm text-muted-foreground">
            Henüz hesabın yok mu?{" "}
            <Link className="font-bold text-violet-700 hover:underline dark:text-violet-300" href="/kayit" onClick={(event) => { const next = getSafeNextPath(); if (next !== "/panel") { event.preventDefault(); router.push("/kayit?next=" + encodeURIComponent(next)); } }}>Ücretsiz kayıt ol</Link>
          </p>
        </CardContent>
      </Card>
    </div>
  );
}
