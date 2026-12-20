"use server";

import { revalidatePath } from "next/cache";
import { requireAdmin } from "@/lib/auth";
import { createSupabaseServerClient } from "@/lib/supabase/server";

export async function updateMemberDisplayName(formData: FormData) {
  await requireAdmin();
  const userId = String(formData.get("user_id") ?? "");
  const displayName = String(formData.get("display_name") ?? "").trim();
  if (!/^[0-9a-f-]{36}$/i.test(userId)) throw new Error("Geçersiz üye.");
  if (displayName.length < 2 || displayName.length > 40) {
    throw new Error("Görünen ad 2 ile 40 karakter arasında olmalı.");
  }

  const supabase = await createSupabaseServerClient();
  const { error } = await supabase.rpc("update_member_display_name", {
    p_user_id: userId,
    p_display_name: displayName
  });

  if (error) throw new Error("Üye adı güncellenemedi: " + error.message);

  revalidatePath("/admin/uyeler");
  revalidatePath("/panel");
  revalidatePath("/topluluk");
}

export async function deleteLegacyMember(userId: string) {
  const current = await requireAdmin();
  if (!/^[0-9a-f-]{36}$/i.test(userId)) {
    return { ok: false as const, message: "Geçersiz üye kaydı." };
  }
  if (current.user.id === userId) {
    return { ok: false as const, message: "Kendi yönetici hesabını buradan silemezsin." };
  }

  const supabase = await createSupabaseServerClient();
  const { data: { session }, error: sessionError } = await supabase.auth.getSession();
  if (sessionError || !session?.access_token) {
    return { ok: false as const, message: "Yönetici oturumu doğrulanamadı. Tekrar giriş yap." };
  }

  const { data, error } = await supabase.functions.invoke("admin-delete-user", {
    body: { user_id: userId },
    headers: { Authorization: `Bearer ${session.access_token}` }
  });

  if (error || !data?.success) {
    return {
      ok: false as const,
      message: data?.message || "Eski hesap silinemedi. Hesap durumu ve yönetici yetkisi kontrol edilmeli."
    };
  }

  revalidatePath("/admin/uyeler");
  revalidatePath("/panel");
  revalidatePath("/topluluk");
  return { ok: true as const };
}
