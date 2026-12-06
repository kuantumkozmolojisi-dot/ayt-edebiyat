# Tarih Konu Soru Standardı

Bu standart Tarih modülündeki konuya özel alıştırma paketleri içindir. Edebiyat soru bankası ve deneme altyapısından bağımsızdır.

## Soru tasarımı
- Alıştırma paketi hazırlanan her yayımlanmış konu için 10 özgün ve beş seçenekli soru hedeflenir.
- Tam olarak bir seçenek doğru olmalı; çeldiriciler tarihsel açıdan makul fakat kaynakla çelişen seçenekler olmalıdır.
- Soru kökü açık, tek anlamlı, yaş düzeyine uygun ve gereksiz ayrıntıdan arındırılmış olmalıdır.
- Aynı bilgi farklı sözcüklerle tekrarlanarak soru sayısı yapay biçimde artırılmaz.
- Kronoloji, neden-sonuç, değişim-süreklilik, karşılaştırma ve bağlam okuma becerileri de ölçülür.
- Gerçek MEB/ÖSYM veya yayıncı soruları kopyalanmaz. Özgün ifade ve ölçme kurgusu kullanılır.

## Kaynak ve inceleme
- Bir sorunun doğru cevabını belirleyen bilgi, ilgili konu kaydının kaynaklarıyla doğrudan desteklenmelidir.
- Öncelik MEB/OGM materyalleri, TDV İslâm Ansiklopedisi ve akademik yayınlardadır.
- Kaynaklar yalnızca konu başlığına benzediği için eklenmez; sorunun gerektirdiği bilgiyi doğrulamalıdır.
- Tarih, kişi, devlet ve kavram adları kontrol edilir. Belirsiz kronoloji varsa ihtiyatlı ifade kullanılır.

## Cevap açıklaması
- Her soruda doğru seçeneği gerekçelendiren kısa bir açıklama bulunur.
- Açıklama doğru seçeneğin neden doğru olduğunu net biçimde ortaya koymalıdır.
- Yanlış seçeneklerden biri de tarihsel açıdan savunulabilir görünüyorsa soru yeniden yazılır.

## Veri ve yayın sınırı
- Soru paketleri `src/lib/history-question-bank.ts` dosyasında konu slug'ı ile eşleşir.
- Tarih soruları Edebiyat'ın `questions`, `quizzes`, `quiz_questions`, `attempts` veya `answers` tablolarına yazılmaz.
- İlk sürümde cevap ve puan tarayıcı belleğinde tutulur; öğrenci hesabının test geçmişine yazılmaz.
- Kalıcı geçmiş ve istatistik eklenecekse ayrı History şeması, RLS politikaları, migration ve güvenlik testleri gerekir.
- İçerik yalnızca konu `published=true`, `source_verified=true`, `needs_review=false` olduğunda gösterilir.
