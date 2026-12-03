"use client";

import { FormEvent, useState } from "react";
import {
  ArrowRight, Eye, EyeOff, LockKeyhole,
  Mail, UserRound
} from "lucide-react";
import { createSupabaseBrowserClient } from "@/lib/supabase/client";
import { getSafeNextPath } from "@/lib/safe-next-path.mjs";
import { Button } from "@/components/ui/button";
import { AuthShell, authInputClass } from "@/components/auth-shell";

function friendlyRegisterError(code?: string) {
  if (code === "RATE_LIMIT") {
    return "Çok kısa sürede fazla kayıt denemesi yapıldı. Güvenliğin için biraz bekleyip tekrar dene.";
  }
  if (code === "WEAK_PASSWORD") {
    return "Şifren en az 8 karakter olmalı ve kolay tahmin edilememeli.";
  }
  if (code === "INVALID_INPUT") {
    return "Adını, e-posta adresini ve şifreni kontrol edip tekrar dene.";
  }
  return "Hesap oluşturulamadı. Bu e-posta ile hesabın varsa giriş yapmayı dene; sorun sürerse daha sonra tekrar dene.";
}

async function getFunctionErrorCode(error: unknown): Promise<string | undefined> {
  const context = (error as { context?: Response } | null)?.context;
  if (!context || typeof context.clone !== "function") return undefined;
  try {
    const payload = await context.clone().json();
    return typeof payload?.code === "string" ? payload.code : undefined;
  } catch {
    return undefined;
  }
}

export default function RegisterPage() {
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  async function signUp(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (loading) return;
    setError("");

    const normalizedName = fullName.trim().replace(/\s+/g, " ");
    const normalizedEmail = email.trim().toLowerCase();

    if (normalizedName.length < 2 || normalizedName.length > 40) {
      setError("Adın 2 ile 40 karakter arasında olmalı.");
      return;
    }
    if (normalizedEmail.length > 254 || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(normalizedEmail)) {
      setError("Geçerli bir e-posta adresi yaz.");
      return;
    }
    if (password.length < 8 || password.length > 72) {
      setError("Şifren 8 ile 72 karakter arasında olmalı.");
      return;
    }

    setLoading(true);
    try {
      const supabase = createSupabaseBrowserClient();
      const { data, error: registerError } = await supabase.functions.invoke("register-student", {
        body: {
          full_name: normalizedName,
          email: normalizedEmail,
          password
        }
      });

      if (registerError) {
        setError(friendlyRegisterError(await getFunctionErrorCode(registerError)));
        return;
      }
      if (!data?.ok || !data?.session?.user?.id || !data?.session?.access_token || !data?.session?.refresh_token) {
        setError(friendlyRegisterError(data?.code));
        return;
      }

      const { error: sessionError } = await supabase.auth.setSession(data.session);
      if (sessionError) {
        setError("Hesabın oluşturuldu ancak oturum başlatılamadı. Giriş ekranından tekrar giriş yap.");
        return;
      }

      // Verify the returned session is readable from the browser's cookie-backed
      // storage before redirecting to protected server-rendered pages.
      const { data: persisted, error: sessionCheckError } = await supabase.auth.getSession();
      if (sessionCheckError || persisted.session?.user.id !== data.session.user.id) {
        setError("Hesabın oluşturuldu ancak oturum bu cihazda saklanamadı. Giriş ekranından tekrar giriş yap.");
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
      mode="register"
      title="Ücretsiz hesap oluştur"
      description="Ad, e-posta ve şifre yeterli. Hesabın oluşunca doğrudan giriş yaparsın."
    >
          <form onSubmit={signUp} className="space-y-3.5">
            <div className="space-y-1.5">
              <label htmlFor="register-name" className="text-sm font-semibold">Ad Soyad</label>
              <div className="relative">
                <UserRound className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
                <input id="register-name" className={authInputClass + " pl-10"} type="text" autoComplete="name" placeholder="Adın ve soyadın" value={fullName} onChange={(event) => setFullName(event.target.value)} minLength={2} maxLength={40} required />
              </div>
            </div>

            <div className="space-y-1.5">
              <label htmlFor="register-email" className="text-sm font-semibold">E-posta adresi</label>
              <div className="relative">
                <Mail className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
                <input id="register-email" className={authInputClass + " pl-10"} type="email" inputMode="email" autoComplete="email" placeholder="ornek@eposta.com" value={email} onChange={(event) => setEmail(event.target.value)} maxLength={254} required />
              </div>
            </div>

            <div className="space-y-1.5">
              <label htmlFor="register-password" className="text-sm font-semibold">Şifre</label>
              <div className="relative">
                <LockKeyhole className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
                <input id="register-password" className={authInputClass + " pl-10 pr-12"} type={showPassword ? "text" : "password"} autoComplete="new-password" placeholder="En az 8 karakter" value={password} onChange={(event) => setPassword(event.target.value)} minLength={8} maxLength={72} required />
                <button type="button" aria-label={showPassword ? "Şifreyi gizle" : "Şifreyi göster"} aria-pressed={showPassword} onClick={() => setShowPassword((value) => !value)} className="absolute right-2 top-1/2 inline-flex h-9 w-9 -translate-y-1/2 items-center justify-center rounded-lg text-slate-500 transition hover:bg-violet-50 hover:text-violet-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-500 dark:hover:bg-violet-400/10 dark:hover:text-violet-200">
                  {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                </button>
              </div>
              <p className="text-xs text-muted-foreground">En az 8 karakter kullan. Başka sitelerde kullandığın şifrelerden farklı seç.</p>
            </div>

            {error && <p role="alert" className="rounded-xl border border-rose-200 bg-rose-50 px-3.5 py-3 text-sm leading-6 text-rose-800 dark:border-rose-400/20 dark:bg-rose-400/10 dark:text-rose-200">{error}</p>}

            <Button className="h-12 w-full rounded-xl bg-gradient-to-r from-violet-600 to-indigo-600 text-base font-extrabold shadow-lg shadow-violet-600/15" disabled={loading}>
              {loading ? "Hesap oluşturuluyor..." : <>Kayıt Ol <ArrowRight className="h-4 w-4" /></>}
            </Button>
          </form>
    </AuthShell>
  );
}
