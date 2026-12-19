"use client";

import { Channel, Client, Realtime } from "appwrite";

const endpoint = process.env.NEXT_PUBLIC_APPWRITE_ENDPOINT ?? "https://fra.cloud.appwrite.io/v1";
const projectId = process.env.NEXT_PUBLIC_APPWRITE_PROJECT_ID ?? "6b26554600320944d90a";
const databaseId = "netrota-main";

export type AppwriteTableEvent = {
  events: string[];
  payload: Record<string, unknown>;
};

export async function subscribeToAppwriteTable(
  tableId: string,
  onEvent: (event: AppwriteTableEvent) => void,
): Promise<() => Promise<void>> {
  const tokenResponse = await fetch("/api/auth/realtime-token", {
    method: "GET",
    credentials: "same-origin",
    cache: "no-store",
  });
  if (!tokenResponse.ok) {
    throw new Error(tokenResponse.status === 401 ? "Sohbet için tekrar giriş yapmalısın." : "Appwrite canlı bağlantısı kurulamadı.");
  }

  const tokenResult = await tokenResponse.json() as { jwt?: string };
  if (!tokenResult.jwt) throw new Error("Appwrite oturum anahtarı alınamadı.");

  const client = new Client()
    .setEndpoint(endpoint)
    .setProject(projectId)
    .setJWT(tokenResult.jwt);
  const realtime = new Realtime(client);

  try {
    const subscription = await realtime.subscribe(
      Channel.tablesdb(databaseId).table(tableId).row(),
      (response) => onEvent({
        events: response.events ?? [],
        payload: response.payload as Record<string, unknown>,
      }),
    );

    return async () => {
      try {
        await subscription.unsubscribe();
      } finally {
        await realtime.disconnect();
      }
    };
  } catch (error) {
    await realtime.disconnect();
    throw error;
  }
}