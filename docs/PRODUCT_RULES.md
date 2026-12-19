# AYT Edebiyat — Ürün Kuralları ve Teknik Rehber

Bu belge, projeye katkı veren herkesin uyması gereken ürün ve güvenlik sözleşmesidir. Bu kurallar değiştirilecekse önce ürün sahibi açıkça onaylamalı; kod, veritabanı ve arayüz birlikte güncellenmelidir.

Son doğrulama: 24 Kasım 2026. Sayısal içerik envanteri zamanla değişebilir.

## 1. Ürünün amacı

AYT Edebiyat; YKS'ye hazırlanan öğrenciler için Türk Dili ve Edebiyatı konu arşivi, soru bankası, süreli testler ve kişisel çalışma araçları sunan bir eğitim platformudur. Temel öncelik: doğru bilgi, anlaşılır öğretim, güvenilir soru, hızlı ve mobil uyumlu kullanım.

## 2. Kesinlikle ihlal edilmeyecek ürün kuralları

1. **E-posta doğrulaması istenmeyecek.** Kullanıcı kayıt olduktan sonra gelen kutusuna bağlantı gönderilmesi, OTP kodu girmesi veya e-posta onayı beklemesi zorunlu olmayacak.
2. **Kayıt sonrası doğrudan oturum açılacak.** Kayıt başarılıysa Appwrite Auth ile kullanıcı oluşturulur ve e-posta/şifre oturumu hemen başlatılır; kullanıcı doğrulama beklemeden uygulamaya alınır.
3. **Kayıt için gerekli bilgiler ad-soyad, e-posta ve şifredir.** E-posta adresi kimlik/oturum hesabı için kullanılır; doğrulama adımı değildir. Mevcut sınırlar: ad 2–40 karakter, şifre 8–72 karakter.
4. **Yeni hesap varsayılan olarak öğrenci rolündedir.** Kullanıcı formu veya istemci isteği kendi rolünü admin yapamaz. Admin yetkisi yalnızca güvenilir sunucu/veritabanı yönetimiyle verilir.
5. **E-posta doğrulaması eklemek, kayıt akışını magic link'e çevirmek veya kayıt sonrası kullanıcıyı bekletmek yasaktır.** Böyle bir değişiklik yapılmadan önce ürün sahibinin açık izni gerekir.
6. **Öğrenci verileri gizlidir.** Deneme geçmişi, cevaplar, konu ilerlemesi, notlar, favoriler ve etkinlik kayıtları Appwrite row-level permissions ile yalnızca ilgili kullanıcıya açılır; sunucu işlemleri oturumdaki kullanıcı kimliğini doğrular.
7. **Appwrite API anahtarı tarayıcıya gönderilmez.** Gizli anahtar yalnızca Vercel sunucu ortamında APPWRITE_API_KEY olarak tutulur. NEXT_PUBLIC_ değişkenlerine gizli anahtar konmaz.
8. **Admin kontrolleri sunucu tarafında yapılır.** İstemcide butonu gizlemek güvenlik değildir. Server Action/API, rolü tekrar doğrulamalıdır.
9. **Mevcut öğrenci verisi ve çalışan rotalar korunur.** Veritabanı değişiklikleri geriye uyumlu migration ile yapılır; mevcut test, deneme, geçmiş ve kullanıcı kayıtları silinmez.
10. **Kalitesiz içerik sırf sayıyı artırmak için yayımlanmaz.** Kaynağı belirsiz, birden fazla doğru cevabı olan veya açıklaması hatalı soru yayına alınmaz. Admin panelinde yeni sorular varsayılan olarak taslak (published=false) ve inceleme bekliyor (needs_review=true) kaydedilir; yalnızca kaynak doğrulanıp inceleme tamamlanınca yayımlanabilir.
11. **Önce mobil deneyim.** Android telefon ekranlarında okunabilirlik, dokunma alanları, yatay taşma ve güvenli alan boşlukları kontrol edilir.
12. **Gerçek dışı istatistik gösterilmez.** Ziyaret, kullanıcı, soru ve çözüm sayıları veritabanı/analitik kaynağından alınır; tahminler gerçek veri gibi sunulmaz.

## 3. Kayıt ve oturum açma akışı

- Kayıt ekranı: `/kayit` (App Router dosyası: `src/app/(auth)/kayit/page.tsx`).
- Kimlik doğrulama sağlayıcısı Appwrite Auth'tur. Kayıt, Appwrite Account API ile kullanıcı oluşturur ve ardından e-posta/şifre oturumu başlatır.
- Kullanıcıdan e-posta doğrulaması beklenmez; kullanıcı doğrulama bağlantısı veya OTP girmeden uygulamaya alınır.
- Yeni kullanıcı için `profiles` tablosunda aynı Appwrite user ID ile profil kaydı oluşturulur. Varsayılan rol `student` değeridir.
- Yönetici rolü yalnızca güvenilir sunucu işlemiyle atanır; istemci girdisi rol belirleyemez.
- Oturum sırrı `a_session_<PROJECT_ID>` adlı HttpOnly cookie'de tutulur. Sunucu bileşenleri ve Server Actions oturum sırrını kullanarak kullanıcıyı Appwrite üzerinden doğrular.
- Giriş yapılmamış kullanıcılar kişisel panel/kişisel veri sayfalarından girişe yönlendirilir.
- Test motoru misafirlerin test çözmesine ve sonuç görmesine izin verir; giriş yapan kullanıcının denemesi geçmişe kaydedilir.

## 4. Ürünün ana modülleri

- **İçerik arşivi:** dönemler, konular, yazarlar, eserler, edebî akımlar ve sözlük.
- **Konu çalışması:** konu özetleri, detaylar, sınav notları ve ilişkili içerikler.
- **Arama:** Ctrl/⌘ + K ile açılan birleşik arama; yayımlanmış konu, yazar, eser, dönem, akım, kavram ve testleri tarar.
- **Soru bankası:** beceri türü, zorluk, kazanım, konu/dönem ve kaynak bilgisi olan beş seçenekli sorular.
- **Test motoru:** tek soru odaklı ekran, A–E cevapları, ileri/geri gezinme, soru listesi, süre, otomatik bitiş ve sonuç/çözüm ekranı. Dört yanlış bir doğruyu götürür; net = doğru − yanlış/4.
- **Öğrenci paneli:** son çalışmalar, net/doğruluk, konu ilerlemesi, haftalık etkinlik, zayıf konular ve çalışma serisi.
- **Kişisel araçlar:** yanlışlar defteri, yanlış tekrar turu, flash kartlar, notlar, favoriler ve çevrimdışı materyaller.
- **Topluluk:** sohbet, sıralama ve canlı düello/oyun alanları.
- **Yönetim:** rol kontrollü admin paneli, içerik ve üye yönetimi.

## 5. Teknik mimari

- Next.js App Router + TypeScript.
- Tailwind CSS ve shadcn/ui tabanlı bileşenler.
- Appwrite Auth, TablesDB ve Storage.
- Appwrite veritabanı kimliği: `netrota-main`; marka bucket'ı: `netrota-brand-assets`.
- Vercel üzerinde üretim dağıtımı. Appwrite, kimlik doğrulama ve veri katmanıdır; Next.js web uygulamasının barındırma platformu Vercel'dir.
- Genel yayımlanmış içerikler Appwrite tablolarındaki `read(any)` izinleri üzerinden okunur.
- Kişisel veriler Appwrite oturumuyla çalışan server actions üzerinden ve kullanıcıya ait row permissions ile okunur/yazılır.
- Yönetici ve çapraz-kullanıcı işlemleri yalnızca Vercel sunucusunda bulunan `APPWRITE_API_KEY` ile yapılır. API anahtarı tarayıcıya gönderilmez.
- Genel içerik sorguları kısa süreli cache kullanabilir. Yeni içerik eklenince ilgili cache invalidation/revalidation düşünülmelidir.

## 6. Güvenlik ve veri koruma

- Kullanıcıya ait Appwrite tablolarında row security'yi kapatma veya herkese açık okuma/yazma izinleri açma.
- Kullanıcı kimliğini formdan veya URL'den güvenilir kabul etme; oturumdan al.
- Admin rolünü istemci girdisinden alma.
- APPWRITE_API_KEY değerini, parola veya oturum token'ını loglama.
- Kayıt hız sınırı ve origin kontrolünü kaldırma.
- Appwrite tablo/kolon değişikliklerinde mevcut kayıtları silme veya kullanıcı verisini sıfırlama.
- Auth güvenlik ayarları değiştirilecekse önce etkisi açıklanmalı. E-posta doğrulamasını kapalı tutma kuralı, güvenli parola ve hız sınırı gibi diğer korumaları kaldırma izni değildir.

## 7. Geliştirme ve yayın süreci

1. Önce mevcut kodu, Appwrite tablo şemasını ve ilgili kullanıcı akışını incele.
2. Üretim branch'ine doğrudan riskli değişiklik yapma; ayrı branch/commit kullan.
3. Şema değişikliklerini Appwrite TablesDB üzerinden kontrollü ve geriye uyumlu uygula; değişiklikleri Git'te belgeleyen migration/seed dosyası tut.
4. Var olan kayıtları koru; öğrenci verisini silme veya sıfırlama.
5. TypeScript/lint/build ve içerik doğrulayıcılarını çalıştır.
6. Önizleme/üretim dağıtımında kritik rotaları ve Appwrite bağlantısını kontrol et.
7. Giriş gerektiren ekranları gerçek kullanıcı oturumuyla da test et; erişimin yoksa bunu açıkça belirt.
8. Vercel dağıtımının READY olduğunu ve doğru production alias'ının bağlı olduğunu doğrula.
9. Sonuçta commit, deployment ve doğrulanan kontrolleri raporla; test edilmemiş şeyi test edilmiş gibi söyleme.

## 8. İçerik ve telif yaklaşımı

- MEB/OGM, TDV İslâm Ansiklopedisi ve güvenilir akademik kaynaklar bilgi kontrolü için kullanılabilir.
- Kaynak kullanmak, kaynak metni veya hazır soruyu kopyalama izni vermez.
- Sorular özgün ifade ve özgün ölçme kurgusuyla yazılır; ÖSYM'nin soru mantığı/ölçme yaklaşımı örnek alınabilir, gerçek ÖSYM sorusuymuş gibi sunulamaz.
- Kaynak, sorunun dayandığı bilgiyi doğrulamalı; yalnızca konuya genel olarak benzeyen bir URL eklenmemelidir.
- Emin olunmayan bilgi yayımlanmaz; incelemeye alınır.
