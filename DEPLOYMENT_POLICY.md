# Yayın politikası

## Tek yayın hedefi: GitHub Pages

NetRota yalnızca **GitHub Pages** üzerinde yayımlanır. Netlify ve Vercel kullanılmaz.

- Yayın adresi: https://kuantumkozmolojisi-dot.github.io/ayt-edebiyat/
- Yayımlanan klasör: `github-pages/` (statik istemci, derleme gerektirmez)
- Arka uç: Supabase projesi **NETROTA** (Auth, PostgreSQL + RLS, Storage, Realtime)

## Akış

1. Değişiklikler `feature/netrota-pages-supabase-20261220` dalına gönderilir.
2. `deploy-pages.yml` statik dosyaları doğrular (`scripts/validate-github-pages.mjs`, gizli anahtar taraması).
3. Doğrulama geçerse `main` üzerindeki `github-pages.yml` iş akışı tetiklenir ve Pages'e dağıtır.

## Kurallar

- Tarayıcıya yalnızca Supabase URL'si ve publishable anahtar konur; `service_role`, `sb_secret_` ve veritabanı parolası asla.
- Tüm veri erişimi RLS ile sınırlanır; admin işlemleri RLS/RPC/Edge Function ile sunucu tarafında doğrulanır.
- Önbellek sürümü (`?v=`) değiştiğinde `index.html`, `sw.js` ve `scripts/validate-github-pages.mjs` birlikte güncellenir.
- Ürün kuralları için `docs/PRODUCT_RULES.md` esastır (e-posta doğrulaması zorunlu tutulmaz).
