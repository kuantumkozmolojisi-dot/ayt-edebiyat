# AYT Edebiyat — Ücretsiz AI Öğretmeni

## Amaç

Bu modül, AYT Türk Dili ve Edebiyatı alanında herkese açık bir beta öğretmen asistanıdır. İlk sürümde model ağırlıkları eğitilmez. Bunun yerine Workers AI üzerindeki çok dilli bir model, site içindeki yayımlanmış eğitim içeriğiyle desteklenir (RAG-lite).

## Mimari

- UI: \`src/app/ai-ogretmen/page.tsx\` ve \`src/components/ai-literature-chat.tsx\`
- Sunucu API'si: \`POST /api/ai/chat\`
- Model: \`@cf/zai-org/glm-4.7-flash\`
- Sağlayıcı: Cloudflare Workers AI, OpenAI uyumlu Chat Completions API
- Bilgi tabanı: yayımlanmış \`topics\`, \`authors\`, \`works\`, \`periods\`, \`movements\`, \`glossary\` kayıtları
- Erişim: misafir ve oturum açmış ziyaretçi
- Sohbet geçmişi: ilk beta sürümünde kalıcı olarak saklanmaz; tarayıcı belleğinde tutulur.
- Hız sınırı: IP ve varsa kullanıcı kimliği HMAC-SHA256 ile özetlenir. Ham IP, e-posta ve sohbet metni kota tablosuna kaydedilmez.

İlk sürüm klasik vektör araması/embedding kullanmaz; mevcut yayınlanmış metinlerde Türkçe anahtar kelime araması yapar. Bu, ücretsiz ve düşük altyapı gerektiren bir başlangıçtır ancak semantik aramadan daha az isabetli olabilir.

## Ücretsiz kullanım ve fatura güvenliği

Cloudflare'ın güncel Workers AI dokümantasyonuna göre Workers Free planında günlük toplam 10.000 Neuron ücretsiz tahsis vardır. Limit 00:00 UTC'de yenilenir. Workers Free kullanılırken limit aşımında işlemler hata verir. Ücretli Workers planında bu ücretsiz tahsis aşılırsa model kullanım ücreti doğabilir.

Bu nedenle:
1. Cloudflare hesabında **Workers Free** planında kal.
2. Workers Paid planına geçme; ödeme yöntemi veya ücretli AI Gateway kredisi ekleme.
3. Bu projeye ait hiçbir kod veya workflow otomatik olarak plan yükseltmez ya da faturalandırmayı açmaz.
4. Ücretsiz kota dolarsa endpoint isteği hata ile reddeder; ücretsiz kapasite yenilendiğinde tekrar denenebilir.
5. Kullanım ve model uygunluğu Cloudflare tarafından değiştirilebilir. Sıfır maliyet ancak hesap Workers Free planında kaldığı sürece geçerlidir.
6. Bu modülün AI sağlayıcı kullanımı ücretsiz katmana dayanır; sitenin mevcut hosting/veritabanı planı veya olası mevcut masrafları buna dahil değildir.

Güncel kaynaklar:
- Workers AI fiyatlandırması: https://developers.cloudflare.com/workers-ai/platform/pricing/
- Ücretsiz planda kullanılabilen modeller ve değişiklikler: https://developers.cloudflare.com/changelog/post/2026-07-28-models-require-workers-paid/
- GLM-4.7-Flash model bilgisi: https://developers.cloudflare.com/workers-ai/models/glm-4.7-flash/
- OpenAI uyumlu uç nokta: https://developers.cloudflare.com/workers-ai/configuration/open-ai-compatibility/

## Cloudflare hesabı kurulumu

1. Cloudflare hesabı aç veya mevcut hesabına giriş yap.
2. Hesap ID'sini Cloudflare dashboard'dan al.
3. Workers AI sayfasındaki **Use REST API → Create a Workers AI API Token** adımını kullan. Elle oluşturuyorsan resmi REST API rehberindeki Workers AI - Read ve Workers AI - Edit izinlerini ver. Global API Key kullanma.
4. Projenin barındırma ortamında sunucu taraflı aşağıdaki değişkenleri tanımla:
   - \`CLOUDFLARE_ACCOUNT_ID\`
   - \`CLOUDFLARE_API_TOKEN\`
   - \`SUPABASE_SERVICE_ROLE_KEY\` (projede zaten kullanılan mevcut sunucu sırrı)
5. Bu değişkenleri hiçbir zaman \`NEXT_PUBLIC_*\` adıyla tanımlama. Token veya service-role key'i GitHub'a, istemci koduna ya da kullanıcıya açık loglara koyma.
6. \`supabase/migrations/20261124190000_ai_request_rate_limits.sql\` migration'ını Supabase projesine, incelendikten sonra uygula.
7. Preview ortamında \`/ai-ogretmen\` sayfasını dene; sonrasında production ortamına ayrı bir yayın kararıyla geç.

Resmî kurulum rehberi: https://developers.cloudflare.com/workers-ai/get-started/rest-api/\n\nCloudflare API token oluşturma ekranı ve hesap ID'si kullanıcı hesabına özeldir; bu depodan otomatik olarak oluşturulamaz. Anahtarları sohbet içinde paylaşma.

## Başlangıç kotaları

Veritabanı RPC'si şu korumaları uygular:
- IP başına: 10 dakikada 8 istek, 24 saatte 30 istek.
- Oturum açmış kullanıcı başına ek sınır: 10 dakikada 12 istek, 24 saatte 50 istek.
- Her mesaj en fazla 1.600 karakter.
- Konuşma isteği en fazla 8 mesaj ve toplam 6.500 karakter.
- Modelden en fazla 640 çıktı token'ı istenir.

Bu sınırlar beta kötüye kullanımını azaltmak içindir; Cloudflare Neuron tahsisini sabit sayıda isteğe dönüştürmez. Dashboard'dan sağlayıcı tüketimi düzenli izlenmelidir. Cloudflare Workers Free kotası asıl sağlayıcı düzeyi günlük durdurma mekanizmasıdır.

## Eğitim ve içerik ilkeleri

- Sadece yayımlanmış içerikler kaynak bağlamı olarak aranır.
- Kaynağın eşleşmediği durumda asistan bunu söylemelidir; kaynak veya URL uydurmamalıdır.
- Model genel bilgisini site içeriğiyle doğrulanmış gibi sunmamalıdır.
- ÖSYM'nin gerçek soruları kopyalanmaz veya yeni içerik gerçek ÖSYM sorusu diye tanıtılmaz.
- AI'ın ürettiği alıştırmalar soru bankasına otomatik kaydedilmez/yayımlanmaz. Mevcut soru bankası editoryal kontrolü geçerlidir.
- Model cevabının hata yapabileceği öğrenciye gösterilir.
- Kullanıcılar kişisel bilgilerini, şifrelerini veya özel sağlık/iletişim bilgilerini sohbet mesajlarına yazmamaları konusunda uyarılmalıdır.

## Kontrol komutları

- \`npm run validate:ai\`: AI mimari/güvenlik sözleşmesini statik olarak denetler.
- \`npm run typecheck\`: TypeScript kontrolü.
- \`npm run validate:questions\`: mevcut soru bankası fixture kontrolü.
- \`npm run build\`: soru ve AI sözleşmesi kontrollerini çalıştırıp Next.js üretim derlemesi yapar.

Statik kontroller gerçek Cloudflare hesabına bağlantı, gerçek model yanıtı veya Supabase migration uygulandığını kanıtlamaz. Bu kontroller ayrı kurulum/test adımlarıdır.
