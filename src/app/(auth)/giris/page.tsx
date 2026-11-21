"use client";

import { FormEvent, useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import {
  ArrowRight, BookOpen, Eye, EyeOff, LockKeyhole, Mail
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
    <div className="fixed inset-0 z-[100] flex items-center justify-center overflow-y-auto bg-slate-950/45 p-3 backdrop-blur-[2px] sm:p-6">
      <Card className="my-auto w-full max-w-xl overflow-hidden rounded-[2rem] border-white/80 bg-white shadow-2xl shadow-slate-950/25 dark:border-slate-700 dark:bg-slate-950">
        <div className="flex items-center justify-between gap-3 border-b border-violet-100 bg-gradient-to-r from-violet-50 via-indigo-50 to-sky-50 px-5 py-4 dark:border-slate-800 dark:from-violet-950/60 dark:via-indigo-950/50 dark:to-slate-900 sm:px-7">
          <Link href="/" className="flex min-w-0 items-center gap-3 rounded-xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-500">
            <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br from-violet-600 to-blue-600 text-white shadow-lg shadow-violet-600/20"><BookOpen className="h-5 w-5" /></span>
            <span className="min-w-0">
              <span className="block truncate text-lg font-black tracking-tight text-slate-900 dark:text-white">AYT Edebiyat</span>
              <span className="block text-[10px] font-bold tracking-[.18em] text-violet-600 dark:text-violet-300">ÖĞRENCİ HESABI</span>
            </span>
          </Link>
          <Link href="/" aria-label="Kapat ve ana sayfaya dön" className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full text-slate-500 transition hover:bg-white hover:text-slate-900 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-500 dark:hover:bg-slate-800 dark:hover:text-white"><span aria-hidden="true" className="text-2xl leading-none">×</span></Link>
        </div>

        <CardHeader className="space-y-2 px-5 pb-2 pt-6 sm:px-8 sm:pt-7">
          <CardTitle className="text-2xl font-black tracking-tight sm:text-[28px]">Tekrar hoş geldin</CardTitle>
          <CardDescription className="leading-6">Çalışma geçmişine ve kişisel paneline erişmek için hesabına giriş yap.</CardDescription>
        </CardHeader>
        <CardContent className="px-5 pb-6 pt-4 sm:px-8 sm:pb-8">
          <form onSubmit={signIn} className="space-y-3.5">
            <div className="space-y-1.5">
              <label htmlFor="login-email" className="text-sm font-semibold">E-posta adresi</label>
              <div className="relative">
                <Mail className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
                <input id="login-email" className={inputClass + " pl-10"} type="email" inputMode="email" autoComplete="email" placeholder="ornek@eposta.com" value={email} onChange={(event) => setEmail(event.target.value)} required />
              </div>
            </div>

            <div className="space-y-1.5">
              <div className="flex items-center justify-between gap-3">
                <label htmlFor="login-password" className="text-sm font-semibold">Şifre</label>
                <Link className="text-xs font-bold text-violet-700 hover:underline dark:text-violet-300" href="/sifre-sifirla">Şifremi unuttum</Link>
              </div>
              <div className="relative">
                <LockKeyhole className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
                <input id="login-password" className={inputClass + " pl-10 pr-12"} type={showPassword ? "text" : "password"} autoComplete="current-password" placeholder="Şifren" value={password} onChange={(event) => setPassword(event.target.value)} required />
                <button type="button" aria-label={showPassword ? "Şifreyi gizle" : "Şifreyi göster"} aria-pressed={showPassword} onClick={() => setShowPassword((value) => !value)} className="absolute right-2 top-1/2 inline-flex h-9 w-9 -translate-y-1/2 items-center justify-center rounded-lg text-slate-500 transition hover:bg-violet-50 hover:text-violet-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-500 dark:hover:bg-violet-400/10 dark:hover:text-violet-200">
                  {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                </button>
              </div>
            </div>

            {error && <p role="alert" className="rounded-xl border border-rose-200 bg-rose-50 px-3.5 py-3 text-sm leading-6 text-rose-800 dark:border-rose-400/20 dark:bg-rose-400/10 dark:text-rose-200">{error}</p>}
            {message && <p role="status" className="rounded-xl border border-emerald-200 bg-emerald-50 px-3.5 py-3 text-sm leading-6 text-emerald-800 dark:border-emerald-400/20 dark:bg-emerald-400/10 dark:text-emerald-200">{message}</p>}
            {canResend && <Button type="button" variant="outline" className="h-11 w-full rounded-xl" onClick={resendConfirmation} disabled={loading}>Doğrulama e-postasını yeniden gönder</Button>}
            <Button className="h-12 w-full rounded-xl bg-gradient-to-r from-violet-600 to-indigo-600 text-base font-extrabold shadow-lg shadow-violet-600/15" disabled={loading}>
              {loading ? "Giriş yapılıyor..." : <>Giriş Yap <ArrowRight className="h-4 w-4" /></>}
            </Button>
          </form>

          <div className="my-5 flex items-center gap-3 text-xs font-semibold text-slate-400">
            <span className="h-px flex-1 bg-slate-200 dark:bg-slate-700" /><span>HESABIN YOK MU?</span><span className="h-px flex-1 bg-slate-200 dark:bg-slate-700" />
          </div>
          <p className="text-center text-sm text-muted-foreground">
            <Link className="font-extrabold text-violet-700 hover:underline dark:text-violet-300" href="/kayit" onClick={(event) => { const next = getSafeNextPath(); if (next !== "/panel") { event.preventDefault(); router.push("/kayit?next=" + encodeURIComponent(next)); } }}>Ücretsiz hesap oluştur</Link>
          </p>
        </CardContent>
      </Card>
    </div>
  );
}
