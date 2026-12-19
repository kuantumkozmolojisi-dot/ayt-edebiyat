"use server";

import {
  Account,
  ID,
  Permission,
  Role,
  TablesDB,
  APPWRITE_DATABASE_ID,
  createAppwritePublicClient,
  createAppwriteAdminClient,
  createAppwriteSessionClient,
  setAppwriteSessionCookie,
  clearAppwriteSessionCookie,
} from "@/lib/appwrite/server";

function profilePermissions(userId: string) {
  return [
    Permission.read(Role.user(userId)),
    Permission.update(Role.user(userId)),
    Permission.delete(Role.user(userId)),
  ];
}

function appwriteErrorDetails(error: unknown) {
  const value = error && typeof error === "object"
    ? error as { code?: unknown; type?: unknown; message?: unknown }
    : {};
  return {
    code: typeof value.code === "number" ? value.code : undefined,
    type: typeof value.type === "string" ? value.type : undefined,
    message: typeof value.message === "string" ? value.message : "Bilinmeyen Appwrite hatası",
  };
}

/**
 * Profile creation is supplementary to authentication. A missing profile must
 * never turn a successfully created Appwrite session into a failed login.
 * Use the session returned by Appwrite directly instead of re-reading a cookie
 * that was only just written in the same Server Action.
 */
async function ensureStudentProfile(
  userId: string,
  fullName: string,
  sessionSecret: string,
) {
  const tables = new TablesDB(createAppwriteSessionClient(sessionSecret));
  try {
    await tables.getRow({
      databaseId: APPWRITE_DATABASE_ID,
      tableId: "profiles",
      rowId: userId,
    });
    return;
  } catch (error) {
    const details = appwriteErrorDetails(error);
    if (details.code !== 404 && details.type !== "row_not_found" && details.type !== "document_not_found") {
      console.warn("Appwrite öğrenci profili okunamadı; oturum korunuyor.", {
        code: details.code,
        type: details.type,
        message: details.message,
      });
      return;
    }
  }

  try {
    await tables.createRow({
      databaseId: APPWRITE_DATABASE_ID,
      tableId: "profiles",
      rowId: userId,
      data: {
        user_id: userId,
        full_name: fullName.slice(0, 120),
        role: "student",
        created_at: new Date().toISOString(),
      },
      permissions: profilePermissions(userId),
    });
  } catch (error) {
    const details = appwriteErrorDetails(error);
    // Authentication has already succeeded. Keep the session active and leave
    // a safe diagnostic for the profile/table permission issue.
    console.error("Appwrite öğrenci profili oluşturulamadı; oturum korunuyor.", {
      code: details.code,
      type: details.type,
      message: details.message,
    });
  }
}

function validEmail(email: string) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

function authErrorMessage(error: unknown, action: "login" | "register") {
  const details = appwriteErrorDetails(error);
  const type = details.type ?? "";
  const message = details.message.toLowerCase();

  console.error(`Appwrite ${action} işlemi başarısız:`, {
    code: details.code,
    type,
    message: details.message,
  });

  if (["user_invalid_credentials", "user_not_found", "user_blocked", "user_invalid_token"].includes(type) ||
      message.includes("invalid credentials")) {
    return action === "login"
      ? "E-posta veya şifre hatalı. Eski sistemdeki hesaplar Appwrite'a otomatik aktarılmadıysa aynı e-posta adresiyle yeni bir hesap oluşturmalısın."
      : "Bu hesapla giriş yapılamadı. Bilgilerini kontrol edip tekrar dene.";
  }
  if (type === "user_already_exists" || type === "user_email_already_exists" ||
      message.includes("already exists") || details.code === 409) {
    return "Bu e-posta ile bir hesap zaten var. Kayıt yerine giriş yapmayı dene.";
  }
  if (type.includes("rate_limit") || message.includes("rate limit") || message.includes("too many")) {
    return "Çok fazla deneme yapıldı. Biraz bekleyip tekrar dene.";
  }
  if (type === "user_password_pwned" || type === "password_pwned") {
    return "Bu şifre güvenlik nedeniyle kabul edilmedi. Farklı ve güçlü bir şifre seç.";
  }
  return action === "login"
    ? "Giriş yapılamadı. Bağlantıyı kontrol edip tekrar dene. Sorun sürerse hata kaydı Appwrite yanıtını gösterecektir."
    : "Hesap oluşturulamadı. Bilgileri kontrol edip tekrar dene.";
}

export async function loginWithAppwrite(email: string, password: string) {
  const normalizedEmail = email.trim().toLowerCase();
  if (!validEmail(normalizedEmail) || !password) {
    return { ok: false, message: "E-posta veya şifre hatalı." };
  }

  try {
    const account = new Account(createAppwriteAdminClient());
    const session = await new Account(createAppwriteAdminClient()).createEmailPasswordSession({
      email: normalizedEmail,
      password,
    });

    await setAppwriteSessionCookie(session.secret, session.expire);

    const signedIn = new Account(createAppwriteSessionClient(session.secret));
    const user = await signedIn.get();

    // Appwrite allows email/password login before email verification.
    // Profile synchronization must not block a valid authentication session.
    await ensureStudentProfile(user.$id, user.name || "Öğrenci", session.secret);
    return { ok: true };
  } catch (error) {
    return { ok: false, message: authErrorMessage(error, "login") };
  }
}

export async function registerWithAppwrite(fullName: string, email: string, password: string) {
  const normalizedName = fullName.trim().replace(/\s+/g, " ");
  const normalizedEmail = email.trim().toLowerCase();

  if (
    normalizedName.length < 2 ||
    normalizedName.length > 40 ||
    !validEmail(normalizedEmail) ||
    password.length < 8 ||
    password.length > 72
  ) {
    return { ok: false, message: "Adını, e-posta adresini ve en az 8 karakterlik şifreni kontrol et." };
  }

  try {
    const account = new Account(createAppwritePublicClient());

    await account.create({
      userId: ID.unique(),
      email: normalizedEmail,
      password,
      name: normalizedName,
    });

    // Do not call createVerification or send an OTP. Create the session
    // immediately so an unverified email address can use the new account.
    const session = await account.createEmailPasswordSession({
      email: normalizedEmail,
      password,
    });

    await setAppwriteSessionCookie(session.secret, session.expire);

    const signedIn = new Account(createAppwriteSessionClient(session.secret));
    const user = await signedIn.get();

    await ensureStudentProfile(user.$id, normalizedName, session.secret);
    return { ok: true };
  } catch (error) {
    return { ok: false, message: authErrorMessage(error, "register") };
  }
}

export async function logoutWithAppwrite() {
  const { getAppwriteSessionSecret } = await import("@/lib/appwrite/server");
  const secret = await getAppwriteSessionSecret();

  if (secret) {
    try {
      await new Account(createAppwriteSessionClient(secret)).deleteSession({
        sessionId: "current",
      });
    } catch {
      // The cookie is cleared even if the remote session has already expired.
    }
  }
  clearAppwriteSessionCookie();
}

export async function requestPasswordRecovery(email: string, origin: string) {
  const normalizedEmail = String(email ?? "").trim().toLowerCase();
  if (!validEmail(normalizedEmail)) {
    return { ok: false as const, message: "Geçerli bir e-posta adresi yaz." };
  }

  let redirectUrl: URL;
  try {
    redirectUrl = new URL("/sifre-yenile", origin);
    if (!["https:", "http:"].includes(redirectUrl.protocol)) throw new Error("protocol");
  } catch {
    return { ok: false as const, message: "Şifre yenileme adresi oluşturulamadı." };
  }

  try {
    await new Account(createAppwritePublicClient()).createRecovery({
      email: normalizedEmail,
      url: redirectUrl.toString(),
    });
    return { ok: true as const };
  } catch (error) {
    const details = appwriteErrorDetails(error);
    console.error("Appwrite şifre yenileme isteği başarısız:", {
      code: details.code,
      type: details.type,
      message: details.message,
    });
    // Do not reveal whether an email exists in the project.
    return { ok: true as const };
  }
}

export async function completePasswordRecovery(userId: string, secret: string, password: string) {
  if (
    typeof userId !== "string" ||
    !/^[a-zA-Z0-9][a-zA-Z0-9._-]{0,35}$/.test(userId) ||
    typeof secret !== "string" ||
    secret.length < 10 ||
    typeof password !== "string" ||
    password.length < 8 ||
    password.length > 72
  ) {
    return {
      ok: false as const,
      message: "Yenileme bağlantısı geçersiz veya süresi dolmuş. Yeni bağlantı iste.",
    };
  }

  try {
    await new Account(createAppwritePublicClient()).updateRecovery({
      userId,
      secret,
      password,
    });
    return { ok: true as const };
  } catch (error) {
    const details = appwriteErrorDetails(error);
    console.error("Appwrite şifre yenileme tamamlanamadı:", {
      code: details.code,
      type: details.type,
      message: details.message,
    });
    return {
      ok: false as const,
      message: "Yenileme bağlantısı geçersiz veya süresi dolmuş. Yeni bağlantı iste.",
    };
  }
}
