import { readFileSync } from "node:fs";

const route = readFileSync("src/app/api/ai/chat/route.ts", "utf8");
const component = readFileSync("src/components/ai-literature-chat.tsx", "utf8");
const page = readFileSync("src/app/ai-ogretmen/page.tsx", "utf8");
const navigation = readFileSync("src/components/site-header.tsx", "utf8");
const migration = readFileSync("supabase/migrations/20261124190000_ai_request_rate_limits.sql", "utf8");
const envExample = readFileSync(".env.example", "utf8");
const failures = [];

function requireMatch(source, pattern, message) {
  if (!pattern.test(source)) failures.push(message);
}

function forbidMatch(source, pattern, message) {
  if (pattern.test(source)) failures.push(message);
}

requireMatch(route, /export const runtime = "nodejs"/, "Cloudflare API route Node.js runtime üzerinde çalışmalı.");
requireMatch(route, /@cf\/zai-org\/glm-4\.7-flash/, "Ücretsiz beta için onaylanan Workers AI modeli kullanılmalı.");
requireMatch(route, /api\.cloudflare\.com\/client\/v4\/accounts\//, "Workers AI isteği resmi Cloudflare hesabı API'sine gitmeli.");
requireMatch(route, /Authorization:\s*"Bearer "\s*\+\s*apiToken/, "Cloudflare API token yalnızca sunucudan Bearer başlığıyla gönderilmeli.");
requireMatch(route, /process\.env\.CLOUDFLARE_ACCOUNT_ID/, "Cloudflare Account ID sunucu ortamından okunmalı.");
requireMatch(route, /process\.env\.CLOUDFLARE_API_TOKEN/, "Cloudflare token sunucu ortamından okunmalı.");
requireMatch(route, /process\.env\.SUPABASE_SERVICE_ROLE_KEY/, "Servis rol anahtarı yalnızca sunucu tarafında kullanılmalı.");
requireMatch(route, /createHmac\("sha256"/, "IP ve kullanıcı kimlikleri veritabanına gönderilmeden önce HMAC ile özetlenmeli.");
requireMatch(route, /consume_ai_rate_limit/, "Her model isteğinden önce veritabanı hız sınırı kontrol edilmeli.");
requireMatch(route, /MAX_HISTORY_MESSAGES = 8/, "Konuşma geçmişi sınırlandırılmalı.");
requireMatch(route, /MAX_MESSAGE_CHARS = 1600/, "Tek mesaj uzunluğu sınırlandırılmalı.");
requireMatch(route, /contentLength > 30000/, "AI API gövdesi boyut bakımından sınırlandırılmalı.");
requireMatch(route, /Cache-Control[\s\S]{0,40}no-store/, "AI yanıtları ortak cache'e alınmamalı.");

for (const table of ["topics", "authors", "works", "periods", "movements", "glossary"]) {
  requireMatch(
    route,
    new RegExp('from\\("' + table + '"\\)[\\s\\S]{0,260}?\\.eq\\("published", true\\)'),
    table + " bilgi kaynağı yalnızca yayımlanmış kayıtları okumalı."
  );
}

requireMatch(migration, /enable row level security/i, "AI hız sınırı tablosunda RLS etkin olmalı.");
requireMatch(migration, /revoke all on table private\.ai_request_rate_limit_events from public, anon, authenticated/i, "AI hız sınırı tablosu istemci rollerine kapalı olmalı.");
requireMatch(migration, /security definer[\s\S]*?set search_path = ''/i, "Hız sınırı RPC'si sabit ve boş search_path ile çalışmalı.");
requireMatch(migration, /grant execute on function public\.consume_ai_rate_limit\(text, text\) to service_role/i, "Hız sınırı RPC'sini yalnızca service_role çalıştırabilmeli.");
requireMatch(component, /\/api\/ai\/chat/, "Sohbet bileşeni AI API rotasını kullanmalı.");
requireMatch(component, /Sohbet geçmişi hesabına kaydedilmez/, "Arayüz sohbetlerin kaydedilmediğini açıklamalı.");
requireMatch(page, /AILiteratureChat/, "AI öğretmen sayfası sohbet bileşenini göstermeli.");
requireMatch(navigation, /\/ai-ogretmen/, "AI öğretmen sayfaya gezinme menüsünden erişilebilir olmalı.");
requireMatch(envExample, /CLOUDFLARE_ACCOUNT_ID=/, "Örnek ortam dosyasında Cloudflare hesap değişkeni bulunmalı.");
requireMatch(envExample, /CLOUDFLARE_API_TOKEN=/, "Örnek ortam dosyasında Cloudflare token değişkeni bulunmalı.");

forbidMatch(route, /@cf\/meta\/llama-3\.1-8b-instruct/, "Emekli edilmiş Llama 3.1 modeli kullanılmamalı.");
forbidMatch(component, /CLOUDFLARE_API_TOKEN|SUPABASE_SERVICE_ROLE_KEY|CLOUDFLARE_ACCOUNT_ID/, "Gizli sunucu değişkenleri istemci bileşenine sızmamalı.");
forbidMatch(route, /\.from\("questions"\)\s*\.(?:insert|upsert)/, "AI tarafından üretilen sorular otomatik olarak soru bankasına yazılamaz.");

if (failures.length) {
  console.error("AI güvenlik/ürün sözleşmesi başarısız:");
  for (const failure of failures) console.error("- " + failure);
  process.exit(1);
}

console.log("AI sözleşmesi başarılı: sunucu anahtarları, model seçimi, yayımlanmış kaynaklar, kota ve gizlilik kontrolleri doğrulandı.");
