import { Account, Client, ID, Permission, Query, Role, TablesDB } from "node-appwrite";
import { cookies } from "next/headers";
import { APPWRITE_DATABASE_ID } from "./schema";

const ENDPOINT = process.env.NEXT_PUBLIC_APPWRITE_ENDPOINT ?? "https://fra.cloud.appwrite.io/v1";
const PROJECT_ID = process.env.NEXT_PUBLIC_APPWRITE_PROJECT_ID ?? "6b26554600320944d90a";

export const APPWRITE_SESSION_COOKIE = `a_session_${PROJECT_ID}`;

export function createAppwritePublicClient() {
  return new Client().setEndpoint(ENDPOINT).setProject(PROJECT_ID);
}

/**
 * Appwrite's Web SDK deliberately does not return a usable session secret in
 * server-side calls. SSR must mint the session with node-appwrite + sessions.write.
 */
export function createAppwriteAdminClient() {
  const key = process.env.APPWRITE_API_KEY;
  if (!key) throw new Error("APPWRITE_API_KEY is missing from the server environment.");
  return new Client().setEndpoint(ENDPOINT).setProject(PROJECT_ID).setKey(key);
}

export function createAppwritePublicTables() {
  return new TablesDB(createAppwritePublicClient());
}

export function createAppwriteSessionClient(sessionSecret?: string) {
  const client = createAppwritePublicClient();
  if (sessionSecret) client.setSession(sessionSecret);
  return client;
}

export async function getAppwriteSessionSecret() {
  const cookieStore = await cookies();
  return cookieStore.get(APPWRITE_SESSION_COOKIE)?.value ?? null;
}

export async function createAppwriteSessionTables() {
  const secret = await getAppwriteSessionSecret();
  if (!secret) return null;
  return new TablesDB(createAppwriteSessionClient(secret));
}

export async function setAppwriteSessionCookie(secret: string, expiresAt?: string) {
  if (!secret) throw new Error("Appwrite did not return a session secret; refusing to set an empty auth cookie.");
  const cookieStore = await cookies();
  cookieStore.set(APPWRITE_SESSION_COOKIE, secret, {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "strict",
    path: "/",
    ...(expiresAt ? { expires: new Date(expiresAt) } : {}),
  });
}

export async function clearAppwriteSessionCookie() {
  const cookieStore = await cookies();
  cookieStore.delete(APPWRITE_SESSION_COOKIE);
}

export { Account, ID, Permission, Query, Role, TablesDB, APPWRITE_DATABASE_ID };
