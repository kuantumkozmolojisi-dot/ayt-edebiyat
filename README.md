# AYT Edebiyat

> **Yayın:** Canlı site GitHub Pages üzerindedir: https://kuantumkozmolojisi-dot.github.io/ayt-edebiyat/ — statik istemci `github-pages/` klasöründedir ve Supabase (NETROTA projesi) kullanır. Bu belgenin devamı eski Next.js sürümünü anlatır.

AYT Türk Dili ve Edebiyatı için Next.js 14+, TypeScript, Tailwind CSS ve Supabase tabanlı eğitim platformu.

## Ürün ilkeleri

- Kayıt sonrası **e-posta doğrulaması beklenmez**; kullanıcı doğrudan oturum açar.
- Yeni hesaplar öğrenci rolüyle oluşturulur.
- Öğrenciye ait veriler RLS ile korunur.
- Özgün ve açıklamalı soru kalitesi, soru sayısından önce gelir.
- Mobil kullanım ve mevcut kullanıcı verilerinin korunması temel gereksinimdir.

Ayrıntılı kurallar: [Ürün Kuralları](docs/PRODUCT_RULES.md) · [Soru Bankası Kalite Standardı](docs/QUESTION_BANK_STANDARD.md).

## Özellikler

- Dönem, konu, yazar, eser, edebî akım ve sözlük arşivi
- 1.500 maddelik doğru yazım ve söz varlığı arşivi; 500 ek madde TDK Güncel Türkçe Sözlük'ün resmî otomatik tamamlama dizininden alınmıştır. Bu havuz ÖSYM'nin çıkmış soru/frekans listesi değildir.
- Ana sayfadan Edebiyat Sözlüğü, Doğru Yazım, TDK Güncel Türkçe Sözlük, Atasözleri ve Deyimler ile Türk Dilleri Terim Bankası bağlantılarına hızlı erişim.
- 1.500 maddelik kaynaklı doğru yazım sözlüğü, 156 karıştırılan yazım/anlam örneği ve TDK 2026 Yazım Kılavuzu temelinde 34 başlıklı yazım kuralları alanı
- Tek arama alanı; 1.500 yerel madde, karıştırılan biçimler ve kural örneklerini tarar. TDK Güncel Türkçe Sözlük API’sinden kelime anlamlarını getirir; yakın yazım eşleşmelerini Türkçe karakter farklarını ve tek harf hatalarını dikkate alarak sıralar.
- Kelime havuzu MEB 2017/2020/2026 listeleri, Cumhurbaşkanlığı 2022 resmî yazışma kılavuzu ve TDK kaynaklarından derlenir; güncel TDK yazımı esas alınır ve yanlış biçim ana sözlüğe alınmaz
- Ayrı “Çok Karıştırılanlar” alanında resmî yanlış→doğru örnekleri, TDK anlam çiftleri ve 48 kişilik MEB araştırmasının örneklem sonuçları kaynaklarıyla gösterilir; araştırma sayıları Türkiye geneli sıklık verisi olarak sunulmaz
- Sözlükte çoklu kaynaktan doğrulanan maddeler için kaynak etiketi ve 1.500 benzersiz kayıt / tekrar / kaynak doğrulaması için otomatik build kontrolü
- Kronolojik dönem zaman çizelgesi
- Konu içinde Özet / Detay / Sınav Notu sekmeleri
- Yazar-eser çapraz bağlantıları
- Birleşik arama (Ctrl/⌘ + K)
- Tek soru odaklı, süreli test motoru; sunucu taraflı puanlama ve seçenek açıklamaları
- Kişisel öğrenci paneli, çalışma serisi ve konu ilerlemesi
- Yanlışlar defteri, tekrar turları, flash kartlar, kişisel notlar ve çevrimdışı materyaller
- Canlı düello, sıralamalar, topluluk ve sohbet
- Rol bazlı admin paneli, üye yönetimi ve içerik CRUD
- SEO: metadata, dinamik sitemap ve robots.txt
- Karanlık/aydınlık tema

## Teknoloji yığını

- Next.js App Router + TypeScript
- Tailwind CSS ve shadcn/ui tabanlı bileşenler
- Supabase Auth, PostgreSQL, Row Level Security ve Edge Functions
- GitHub Pages yayını (bkz. DEPLOYMENT_POLICY.md)

## Güncel içerik envanteri

Supabase production veritabanından 24 Kasım 2026 tarihinde sorgulanan yayımlanmış kayıtlar:

| İçerik | Yayımlanmış kayıt |
|---|---:|
| Dönem | 9 |
| Konu | 14 |
| Yazar | 82 |
| Eser | 198 |
| Edebî akım | 16 |
| Sözlük terimi | 33 |
| Soru | 290 |
| Kaynak doğrulaması işaretli soru | 244 |
| Yayımlanmış test/deneme | 16 |

Veritabanında ayrıca inceleme/yayın dışı durumdaki soru kayıtları vardır. Toplam soru satırı sayısı 618'dir; bu sayı yayımlanmış soru sayısı değildir. Güncel durum için veritabanını esas alın.

### İlk 50 özgün soru paketi

- 50 benzersiz soru, 5 adet 10 soruluk konu testi ve 1 adet 50 soruluk karma denemede kullanılır.
- Test bağlantıları nedeniyle toplam 100 soru-atama satırı vardır; bu, 100 farklı soru olduğu anlamına gelmez.
- Beş konu testi: İlk Türk Edebiyatı ve Geçiş Dönemi; Halk ve Divan Edebiyatı; Tanzimat’tan Fecr-i Âti’ye; Millî Edebiyat ve Cumhuriyet; Metin ve Şiir Yorumlama.
- Karma deneme: AYT Edebiyat – 50 Soruluk Özgün Deneme 1 (65 dakika).
- Paket 11 kolay, 28 orta, 11 zor sorudan oluşur; yedi beceri türü içerir.
- Soru cevap anahtarı, seçenek açıklamaları, kaynak ve metadata kontrollerinden geçirilmiştir.

## Yeni ders soru paketleri

- Tarih için 20, Fizik için 20 özgün soru ayrı soru paketi olarak hazırlanmıştır. Her derste 4 kolay, 12 orta ve 4 zor soru bulunur.
- Soru kayıtları kaynak ve ikinci editoryal inceleme tamamlanana kadar `published=false`, `source_verified=false`, `needs_review=true` durumunda tutulur; test motorunda aktif değildir.
- Eklemeli migration mevcut soru, deneme, kullanıcı ve kişisel çalışma kayıtlarını silmez veya güncellemez.

## Kayıt ve test davranışı

- Kayıt: ad-soyad, e-posta ve şifre.
- E-posta doğrulama bağlantısı/kodu yoktur; kayıt başarılı olunca doğrudan oturum başlatılır.
- Testler giriş yapmadan çözülebilir; misafir sonuçları görür ama kişisel geçmişe kaydedilmez.
- Giriş yapan kullanıcının test sonuçları geçmişe kaydedilir.
- Dört yanlış bir doğruyu götürür; net = doğru − yanlış/4.

## Önemli rotalar

| Rota | Açıklama |
|---|---|
| / | Ana sayfa |
| /konular | Konu arşivi |
| /konular/[slug] | Konu anlatımı |
| /ozetler | Konu özetleri |
| /donemler | Dönemler |
| /yazarlar | Yazar arşivi |
| /eserler | Eser arşivi |
| /akimlar | Edebî akımlar |
| /sozluk | Edebiyat sözlüğü |
| /yazim-rehberi | Yazım kuralları ve sık karıştırılan kelimeler |
| /testler | Test ve denemeler |
| /testler/[slug] | Test motoru |
| /kayit, /giris | Kayıt ve oturum |
| /panel | Öğrenci paneli |
| /yanlislarim | Yanlışlar defteri |
| /flash-kartlar | Flash kartlar |
| /notlarim | Kişisel notlar |
| /duello, /oyunlar | Oyun ve düello |
| /sohbet, /topluluk | Topluluk |
| /siralamalar | Sıralamalar |
| /admin | Yönetim paneli |

## Yerel geliştirme

```bash
git clone https://github.com/kuantumkozmolojisi-dot/ayt-edebiyat.git
cd ayt-edebiyat
npm install
cp .env.example .env.local
npm run dev
```

Uygulama varsayılan olarak http://localhost:3000 adresinde açılır.

## Ortam değişkenleri

```env
NEXT_PUBLIC_SUPABASE_URL=https://<project-ref>.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=<publishable-or-anon-key>
SUPABASE_SERVICE_ROLE_KEY=<server-only-secret>
NEXT_PUBLIC_SITE_URL=http://localhost:3000
```

Service-role anahtarı asla istemciye gönderilmez veya NEXT_PUBLIC_ değişkeni olarak tanımlanmaz.

## Veritabanı

Ana tablolar: profiles, periods, topics, authors, works, movements, glossary, questions, quizzes, quiz_questions, attempts, answers, bookmarks, progress, content_reports.

Şema değişiklikleri supabase/migrations altında sürümlenir. Mevcut kullanıcı verisini silen veya RLS'yi gevşeten migration yapılmaz.

## Katkı ve yayın kontrolü

1. İlgili akış ve veritabanı yapısını önce incele.
2. Ürün kurallarını ve soru kalite standardını uygula.
3. Migration'ı geriye uyumlu hazırla.
4. Lint/typecheck/build çalıştır.
5. Preview deploy üzerinde kritik rotaları denetle.
6. Auth gerektiren alanları oturumlu kullanıcıyla da test et.
7. Production deploy durumunu ve alias'ı doğrula.
8. Test edilmemiş işlevi test edilmiş gibi raporlama.

## Lisans

MIT
