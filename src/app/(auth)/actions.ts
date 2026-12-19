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
    if (message.includes("invalid credentials") || message.includes("user_invalid_token")) {
      return { ok: false, message: "E-posta veya şifre hatalı. Bilgilerini kontrol edip tekrar dene." };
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
