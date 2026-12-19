"use server";

import { revalidatePath } from "next/cache";
import { getCurrentUser } from "@/lib/auth";
import { APPWRITE_DATABASE_ID, createAppwriteSessionClient, getAppwriteSessionSecret, TablesDB } from "@/lib/appwrite/server";
import { getCurrentUser } from "@/lib/auth";

export async function updateProfileName(formData: FormData) {
  const displayName = String(formData.get("display_name") ?? "").trim().replace(/\\s+/g, " ");
  if (displayName.length < 2 || displayName.length > 40) {
    throw new Error("Adın 2 ile 40 karakter arasında olmalı.");
  }

  const current = await getCurrentUser();
  const secret = await getAppwriteSessionSecret();
  if (!current || !secret) throw new Error("Bu işlem için giriş yapmalısın.");

  const tables = new TablesDB(createAppwriteSessionClient(secret));
  await tables.updateRow({
    databaseId: APPWRITE_DATABASE_ID,
    tableId: "profiles",
    rowId: current.user.id,
    data: { full_name: displayName },
  });

  revalidatePath("/");
  revalidatePath("/panel");
  revalidatePath("/ayarlar");
}

export async function updatePasswordWithAppwrite(newPassword: string) {
  if (typeof newPassword !== "string" || newPassword.length < 8 || newPassword.length > 72) {
    throw new Error("Yeni şifren 8–72 karakter arasında olmalı.");
  }
  const current = await getCurrentUser();
  const secret = await getAppwriteSessionSecret();
  if (!current || !secret) throw new Error("Oturumun sona ermiş. Yeniden giriş yap.");

  const { Account } = await import("appwrite");
  try {
    await new Account(createAppwriteSessionClient(secret)).updatePassword({ password: newPassword });
  } catch (error) {
    console.error("Appwrite şifre güncellemesi başarısız:", error);
    throw new Error("Şifre güncellenemedi. Oturumunu yenileyip tekrar dene.");
  }
}
