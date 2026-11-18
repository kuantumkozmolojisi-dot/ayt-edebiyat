"use server";
import { revalidatePath } from "next/cache";
import { createSupabaseServerClient } from "@/lib/supabase/server";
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

 
export type ChatMessageView = { message_id: string; user_id: string; display_name: string; viewed_at: string };

type ChatViewsResult = { ok: true; views: ChatMessageView[] } | { ok: false; reason: "not_configured" | "unavailable" };

function isViewsSchemaMissing(error: { code?: string; message?: string }) {
  return error.code === "42P01" || error.code === "PGRST205" ||
    (error.message ?? "").includes("global_chat_message_views") ||
    (error.message ?? "").includes("mark_global_chat_messages_viewed");
}

export async function markGlobalChatMessagesViewed(messageIds: string[]): Promise<ChatViewsResult> {
  try {
    const supabase = createSupabaseServerClient();
    const { data: { user }, error: userError } = await supabase.auth.getUser();
    if (userError || !user) return { ok: false, reason: "unavailable" };
    const ids = [...new Set(messageIds)].filter((id) => /^[0-9a-f]{8}-[0-9a-f]{4}-[1-8][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i.test(id)).slice(0, 50);
    if (!ids.length) return { ok: true, views: [] };
    const { error } = await supabase.rpc("mark_global_chat_messages_viewed", { p_message_ids: ids });
    if (error) {
      console.error("Sohbet görüntülemeleri kaydedilemedi:", error.code, error.message);
      return { ok: false, reason: isViewsSchemaMissing(error) ? "not_configured" : "unavailable" };
    }
    const { data, error: readError } = await supabase.from("global_chat_message_views")
      .select("message_id, user_id, display_name, viewed_at")
      .in("message_id", ids);
    if (readError) {
      console.error("Sohbet görüntülemeleri okunamadı:", readError.code, readError.message);
      return { ok: false, reason: isViewsSchemaMissing(readError) ? "not_configured" : "unavailable" };
    }
    return { ok: true, views: (data ?? []) as ChatMessageView[] };
  } catch (error) {
    console.error("Sohbet görüntüleme işlemi beklenmeyen hata verdi:", error);
    return { ok: false, reason: "unavailable" };
  }
}

export async function loadGlobalChatMessageViews(messageId: string): Promise<ChatViewsResult> {
  try {
    const supabase = createSupabaseServerClient();
    const { data: { user }, error: userError } = await supabase.auth.getUser();
    if (userError || !user) return { ok: false, reason: "unavailable" };
    if (!/^[0-9a-f]{8}-[0-9a-f]{4}-[1-8][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i.test(messageId)) {
      return { ok: false, reason: "unavailable" };
    }
    const { data, error } = await supabase.from("global_chat_message_views")
      .select("message_id, user_id, display_name, viewed_at")
      .eq("message_id", messageId)
      .order("viewed_at", { ascending: true });
    if (error) {
      console.error("Sohbet görüntüleyenleri yüklenemedi:", error.code, error.message);
      return { ok: false, reason: isViewsSchemaMissing(error) ? "not_configured" : "unavailable" };
    }
    return { ok: true, views: (data ?? []) as ChatMessageView[] };
  } catch (error) {
    console.error("Sohbet görüntüleyenleri beklenmeyen hata verdi:", error);
    return { ok: false, reason: "unavailable" };
  }
}
