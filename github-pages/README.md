# NetRota — GitHub Pages sürümü

Bu klasör, NetRota'nın GitHub Pages üzerinde yayımlanan statik istemcisidir. Supabase URL'si ve **publishable** anahtar tarayıcıda kullanılmak üzere tasarlanmıştır; tüm veri erişimi veritabanı RLS politikalarıyla sınırlandırılır.

## Yayın adresi

`https://kuantumkozmolojisi-dot.github.io/ayt-edebiyat/`

## Hesap oluşturma ve giriş

- Kayıt ekranında görünen ad, e-posta ve en az 8 karakterli parola alınır.
- Yeni hesap `supabase.auth.signUp()` ile oluşturulur; giriş `signInWithPassword()` ile yapılır.
- Doğrulama e-postası beklemeden kayıt ve anında oturum için Supabase Auth'ta **Confirm email** kapalı olmalıdır.
- Supabase ayarı açık kalırsa Auth oturumu döndürmez; uygulama kullanıcıya hangi ayarı değiştirmesi gerektiğini söyler.
- Doğrulama kapatıldığında e-posta sahipliği denetlenmez. Kullanıcılar gerçek e-posta adresi kullanmaları konusunda uyarılır; e-posta adresi tek başına kimlik kanıtı sayılmamalıdır.

## Güvenlik modeli

- `config.js` içindeki publishable anahtar gizli anahtar değildir.
- `service_role`, `sb_secret_` ve veritabanı parolası hiçbir zaman tarayıcıya veya depoya konulmamalıdır.
- Öğrenci verileri RLS tarafından korunur.
- Profil fotoğrafları `avatars` bucket'ına kullanıcı UUID'si klasörü altında yüklenir.
- Parolalar Supabase Auth tarafından yönetilir; uygulama veritabanında düz metin parola saklamaz.

## Supabase Auth ayarı

Supabase Dashboard → Authentication → Sign In / Providers → Email:

- **Allow new users to sign up** açık olmalı.
- **Confirm email** kapalı olmalı (kayıt sonrası doğrulama e-postası gönderilmez; yeni hesap hemen oturum açabilir).

Proje ayar bağlantısı: https://supabase.com/dashboard/project/mmjthztnpnbilnpumnea/auth/providers

Authentication → URL Configuration altında Site URL ve Redirect URLs listesine şu adresi ekle:

`https://kuantumkozmolojisi-dot.github.io/ayt-edebiyat/`

## Otomatik yayın

Özellik dalındaki `.github/workflows/deploy-pages.yml` dosyaları doğrular ve Pages yayınını varsayılan `main` dalındaki `.github/workflows/github-pages.yml` üzerinden tetikler. Ana iş akışı statik istemciyi `feature/netrota-pages-supabase-20261220` dalından alır ve GitHub Pages'e dağıtır.

## Sınırlar

Bu sürüm statik istemcidir; Next.js Server Actions, Route Handlers, middleware ve cookie tabanlı SSR kullanmaz. Mesajlaşma, profil, ilerleme ve topluluk işlemleri doğrudan Supabase istemci API'si ile yürür. İçerik düzenleme/yönetici araçları ayrıca RLS ve yönetici RPC'leriyle kısıtlanmalıdır.


## Parola yenileme ve GitHub OAuth

Giriş ekranındaki **Şifremi unuttum** bağlantısı Supabase'in güvenli parola yenileme e-postasını gönderir. GitHub OAuth, PKCE doğrulayıcısının aynı tarayıcı profilinde kalması için ayrı pencere açmadan tam sayfa yönlendirmesi yapar. Tarayıcı profilleri birbirinin oturum depolamasını paylaşmaz; NetRota PWA'sında ilk kez giriş yapılması gerekebilir.
