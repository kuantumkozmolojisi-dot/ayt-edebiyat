"use server";

import { revalidatePath } from "next/cache";
import { requireAdmin } from "@/lib/auth";
import { APPWRITE_DATABASE_ID } from "@/lib/appwrite/schema";
import { appwriteAdminFetch, appwritePath } from "@/lib/appwrite/admin";

export async function updateMemberDisplayName(formData: FormData) {
  await requireAdmin();
  const userId = String(formData.get("user_id") ?? "");
  const displayName = String(formData.get("display_name") ?? "").trim().replace(/\\s+/g, " ");
  if (!/^[a-zA-Z0-9][a-zA-Z0-9._-]{0,35}$/.test(userId)) throw new Error("Geçersiz üye.");
  if (displayName.length < 2 || displayName.length > 40) throw new Error("Görünen ad 2 ile 40 karakter arasında olmalı.");

  await appwriteAdminFetch(`/users/${appwritePath(userId)}`, {
    method: "PATCH",
    body: JSON.stringify({ name: displayName }),
  });
  await appwriteAdminFetch(`/databases/${APPWRITE_DATABASE_ID}/tables/profiles/rows/${appwritePath(userId)}`, {
    method: "PATCH",
    body: JSON.stringify({ data: { full_name: displayName } }),
  });

  revalidatePath("/admin/uyeler");
  revalidatePath("/panel");
  revalidatePath("/topluluk");
}

export async function deleteLegacyMember(userId: string) {
  const current = await requireAdmin();
  if (!/^[a-zA-Z0-9][a-zA-Z0-9._-]{0,35}$/.test(userId)) {
    return { ok: false as const, message: "Geçersiz üye kaydı." };
  }
  if (current.user.id === userId) {
    return { ok: false as const, message: "Kendi yönetici hesabını buradan silemezsin." };
  }

  const user = await appwriteAdminFetch<any>(`/users/${appwritePath(userId)}`);
  if (user.emailVerification || user.accessedAt) {
    return { ok: false as const, message: "Sadece e-posta doğrulaması yapılmamış ve hiç oturum açmamış eski hesaplar silinebilir." };
  }
  if (user.labels?.includes("admin")) {
    return { ok: false as const, message: "Yönetici hesapları bu ekrandan silinemez." };
  }

  await appwriteAdminFetch(`/users/${appwritePath(userId)}`, { method: "DELETE" });
  await appwriteAdminFetch(`/databases/${APPWRITE_DATABASE_ID}/tables/profiles/rows/${appwritePath(userId)}`, { method: "DELETE" }).catch(() => null);

  revalidatePath("/admin/uyeler");
  revalidatePath("/panel");
  revalidatePath("/topluluk");
  return { ok: true as const };
}
