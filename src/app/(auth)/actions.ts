"use server";

import { Account, ID, Permission, Role, TablesDB, APPWRITE_DATABASE_ID, createAppwritePublicClient, createAppwriteSessionClient, setAppwriteSessionCookie, clearAppwriteSessionCookie, getAppwriteSessionSecret } from "@/lib/appwrite/server";

function profilePermissions(userId: string) {
  return [
    Permission.read(Role.user(userId)),
    Permission.update(Role.user(userId)),
    Permission.delete(Role.user(userId)),
  ];
}

async function ensureStudentProfile(userId: string, fullName: string) {
  const secret = await getAppwriteSessionSecret();
  if (!secret) throw new Error("Oturum başlatılamadı.");
  const tables = new TablesDB(createAppwriteSessionClient(secret));
  try {
    await tables.getRow({ databaseId: APPWRITE_DATABASE_ID, tableId: "profiles", rowId: userId });
  } catch {
    await tables.createRow({
      databaseId: APPWRITE_DATABASE_ID,
      tableId: "profiles",
      rowId: userId,
      data: {
        user_id: userId,
        full_name: fullName,
        role: "student",
        avatar_file_id: null,
        grade: null,
        created_at: new Date().toISOString(),
      },
      permissions: profilePermissions(userId),
    });
  }
}

export async function loginWithAppwrite(email: string, password: string) {
  const normalizedEmail = email.trim().toLowerCase();
  if (!/^[^\\s@]+@[^\\s@]+\\.[^\\s@]+$/.test(normalizedEmail) || !password) {
    return { ok: false, message: "E-posta veya şifre hatalı." };
  }

  try {
    const account = new Account(createAppwritePublicClient());
    const session = await account.createEmailPasswordSession({ email: normalizedEmail, password });
    await setAppwriteSessionCookie(session.secret, session.expire);
    const signedIn = new Account(createAppwriteSessionClient(session.secret));
    const user = await signedIn.get();
    await ensureStudentProfile(user.$id, user.name || "Öğrenci");
    return { ok: true };
  } catch (error) {
    const message = error instanceof Error ? error.message.toLowerCase() : "";
    const errorType = error && typeof error === "object" && "type" in error ? String((error as { type?: unknown }).type ?? "") : "";
    if (["user_invalid_credentials", "user_not_found", "user_blocked"].includes(errorType) || message.includes("invalid credentials") || message.includes("user_invalid_token")) {
      return { ok: false, message: "E-posta veya şifre hatalı. Eski sistemdeki hesaplar yeni Appwrite hesabına otomatik aktarılmadıysa, aynı e-posta adresiyle ücretsiz kayıt oluşturabilirsin. E-posta doğrulaması istenmez." };
    }
    if (message.includes("rate limit") || message.includes("too many")) {
      return { ok: false, message: "Çok fazla giriş denemesi yapıldı. Biraz bekleyip tekrar dene." };
    }
    return { ok: false, message: "Giriş yapılamadı. Hesap bilgilerini ve bağlantıyı kontrol et." };
  }
}

export async function registerWithAppwrite(fullName: string, email: string, password: string) {
  const normalizedName = fullName.trim().replace(/\\s+/g, " ");
  const normalizedEmail = email.trim().toLowerCase();

  if (normalizedName.length < 2 || normalizedName.length > 40 ||
      !/^[^\\s@]+@[^\\s@]+\\.[^\\s@]+$/.test(normalizedEmail) ||
      password.length < 8 || password.length > 72) {
    return { ok: false, message: "Adını, e-posta adresini ve en az 8 karakterlik şifreni kontrol et." };
  }

  try {
    const account = new Account(createAppwritePublicClient());
    await account.create({ userId: ID.unique(), email: normalizedEmail, password, name: normalizedName });
    // Appwrite permits unverified users to sign in. No verification email or OTP is sent.
    const session = await account.createEmailPasswordSession({ email: normalizedEmail, password });
    await setAppwriteSessionCookie(session.secret, session.expire);
    const signedIn = new Account(createAppwriteSessionClient(session.secret));
    const user = await signedIn.get();
    await ensureStudentProfile(user.$id, normalizedName);
    return { ok: true };
  } catch (error) {
    const message = error instanceof Error ? error.message.toLowerCase() : "";
    if (message.includes("already exists") || message.includes("user_already_exists")) {
      return { ok: false, message: "Bu e-posta ile bir hesap zaten var. Giriş yapmayı dene." };
    }
    if (message.includes("rate limit") || message.includes("too many")) {
      return { ok: false, message: "Çok fazla kayıt denemesi yapıldı. Biraz bekleyip tekrar dene." };
    }
    return { ok: false, message: "Hesap oluşturulamadı. Bilgileri kontrol edip tekrar dene." };
  }
}

export async function logoutWithAppwrite() {
  const secret = await getAppwriteSessionSecret();
  if (secret) {
    try {
      await new Account(createAppwriteSessionClient(secret)).deleteSession({ sessionId: "current" });
    } catch {
      // The cookie is cleared even if the remote session has already expired.
    }
  }
  clearAppwriteSessionCookie();
}

export async function requestPasswordRecovery(email: string, origin: string) {
  const normalizedEmail = String(email ?? "").trim().toLowerCase();
  if (!/^[^\\s@]+@[^\\s@]+\\.[^\\s@]+$/.test(normalizedEmail)) {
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
    console.error("Appwrite password recovery request failed:", error);
    // Do not reveal whether an email exists in the project.
    return { ok: true as const };
  }
}

export async function completePasswordRecovery(userId: string, secret: string, password: string) {
  if (typeof userId !== "string" || !/^[a-zA-Z0-9][a-zA-Z0-9._-]{0,35}$/.test(userId) ||
      typeof secret !== "string" || secret.length < 10 ||
      typeof password !== "string" || password.length < 8 || password.length > 72) {
    return { ok: false as const, message: "Yenileme bağlantısı geçersiz veya süresi dolmuş. Yeni bağlantı iste." };
  }
  try {
    await new Account(createAppwritePublicClient()).updateRecovery({
      userId,
      secret,
      password,
    });
    return { ok: true as const };
  } catch (error) {
    console.error("Appwrite password recovery completion failed:", error);
    return { ok: false as const, message: "Yenileme bağlantısı geçersiz veya süresi dolmuş. Yeni bağlantı iste." };
  }
}
