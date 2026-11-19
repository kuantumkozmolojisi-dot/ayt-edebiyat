"use client";

import { FormEvent, useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import {
  ArrowRight, BookOpen, Eye, EyeOff, GraduationCap, LockKeyhole,
  Mail, Sparkles, UserRound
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

function friendlyRegisterError(message: string) {
  const value = message.toLowerCase();
  if (value.includes("rate limit") || value.includes("too many requests")) {
    return "E-posta gönderim sınırına ulaşıldı. Bir süre bekleyip tekrar dene.";
  }
  if (value.includes("password") && (value.includes("weak") || value.includes("short"))) {
    return "Şifren yeterince güçlü değil. En az 8 karakterli farklı bir şifre dene.";
  }
  if (value.includes("already registered") || value.includes("user already")) {
    return "Bu e-posta ile daha önce hesap oluşturulmuş olabilir. Giriş yapmayı veya şifreni yenilemeyi dene.";
  }
  return "Kayıt sırasında bir sorun oluştu. Bilgilerini kontrol edip tekrar dene.";
}

export default function RegisterPage() {
  const router = useRouter();
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState("");
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);

  async function signUp(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError("");
    setMessage("");

    const normalizedName = fullName.trim().replace(/\s+/g, " ");
    const normalizedEmail = email.trim().toLowerCase();

    if (normalizedName.length < 2 || normalizedName.length > 40) {
      setError("Adın 2 ile 40 karakter arasında olmalı.");
      return;
    }
    if (password.length < 8) {
      setError("Şifren en az 8 karakter olmalı.");
      return;
    }

    setLoading(true);
    try {
      const supabase = createSupabaseBrowserClient();
      const { data, error: signUpError } = await supabase.auth.signUp({
        email: normalizedEmail,
        password,
        options: {
          data: { full_name: normalizedName },
          emailRedirectTo: (process.env.NEXT_PUBLIC_SITE_URL || window.location.origin) + "/auth/callback?next=" + encodeURIComponent(getSafeNextPath())
        }
      });

      if (signUpError) {
        setError(friendlyRegisterError(signUpError.message));
        return;
      }

      if (data.session) {
        router.push(getSafeNextPath());
        router.refresh();
        return;
      }

      setMessage("Kaydın alındı. Bu e-posta için yeni hesap oluşturulabiliyorsa doğrulama bağlantısını gönderdik. Gelen kutunu ve Spam klasörünü kontrol et.");
    } catch {
      setError("Bağlantı kurulamadı. İnternet bağlantını kontrol edip tekrar dene.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="mx-auto grid min-h-[68vh] max-w-5xl items-center gap-8 lg:grid-cols-[1fr_440px]">
      <section className="hidden space-y-6 lg:block">
        <div className="inline-flex items-center gap-2 rounded-full border border-violet-200/70 bg-white/75 px-3 py-1.5 text-xs font-bold text-violet-700 shadow-sm dark:border-violet-300/15 dark:bg-slate-900/70 dark:text-violet-200">
          <Sparkles className="h-4 w-4" /> Ücretsiz öğrenci hesabı
        </div>
        <div className="space-y-3">
          <h1 className="max-w-xl text-4xl font-extrabold leading-tight tracking-tight text-slate-950 dark:text-white xl:text-5xl">
            Çalışmanı kaydet, <span className="hero-title-accent">gelişimini takip et.</span>
          </h1>
          <p className="max-w-lg text-base leading-8 text-slate-600 dark:text-slate-300">
            Kendi çalışma alanını oluştur. Çözdüğün testler, oyun puanların ve favorilerin hesabında saklansın.
          </p>
        </div>
        <div className="grid max-w-lg gap-3 sm:grid-cols-2">
          <div className="rounded-2xl border bg-white/75 p-4 shadow-sm dark:bg-slate-900/70">
            <BookOpen className="mb-3 h-5 w-5 text-violet-600 dark:text-violet-300" />
            <p className="font-bold">Çalışma geçmişi</p>
            <p className="mt-1 text-sm text-muted-foreground">Testlerini ve sonuçlarını sakla.</p>
          </div>
          <div className="rounded-2xl border bg-white/75 p-4 shadow-sm dark:bg-slate-900/70">
            <GraduationCap className="mb-3 h-5 w-5 text-sky-600 dark:text-sky-300" />
            <p className="font-bold">Kişisel panel</p>
            <p className="mt-1 text-sm text-muted-foreground">Gelişimini tek ekrandan izle.</p>
          </div>
        </div>
      </section>

      <Card className="overflow-hidden rounded-3xl border-white/70 bg-white/90 shadow-xl shadow-violet-950/10 dark:border-slate-700 dark:bg-slate-900/90">
        <CardHeader className="space-y-3 p-6 pb-2 sm:p-8 sm:pb-3">
          <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br from-violet-600 to-sky-500 text-white shadow-lg shadow-violet-600/20">
            <GraduationCap className="h-6 w-6" />
          </div>
          <div>
            <CardTitle className="text-2xl font-extrabold tracking-tight">Hesabını oluştur</CardTitle>
            <CardDescription className="mt-2 leading-6">Ücretsiz kaydol ve kişisel çalışma alanını aç.</CardDescription>
          </div>
        </CardHeader>
        <CardContent className="p-6 pt-4 sm:p-8 sm:pt-5">
          <form onSubmit={signUp} className="space-y-4">
            <div className="space-y-1.5">
              <label htmlFor="register-name" className="text-sm font-semibold">Ad Soyad</label>
              <div className="relative">
                <UserRound className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
                <input
                  id="register-name"
                  className={inputClass + " pl-10"}
                  type="text"
                  autoComplete="name"
                  placeholder="Adın ve soyadın"
                  value={fullName}
                  onChange={(event) => setFullName(event.target.value)}
                  minLength={2}
                  maxLength={40}
                  required
                />
              </div>
            </div>

            <div className="space-y-1.5">
              <label htmlFor="register-email" className="text-sm font-semibold">E-posta adresi</label>
              <div className="relative">
                <Mail className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
                <input
                  id="register-email"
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
              <label htmlFor="register-password" className="text-sm font-semibold">Şifre</label>
              <div className="relative">
                <LockKeyhole className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
                <input
                  id="register-password"
                  className={inputClass + " pl-10 pr-12"}
                  type={showPassword ? "text" : "password"}
                  autoComplete="new-password"
                  placeholder="En az 8 karakter"
                  value={password}
                  onChange={(event) => setPassword(event.target.value)}
                  minLength={8}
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
              <p className="text-xs text-muted-foreground">En az 8 karakter kullan. Şifreni başka sitelerde kullandığın şifrelerden farklı seç.</p>
            </div>

            {error && <p role="alert" className="rounded-xl border border-rose-200 bg-rose-50 px-3.5 py-3 text-sm leading-6 text-rose-800 dark:border-rose-400/20 dark:bg-rose-400/10 dark:text-rose-200">{error}</p>}
            {message && <p role="status" className="rounded-xl border border-emerald-200 bg-emerald-50 px-3.5 py-3 text-sm leading-6 text-emerald-800 dark:border-emerald-400/20 dark:bg-emerald-400/10 dark:text-emerald-200">{message}</p>}

            <Button className="h-12 w-full rounded-xl" disabled={loading}>
              {loading ? "Hesap oluşturuluyor..." : <>Ücretsiz Kayıt Ol <ArrowRight className="h-4 w-4" /></>}
            </Button>
          </form>

          <p className="mt-6 text-center text-sm text-muted-foreground">
            Zaten hesabın var mı?{" "}
            <Link className="font-bold text-violet-700 hover:underline dark:text-violet-300" href="/giris" onClick={(event) => { const next = getSafeNextPath(); if (next !== "/panel") { event.preventDefault(); router.push("/giris?next=" + encodeURIComponent(next)); } }}>Giriş yap</Link>
          </p>
        </CardContent>
      </Card>
    </div>
  );
}
