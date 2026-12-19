import { Account } from "node-appwrite";
import { createAppwriteSessionClient, getAppwriteSessionSecret, TablesDB, APPWRITE_DATABASE_ID } from "@/lib/appwrite/server";

export async function getCurrentUser() {
  const secret = await getAppwriteSessionSecret();
  if (!secret) return null;

  try {
    const client = createAppwriteSessionClient(secret);
    const account = new Account(client);
    const user = await account.get();
    const tables = new TablesDB(client);

    let profile: any = null;
    try {
      const row = await tables.getRow({
        databaseId: APPWRITE_DATABASE_ID,
        tableId: "profiles",
        rowId: user.$id,
      });
      profile = {
        ...row,
        id: user.$id,
        user_id: row.user_id,
        display_name: row.full_name || user.name || "Öğrenci",
        role: row.role || "student",
      };
    } catch {
      profile = {
        id: user.$id,
        user_id: user.$id,
        display_name: user.name || "Öğrenci",
        role: "student",
      };
    }

    return {
      user: {
        ...user,
        id: user.$id,
        created_at: user.$createdAt,
        email_confirmed_at: user.emailVerification ? user.$updatedAt : null,
      },
      profile,
    };
  } catch {
    return null;
  }
}

export async function requireAdmin() {
  const current = await getCurrentUser();
  if (!current || current.profile?.role !== "admin") {
    throw new Error("Bu işlem için yönetici yetkisi gerekir.");
  }
  return current;
}
