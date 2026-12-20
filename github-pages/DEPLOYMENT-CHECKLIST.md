# GitHub Pages yayına alma kontrol listesi

1. Repository Settings → Pages → Build and deployment → Source: GitHub Actions.
2. Supabase Dashboard → Authentication → URL Configuration:
   - Site URL: https://kuantumkozmolojisi-dot.github.io/ayt-edebiyat/
   - Redirect URL allow-list: https://kuantumkozmolojisi-dot.github.io/ayt-edebiyat/
3. Supabase Auth → Email: yeni kullanıcı kaydı açık olmalı. Ürün kuralı gereği kayıt sonrası e-posta doğrulaması beklenmemeli; statik istemcinin doğrudan kayıt akışı için Confirm email kapalı olmalı.
4. GitHub Actions içindeki Validate and dispatch NetRota Pages ve Publish NetRota on GitHub Pages iş akışları başarılı olmalı.
5. Yayın adresinde ders kataloğu, konu anlatımı, tam ekran okuma modu ve test listesi açılmalı.
6. Gerçek iki test hesabıyla parola kaydı/girişi, profil, fotoğraf, test kaydı, mesajlaşma ve topluluk işlevleri ayrıca kontrol edilmeli.

## Statik sürümün sınırları

GitHub Pages yalnızca statik istemci dosyalarını sunar. Next.js Server Actions, Route Handlers ve sunucu tarafı oturum işlemleri bu istemcide çalışmaz. Kullanıcı verileri Supabase istemcisi üzerinden erişilir; güvenlik RLS ve Supabase Auth politikalarına bağlıdır. Admin yetkisi veya service-role anahtarı tarayıcıya taşınmamalıdır.
