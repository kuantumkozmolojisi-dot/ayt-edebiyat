"use client";

import { FormEvent, useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import {
  ArrowRight, BookOpen, Eye, EyeOff, LockKeyhole,
  Mail, UserRound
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
  const router = useRouter();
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
      if (!data?.ok || !data?.session) {
        setError(friendlyRegisterError(data?.code));
        return;
      }

      const { error: sessionError } = await supabase.auth.setSession(data.session);
      if (sessionError) {
        setError("Hesabın oluşturuldu ancak oturum başlatılamadı. Giriş ekranından tekrar giriş yap.");
        return;
      }

      router.replace(getSafeNextPath());
      router.refresh();
    } catch {
      setError("Sunucuya ulaşılamadı. İnternet bağlantını kontrol edip tekrar dene.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center overflow-y-auto bg-slate-950/45 p-3 backdrop-blur-[2px] sm:p-6">
      <Card className="my-auto w-full max-w-xl overflow-hidden rounded-[2rem] border-white/80 bg-white shadow-2xl shadow-slate-950/25 dark:border-slate-700 dark:bg-slate-950">
        <div className="flex items-center justify-between gap-3 border-b border-violet-100 bg-gradient-to-r from-violet-50 via-indigo-50 to-sky-50 px-5 py-4 dark:border-slate-800 dark:from-violet-950/60 dark:via-indigo-950/50 dark:to-slate-900 sm:px-7">
          <Link href="/" className="flex min-w-0 items-center gap-3 rounded-xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-500">
            <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br from-violet-600 to-blue-600 text-white shadow-lg shadow-violet-600/20">
              <BookOpen className="h-5 w-5" />
            </span>
            <span className="min-w-0">
              <span className="block truncate text-lg font-black tracking-tight text-slate-900 dark:text-white">AYT Edebiyat</span>
              <span className="block text-[10px] font-bold tracking-[.18em] text-violet-600 dark:text-violet-300">ÜCRETSİZ ÖĞRENCİ HESABI</span>
            </span>
          </Link>
          <Link href="/" aria-label="Kapat ve ana sayfaya dön" className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full text-slate-500 transition hover:bg-white hover:text-slate-900 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-500 dark:hover:bg-slate-800 dark:hover:text-white">
            <span aria-hidden="true" className="text-2xl leading-none">×</span>
          </Link>
        </div>

        <CardHeader className="space-y-2 px-5 pb-2 pt-6 sm:px-8 sm:pt-7">
          <CardTitle className="text-2xl font-black tracking-tight sm:text-[28px]">Hesap Oluştur</CardTitle>
          <CardDescription className="leading-6">Ücretsiz hesabını aç; test sonuçlarını, çalışma geçmişini ve ilerlemeni kaydet. Hesabın oluşturulunca doğrudan giriş yaparsın.</CardDescription>
        </CardHeader>
        <CardContent className="px-5 pb-6 pt-4 sm:px-8 sm:pb-8">
          <form onSubmit={signUp} className="space-y-3.5">
            <div className="space-y-1.5">
              <label htmlFor="register-name" className="text-sm font-semibold">Ad Soyad</label>
              <div className="relative">
                <UserRound className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
                <input id="register-name" className={inputClass + " pl-10"} type="text" autoComplete="name" placeholder="Adın ve soyadın" value={fullName} onChange={(event) => setFullName(event.target.value)} minLength={2} maxLength={40} required />
              </div>
            </div>

            <div className="space-y-1.5">
              <label htmlFor="register-email" className="text-sm font-semibold">E-posta adresi</label>
              <div className="relative">
                <Mail className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
                <input id="register-email" className={inputClass + " pl-10"} type="email" inputMode="email" autoComplete="email" placeholder="ornek@eposta.com" value={email} onChange={(event) => setEmail(event.target.value)} maxLength={254} required />
              </div>
            </div>

            <div className="space-y-1.5">
              <label htmlFor="register-password" className="text-sm font-semibold">Şifre</label>
              <div className="relative">
                <LockKeyhole className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
                <input id="register-password" className={inputClass + " pl-10 pr-12"} type={showPassword ? "text" : "password"} autoComplete="new-password" placeholder="En az 8 karakter" value={password} onChange={(event) => setPassword(event.target.value)} minLength={8} maxLength={72} required />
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

          <div className="my-5 flex items-center gap-3 text-xs font-semibold text-slate-400">
            <span className="h-px flex-1 bg-slate-200 dark:bg-slate-700" />
            <span>HESABIN VAR MI?</span>
            <span className="h-px flex-1 bg-slate-200 dark:bg-slate-700" />
          </div>
          <p className="text-center text-sm text-muted-foreground">
            <Link className="font-extrabold text-violet-700 hover:underline dark:text-violet-300" href="/giris" onClick={(event) => { const next = getSafeNextPath(); if (next !== "/panel") { event.preventDefault(); router.push("/giris?next=" + encodeURIComponent(next)); } }}>Giriş ekranına dön</Link>
          </p>
        </CardContent>
      </Card>
    </div>
  );
}
