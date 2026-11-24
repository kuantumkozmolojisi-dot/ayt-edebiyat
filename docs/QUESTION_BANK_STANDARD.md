# AYT Edebiyat — Soru Bankası Kalite Standardı

Bu standart yeni soru yazarken, mevcut soruyu düzeltirken, toplu veri yüklerken ve test oluştururken uygulanır.

## 1. Soru kaydının asgari alanları

Her soru mümkün olduğunca şu alanlarla saklanır:

- body: tek anlamlı, açık soru kökü.
- option_a–option_e: beş farklı, dil bilgisi açısından paralel seçenek.
- correct_option: yalnızca A/B/C/D/E.
- explanation: doğru cevabın temel gerekçesi.
- option_explanations: A–E seçeneklerinin her biri için neden doğru/yanlış açıklaması.
- difficulty: easy / medium / hard.
- question_type: aşağıdaki beceri sınıflarından biri.
- learning_objective: ölçülen somut kazanım.
- topic_id ve/veya period_id: uygun içerik bağlantısı.
- source_title ve source_url: doğrulanabilir kaynak.
- source_verified, reviewed_at, needs_review, published: kalite ve yayın durumu.

## 2. Beceri taksonomisi

| Kod | Anlamı | Ölçtüğü beceri |
|---|---|---|
| bilgi | Bilgi | Doğru edebiyat bilgisini tanıma |
| kavram | Kavram | Terim/tür/akım özelliklerini ayırt etme |
| yazar_eser | Yazar–eser | Yazar, eser, tür ve dönem ilişkisi |
| metin_yorumlama | Metin yorumlama | Verilen metinden anlam ve anlatım çıkarma |
| siir_cozumleme | Şiir çözümleme | İmge, söyleyici, ahenk, tema ve yapı |
| karsilastirma | Karşılaştırma | İki veya daha fazla anlayış/ürün arasında ayrım |
| cikarim | Çıkarım | Verilen ipuçlarından gerekçeli sonuca ulaşma |

Yeni bir beceri türü eklenirse veritabanı constraint'i, admin doğrulaması, test sonucu etiketi ve bu doküman birlikte güncellenir.

## 3. Zorluk standardı

- **Kolay:** Tek temel bilgiyi veya açık kavramı ölçer; gereksiz tuzak içermez.
- **Orta:** Birkaç bilgiyi ilişkilendirme, bağlamdan çıkarım veya yakın seçenekleri ayırma gerektirir.
- **Zor:** Birden fazla ipucunu birlikte değerlendirme, metin/şiir çözümleme veya dönemler arası ince ayrım gerektirir. Zor soru, belirsiz ya da hileli soru demek değildir.

50 soruluk karma paket için başlangıç hedefi yaklaşık %20 kolay, %60 orta, %20 zor olabilir. Bu katı zorunluluk değil, denge kontrolüdür.

## 4. Özgünlük ve ÖSYM tarzı

- Soru kökü ve seçenekler sıfırdan yazılır.
- ÖSYM'nin ölçme yaklaşımı (bağlam, çıkarım, karşılaştırma, metin çözümleme) örnek alınabilir.
- Gerçek sınav sorusu, yayınevi sorusu veya internet sorusu kopyalanmaz; yalnızca isim/kelime değiştirerek özgün sayılmaz.
- Kısa özgün metin ve şiir parçaları kullanılabilir. Başkasına ait uzun metinler/şiirler telif kontrolü olmadan alınmaz.
- Sadece ezber bilgiye dayalı art arda sorularla paket doldurulmaz.
- Soru kökü gereksiz uzunluk, muğlak olumsuzluk veya birden fazla yoruma açık ifade taşımaz.

## 5. Seçenek ve cevap anahtarı kontrolleri

Her soru için:
1. Beş seçenek dolu ve birbirinden farklı olmalı.
2. Yalnızca bir seçenek tartışmasız doğru olmalı.
3. Doğru seçenek harfi, seçeneğin metni ve çözüm açıklaması birbiriyle uyuşmalı.
4. A–E açıklamalarının beşi de bulunmalı; doğru seçeneğin açıklaması neden doğru olduğunu, diğerleri neden yanlış olduğunu söylemeli.
5. Çeldiriciler aynı konu alanında makul olmalı; bariz saçma seçeneklerle cevap belli edilmemeli.
6. “Yukarıdakilerin hepsi/hiçbiri” gibi seçenekler varsayılan olarak kullanılmamalı.
7. Dil, yazım, eser adı, sanatçı adı, dönem ve terim yazımları kontrol edilmeli.

## 6. Kaynak doğrulama

- Kaynak URL'si açılabilir ve sorudaki iddiayı destekler olmalı.
- Öncelik: MEB/OGM materyalleri, TDV İslâm Ansiklopedisi, güvenilir üniversite/akademik yayınlar ve birincil metinler.
- Kaynak yalnızca genel konuya değil, sorunun doğru cevabını belirleyen bilgiye dayanak olmalı.
- Birincil metin sorunun yorumunu tek başına kanıtlamıyorsa, güvenilir açıklayıcı kaynakla desteklenmeli.
- Kaynak doğrulaması yapılmadıysa source_verified=false kalmalı; doğruymuş gibi işaretlenmemeli.

## 7. Yayın kapısı

Bir soru ancak şu kontroller tamamlandığında yayımlanır:
- Cevap anahtarı ve seçenek metni doğrulandı.
- Tek doğru cevap olduğu kontrol edildi.
- Beş seçenek açıklaması mevcut ve tutarlı.
- Kazanım, beceri türü ve zorluk atanmış.
- Kaynak, iddiayı destekliyor.
- Dil ve telif kontrolü yapıldı.
- Gerekliyse ikinci editoryal inceleme tamamlandı.

Şüpheli veya eksik sorular needs_review=true ve published=false durumunda kalmalıdır. Yayın sayısını yükseltmek için inceleme bayrağı kaldırılmaz.

## 8. Test oluşturma kuralları

- Konu testleri bir veya birkaç yakın kazanımı hedefler; adından beklenen kapsamla gerçek sorular örtüşür.
- Karma denemeler dönem ve beceri dağılımı bakımından dengeli olur.
- Bir soru birden fazla teste bağlanabilir. Bu durumda benzersiz soru sayısı ile testlere atanmış toplam soru sayısı farklı olabilir; raporlamada bu ayrım açıkça belirtilir.
- Süre, soru sayısı ve zorluk dikkate alınarak seçilir; 50 soruluk AYT edebiyat denemesinde 65 dakika mevcut başlangıç ayarıdır.
- Aynı testte aynı soru iki kez yer alamaz.
- Her deneme sonunda doğru, yanlış, boş, net ve seçenek bazlı açıklama gösterilir.
- Dört yanlış bir doğruyu götürür: net = doğru - yanlış / 4.

## 9. Otomatik/yarı otomatik kalite kontrol listesi

Toplu yükleme öncesi en az şu kontroller çalıştırılır:
- Soru sayısı beklenen sayı mı?
- UUID'ler ve test bağlantıları benzersiz mi?
- Beş seçenek boş veya tekrar mı?
- Doğru cevap A–E aralığında mı?
- Doğru seçenek açıklaması doğru harfe mi bağlı?
- A–E açıklamalarının tümü var mı?
- Beceri türü ve zorluk izin verilen değerlerde mi?
- Kazanım boş mu?
- Kaynak başlığı/URL'si eksik mi?
- Aynı veya çok benzer soru başka kayıtta var mı?
- Test bağlantısı olmayan yayımlanmış soru veya eksik test var mı?

Otomatik kontrol, akademik/editoryal incelemenin yerine geçmez.
