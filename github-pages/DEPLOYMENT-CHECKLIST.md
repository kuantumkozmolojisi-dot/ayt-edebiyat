# GitHub Pages yayına alma kontrol listesi

1. Repository Settings → Pages → Build and deployment → Source: GitHub Actions.
2. Supabase Dashboard → Authentication → URL Configuration:
   - Site URL: https://kuantumkozmolojisi-dot.github.io/ayt-edebiyat/
   - Redirect URL allow-list: https://kuantumkozmolojisi-dot.github.io/ayt-edebiyat/
3. GitHub Actions içindeki “Publish NetRota on GitHub Pages” iş akışının build ve deploy adımları başarılı olmalı.
4. Yayın adresinde genel ders kataloğu, konu anlatımı ve test listesi açılmalı.
5. Magic-link giriş, profil, fotoğraf, test kaydı, mesajlaşma ve topluluk işlevleri gerçek iki test hesabıyla doğrulanmalı.

Parola girişi bu statik Pages istemcisinde bulunmaz. E-posta magic-link Supabase Auth tarafından yönetilir.
