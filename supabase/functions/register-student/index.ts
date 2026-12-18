import { createClient } from "npm:@supabase/supabase-js@2";

const encoder = new TextEncoder();
const productionOrigins = new Set([
  "https://netrota.vercel.app",
  "https://ayt-edebiyat.vercel.app",
  "https://ayt-edebiyat.netlify.app"
]);

function allowedOrigin(origin: string) {
  try {
    const url = new URL(origin);
    if (productionOrigins.has(url.origin)) return true;
    if (url.protocol === "http:" && url.hostname === "localhost") return true;
    return url.protocol === "https:"
      && url.hostname.endsWith(".vercel.app")
      && (url.hostname.startsWith("ayt-edebiyat-") || url.hostname.startsWith("netrota-"));
  } catch {
    return false;
  }
}

function corsHeaders(origin: string) {
  return {
    "Access-Control-Allow-Origin": origin,
    "Access-Control-Allow-Headers": "authorization, x-client-info, apikey, content-type",
    "Access-Control-Allow-Methods": "POST, OPTIONS",
    "Access-Control-Max-Age": "86400",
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

function getServiceKey() {
  return Deno.env.get("SUPABASE_SERVICE_ROLE_KEY") || keyFromMap("SUPABASE_SECRET_KEYS");
}

function getPublicKey() {
  return Deno.env.get("SUPABASE_ANON_KEY") || keyFromMap("SUPABASE_PUBLISHABLE_KEYS");
}

async function hmacHex(secret: string, value: string) {
  const key = await crypto.subtle.importKey(
    "raw",
    encoder.encode(secret),
    { name: "HMAC", hash: "SHA-256" },
    false,
    ["sign"]
  );
  const signature = await crypto.subtle.sign("HMAC", key, encoder.encode(value));
  return Array.from(new Uint8Array(signature), (byte) => byte.toString(16).padStart(2, "0")).join("");
}

function normalizeName(value: unknown) {
  return typeof value === "string" ? value.trim().replace(/\s+/g, " ") : "";
}

Deno.serve(async (request, info) => {
  const origin = request.headers.get("origin") ?? "";
  if (!origin || !allowedOrigin(origin)) {
    return new Response("Forbidden origin", { status: 403 });
  }

  if (request.method === "OPTIONS") {
    return new Response("ok", { headers: corsHeaders(origin) });
  }
  if (request.method !== "POST") {
    return reply(origin, { ok: false, code: "METHOD_NOT_ALLOWED" }, 405);
  }

  const contentLength = Number(request.headers.get("content-length") ?? "0");
  if (contentLength > 8192) {
    return reply(origin, { ok: false, code: "INVALID_INPUT" }, 413);
  }

  const supabaseUrl = Deno.env.get("SUPABASE_URL");
  const serviceKey = getServiceKey();
  const publicKey = getPublicKey();
  if (!supabaseUrl || !serviceKey || !publicKey) {
    return reply(origin, { ok: false, code: "TEMPORARY_ERROR" }, 503);
  }
  if (request.headers.get("apikey") !== publicKey) {
    return reply(origin, { ok: false, code: "UNAUTHORIZED" }, 401);
  }

  let payload: Record<string, unknown>;
  try {
    const parsed = await request.json();
    if (!parsed || typeof parsed !== "object" || Array.isArray(parsed)) {
      return reply(origin, { ok: false, code: "INVALID_INPUT" }, 200);
    }
    payload = parsed as Record<string, unknown>;
  } catch {
    return reply(origin, { ok: false, code: "INVALID_INPUT" }, 200);
  }

  const fullName = normalizeName(payload.full_name);
  const email = typeof payload.email === "string" ? payload.email.trim().toLowerCase() : "";
  const password = typeof payload.password === "string" ? payload.password : "";

  if (
    fullName.length < 2 || fullName.length > 40 ||
    email.length > 254 || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) ||
    password.length < 8 || password.length > 72
  ) {
    return reply(origin, {
      ok: false,
      code: password.length > 0 && password.length < 8 ? "WEAK_PASSWORD" : "INVALID_INPUT"
    });
  }

  const remoteIp = info.remoteAddr?.hostname
    ?? request.headers.get("cf-connecting-ip")
    ?? request.headers.get("x-forwarded-for")?.split(",")[0]?.trim()
    ?? "unknown";

  try {
    const ipHash = await hmacHex(serviceKey, "ip:" + remoteIp);
    const emailHash = await hmacHex(serviceKey, "email:" + email);

    const admin = createClient(supabaseUrl, serviceKey, {
      auth: { autoRefreshToken: false, persistSession: false }
    });
    const publicClient = createClient(supabaseUrl, publicKey, {
      auth: { autoRefreshToken: false, persistSession: false }
    });

    const { data: allowed, error: limitError } = await admin.rpc("consume_signup_rate_limit", {
      p_ip_hash: ipHash,
      p_email_hash: emailHash
    });

    if (limitError || allowed !== true) {
      return reply(origin, {
        ok: false,
        code: limitError ? "TEMPORARY_ERROR" : "RATE_LIMIT"
      }, limitError ? 503 : 429);
    }

    // Admin creation explicitly confirms the email at creation time. No confirmation
    // email, magic link, or user verification step is sent or expected.
    const { data: created, error: createError } = await admin.auth.admin.createUser({
      email,
      password,
      email_confirm: true,
      user_metadata: { full_name: fullName }
    });

    if (createError || !created.user) {
      const errorText = (createError?.message ?? "").toLowerCase();
      const code = errorText.includes("weak_password") || errorText.includes("password")
        ? "WEAK_PASSWORD"
        : "ACCOUNT_UNAVAILABLE";
      return reply(origin, { ok: false, code });
    }

    const { data: signedIn, error: signInError } = await publicClient.auth.signInWithPassword({
      email,
      password
    });

    if (signInError || !signedIn.session) {
      // Do not leave a half-created account if a session cannot be returned.
      await admin.auth.admin.deleteUser(created.user.id);
      return reply(origin, { ok: false, code: "TEMPORARY_ERROR" }, 503);
    }

    return reply(origin, {
      ok: true,
      session: signedIn.session
    }, 201);
  } catch {
    // Never log or return passwords, tokens, or raw Auth errors.
    return reply(origin, { ok: false, code: "TEMPORARY_ERROR" }, 503);
  }
});
