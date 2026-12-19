# AYT Edebiyat / NetRota

AYT Türk Dili ve Edebiyatı için Next.js 14+, TypeScript, Tailwind CSS ve Appwrite tabanlı eğitim platformu.

## Ürün ilkeleri

- Kayıt sonrası **e-posta doğrulaması beklenmez**; kullanıcı doğrudan oturum açar.
- Yeni hesaplar öğrenci rolüyle oluşturulur.
- Öğrenciye ait veriler Appwrite TablesDB satır izinleri ve sunucu taraflı oturum denetimiyle korunur.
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
- Appwrite Auth (e-posta/şifre ve oturum yönetimi)
- Appwrite TablesDB (içerik, soru bankası, testler ve öğrenci kayıtları)
- Appwrite Storage (marka varlıkları)
- Appwrite satır izinleri ve kullanıcı oturumuyla erişim denetimi
- Vercel production deployment

Tarayıcıda yalnızca Appwrite endpoint ve proje kimliği kullanılır. `APPWRITE_API_KEY` sunucu tarafında tutulur; istemciye gönderilmez.

## Güncel içerik envanteri

Bu tablo, 19 Aralık 2026 tarihinde bağlı Appwrite `NETROTA` projesinden okunan mevcut kayıtları gösterir. Eski Supabase veritabanındaki önceki envanterin tamamının taşındığı anlamına gelmez.

| İçerik | Appwrite kaydı |
|---|---:|
| Ders | 1 |
| Yayımlanmış konu | 14 |
| Yayımlanmış yazar | 53 |
| Yayımlanmış eser | 59 |
| Edebî dönem | 9 |
| Edebî akım | 14 |
| Sözlük terimi | 30 |
| Benzersiz soru kaydı | 64 |
| Kaynağı doğrulanmış, yayımlanmış özgün soru | 50 |
| İnceleme bekleyen, yayımlanmamış soru taslağı | 14 |
| Yayımlanmış test/deneme | 6 |
| Test-soru atama kaydı | 100 |
| Yayımlanmış bilgi kartı | 19 |

Test-soru atama kaydı sayısı benzersiz soru sayısı değildir; aynı soru birden fazla testte kullanılabilir. GitHub'dan aktarılan 14 soru taslağı `published=false` ve `needs_review=true` durumundadır; kaynak/ikinci inceleme tamamlanmadan öğrencilere gösterilmez.

### Öğrenci ve yönetim verisi aktarım durumu

Appwrite projesinde şu an Auth kullanıcı sayısı 0. Profil, deneme geçmişi, cevap geçmişi, favoriler, kişisel notlar, konu ilerlemeleri, etkinlik günleri, çalışma grupları ve sohbet tablolarında da henüz kayıt yok. Bu nedenle eski Supabase kullanıcı hesapları ve kişisel çalışma geçmişi bu aktarımda geri yüklenmiş değildir.

Appwrite Storage içindeki `netrota-brand-assets` bucket'ında `netrota-mark.svg` adlı tek marka dosyası bulunur. Web uygulaması Vercel'de çalışır; Appwrite projesinde ayrıca Appwrite Sites veya Functions dağıtımı bulunmaz.

Eski Supabase proje referansı bağlı Supabase hesabında listelenemediği için eski kullanıcı/veritabanı kayıtları doğrulanıp içeri alınamamıştır. GitHub'daki içerik ve migration dosyaları korunur; ancak bunlar eski Supabase'in tüm canlı kayıtlarının yerine geçmez.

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
NEXT_PUBLIC_APPWRITE_ENDPOINT=https://fra.cloud.appwrite.io/v1
NEXT_PUBLIC_APPWRITE_PROJECT_ID=6b26554600320944d90a
APPWRITE_API_KEY=<server-only-scoped-key>
NEXT_PUBLIC_SITE_URL=http://localhost:3000
```

`APPWRITE_API_KEY` yalnızca Vercel sunucu ortamında tutulur. Admin/üye yönetimi, çalışma grubu davet bağlantıları ve ziyaret analitiği için gereklidir. Bu anahtarı Git'e, tarayıcıya veya `NEXT_PUBLIC_*` değişkenlerine koyma.

## Veritabanı

Ana içerik tabloları: `subjects`, `topics`, `questions`, `tests`, `test_questions`, `authors`, `works`, `glossary`, `literary_periods`, `literary_movements`, `flashcards`.

Öğrenci ve topluluk tabloları: `profiles`, `student_notes`, `favorites`, `quiz_attempts`, `attempt_answers`, `topic_progress`, `activity_days`, `game_scores`, `global_chat_messages`, `study_groups`, `study_group_members`, `study_group_messages`, `site_visits`.

Veritabanı kimliği: `netrota-main`. Marka dosyaları `netrota-brand-assets` bucket'ında tutulur. Öğrenci kayıtlarında Appwrite row-level permissions etkin olmalı; kişisel kayıtlar yalnızca ilgili Appwrite kullanıcısına açılmalıdır.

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
