# Tarih İçerik Standardı

Bu belge, YKS platformunun Tarih alanında dönem, konu, kavram, kronoloji ve harita içeriği hazırlama/yayımlama standardıdır. Soru bankası veya test standardının yerine geçmez.

## 1. Kapsam

İlk Tarih sürümü şu içerik türlerini destekler:

- Dönemler ve üniteler (`history_periods`)
- Konu anlatımları ve alt konular (`history_topics`)
- Kavram ve terimler (`history_concepts`)
- Tarihî olaylar ve kronoloji (`history_events`)
- Tarih haritaları (`history_maps`)

İlk aşamada Tarih için soru, test, deneme veya cevap anahtarı eklenmez. Mevcut Edebiyat soru bankası ve test motoru ayrı kalır.

## 2. Konu içeriği yapısı

Her konu kaydında mümkün olduğunca şu alanlar kullanılır:

- Başlık ve benzersiz URL slug'ı
- Dönem/ünite ve gerekiyorsa üst konu bağlantısı
- Kısa özet
- Ayrıntılı anlatım ( `##` bölüm başlıkları ve `-` maddeleri kullanılabilir)
- TYT temel düzey ve AYT derinleştirme bölümleri; her konu için sınav düzeyi ayrı ayrı belirtilir
- Sınavda dikkat edilmesi gereken notlar
- Kaynaklar dizisi: her kaynakta `title`, `url` ve uygun olduğunda `kind`
- Kaynak doğrulama, inceleme ve yayın durumu

Konu anlatımları yalnızca ezber listesi olmamalı; tarihsel arka planı, neden-sonuç ilişkilerini, değişim ve sürekliliği, aktörleri, kurumları ve dönemler arası bağları açıklamalıdır.

## 3. İçerik türlerine özel kurallar

- **Dönem:** Kapsamı açıkça tanımlanmalı; tarih aralığı kesin değilse zorla kesin tarih verilmemeli.
- **Kavram:** Kısa ve doğru tanımın yanında tarihsel bağlamı da açıklanmalı. Yakın anlamlı veya farklı dönemlerde değişen kullanımlar belirtilmeli.
- **Kronoloji:** Olayların sırası kaynaklarla kontrol edilmeli. MÖ yılları `event_year` alanında negatif, MS yılları pozitif tutulur; sıfır kullanılmaz. Kesin olmayan tarihler `date_label` alanında ihtiyatlı biçimde yazılır.
- **Harita:** Görselin dönemi, gösterdiği sınırlar ve lejantı açıklanmalı. Görselin kaynağı/kullanım hakkı kontrol edilmeli; alternatif metin (`image_alt`) zorunludur.

## 4. Kaynak hiyerarşisi ve doğrulama

Öncelik sırası:

1. MEB ve OGM Materyal gibi resmî eğitim kaynakları
2. TDV İslâm Ansiklopedisi
3. Üniversitelerin akademik yayınları ve hakemli çalışmalar
4. Güvenilir birincil kaynaklar ve eleştirel neşirler

Kaynak bağlantısı yalnızca konuya genel olarak benzememeli; içerikteki tarih, isim, neden-sonuç veya kavram iddiasını gerçekten desteklemelidir. Kaynakların tarihi, yazarı ve kurumsal niteliği kontrol edilmelidir. Güvenilir kaynaklar arasında uyuşmazlık varsa karşılaştırma yapılmalı ve belirsizlik açıkça belirtilmelidir.

Başka sitelerin ders metinleri, haritaları veya ücretli içerikleri kopyalanmaz. Kaynaklardan yararlanmak, onların metnini veya görselini kullanma izni vermez.

## 5. Yayın kapısı

İçerik başlangıçta taslaktır: `published=false`, `source_verified=false`, `needs_review=true`.

Yayın için:

- Kaynak bağlantıları açılmalı ve ilgili iddiayı desteklemeli.
- Tarihler, kişi/devlet adları ve kavramlar kontrol edilmeli.
- Gerekli olduğunda ikinci editoryal inceleme yapılmalı.
- Kaynaklar kayda eklenmeli.
- `source_verified=true` ve `needs_review=false` olmadan içerik yayımlanmamalı.

Veritabanı da `published=true` olduğunda bu koşulları kontrol eder. Yayımlanmamış veya inceleme bekleyen kayıtlar ziyaretçilere gösterilmez.

## 6. Ücretsiz erişim

Tarih modülünün temel konu, kavram, kronoloji ve harita içeriği ücretsiz erişim hedefiyle tasarlanır. İlk şemada Premium kilidi veya ödeme alanı bulunmaz. İleride farklı bir karar alınırsa ürün sahibi onayı gerekir.

## 7. Edebiyat ve test sistemiyle sınır

- Tarih kayıtları `history_*` tablolarında tutulur; mevcut Edebiyat `topics`, `periods`, `questions`, `quizzes`, `quiz_questions`, `attempts` ve `answers` tabloları değiştirilmez.
- Mevcut `/testler` ve `/testler/[slug]` rotaları ile `QuizEngine` tam ekran, süre, gezinme, cevaplama ve sonuç davranışı korunur.
- Tarih için bu aşamada soru veya test üretilmez.
- Edebiyat'ın `QUESTION_BANK_STANDARD.md` standardı ve mevcut öğrenci verileri aynen korunur.


## 8. TYT–AYT sunum ilkesi

- TYT bölümü temel kavram, kronoloji, doğrudan bilgi ve ana neden-sonuç ilişkilerini açıklar.
- AYT bölümü aynı konuyu daha derin tarihsel bağlam, kurum karşılaştırması, çok nedenli açıklama, değişim-süreklilik ve kanıt yorumlama üzerinden genişletir.
- TYT/AYT etiketleri anlatımın pedagojik derinliğini gösterir; tek başına ÖSYM'nin ilgili yıl için yayımladığı kesin konu listesi anlamına gelmez.
- 2027-YKS gibi gelecek sınav yıllarının resmî kapsamı yayımlanmadan, bir başlık kesin olarak “sınavda çıkar/çıkmaz” diye işaretlenmez. MEB öğretim programı, OGM materyalleri ve ilgili yılın resmî ÖSYM/MEB duyuruları ayrı ayrı kontrol edilir.
- Aynı temel bilgi iki kez kopyalanmaz; TYT anlatımı temel kurulur, AYT anlatımı yeni bağlam ve analiz ekleyerek derinleştirir.
