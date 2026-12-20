# NetRota — GitHub Pages sürümü

Bu klasör, NetRota'nın GitHub Pages üzerinde yayımlanan statik istemcisidir. Supabase URL'si ve **publishable** anahtar tarayıcıda kullanılmak üzere tasarlanmıştır; tüm veri erişimi veritabanı RLS politikalarıyla sınırlandırılır.

## Yayın adresi

`https://kuantumkozmolojisi-dot.github.io/ayt-edebiyat/`

## Güvenlik modeli

- Sayfada parola alanı bulunmaz. Kayıt/giriş, Supabase Auth e-posta magic-link akışıyla yapılır.
- `config.js` içindeki publishable anahtar gizli anahtar değildir.
- `service_role`, `sb_secret_` ve veritabanı parolası hiçbir zaman tarayıcıya veya depoya konulmamalıdır.
- Öğrenci verileri RLS tarafından korunur.
- Profil fotoğrafları `avatars` bucket'ına kullanıcı UUID'si klasörü altında yüklenir.

## Supabase Auth ayarı

Supabase Dashboard → Authentication → URL Configuration:

- Site URL: `https://kuantumkozmolojisi-dot.github.io/ayt-edebiyat/`
- Redirect URLs listesine aynı adresi ekle.

Magic-link e-postalarının Pages adresine dönebilmesi için bu ayar gereklidir.

## Otomatik yayın

`.github/workflows/deploy-pages.yml`, `github-pages/` klasörünü GitHub Pages'e gönderir. Repository Settings → Pages → Build and deployment → Source bölümünde **GitHub Actions** seçili olmalıdır.

## Sınırlar

Bu sürüm statik istemcidir; Next.js Server Actions, Route Handlers, middleware ve cookie tabanlı SSR kullanmaz. Mesajlaşma, profil, ilerleme ve topluluk işlemleri doğrudan Supabase istemci API'si ile yürür. İçerik düzenleme/yönetici araçları ayrıca RLS ve yönetici RPC'leriyle kısıtlanmalıdır.