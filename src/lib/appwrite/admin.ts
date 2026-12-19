const endpoint = process.env.NEXT_PUBLIC_APPWRITE_ENDPOINT ?? "https://fra.cloud.appwrite.io/v1";
const projectId = process.env.NEXT_PUBLIC_APPWRITE_PROJECT_ID ?? "6b26554600320944d90a";

export async function appwriteAdminFetch<T = any>(path: string, init: RequestInit = {}): Promise<T> {
  const apiKey = process.env.APPWRITE_API_KEY;
  if (!apiKey) {
    throw new Error("Yönetici işlemleri için sunucu ortamında APPWRITE_API_KEY tanımlanmalıdır. Öğrenci oturumlarıyla yönetici yetkisi verilmez.");
  }

  const response = await fetch(`${endpoint}${path}`, {
    ...init,
    cache: "no-store",
    headers: {
      "X-Appwrite-Project": projectId,
      "X-Appwrite-Key": apiKey,
      "Content-Type": "application/json",
      ...(init.headers ?? {}),
    },
  });

  const payload = response.status === 204 ? null : await response.json().catch(() => null);
  if (!response.ok) {
    const message = typeof payload?.message === "string" ? payload.message : "Appwrite yönetici isteği başarısız oldu.";
    throw new Error(message);
  }
  return payload as T;
}

export function appwritePath(value: string) {
  return encodeURIComponent(value);
}
