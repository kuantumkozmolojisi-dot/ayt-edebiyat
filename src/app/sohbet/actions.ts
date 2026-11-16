"use server";

import { revalidatePath } from "next/cache";
import { createSupabaseServerClient } from "@/lib/supabase/server";

export async function sendGlobalChatMessage(rawBody: string) {
  const supabase = createSupabaseServerClient();
  const { data: { user }, error: userError } = await supabase.auth.getUser();
  if (userError || !user) throw new Error("Mesaj göndermek için giriş yapmalısın.");

  const body = String(rawBody ?? "").trim();
  if (!body || body.length > 1000) {
    throw new Error("Mesaj 1–1000 karakter arasında olmalı.");
  }

  const { error } = await supabase.from("global_chat_messages").insert({
    user_id: user.id,
    body
  });

  if (error) {
    console.error("Genel sohbet mesajı gönderilemedi:", error.message);
    throw new Error("Mesaj gönderilemedi. Biraz sonra tekrar deneyebilirsin.");
  }

  revalidatePath("/sohbet");
}
