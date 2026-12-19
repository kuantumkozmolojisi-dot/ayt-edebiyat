"use server";

import { revalidatePath } from "next/cache";
import { APPWRITE_DATABASE_ID, createAppwritePublicTables, createAppwriteSessionClient, getAppwriteSessionSecret, ID, Permission, Query, Role, TablesDB } from "@/lib/appwrite/server";
import { getCurrentUser } from "@/lib/auth";

export type ChatCursor = { created_at: string; id: string };

export async function sendGlobalChatMessage(rawBody: string) {
  const current = await getCurrentUser();
  const secret = await getAppwriteSessionSecret();
  if (!current || !secret) throw new Error("Mesaj göndermek için giriş yapmalısın.");
  const body = String(rawBody ?? "").trim();
  if (!body || body.length > 1000) throw new Error("Mesaj 1–1000 karakter arasında olmalı.");

  const tables = new TablesDB(createAppwriteSessionClient(secret));
  await tables.createRow({
    databaseId: APPWRITE_DATABASE_ID,
    tableId: "global_chat_messages",
    rowId: ID.unique(),
    data: {
      user_id: current.user.id,
      display_name: current.profile?.display_name || current.user.name || "Öğrenci",
      body,
      created_at: new Date().toISOString(),
    },
    permissions: [
      Permission.read(Role.any()),
      Permission.delete(Role.user(current.user.id)),
    ],
  });
  revalidatePath("/sohbet");
}

export async function loadOlderGlobalChatMessages(cursor: ChatCursor) {
  const current = await getCurrentUser();
  if (!current) throw new Error("Sohbeti görüntülemek için giriş yapmalısın.");
  if (!cursor || typeof cursor.created_at !== "string" || typeof cursor.id !== "string") {
    throw new Error("Mesaj sayfalama bilgisi geçersiz.");
  }

  const response = await createAppwritePublicTables().listRows({
    databaseId: APPWRITE_DATABASE_ID,
    tableId: "global_chat_messages",
    queries: [Query.orderDesc("created_at"), Query.limit(100)],
  });
  const older = response.rows
    .filter((row: any) =>
      String(row.created_at) < cursor.created_at ||
      (String(row.created_at) === cursor.created_at && String(row.$id) < cursor.id)
    )
    .slice(0, 51)
    .reverse()
    .map((row: any) => ({
      id: row.$id,
      user_id: row.user_id,
      display_name: row.display_name,
      body: row.body,
      created_at: row.created_at,
    }));
  return { messages: older.slice(0, 50), hasMore: older.length > 50 };
}

export async function deleteGlobalChatMessage(messageId: string) {
  const current = await getCurrentUser();
  const secret = await getAppwriteSessionSecret();
  if (!current || !secret) throw new Error("Mesaj silmek için giriş yapmalısın.");
  if (!/^[a-zA-Z0-9][a-zA-Z0-9._-]{0,35}$/.test(messageId)) throw new Error("Geçersiz mesaj seçimi.");

  const message = await createAppwritePublicTables().getRow({
    databaseId: APPWRITE_DATABASE_ID,
    tableId: "global_chat_messages",
    rowId: messageId,
  }).catch(() => null);
  if (!message || message.user_id !== current.user.id) {
    throw new Error("Bu mesajı silemezsin veya mesaj artık mevcut değil.");
  }

  await new TablesDB(createAppwriteSessionClient(secret)).deleteRow({
    databaseId: APPWRITE_DATABASE_ID,
    tableId: "global_chat_messages",
    rowId: messageId,
  });
  revalidatePath("/sohbet");
}
