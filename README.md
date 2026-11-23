# AYT Edebiyat

AYT Türk Dili ve Edebiyatı için Next.js 14+, TypeScript, Tailwind CSS, shadcn/ui ve Supabase tabanlı eğitim platformu.

## Özellikler

- Dönem, konu, yazar, eser, edebi akım ve sözlük arşivi
- Kronolojik dönem zaman çizelgesi
- Konu içinde Özet / Detay / Sınav Notu sekmeleri
- Yazar-eser çapraz bağlantıları
- Dönem, konu, yazar, eser, akım, kavram ve testlerde birleşik arama (Ctrl/⌘ + K)
- Tek soru odaklı, tam ekran destekli süreli test motoru; sunucu taraflı puanlama ve açıklayıcı çözümler
- Kişisel öğrenci paneli, günlük çalışma serisi, konu ilerlemesi ve deneme geçmişi
- Yanlışlar defteri, tekrar turları, flash kartlar ve çevrimdışı çalışma materyalleri
- Canlı düello, sıralamalar, topluluk ve sohbet
- Rol bazlı admin paneli, üye yönetimi ve içerik CRUD
- SEO: metadata, dinamik sitemap ve robots.txt
- Karanlık/aydınlık tema desteği

## Teknoloji Yığını

- Next.js 14+ App Router
- TypeScript
- Tailwind CSS ve shadcn/ui temel bileşenleri
- Supabase Auth, PostgreSQL ve Row Level Security
- Google Cloud Run için Docker ve Cloud Build yapılandırması

## Kurulum

```bash
git clone https://github.com/kuantumkozmolojisi-dot/ayt-edebiyat.git
cd ayt-edebiyat
npm install
cp .env.example .env.local
npm run dev
```

Uygulama `http://localhost:3000` adresinde çalışır.

## Ortam Değişkenleri

`.env.local` dosyasında şu değerler bulunmalıdır:

```env
NEXT_PUBLIC_SUPABASE_URL=https://oguxglhdkicjdhkicjcu.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=your-anon-or-publishable-key
SUPABASE_SERVICE_ROLE_KEY=your-service-role-key
NEXT_PUBLIC_SITE_URL=http://localhost:3000
```

`SUPABASE_SERVICE_ROLE_KEY` yalnızca sunucu tarafında kullanılmalı ve asla istemciye gönderilmemelidir.

## Veritabanı

Supabase projesinde şu tablolar bulunur:

- `profiles`
- `periods`
- `topics`
- `authors`
- `works`
- `movements`
- `glossary`
- `questions`
- `quizzes`
- `quiz_questions`
- `attempts`
- `answers`
- `bookmarks`
- `progress`
- `content_reports`

Tüm tablolarda RLS etkindir. Genel içerikler herkese açık şekilde okunabilir; kullanıcıya ait deneme, cevap, favori ve ilerleme kayıtları yalnızca ilgili kullanıcı tarafından yönetilebilir. `admin` rolüne sahip kullanıcılar içerik CRUD işlemleri yapabilir.

## Mevcut Seed Verisi

- 9 dönem
- 14 konu
- 82 yazar
- 198 eser
- 16 edebî akım
- 33 sözlük terimi
- 240 yayımlanmış soru
- 10 yayımlanmış test

## Sayfalar

| Rota | Açıklama |
|---|---|
| `/` | İstatistikler, son konular ve öne çıkan testler |
| `/konular` | Konu arşivi |
| `/konular/[slug]` | Özet, detay ve sınav notu sekmeleri |
| `/donemler` | Kronolojik dönem zaman çizelgesi |
| `/yazarlar` | Yazar ve şair listesi |
| `/yazarlar/[slug]` | Biyografi ve eserleri |
| `/eserler` | Eser arşivi |
| `/eserler/[slug]` | Eser özeti ve yazar bağlantısı |
| `/akimlar` | Edebi akımlar |
| `/sozluk` | Edebiyat sözlüğü |
| `/testler` | Test ve deneme listesi |
| `/testler/[slug]` | Süreli quiz motoru |
| `/panel` | Kullanıcı paneli |
| `/admin` | Yönetim paneli |
| `/admin/konular` | Konu CRUD |
| `/admin/yazarlar` | Yazar CRUD |
| `/admin/eserler` | Eser CRUD |
| `/admin/sorular` | Soru CRUD |

## Google Cloud Run Deploy

1. Google Cloud SDK’yı kurun ve `gcloud auth login` ile giriş yapın.
2. Aktif projeyi seçin:

```bash
gcloud config set project YOUR_PROJECT_ID
```

3. Service role key’i Secret Manager’a ekleyin:

```bash
gcloud secrets create supabase-service-role-key --data-file=-
```

4. Cloud Build ile deploy edin:

```bash
gcloud builds submit \
  --config cloudbuild.yaml \
  --substitutions _SUPABASE_URL="https://oguxglhdkicjdhkicjcu.supabase.co",_SUPABASE_ANON_KEY="PUBLIC_KEY",_SITE_URL="https://your-domain" \
  .
```

Cloud Build, Docker imajını oluşturur, kaydeder ve `europe-west1` bölgesindeki `ayt-edebiyat` Cloud Run servisine deploy eder.

## Varsayımlar

- Supabase Auth e-posta/şifre yöntemiyle kullanılır.
- Yeni kullanıcılar otomatik olarak `student` rolüyle oluşturulur.
- Admin yetkisi, `profiles.role` alanının `admin` olarak güncellenmesiyle verilir.
- Soru içerikleri production kullanımından önce editoryal olarak gözden geçirilmelidir; gerekirse içeriklerde `[Kontrol Edilmeli]` notu kullanılabilir.

## Lisans

MIT
