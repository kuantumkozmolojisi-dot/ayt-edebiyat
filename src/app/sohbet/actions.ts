"use server";
import { revalidatePath } from "next/cache";
import { createSupabaseServerClient } from "@/lib/supabase/server";
import { requireAdmin } from "@/lib/auth";
export type ChatCursor = { created_at: string; id: string };

export async function sendGlobalChatMessage(rawBody: string) {
  const supabase = createSupabaseServerClient();
  const { data: { user }, error: userError } = await supabase.auth.getUser();
  if (userError || !user) throw new Error("Mesaj göndermek için giriş yapmalısın.");
  const body = String(rawBody ?? "").trim();
  if (!body || body.length > 1000) throw new Error("Mesaj 1–1000 karakter arasında olmalı.");
  const { error } = await supabase.from("global_chat_messages").insert({ user_id: user.id, body });
  if (error) {
    console.error("Genel sohbet mesajı gönderilemedi:", error.message);
    if (error.message.includes("bekle")) throw new Error("Çok hızlı mesaj gönderiyorsun. Lütfen birkaç saniye bekle.");
    throw new Error("Mesaj gönderilemedi. Bağlantını kontrol edip tekrar deneyebilirsin.");
  }
  revalidatePath("/sohbet");
}

export async function loadOlderGlobalChatMessages(cursor: ChatCursor) {
  const supabase = createSupabaseServerClient();
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) throw new Error("Sohbeti görüntülemek için giriş yapmalısın.");
  const { data, error } = await supabase.from("global_chat_messages").select("id, user_id, display_name, body, created_at")
    .or(`created_at.lt.${cursor.created_at},and(created_at.eq.${cursor.created_at},id.lt.${cursor.id})`)
    .order("created_at", { ascending: false }).order("id", { ascending: false }).limit(51);
  if (error) {
    console.error("Eski sohbet mesajları yüklenemedi:", error.message);
    throw new Error("Eski mesajlar yüklenemedi. Tekrar deneyebilirsin.");
  }
  const rows = data ?? [];
  return { messages: rows.slice(0, 50).reverse(), hasMore: rows.length > 50 };
}

export async function deleteGlobalChatMessage(messageId: string) {
  const supabase = createSupabaseServerClient();
  const { data: { user }, error: userError } = await supabase.auth.getUser();
  if (userError || !user) throw new Error("Mesaj silmek için giriş yapmalısın.");
  if (!/^[0-9a-f]{8}-[0-9a-f]{4}-[1-8][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i.test(messageId)) throw new Error("Geçersiz mesaj seçimi.");
  const { data, error } = await supabase.from("global_chat_messages").delete().eq("id", messageId).select("id").maybeSingle();
  if (error || !data) {
    console.error("Genel sohbet mesajı silinemedi:", error?.message ?? "Yetki yok veya mesaj bulunamadı");
    throw new Error("Bu mesajı silemezsin veya mesaj artık mevcut değil.");
  }
  revalidatePath("/sohbet");
}


export async function deleteGlobalChatMessageAsAdmin(formData: FormData) {
  await requireAdmin();
  const messageId = String(formData.get("message_id") ?? "");
  if (!/^[0-9a-f]{8}-[0-9a-f]{4}-[1-8][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i.test(messageId)) {
    throw new Error("Geçersiz mesaj kimliği.");
  }

  const supabase = createSupabaseServerClient();
  const { data, error } = await supabase.from("global_chat_messages")
    .delete().eq("id", messageId).select("id").maybeSingle();
  if (error || !data) {
    throw new Error("Mesaj silinemedi. Yönetici yetkisini ve veritabanı RLS politikasını kontrol et.");
  }
  revalidatePath("/admin/sohbet");
  revalidatePath("/sohbet");
}
