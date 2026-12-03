"use client";

import { FormEvent, useEffect, useState } from "react";
import Link from "next/link";
import {
  ArrowRight, Eye, EyeOff, LockKeyhole, Mail
} from "lucide-react";
import { createSupabaseBrowserClient } from "@/lib/supabase/client";
import { getSafeNextPath } from "@/lib/safe-next-path.mjs";
import { Button } from "@/components/ui/button";
import { AuthShell, authInputClass } from "@/components/auth-shell";

function friendlyLoginError(message: string) {
  const value = message.toLowerCase();
  if (value.includes("email not confirmed")) {
    return "Bu hesap eski kayıt sisteminden kalmış ve tamamlanmamış. E-posta doğrulaması göndermiyoruz. Yönetici eski kaydı temizledikten sonra aynı e-posta ile yeniden kayıt olabilirsin.";
  }
  if (value.includes("invalid login credentials")) return "E-posta veya şifre hatalı. Bilgilerini kontrol edip tekrar dene.";
  if (value.includes("rate limit") || value.includes("too many requests")) return "Çok fazla giriş denemesi yapıldı. Güvenliğin için biraz bekleyip tekrar dene.";
  if (value.includes("network") || value.includes("fetch")) return "Sunucuya ulaşılamadı. İnternet bağlantını kontrol edip tekrar dene.";
  return "Giriş sırasında bir sorun oluştu. Lütfen bilgilerini kontrol edip tekrar dene.";
}

export default function LoginPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState("");
  const [notice, setNotice] = useState("");
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    const url = new URL(window.location.href);
    if (url.searchParams.get("password") === "updated") {
      setNotice("Şifren başarıyla güncellendi. Yeni şifrenle giriş yapabilirsin.");
      url.searchParams.delete("password");
      window.history.replaceState({}, "", url.pathname + url.search + url.hash);
    }
  }, []);

  async function signIn(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (loading) return;
    setLoading(true);
    setError("");

    try {
      const supabase = createSupabaseBrowserClient();
      const { data, error: signInError } = await supabase.auth.signInWithPassword({
        email: email.trim().toLowerCase(),
        password
      });

      if (signInError) {
        setError(friendlyLoginError(signInError.message));
        return;
      }

      if (
        !data.session?.access_token ||
        !data.session?.refresh_token ||
        !data.user?.id ||
        data.session.user.id !== data.user.id
      ) {
        setError("Giriş oturumu oluşturulamadı. Biraz sonra tekrar dene.");
        return;
      }

      // Confirm the browser client can read back the cookie-backed session
      // before navigating to a server-rendered, account-specific page.
      const { data: persisted, error: sessionCheckError } = await supabase.auth.getSession();
      if (
        sessionCheckError ||
        !persisted.session ||
        persisted.session.user.id !== data.user.id
      ) {
        setError("Giriş bilgilerin alındı ancak oturum bu cihazda saklanamadı. Çerezleri etkinleştirip tekrar dene.");
        return;
      }

      const next = new URLSearchParams(window.location.search).get("next");
      window.location.replace(getSafeNextPath(next, window.location.origin));
    } catch {
      setError("Sunucuya ulaşılamadı. İnternet bağlantını kontrol edip tekrar dene.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <AuthShell
      mode="login"
      title="Tekrar hoş geldin"
      description="Kaldığın yerden devam etmek için hesabına giriş yap."
    >
          <form onSubmit={signIn} className="space-y-3.5">
            <div className="space-y-1.5">
              <label htmlFor="login-email" className="text-sm font-semibold">E-posta adresi</label>
              <div className="relative">
                <Mail className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
                <input id="login-email" className={authInputClass + " pl-10"} type="email" inputMode="email" autoComplete="email" placeholder="ornek@eposta.com" value={email} onChange={(event) => setEmail(event.target.value)} maxLength={254} required />
              </div>
            </div>

            <div className="space-y-1.5">
              <div className="flex items-center justify-between gap-3">
                <label htmlFor="login-password" className="text-sm font-semibold">Şifre</label>
                <Link className="text-xs font-bold text-violet-700 hover:underline dark:text-violet-300" href="/sifre-sifirla">Şifremi unuttum</Link>
              </div>
              <div className="relative">
                <LockKeyhole className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
                <input id="login-password" className={authInputClass + " pl-10 pr-12"} type={showPassword ? "text" : "password"} autoComplete="current-password" placeholder="Şifren" value={password} onChange={(event) => setPassword(event.target.value)} maxLength={72} required />
                <button type="button" aria-label={showPassword ? "Şifreyi gizle" : "Şifreyi göster"} aria-pressed={showPassword} onClick={() => setShowPassword((value) => !value)} className="absolute right-2 top-1/2 inline-flex h-9 w-9 -translate-y-1/2 items-center justify-center rounded-lg text-slate-500 transition hover:bg-violet-50 hover:text-violet-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-500 dark:hover:bg-violet-400/10 dark:hover:text-violet-200">
                  {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                </button>
              </div>
            </div>

            {notice && <p role="status" className="rounded-xl border border-emerald-200 bg-emerald-50 px-3.5 py-3 text-sm leading-6 text-emerald-800 dark:border-emerald-400/20 dark:bg-emerald-400/10 dark:text-emerald-200">{notice}</p>}

            {error && <p role="alert" className="rounded-xl border border-rose-200 bg-rose-50 px-3.5 py-3 text-sm leading-6 text-rose-800 dark:border-rose-400/20 dark:bg-rose-400/10 dark:text-rose-200">{error}</p>}

            <Button className="h-12 w-full rounded-xl bg-gradient-to-r from-violet-600 to-indigo-600 text-base font-extrabold shadow-lg shadow-violet-600/15" disabled={loading}>
              {loading ? "Giriş yapılıyor..." : <>Giriş Yap <ArrowRight className="h-4 w-4" /></>}
            </Button>
          </form>
    </AuthShell>
  );
}
