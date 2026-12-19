"use server";

import { revalidatePath } from "next/cache";
import { getCurrentUser } from "@/lib/auth";
import { APPWRITE_DATABASE_ID, createAppwriteSessionClient, getAppwriteSessionSecret, TablesDB } from "@/lib/appwrite/server";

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
