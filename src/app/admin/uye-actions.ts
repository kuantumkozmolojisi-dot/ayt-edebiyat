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

  const supabase = createSupabaseServerClient();
  const { error } = await supabase.rpc("update_member_display_name", {
    p_user_id: userId,
    p_display_name: displayName
  });

  if (error) throw new Error("Üye adı güncellenemedi: " + error.message);

  revalidatePath("/admin/uyeler");
  revalidatePath("/panel");
  revalidatePath("/topluluk");
}
