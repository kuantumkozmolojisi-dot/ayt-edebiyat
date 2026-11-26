-- Replayable History content release. No table definitions or student data are changed.
begin;
update public.history_periods set summary='Türk topluluklarının İslamiyet''i benimsemesi tek bir olayla açıklanamaz. Siyasi temaslar, ticaret, kültürel ilişkiler ve dinî çevrelerin etkisiyle farklı zamanlarda gelişen bu süreç, ilk Türk-İslam devletlerinin ortaya çıkışına zemin hazırlamıştır.', sources='[{"url":"https://mufredat.meb.gov.tr/Dosyalar/TTKB/Lise/9/Tarih/c2_tarih_9.pdf","kind":"Resmî öğretim materyali","title":"MEB — 9. Sınıf Tarih, Türklerin İslamiyet''i Kabulü ve İlk Türk İslam Devletleri"},{"url":"https://orgm.meb.gov.tr/meb_iys_dosyalar/2023_12/21151051_tarih1.pdf","kind":"Resmî eğitim materyali","title":"MEB Özel Eğitim ve Rehberlik Hizmetleri — Türk-İslam Tarihi"}]'::jsonb, source_verified=true, needs_review=false, published=true, updated_at=now() where slug='ilk-turk-islam-devletleri';
update public.history_periods set summary='İslamiyet''in doğuşu, Mekke döneminden Medine''de yeni bir toplumsal ve siyasi düzenin oluşmasına uzanan süreci ele alır. Hicret, Medine Sözleşmesi, savunma mücadeleleri ve diplomatik gelişmeler birbiriyle ilişkili biçimde incelenir.', sources='[{"url":"https://mufredat.meb.gov.tr/Dosyalar/TTKB/Lise/9/Tarih/c2_tarih_9.pdf","kind":"Resmî öğretim materyali ve kazanımlar","title":"MEB — 9. Sınıf Tarih, İslam Medeniyetinin Doğuşu ünitesi"},{"url":"https://ogmmateryal.eba.gov.tr/panel/upload/etkilesimli/kitap/defterim/9/tarih/tarih.pdf","kind":"Resmî ders materyali","title":"OGM Materyal — Defterim Tarih 9"}]'::jsonb, source_verified=true, needs_review=false, published=true, updated_at=now() where slug='islam-medeniyetinin-dogusu';
update public.history_topics set summary='İslamiyet''in doğuşu ve yayılışı, Mekke''de başlayan tebliğ sürecinin Hicret''le Medine''de yeni bir toplumsal ve siyasi yapıya dönüşmesini konu alır. İlk Müslümanların karşılaştığı baskılar, Medine''deki düzen, mücadeleler ve diplomatik gelişmeler neden-sonuç ilişkisiyle incelenir.', lesson_content='## TYT · Mekke''de toplumsal yapı ve ilk vahiy
İslamiyet''in ortaya çıktığı dönemde Mekke, Kâbe çevresindeki dinî konumu ve ticaret faaliyetleriyle önemli bir merkezdi. Toplumsal hayatta kabile bağları ve gelenekler belirleyiciydi. Hz. Muhammed''e ilk vahyin 610 yılında gelmesi, İslamiyet''in tebliğ sürecini başlattı.

İlk Müslümanların sayısı arttıkça Mekke''de özellikle yeni dinin mevcut inanç ve güç ilişkilerini değiştirmesinden kaygı duyan çevrelerin baskısı yoğunlaştı. 615-616 yıllarında bazı Müslümanların Habeşistan''a göç etmesi, bu baskılardan uzaklaşma arayışının sonucuydu.

## TYT · Hicret ve Medine''de yeni düzen
622 yılında Hz. Muhammed ve Müslümanlar Mekke''den Medine''ye hicret etti. Hicret, yalnızca bir yer değişikliği değil; Müslüman toplumun daha güvenli bir ortamda örgütlenmesini sağlayan tarihsel bir dönüm noktasıydı.

Medine''deki Müslümanlar, Yahudi toplulukları ve diğer gruplar arasında ortak şehir hayatının kurallarını belirleyen Medine Sözleşmesi yapıldı. Metin, farklı toplulukların sorumluluklarını ve şehrin savunulmasına ilişkin esasları düzenleyen erken dönem siyasi metinlerden biridir.

## TYT · Mücadeleler ve diplomatik gelişmeler
624 Bedir Savaşı, Müslümanların Mekkelilere karşı kazandığı ilk büyük askerî başarıdır. 625 Uhud Savaşı''nda Müslümanlar önemli kayıplar verdi. 627 Hendek Savaşı''nda Medine''nin savunulması için şehrin açıkta kalan bölümlerine hendek kazılması etkili oldu.

628 Hudeybiye Antlaşması geçici bir barış ortamı oluşturdu. 630 yılında Mekke''nin fethiyle Kâbe''nin bulunduğu şehir Müslümanların denetimine geçti. 632 yılında Veda Haccı yapıldı ve Hz. Muhammed vefat etti.

## AYT · Siyasi örgütlenme ve toplumsal dönüşüm
Hicret''in sonuçları birlikte değerlendirildiğinde Medine''de dinî topluluğun yanında siyasi ve toplumsal bir örgütlenmenin de oluştuğu görülür. Medine Sözleşmesi, farklı grupların ortak şehir düzeni içinde sorumluluklarını tanımlaması bakımından önemlidir.

Bu gelişme, İslam tarihinin Mekke dönemindeki tebliğ ve baskı ortamından Medine dönemindeki kurumsallaşma ve toplumsal düzen arayışına geçişini gösterir.

## AYT · Savaş, barış ve yayılış ilişkisi
Bedir, Uhud ve Hendek olayları yalnızca askerî sonuçlarıyla değil, Medine toplumunun güvenlik ve dayanışma ihtiyacına etkileriyle değerlendirilmelidir. Hudeybiye Barışı ise askerî çatışmanın dışında diplomatik temasın da tarihsel dönüşüm yaratabileceğini gösterir.

Olaylar arasında neden-sonuç bağlantısı kurulurken tek bir savaşın bütün süreci tek başına açıkladığı düşünülmemelidir. Siyasi şartlar, toplumsal ilişkiler ve diplomatik gelişmeler birlikte ele alınmalıdır.', exam_notes='- İlk vahiy: 610.
- Habeşistan''a ilk hicret: 615-616.
- Medine''ye Hicret: 622.
- Medine Sözleşmesi: 622.
- Bedir: 624; Uhud: 625; Hendek: 627.
- Hudeybiye Antlaşması: 628.
- Mekke''nin Fethi: 630.
- Veda Haccı ve Hz. Muhammed''in vefatı: 632.
- Hicret''i yalnızca göç olarak değil, Medine''de yeni bir toplumsal ve siyasi örgütlenmenin başlangıcı olarak değerlendir.
- Medine Sözleşmesi''nin farklı toplulukların ortak yaşamına ilişkin yönünü unutma.', sources='[{"url":"https://mufredat.meb.gov.tr/Dosyalar/TTKB/Lise/9/Tarih/c2_tarih_9.pdf","kind":"Resmî öğretim materyali ve kazanımlar","title":"MEB — 9. Sınıf Tarih, İslam Medeniyetinin Doğuşu ünitesi"},{"url":"https://ogmmateryal.eba.gov.tr/panel/upload/etkilesimli/kitap/defterim/9/tarih/tarih.pdf","kind":"Resmî ders materyali","title":"OGM Materyal — Defterim Tarih 9"}]'::jsonb, source_verified=true, needs_review=false, published=true, updated_at=now() where slug='islamiyetin-dogusu-yayilisi';
update public.history_topics set summary='Karahanlılar ve Gazneliler, Türklerin İslamiyet''i benimsemesinden sonra ortaya çıkan iki önemli Müslüman Türk hanedanıdır. Karahanlılar Orta Asya''da Türk-İslam kültürünün gelişmesinde, Gazneliler ise Horasan, Afganistan ve Kuzey Hindistan''daki siyasi ve kültürel etkileşimlerde öne çıkmıştır.', lesson_content='## TYT · Karahanlıların siyasi ve kültürel konumu
Karahanlı Devleti''nin kuruluşu MEB öğretim materyalinde 840 yılına tarihlenir. Kâşgar ve Balasagun, devletin öne çıkan merkezleri arasındadır. Hanedan içinde İslamiyet''in benimsenmesi ve toplumda yayılması özellikle 10. yüzyıldaki gelişmelerle ilişkilidir.

Satuk Buğra Han, TDV İslâm Ansiklopedisi''nde Karahanlıların ilk Müslüman hakanı olarak tanımlanır. Satuk Buğra Han''ın İslamiyet''i benimsemesi, hanedanın Müslümanlaşması ve İslamiyet''in Karahanlı hâkimiyet alanında yayılması bakımından önemlidir.

## TYT · Gaznelilerin kuruluşu ve genişlemesi
Gazneliler, adını başkent Gazne''den alan Müslüman-Türk hanedanıdır. TDV İslâm Ansiklopedisi devletin siyasi varlığını 963-1186 yılları arasına yerleştirir; hâkimiyet alanı Horasan, Afganistan ve Kuzey Hindistan''ı kapsar.

Sultan Mahmud döneminde Hindistan yönündeki seferler devletin siyasi etkisini genişletti. Gazne, bu dönemde İslam ve Hint kültürlerinin karşılaştığı önemli bir merkez hâline geldi.

## TYT · Dandanakan ve güç dengesi
Selçuklular ile Gazneliler arasındaki mücadele 1040 yılında Dandanakan Savaşı''na ulaştı. Selçukluların zaferi, Gaznelilerin Horasan''daki hâkimiyetini sona erdiren temel gelişmelerden biri oldu ve Selçuklu siyasi gücünün yükselişini hızlandırdı.

## AYT · Devlet yapısı ve kültürel etkileşim
Karahanlılar, Türk siyasi gelenekleri ile İslam dünyasının kurum ve düşünce çevrelerini bir araya getirdi. Dönemin yazılı kültüründe Kutadgu Bilig, Dîvânü Lûgati''t-Türk, Atabetü''l-Hakayık ve Dîvân-ı Hikmet gibi eserler öne çıkar. Bu eserler Türk dili ve düşünce tarihinin gelişimini değerlendirmek için önemlidir.

Gaznelilerde sultan merkezli bir yönetim ve divan teşkilatı bulunuyordu. Ordu; gulâm birlikleri, düzenli kuvvetler, eyalet askerleri, ücretli askerler ve gönüllüler gibi farklı unsurlardan oluşuyordu. Bu yapı, geniş coğrafyada askerî ve idarî denetim kurma ihtiyacına cevap veriyordu.

## AYT · Bilim ve kültür çevresi
Gazne''nin Sultan Mahmud döneminde önemli bir kültür merkezine dönüşmesi, farklı medeniyet çevreleriyle kurulan ilişkilerle bağlantılıdır. Bîrûnî''nin Hindistan''ın coğrafyası, inançları ve gelenekleri üzerine yaptığı çalışmalar, dönemin bilimsel merakını ve kültürler arası incelemeyi gösteren önemli örneklerdendir.

Karahanlı ve Gazneli örnekleri birlikte incelendiğinde İslamiyet''in kabulünün Türk devlet yapısında ve toplumsal hayatta değişimler doğurduğu; buna karşılık önceki siyasi ve kültürel birikimin yeni dönemde de etkisini sürdürdüğü görülür.', exam_notes='- Karahanlıların kuruluşu: 840.
- Satuk Buğra Han: Karahanlıların ilk Müslüman hakanı.
- Kâşgar ve Balasagun, Karahanlıların önemli merkezleri arasındadır.
- Gazneliler: 963-1186; Horasan, Afganistan ve Kuzey Hindistan.
- Başkent Gazne''dir.
- Sultan Mahmud''un Hindistan seferleri siyasi ve kültürel etkiyi genişletti.
- Dandanakan Savaşı: 1040; Selçuklu zaferi Gaznelilerin Horasan hâkimiyetini sona erdirdi.
- Gazneli ordusunda gulâm birlikleri önemli yer tutar.
- Bîrûnî, Gazneli döneminin bilim çevresiyle ilişkilidir.
- Devlet teşkilatı, askerî yapı ve kültürel eserleri karşılaştırmalı çalış.', sources='[{"url":"https://mufredat.meb.gov.tr/Dosyalar/TTKB/Lise/9/Tarih/c2_tarih_9.pdf","kind":"Resmî öğretim materyali","title":"MEB — 9. Sınıf Tarih, Türklerin İslamiyet''i Kabulü ve İlk Türk İslam Devletleri"},{"url":"https://islamansiklopedisi.org.tr/karahanlilar","kind":"Akademik ansiklopedi maddesi","title":"TDV İslâm Ansiklopedisi — Karahanlılar"},{"url":"https://islamansiklopedisi.org.tr/satuk-bugra-han","kind":"Akademik ansiklopedi maddesi","title":"TDV İslâm Ansiklopedisi — Satuk Buğra Han"},{"url":"https://islamansiklopedisi.org.tr/gazneliler","kind":"Akademik ansiklopedi maddesi","title":"TDV İslâm Ansiklopedisi — Gazneliler"}]'::jsonb, source_verified=true, needs_review=false, published=true, updated_at=now() where slug='karahanlilar-gazneliler';
update public.history_topics set summary='Türklerin İslamiyet''i kabulü, farklı Türk topluluklarında farklı zamanlarda gelişen aşamalı bir süreçtir. Talas Savaşı sonrasında güçlenen ilişkiler; ticaret, dinî-kültürel temaslar ve siyasi gelişmelerle devam etmiş, Türk-İslam devletlerinin ortaya çıkmasına zemin hazırlamıştır.', lesson_content='## TYT · İlk temaslar ve Talas Savaşı
Türk toplulukları ile Müslümanlar arasındaki temaslar, İslam ordularının İran ve çevresindeki siyasi hâkimiyeti genişletmesiyle arttı. MEB öğretim materyalinde Türklerle Müslümanların sınır komşusu hâle gelmesi Hz. Ömer dönemindeki gelişmelerle ilişkilendirilir.

Emeviler döneminde Arap olmayan Müslümanlara yönelik mevali uygulaması, Türk-Arap ilişkilerinde sorunlara yol açtı. Abbasiler döneminde ilişkiler daha olumlu bir çizgiye yöneldi.

751 yılında Abbasiler ile Çin arasında gerçekleşen Talas Savaşı''nda Karluk Türkleri Abbasileri destekledi. Savaş, Türk toplulukları ile Müslümanlar arasındaki yakınlaşmayı hızlandıran önemli bir dönüm noktası oldu.

## TYT · İslamiyet''in yayılma yolları
Türklerin İslamiyet''i benimsemesi yalnızca askerî gelişmelerle açıklanamaz. Ticaret yapan Müslüman topluluklar, tüccarlar, sûfîler ve dervişler farklı bölgelerde dinî ve kültürel etkileşim kurulmasında rol oynadı.

Bu nedenle Türklerin İslamiyet''i kabulü tek bir tarihte ve bütün Türk topluluklarında aynı anda gerçekleşmiş değildir. Farklı boylar ve siyasi çevreler, değişen koşullarda bu dini benimsedi.

## TYT · İlk Türk-İslam devletleri
MEB materyallerinde İtil (Volga) Bulgar Devleti Avrupa''daki ilk Türk-İslam devleti; Karahanlılar ise Orta Asya''daki ilk Müslüman Türk devleti olarak ele alınır. Gazneliler ve Büyük Selçuklular da Türk-İslam siyasi tarihinin önemli devletleridir.

Devletlerin kuruluş tarihleri ile toplumlarının İslamiyet''i benimseme tarihleri aynı kavram değildir. Örneğin bir hanedanın siyasi varlığının başlaması, bütün halkın aynı yıl Müslüman olduğu anlamına gelmez.

## AYT · Süreç, etkileşim ve siyasi sonuçlar
Talas Savaşı sonrasında Abbasilerle Türk toplulukları arasında askerî ve siyasi ilişkiler güçlendi. Bu temaslar, Türklerin İslam dünyasında askerî hizmet, yönetim ve devletleşme alanlarında daha görünür hâle gelmesine katkıda bulundu.

Dinî değişimin toplumsal boyutunu açıklarken ticaret ağları, komşuluk, göç, dinî temsilciler ve devletler arası ilişkiler birlikte değerlendirilmelidir. Böylece İslamiyet''in kabulü tek nedenli bir olay yerine uzun süreli kültürel etkileşim olarak anlaşılır.

## AYT · Kültürel dönüşüm ve devamlılık
İslamiyet''in benimsenmesi Türk devlet ve toplum hayatında yeni kurumların, hukukî ve dinî kavramların, edebî türlerin ve ilim çevrelerinin gelişmesini etkiledi. Bununla birlikte Türk dili, gelenekleri ve bozkır devlet tecrübesi bütünüyle ortadan kalkmadı; yeni dinî-kültürel çevreyle etkileşim içinde dönüştü.', exam_notes='- Türk-Müslüman ilişkileri Hz. Ömer döneminde sınır komşuluğuyla belirginleşti.
- Emeviler dönemindeki mevali uygulaması ilişkileri olumsuz etkiledi.
- Talas Savaşı: 751; Karluklar Abbasileri destekledi.
- Talas, yakınlaşmayı hızlandırdı; bütün Türklerin aynı anda Müslüman olduğu bir tarih değildir.
- MEB materyalinde ilk Müslüman Türk boyu Karluklar olarak verilir.
- Avrupa''daki ilk Türk-İslam devleti: İtil (Volga) Bulgar Devleti.
- Orta Asya''daki ilk Türk-İslam devleti: Karahanlılar.
- Ticaret ve sûfîlerin etkisini de sürecin parçası olarak değerlendir.
- Devletin kuruluş tarihi ile halkın İslamiyet''i kabul tarihi aynı şey değildir.', sources='[{"url":"https://mufredat.meb.gov.tr/Dosyalar/TTKB/Lise/9/Tarih/c2_tarih_9.pdf","kind":"Resmî öğretim materyali","title":"MEB — 9. Sınıf Tarih, Türklerin İslamiyet''i Kabulü ve İlk Türk İslam Devletleri"},{"url":"https://orgm.meb.gov.tr/meb_iys_dosyalar/2023_12/21151051_tarih1.pdf","kind":"Resmî eğitim materyali","title":"MEB Özel Eğitim ve Rehberlik Hizmetleri — Türk-İslam Tarihi"},{"url":"https://ogmmateryal.eba.gov.tr/panel/upload/etkilesimli/kitap/defterim/9/tarih/tarih.pdf","kind":"Resmî ders materyali","title":"OGM Materyal — Defterim Tarih 9"}]'::jsonb, source_verified=true, needs_review=false, published=true, updated_at=now() where slug='turklerin-islamiyeti-kabulu';
commit;
