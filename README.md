# AYT Edebiyat

AYT Türk Dili ve Edebiyatı için Next.js 14+, TypeScript, Tailwind CSS, shadcn/ui ve Supabase tabanlı eğitim platformu.

## Özellikler

- Konu, dönem, yazar, eser, edebi akım ve sözlük arşivi
- Yazar-eser çapraz bağlantıları
- Özet / detay / sınav notu sekmeleri
- Süreli quiz motoru, net hesaplama ve çözümler
- Kullanıcı paneli, favoriler ve ilerleme takibi
- Rol bazlı admin paneli
- SEO: metadata, sitemap ve robots.txt

## Kurulum

```bash
git clone https://github.com/kuantumkozmolojisi-dot/ayt-edebiyat.git
cd ayt-edebiyat
npm install
cp .env.example .env.local
npm run dev
```

## Ortam Değişkenleri

```env
NEXT_PUBLIC_SUPABASE_URL=https://your-project-ref.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=your-anon-or-publishable-key
SUPABASE_SERVICE_ROLE_KEY=your-service-role-key
NEXT_PUBLIC_SITE_URL=http://localhost:3000
```

## Google Cloud Run

```bash
gcloud builds submit \
  --config cloudbuild.yaml \
  --substitutions _SUPABASE_URL="https://oguxglhdkicjdhkicjcu.supabase.co",_SUPABASE_ANON_KEY="PUBLIC_KEY",_SITE_URL="https://your-domain" \
  .
```

`SUPABASE_SERVICE_ROLE_KEY` değerini Secret Manager’da `supabase-service-role-key` adıyla saklayın.

```bash
gcloud secrets create supabase-service-role-key --data-file=-
```

## Lisans

MIT
