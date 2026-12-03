import { readFileSync } from "node:fs";
import { getSafeNextPath } from "../src/lib/safe-next-path.mjs";

const registrationPage = readFileSync("src/app/(auth)/kayit/page.tsx", "utf8");
const loginPage = readFileSync("src/app/(auth)/giris/page.tsx", "utf8");
const registrationFunction = readFileSync("supabase/functions/register-student/index.ts", "utf8");
const authCallback = readFileSync("src/app/auth/callback/route.ts", "utf8");
const middleware = readFileSync("middleware.ts", "utf8");
const forgotPasswordPage = readFileSync("src/app/sifre-sifirla/page.tsx", "utf8");
const resetPasswordPage = readFileSync("src/app/sifre-yenile/page.tsx", "utf8");
const safeNextPathSource = readFileSync("src/lib/safe-next-path.mjs", "utf8");

const failures = [];

function requireMatch(source, pattern, message) {
  if (!pattern.test(source)) failures.push(message);
}

function forbidMatch(source, pattern, message) {
  if (pattern.test(source)) failures.push(message);
}

// The server must create an account in a confirmed state internally and return
// a normal password session. This removes the confirmation step for the user.
requireMatch(
  registrationFunction,
  /admin\.auth\.admin\.createUser\s*\(\s*\{[\s\S]*?email_confirm\s*:\s*true/,
  "Kayıt Edge Function e-posta doğrulama beklemeden hesap oluşturmalı (email_confirm: true)."
);
requireMatch(
  registrationFunction,
  /publicClient\.auth\.signInWithPassword\s*\(/,
  "Kayıt tamamlanınca parola oturumu sunucu tarafında oluşturulmalı."
);
requireMatch(
  registrationPage,
  /functions\.invoke\s*\(\s*["']register-student["']/,
  "Kayıt ekranı güvenli register-student Edge Function akışını kullanmalı."
);
requireMatch(
  registrationPage,
  /auth\.setSession\s*\(\s*data\.session\s*\)/,
  "Kayıt ekranı Edge Function tarafından döndürülen oturumu hemen kurmalı."
);
requireMatch(
  registrationFunction,
  /consume_signup_rate_limit/,
  "Kayıt hız sınırı kaldırılmamalı."
);
requireMatch(
  loginPage,
  /\.auth\.signInWithPassword\s*\(/,
  "Giriş ekranı e-posta doğrulaması yerine e-posta/şifre oturumunu kullanmalı."
);
requireMatch(
  loginPage,
  /E-posta doğrulaması göndermiyoruz/,
  "Eski doğrulanmamış hesap hatasında bile doğrulama e-postası gönderilmediği açıklanmalı."
);
requireMatch(
  loginPage,
  /auth\.getSession\s*\(/,
  "Giriş sonrası tarayıcı oturumunun gerçekten saklandığı doğrulanmalı."
);
requireMatch(
  loginPage,
  /persisted\.session\.user\.id\s*!==\s*data\.user\.id/,
  "Oturumun giriş yapan kullanıcıya ait olduğu doğrulanmalı."
);
requireMatch(
  loginPage,
  /window\.location\.replace\s*\(\s*getSafeNextPath/,
  "Girişten sonra doğrulanmış oturumla tam sayfa yönlendirme kullanılmalı."
);
requireMatch(
  registrationPage,
  /auth\.getSession\s*\(/,
  "Kayıt sonrası tarayıcı oturumu tekrar okunarak doğrulanmalı."
);
requireMatch(
  registrationPage,
  /window\.location\.replace\s*\(\s*getSafeNextPath/,
  "Kayıt sonrası güvenli yönlendirme ortak yardımcıyı kullanmalı."
);
requireMatch(
  middleware,
  /try\s*\{[\s\S]*?supabase\.auth\.getClaims\s*\([\s\S]*?\}\s*catch/,
  "Geçici Auth/ağ kesintisi herkese açık rotaları bozmamalı."
);
requireMatch(
  forgotPasswordPage,
  /finally\s*\{\s*setLoading\(false\)/,
  "Şifre sıfırlama isteği hata alsa da yüklenme durumu kapanmalı."
);
requireMatch(
  resetPasswordPage,
  /auth\.getSession\s*\(/,
  "Şifre yenilemeden önce geçerli parola yenileme oturumu doğrulanmalı."
);
requireMatch(
  resetPasswordPage,
  /finally\s*\{\s*setLoading\(false\)/,
  "Şifre yenileme isteği hata alsa da yüklenme durumu kapanmalı."
);
requireMatch(
  safeNextPathSource,
  /destination\.origin\s*!==\s*base\.origin/,
  "Kimlik doğrulama dönüş adresi aynı origin ile sınırlı olmalı."
);
requireMatch(
  loginPage,
  /Şifren başarıyla güncellendi/,
  "Şifre yenileme sonrası kullanıcıya başarılı durum gösterilmeli."
);

// The registration flow must never regress to OTP, magic-link, email
// verification, or the client-side Supabase signUp flow.
const forbiddenAuthCalls = [
  [/\.auth\.signUp\s*\(/, "İstemci tarafında auth.signUp kullanılamaz."],
  [/\.auth\.signInWithOtp\s*\(/, "Kayıtta OTP veya magic-link oturumu istenemez."],
  [/\.auth\.verifyOtp\s*\(/, "Kayıtta OTP doğrulaması istenemez."],
  [/\.auth\.resend\s*\(/, "Kayıtta e-posta doğrulama e-postası yeniden gönderilemez."],
  [/\.auth\.exchangeCodeForSession\s*\(/, "Kayıt callback'i e-posta onay kodu ile oturum açmamalı."]
];

for (const [pattern, message] of forbiddenAuthCalls) {
  forbidMatch(registrationPage, pattern, message);
  forbidMatch(loginPage, pattern, message);
  forbidMatch(registrationFunction, pattern, message);
  forbidMatch(authCallback, pattern, message);
}

// Exercise the shared redirect helper against common open-redirect and loop cases.
const safeOrigin = "https://ayt-edebiyat.vercel.app";
const safeRedirectCases = [
  [null, "/panel"],
  ["", "/panel"],
  ["/panel", "/panel"],
  ["/panel?tab=study#recent", "/panel?tab=study#recent"],
  ["//attacker.example/path", "/panel"],
  ["https://attacker.example/path", "/panel"],
  ["/\\\\attacker.example", "/panel"],
  ["/%2f%2fattacker.example", "/panel"],
  ["/giris?next=/panel", "/panel"],
  ["/kayit", "/panel"],
  ["/auth/callback", "/panel"],
  ["/%0d%0aX-Test:1", "/panel"],
  ["/" + "a".repeat(2050), "/panel"]
];
for (const [requestedPath, expected] of safeRedirectCases) {
  const actual = getSafeNextPath(requestedPath, safeOrigin);
  if (actual !== expected) {
    failures.push("Güvenli yönlendirme testi başarısız: " + String(requestedPath) + " → " + actual);
  }
}

// The public registration payload must never choose its own authorization role.
forbidMatch(
  registrationFunction,
  /payload\s*\.\s*role|role\s*:\s*payload\s*\.\s*role/,
  "Kullanıcı kayıt isteği kendi admin/öğrenci rolünü belirleyemez."
);

if (failures.length > 0) {
  console.error("Kimlik doğrulama ürün sözleşmesi başarısız:");
  for (const failure of failures) console.error("- " + failure);
  process.exit(1);
}

console.log("Kimlik doğrulama sözleşmesi başarılı: kayıt sonrası anında oturum, e-posta doğrulama adımı yok.");
