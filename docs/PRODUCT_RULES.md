# YKS Edebiyat ve Tarih Platformu — Ürün Kuralları ve Teknik Rehber

Bu belge, projeye katkı veren herkesin uyması gereken ürün ve güvenlik sözleşmesidir. Bu kurallar değiştirilecekse önce ürün sahibi açıkça onaylamalı; kod, veritabanı ve arayüz birlikte güncellenmelidir.

Son doğrulama: 24 Kasım 2026. Sayısal içerik envanteri zamanla değişebilir.

## 1. Ürünün amacı

Platform, YKS'ye hazırlanan öğrenciler için Türk Dili ve Edebiyatı ile Tarih alanlarında öğrenme içeriği sunar. Edebiyat modülü mevcut konu arşivi, soru bankası, süreli testler ve kişisel çalışma araçlarıyla çalışmayı sürdürür; Tarih modülü ayrı içerik tabloları ve rotalarıyla konu anlatımı, kaynaklı konu alıştırmaları, kavram, kronoloji ve harita arşivini sunar. Temel öncelik: doğru bilgi, anlaşılır öğretim, güvenilir içerik, hızlı ve mobil uyumlu kullanım.

## 2. Kesinlikle ihlal edilmeyecek ürün kuralları

1. **E-posta doğrulaması istenmeyecek.** Kullanıcı kayıt olduktan sonra gelen kutusuna bağlantı gönderilmesi, OTP kodu girmesi veya e-posta onayı beklemesi zorunlu olmayacak.
2. **Kayıt sonrası doğrudan oturum açılacak.** Kayıt başarılıysa kullanıcı doğrulama beklemeden uygulamaya alınacak. Mevcut kayıt akışı Supabase Admin API ile email_confirm: true oluşturur ve oturumu hemen başlatır.
3. **Kayıt için gerekli bilgiler ad-soyad, e-posta ve şifredir.** E-posta adresi kimlik/oturum hesabı için kullanılır; doğrulama adımı değildir. Mevcut sınırlar: ad 2–40 karakter, şifre 8–72 karakter.
4. **Yeni hesap varsayılan olarak öğrenci rolündedir.** Kullanıcı formu veya istemci isteği kendi rolünü admin yapamaz. Admin yetkisi yalnızca güvenilir sunucu/veritabanı yönetimiyle verilir.
5. **E-posta doğrulaması eklemek, kayıt akışını magic link'e çevirmek veya kayıt sonrası kullanıcıyı bekletmek yasaktır.** Böyle bir değişiklik yapılmadan önce ürün sahibinin açık izni gerekir.
6. **Öğrenci verileri gizlidir.** Deneme geçmişi, cevaplar, konu ilerlemesi, notlar, favoriler ve etkinlik kayıtları yalnızca ilgili kullanıcı tarafından görülebilir/değiştirilebilir; RLS politikaları korunur.
7. **Service-role anahtarı tarayıcıya gönderilmez.** Gizli anahtarlar yalnızca sunucu/Edge Function ortamında tutulur. NEXT_PUBLIC_ değişkenlerine gizli anahtar konmaz.
8. **Admin kontrolleri sunucu tarafında yapılır.** İstemcide butonu gizlemek güvenlik değildir. Server Action/API, rolü tekrar doğrulamalıdır.
9. **Mevcut öğrenci verisi ve çalışan rotalar korunur.** Veritabanı değişiklikleri geriye uyumlu migration ile yapılır; mevcut test, deneme, geçmiş ve kullanıcı kayıtları silinmez.
10. **Kalitesiz içerik sırf sayıyı artırmak için yayımlanmaz.** Kaynağı belirsiz, birden fazla doğru cevabı olan veya açıklaması hatalı soru yayına alınmaz. Admin panelinde yeni sorular varsayılan olarak taslak (published=false) ve inceleme bekliyor (needs_review=true) kaydedilir; yalnızca kaynak doğrulanıp inceleme tamamlanınca yayımlanabilir.
11. **Önce mobil deneyim.** Android telefon ekranlarında okunabilirlik, dokunma alanları, yatay taşma ve güvenli alan boşlukları kontrol edilir.
12. **Gerçek dışı istatistik gösterilmez.** Ziyaret, kullanıcı, soru ve çözüm sayıları veritabanı/analitik kaynağından alınır; tahminler gerçek veri gibi sunulmaz.

## 3. Kayıt ve oturum açma akışı

- Kayıt ekranı: /kayit (App Router dosyası: src/app/(auth)/kayit/page.tsx).
- Kayıt Edge Function: supabase/functions/register-student/index.ts.
- Fonksiyon girdi doğrulaması, origin kontrolü ve hız sınırı uygular.
- Kullanıcı Supabase Auth içinde e-posta onaylı olarak oluşturulur; bu, e-posta gönderildiği anlamına gelmez. Amaç onay bekleme adımını kaldırmaktır.
- Oturum oluşturulduktan sonra güvenli next adresine veya /panel rotasına yönlendirilir.
- Giriş yapılmamış kullanıcılar kişisel panel/kişisel veri sayfalarından girişe yönlendirilir.
- Test motoru misafirlerin test çözmesine ve sonuç görmesine izin verir; giriş yapan kullanıcının denemesi geçmişe kaydedilir.

## 4. Ürünün ana modülleri

- **İçerik arşivi:** dönemler, konular, yazarlar, eserler, edebî akımlar ve sözlük.
- **Konu çalışması:** konu özetleri, detaylar, sınav notları ve ilişkili içerikler.
- **Arama:** Ctrl/⌘ + K ile açılan birleşik arama; yayımlanmış konu, yazar, eser, dönem, akım, kavram ve testleri tarar.
- **Edebiyat soru bankası:** beceri türü, zorluk, kazanım, konu/dönem ve kaynak bilgisi olan beş seçenekli sorular.
- **Tarih konu alıştırmaları:** Alıştırma paketi bulunan konular için kaynakları belirtilmiş özgün, beş seçenekli sorular; Edebiyat test bankasından ayrı tutulur.
- **Test motoru:** tek soru odaklı ekran, A–E cevapları, ileri/geri gezinme, soru listesi, süre, otomatik bitiş ve sonuç/çözüm ekranı. Dört yanlış bir doğruyu götürür; net = doğru − yanlış/4.
- **Öğrenci paneli:** son çalışmalar, net/doğruluk, konu ilerlemesi, haftalık etkinlik, zayıf konular ve çalışma serisi.
- **Kişisel araçlar:** yanlışlar defteri, yanlış tekrar turu, flash kartlar, notlar, favoriler ve çevrimdışı materyaller.
- **Topluluk:** sohbet, sıralama ve canlı düello/oyun alanları.
- **Yönetim:** rol kontrollü admin paneli, içerik ve üye yönetimi.

## 5. Teknik mimari

- Next.js App Router + TypeScript.
- Tailwind CSS ve shadcn/ui tabanlı bileşenler.
- Supabase Auth, PostgreSQL, Row Level Security ve Edge Functions.
- Vercel üzerinde üretim dağıtımı.
- Genel yayımlanmış içerikler anon/publishable anahtarla, RLS üzerinden okunur.
- Kişisel veriler sunucu tarafında oturum sahibi kullanıcı kimliğiyle filtrelenir; RLS ikinci güvenlik katmanıdır.
- Kullanıcıya ait yazma işlemleri server action/RPC ve RLS kurallarına tabidir.
- Genel içerik sorguları kısa süreli cache kullanabilir. Yeni içerik eklenince ilgili cache invalidation/revalidation düşünülmelidir.

## 6. Güvenlik ve veri koruma

- RLS'yi kapatma veya kullanıcıya ait tablolarda herkese açık okuma/yazma politikası açma.
- Kullanıcı kimliğini formdan veya URL'den güvenilir kabul etme; oturumdan al.
- Admin rolünü istemci girdisinden alma.
- Service-role anahtarını, parola veya token'ı loglama.
- Kayıt hız sınırı ve origin kontrolünü kaldırma.
- SQL migration'larında geniş kapsamlı DELETE/TRUNCATE veya kullanıcı verisi sıfırlama yapma.
- Auth güvenlik ayarları değiştirilecekse önce etkisi açıklanmalı. E-posta doğrulamasını kapalı tutma kuralı, güvenli parola ve hız sınırı gibi diğer korumaları kaldırma izni değildir.

## 7. Geliştirme ve yayın süreci

1. Önce mevcut kodu, veritabanı şemasını ve ilgili kullanıcı akışını incele.
2. Üretim branch'ine doğrudan riskli değişiklik yapma; ayrı branch/commit kullan.
3. Şema değişikliklerini Supabase migration dosyasıyla sürümle.
4. Var olan kayıtları koruyan, tekrar çalıştırılabilir ve mümkün olduğunca geriye uyumlu migration yaz.
5. TypeScript/lint/build kontrollerini çalıştır.
6. Önizleme dağıtımında kritik rotaları kontrol et.
7. Giriş gerektiren ekranları oturumsuz kontrolün ötesinde, gerçek kullanıcı oturumuyla da test et; erişimin yoksa bunu açıkça belirt.
8. Üretim dağıtımının READY olduğunu ve doğru production alias'ının bağlı olduğunu doğrula.
9. Sonuçta commit, deployment ve doğrulanan kontrolleri raporla; test edilmemiş şeyi test edilmiş gibi söyleme.

## 8. İçerik ve telif yaklaşımı

- MEB/OGM, TDV İslâm Ansiklopedisi ve güvenilir akademik kaynaklar bilgi kontrolü için kullanılabilir.
- Kaynak kullanmak, kaynak metni veya hazır soruyu kopyalama izni vermez.
- Sorular özgün ifade ve özgün ölçme kurgusuyla yazılır; ÖSYM'nin soru mantığı/ölçme yaklaşımı örnek alınabilir, gerçek ÖSYM sorusuymuş gibi sunulamaz.
- Kaynak, sorunun dayandığı bilgiyi doğrulamalı; yalnızca konuya genel olarak benzeyen bir URL eklenmemelidir.
- Emin olunmayan bilgi yayımlanmaz; incelemeye alınır.


## 9. Tarih modülü ve geriye uyumluluk

1. Tarih içerikleri ayrı `history_*` tablolarında tutulur. Edebiyat'ın mevcut `topics`, `periods`, `questions`, `quizzes`, `quiz_questions`, `attempts` ve `answers` tabloları Tarih altyapısı için yeniden yorumlanmaz veya toplu biçimde değiştirilmez.
2. Tarih'in kapsamı konu anlatımları, dönemler, konuya özel kaynaklı alıştırmalar, kavramlar, kronoloji ve harita arşividir. Tarih soru paketleri ayrı `src/lib/history-question-bank.ts` kaynağında tutulur; Edebiyat'ın soru, test ve deneme tablolarına bağlanmaz.
3. Mevcut `/testler`, `/testler/[slug]` rotaları ve `src/components/quiz-engine.tsx` içindeki tam ekran, süre, gezinme, cevaplama, otomatik bitiş ve sonuç davranışı korunur. Tarih konu alıştırmaları bu motoru değiştirmez; ilk sürümde kullanıcı deneme geçmişine yazılmaz.
4. Tarih'te yayımlanan her konu/kavram/olay/harita kaynak doğrulaması ve editoryal inceleme kapısından geçmelidir. Taslak içerik varsayılan olarak `published=false`, `source_verified=false`, `needs_review=true` durumundadır.
5. Temel Tarih öğrenme içerikleri ücretsiz erişim için tasarlanır; ilk veritabanı şemasında Premium kilidi veya ödeme koşulu bulunmaz.
6. Tarih veritabanı tablolarında RLS açık kalır. Ziyaretçiler yalnızca yayımlanmış, kaynağı doğrulanmış ve inceleme bayrağı kapatılmış içeriği okuyabilir; yönetim işlemleri yalnızca `profiles.role = 'admin'` olan hesaplara açıktır.
7. Tarih istatistikleri yalnızca gerçek veritabanı kayıtlarından hesaplanır. İçerik henüz eklenmediyse sıfır gösterilir; örnek içerik veya tahmini sayı gerçekmiş gibi sunulmaz.
