import { createClient } from "npm:@supabase/supabase-js@2";

const productionOrigins = new Set([
  "https://ayt-edebiyat.vercel.app",
  "https://ayt-edebiyat.netlify.app"
]);

function allowedOrigin(origin: string) {
  if (!origin) return true; // Server Actions are same-project server-to-server calls.
  try {
    const url = new URL(origin);
    if (productionOrigins.has(url.origin)) return true;
    if (url.protocol === "http:" && url.hostname === "localhost") return true;
    return url.protocol === "https:"
      && url.hostname.startsWith("ayt-edebiyat-")
      && url.hostname.endsWith(".vercel.app");
  } catch {
    return false;
  }
}

function corsHeaders(origin: string) {
  return {
    ...(origin ? { "Access-Control-Allow-Origin": origin } : {}),
    "Access-Control-Allow-Headers": "authorization, x-client-info, apikey, content-type",
    "Access-Control-Allow-Methods": "POST, OPTIONS",
    "Vary": "Origin"
  };
}

function reply(origin: string, body: Record<string, unknown>, status = 200) {
  return new Response(JSON.stringify(body), {
    status,
    headers: {
      ...corsHeaders(origin),
      "Content-Type": "application/json",
      "Cache-Control": "no-store"
    }
  });
}

function keyFromMap(envName: string) {
  const raw = Deno.env.get(envName);
  if (!raw) return null;
  try {
    const parsed = JSON.parse(raw);
    return typeof parsed?.default === "string" ? parsed.default : null;
  } catch {
    return null;
  }
}

Deno.serve(async (request) => {
  const origin = request.headers.get("origin") ?? "";
  if (!allowedOrigin(origin)) return new Response("Forbidden origin", { status: 403 });
  if (request.method === "OPTIONS") {
    return new Response("ok", { headers: corsHeaders(origin) });
  }
  if (request.method !== "POST") {
    return reply(origin, { success: false, message: "Geçersiz istek." }, 405);
  }

  const authorization = request.headers.get("authorization");
  const supabaseUrl = Deno.env.get("SUPABASE_URL");
  const serviceKey = Deno.env.get("SUPABASE_SERVICE_ROLE_KEY") || keyFromMap("SUPABASE_SECRET_KEYS");
  const publicKey = Deno.env.get("SUPABASE_ANON_KEY") || keyFromMap("SUPABASE_PUBLISHABLE_KEYS");
  if (!authorization?.startsWith("Bearer ") || !supabaseUrl || !serviceKey || !publicKey ||
      request.headers.get("apikey") !== publicKey) {
    return reply(origin, { success: false, message: "Yönetici oturumu doğrulanamadı." });
  }

  let userId = "";
  try {
    const payload = await request.json();
    userId = typeof payload?.user_id === "string" ? payload.user_id : "";
  } catch {
    return reply(origin, { success: false, message: "Üye kaydı geçersiz." });
  }

  if (!/^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i.test(userId)) {
    return reply(origin, { success: false, message: "Üye kaydı geçersiz." });
  }

  try {
    const callerClient = createClient(supabaseUrl, publicKey, {
      global: { headers: { Authorization: authorization } },
      auth: { autoRefreshToken: false, persistSession: false }
    });
    const admin = createClient(supabaseUrl, serviceKey, {
      auth: { autoRefreshToken: false, persistSession: false }
    });

    const { data: callerData, error: callerError } = await callerClient.auth.getUser();
    const caller = callerData.user;
    if (callerError || !caller) {
      return reply(origin, { success: false, message: "Yönetici oturumu geçersiz. Tekrar giriş yap." });
    }
    if (caller.id === userId) {
      return reply(origin, { success: false, message: "Kendi hesabını bu ekrandan silemezsin." });
    }

    const { data: callerProfile, error: callerProfileError } = await admin
      .from("profiles")
      .select("role")
      .eq("id", caller.id)
      .maybeSingle();

    if (callerProfileError || callerProfile?.role !== "admin") {
      return reply(origin, { success: false, message: "Bu işlem için yönetici yetkisi gerekir." });
    }

    const { data: targetData, error: targetError } = await admin.auth.admin.getUserById(userId);
    const target = targetData.user;
    if (targetError || !target) {
      return reply(origin, { success: false, message: "Hesap zaten silinmiş veya bulunamadı." });
    }

    const { data: targetProfile, error: targetProfileError } = await admin
      .from("profiles")
      .select("role")
      .eq("id", userId)
      .maybeSingle();

    if (targetProfileError || !targetProfile || targetProfile.role === "admin") {
      return reply(origin, { success: false, message: "Yönetici hesapları bu ekrandan silinemez." });
    }

    // This control is intentionally restricted to abandoned legacy accounts:
    // never-confirmed and never signed in. It is not a general-purpose delete API.
    if (target.email_confirmed_at || target.last_sign_in_at) {
      return reply(origin, {
        success: false,
        message: "Yalnızca eski doğrulama döneminden kalan ve hiç giriş yapmamış hesaplar temizlenebilir."
      });
    }

    const { error: deleteError } = await admin.auth.admin.deleteUser(userId);
    if (deleteError) {
      return reply(origin, {
        success: false,
        message: "Hesap Auth tarafından silinemedi. Hesap verileri veya depolama kayıtları kontrol edilmeli."
      });
    }

    return reply(origin, { success: true });
  } catch {
    return reply(origin, {
      success: false,
      message: "Hesap silme işlemi tamamlanamadı. Biraz sonra tekrar dene."
    });
  }
});
