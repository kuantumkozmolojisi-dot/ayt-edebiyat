"use server";

import { revalidatePath } from "next/cache";
import { createSupabaseServerClient } from "@/lib/supabase/server";

export async function updateProfileName(formData: FormData) {
  const displayName = String(formData.get("display_name") ?? "").trim();
  if (displayName.length < 2 || displayName.length > 40) {
    throw new Error("Adın 2 ile 40 karakter arasında olmalı.");
  }

  const supabase = createSupabaseServerClient();
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) throw new Error("Bu işlem için giriş yapmalısın.");

  const { error } = await supabase
    .from("profiles")
    .update({ display_name: displayName })
    .eq("id", user.id);
  if (error) throw new Error("Profil bilgisi kaydedilemedi: " + error.message);

  revalidatePath("/panel");
  revalidatePath("/ayarlar");
}
