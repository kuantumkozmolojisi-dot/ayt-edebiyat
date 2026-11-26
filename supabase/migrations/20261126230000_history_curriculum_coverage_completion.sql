-- Complete the 2024 Türkiye Yüzyılı Maarif Modeli coverage for History 9.
-- Sources were checked against official MEB/OGM curriculum and textbook material.
with topic_data as (
select p.id as period_id, 'Tarım Devrimi ve yerleşik hayata geçiş'::text as title, 'tarim-devrimi-ve-yerlesik-hayat'::text as slug, 'Tarımın farklı bölgelerde ortaya çıkışını, üretici yaşama geçişin yerleşme, nüfus, iş bölümü ve ekonomik faaliyetler üzerindeki etkilerini karşılaştıracaksın.'::text as summary, $lesson$## Avcı-toplayıcı yaşamdan üretici yaşama

Paleolitik dönemde toplulukların önemli bir bölümü besin kaynaklarını takip ederek avcılık ve toplayıcılıkla geçiniyordu. İklim, bitki örtüsü, hayvan sürülerinin hareketi ve su kaynakları yaşam alanlarını etkiliyordu. Bazı bölgelerde mevsimlik kamp alanları kullanılsa da hareketlilik temel özelliklerden biriydi.

Holosen'in başlamasıyla iklim koşullarının görece istikrar kazanması, bazı bitki ve hayvan türlerinin yayılışı ve insan topluluklarının çevre bilgisi üretici yaşamın gelişmesine zemin hazırladı. Tarım ve hayvanların evcilleştirilmesi tek bir merkezde, tek bir tarihte gerçekleşmedi. Güneybatı Asya, Çin, Yeni Gine, Afrika'nın bazı bölgeleri ve Amerika kıtasında farklı ürün ve hayvanlarla bağlantılı süreçler yaşandı.

## Tarımın yerleşmeye etkisi

Bitkilerin bilinçli biçimde yetiştirilmesi ve hayvanların evcilleştirilmesi, bazı toplulukların belirli alanlarda daha uzun süre kalmasını destekledi. Depolanabilir ürünler, kalıcı veya mevsimlik yerleşimlerin büyümesine katkı sağladı. Ancak yerleşik yaşam tarımla aynı anda ve her yerde başlamadı; avcı-toplayıcı topluluklar uzun süre varlığını sürdürdü.

Yerleşik yaşam; ev yapımı, depolama, sulama, arazi kullanımı ve ortak işlerin düzenlenmesi gibi ihtiyaçları artırdı. Köyler büyüyerek bazı bölgelerde kasaba ve kentlerin gelişmesine zemin hazırladı. Çatalhöyük ve Göbeklitepe gibi Anadolu'daki arkeolojik alanlar, yerleşme ve toplumsal örgütlenmenin farklı boyutlarını anlamaya yardımcı olur; bunlar aynı türden veya aynı işlevde yerler olarak değerlendirilmemelidir.

## Ekonomik ve toplumsal dönüşüm

Üretim fazlası oluşabildiğinde ürünlerin depolanması, paylaşılması, takası ve korunması önem kazandı. İş bölümü çeşitlendi; çömlekçilik, dokumacılık, taş işçiliği ve uzak mesafeli değişim ağları bazı yerleşimlerde gelişti. Nüfus yoğunluğunun artması, mülkiyet ve kaynak yönetimi gibi meseleleri daha görünür hâle getirdi.

Tarım her zaman daha kolay veya daha sağlıklı yaşam anlamına gelmedi. Emek yoğunluğu, beslenme çeşitliliğinin azalması, salgın hastalıkların yayılması ve eşitsizliklerin belirginleşmesi gibi sonuçlar bazı topluluklarda görüldü. Etkiler çevreye, ürüne ve toplumsal örgütlenmeye göre değişti.

## TYT için temel çerçeve

- Tarım Devrimi, üretici ekonominin ve bazı bölgelerde kalıcı yerleşmelerin gelişmesini destekledi.
- Süreç farklı coğrafyalarda farklı zamanlarda ve bağımsız biçimlerde gerçekleşti.
- Ürün fazlası; depolama, iş bölümü, takas ve toplumsal farklılaşmayı etkiledi.
- Yerleşik yaşamın bütün toplumlarda aynı anda başladığı düşünülmemelidir.

## AYT için derinleştirme

Tarım Devrimi'ni tek nedenli bir ilerleme öyküsü olarak değil, çevre-insan etkileşiminin farklı sonuçlar doğurduğu uzun bir dönüşüm olarak değerlendir. Coğrafi koşullar, bitki ve hayvanların evcilleştirilebilirliği, nüfus, teknoloji ve toplumsal tercihler arasındaki ilişkiyi neden-sonuç zinciriyle açıkla. Üretim fazlasının kentleşme ve yönetim kurumlarıyla ilişkisini kurarken her bölgede aynı gelişim sırasının yaşanmadığını unutma.$lesson$::text as lesson_content, $exam$**TYT:** Üretici yaşam, yerleşme, ürün fazlası, depolama, iş bölümü ve takas kavramları.

**AYT:** Tarımın farklı coğrafyalardaki bağımsız gelişimi; çevresel koşullar, toplumsal örgütlenme ve eşitsizlik üzerindeki etkileri.

**Dikkat:** Tarımın ortaya çıkışı bütün dünyada aynı tarihte gerçekleşmemiştir. Yerleşik yaşam ile tarım arasında güçlü ilişki vardır ancak ikisi her bölgede birebir aynı süreç değildir.$exam$::text as exam_notes, 5::int as sort_order, '[{"title":"MEB Türkiye Yüzyılı Maarif Modeli - Eski Çağ Medeniyetleri","url":"https://tymm.meb.gov.tr/tarih-dersi/unite/27"},{"title":"MEB 9. Sınıf Tarih Ders Kitabı","url":"https://tymm.meb.gov.tr/upload/kitap/tarih_9.pdf"},{"title":"OGM Materyal - İnsanlığın İlk Dönemleri","url":"https://ogmmateryal.eba.gov.tr/panel/panel/EKitapUniteOnizle.aspx?Id=177"}]'::jsonb as sources from public.history_periods p where p.slug='insanligin-ilk-donemleri'
union all
select p.id as period_id, 'İlk Çağ''da inanç, bilim ve sanat'::text as title, 'ilk-cag-inanc-bilim-sanat'::text as slug, 'Mezopotamya, Mısır, Anadolu, Akdeniz ve Asya toplumlarında inanç sistemlerinin bilimsel faaliyetler, mimari ve sanatla ilişkisini örneklerle inceleyeceksin.'::text as summary, $lesson$## İnanç ve toplumsal düzen

İlk Çağ toplumlarında dinî inançlar, doğayı açıklama biçimlerini, yönetimin meşruiyetini, takvimi, törenleri ve sanat üretimini etkiledi. Birçok toplumda tapınaklar yalnızca ibadet alanı değildi; ekonomik kaynakların toplandığı, kayıtların tutulduğu ve toplumsal işlerin düzenlendiği merkezler de olabiliyordu.

Mezopotamya'da çok tanrılı inançlar ve kentlerin koruyucu tanrıları önemliydi. Mısır'da ölümden sonraki yaşama ilişkin inançlar mezar mimarisini ve mumyalama uygulamalarını etkiledi. Anadolu ve Doğu Akdeniz'de farklı yerel tanrılar, kutsal alanlar ve ritüeller görüldü. Bu örnekler bütün toplumların aynı inanç yapısına sahip olduğu anlamına gelmez.

## Bilgi, gözlem ve bilimsel birikim

Tarım takvimi, taşkınların izlenmesi, yapıların ölçülmesi ve gökyüzünün gözlemlenmesi matematik ve astronomi bilgisinin gelişmesini destekledi. Mezopotamya'da sayı sistemleri, hesaplama ve gök olaylarının kaydı; Mısır'da Nil taşkınlarıyla bağlantılı ölçme ve geometri uygulamaları öne çıktı. Bilgiler çoğu zaman dinî, ekonomik ve idari ihtiyaçlarla birlikte üretildi.

Bilimsel bilgi bugünkü modern bilim kurumlarıyla aynı biçimde örgütlenmemişti. Eski toplumların başarılarını kendi dönemlerinin araçları, gözlem yöntemleri ve bilgi birikimi içinde değerlendirmek gerekir. Sonraki uygarlıklar da önceki toplumların birikimini koruyup dönüştürerek geliştirdi.

## Mimari ve sanat

Zigguratlar, piramitler, tapınaklar, saraylar, surlar, heykeller, kabartmalar, seramikler ve mezar eşyaları dönemin teknik imkânlarını ve dünya görüşünü yansıtır. Anıtsal yapıların inşası; örgütlü emek, malzeme temini, ölçme bilgisi ve yönetim kapasitesi gerektiriyordu.

Yunan dünyasında tapınak mimarisi, heykel ve tiyatro; Roma'da kemer, kubbe, yol, su kemeri ve kamusal yapı teknikleri öne çıktı. Anadolu'da farklı dönem ve toplumlara ait mimari ve sanat gelenekleri gelişti. Bu üretimleri tek bir medeniyetin değişmez özelliği gibi değil, etkileşim ve dönüşüm içinde ele almak gerekir.

## TYT için temel çerçeve

- İnanç sistemleri mimariyi, mezar geleneklerini, takvimi ve yönetim anlayışını etkiledi.
- Astronomi ve matematik tarım, ölçme, inşaat ve takvim ihtiyaçlarıyla gelişti.
- Tapınak, piramit, ziggurat, heykel ve kabartma dönemin sanat ve teknik düzeyine ilişkin kanıt sunar.

## AYT için derinleştirme

Bir eseri yalnızca sanat ürünü olarak değil; üretildiği toplumun inançları, iktidar ilişkileri, ekonomik kaynakları ve teknik kapasitesiyle birlikte yorumla. Mezopotamya, Mısır, Anadolu, Yunan ve Roma örneklerini karşılaştırırken benzerliklerin doğrudan kopyalama anlamına gelmediğini; kültürel etkileşimin farklı biçimlerde gerçekleşebileceğini dikkate al.$lesson$::text as lesson_content, $exam$**TYT:** Ziggurat, piramit, tapınak, mumyalama, astronomi, geometri, heykel ve mimari kavramları.

**AYT:** İnanç-yönetim ilişkisi; bilimsel bilginin ekonomik ve dinî ihtiyaçlarla bağlantısı; sanat eserlerinin tarihsel kanıt olarak yorumlanması.

**Dikkat:** Eski Çağ'daki bilgi üretimini bugünkü bilimsel kurum ve yöntemlerle özdeşleştirme.$exam$::text as exam_notes, 6::int as sort_order, '[{"title":"MEB Türkiye Yüzyılı Maarif Modeli - Eski Çağ Medeniyetleri","url":"https://tymm.meb.gov.tr/tarih-dersi/unite/27"},{"title":"MEB 9. Sınıf Tarih Ders Kitabı","url":"https://tymm.meb.gov.tr/upload/kitap/tarih_9.pdf"},{"title":"OGM Materyal - İlk Çağ Medeniyet Havzaları","url":"https://ogmmateryal.eba.gov.tr/panel/upload/etkilesimli/kitap/tarih/9/unite2/icerik/tar9s40/index.html"}]'::jsonb as sources from public.history_periods p where p.slug='insanligin-ilk-donemleri'
union all
select p.id as period_id, 'Türklerde konargöçer yaşam'::text as title, 'turklerde-konargocer-yasam'::text as slug, 'Bozkır coğrafyasında hayvancılık, mevsimlik hareketlilik, sosyal dayanışma, siyasi teşkilatlanma ve askerî yapı arasındaki ilişkileri öğreneceksin.'::text as summary, $lesson$## Konargöçer yaşamın çevresel temelleri

Konargöçer yaşam, yılın farklı dönemlerinde hayvan sürüleri ve otlakların durumuna göre belirli güzergâhlarda hareket etmeyi içerir. Avrasya bozkırlarında iklim, su kaynakları, otlakların mevsimsel değişimi ve hayvan yetiştiriciliği bu yaşam biçiminin şekillenmesinde etkiliydi. Konargöçerlik amaçsız veya sürekli göç hâlinde yaşamak değildir; çoğu toplulukta mevsimlik hareketin belirli düzeni ve güzergâhı bulunurdu.

Türk topluluklarının tamamı her dönemde yalnızca konargöçer yaşamamıştır. Tarım, şehir hayatı ve ticaretle uğraşan Türk toplulukları da olmuştur. Bu nedenle bozkır yaşamını Türk tarihinin önemli bir unsuru olarak ele almak, fakat bütün Türk topluluklarını tek bir yaşam biçimine indirgememek gerekir.

## Ekonomi ve gündelik hayat

At, koyun ve başka hayvanların yetiştirilmesi; et, süt, yün, deri ve ulaşım imkânı sağladı. Hayvan ürünleri günlük tüketimde ve ticarette kullanıldı. Keçe, dokuma, deri işçiliği, metal işleme ve taşınabilir eşya üretimi hareketli yaşama uyum gösterdi.

Mevsimlik yaylak-kışlak düzeni, otlakların korunması ve sürülerin yönetimi topluluk içi iş birliğini gerekli kıldı. Aile ve boy bağları, dayanışma ve ortak hareket etme becerisi toplumsal yaşamda önem taşıdı. Ticaret ve yerleşik komşularla ilişkiler de ekonomik hayatın parçasıydı.

## Siyasi ve askerî örgütlenme

Geniş bozkır alanlarında otlaklar, su kaynakları ve güzergâhlar üzerinde denetim siyasi ilişkileri etkileyebiliyordu. Boy birlikleri ve daha geniş siyasi teşkilatlar farklı dönemlerde değişen biçimlerde örgütlendi. Kağanlık, kurultay, töre ve ikili teşkilat gibi kavramlar belirli Türk siyasi geleneklerini anlamada kullanılır; bunların her Türk devletinde aynı şekilde ve kesintisiz uygulandığı varsayılmamalıdır.

Atlı hareket kabiliyeti, okçuluk, keşif ve hızlı manevra bozkır ordularının bazı önemli özellikleriydi. Askerî başarı yalnızca atlı savaşçılıkla açıklanamaz; liderlik, lojistik, disiplin, coğrafi bilgi ve siyasi ittifaklar da belirleyiciydi.

## Kültürel miras ve değişim

Konargöçer yaşam; çadır, taşınabilir eşya, hayvan üslubu, sözlü kültür, destan geleneği ve doğayla kurulan ilişki üzerinde etkili oldu. Yerleşik toplumlarla temas sonucunda sanat, inanç, teknoloji ve yönetim alanlarında karşılıklı etkileşim yaşandı. Türk kültürü tek bir çevre veya dönemin ürünü değildir; farklı coğrafyalarda farklı deneyimlerle zenginleşmiştir.

## TYT için temel çerçeve

- Konargöçer yaşam mevsimlik otlak ve su kaynaklarına bağlı hareketliliği içerir.
- Hayvancılık, dokumacılık, metal işçiliği ve ticaret ekonomik yaşamda önem taşır.
- Atlı hareket kabiliyeti askerî teşkilatı etkilemiştir.
- Boy, kağan, kurultay ve töre kavramları siyasi-toplumsal yapıyla ilişkilidir.

## AYT için derinleştirme

Coğrafya-ekonomi-siyaset-ordu ilişkisini birlikte değerlendir. Konargöçer yaşamın toplumsal dayanışma ve hareket kabiliyeti üzerindeki etkilerini açıklarken bunun her dönemde aynı kurumları doğurmadığını belirt. Yerleşik toplumlarla etkileşim, devletleşme ve kültürel değişim süreçlerini karşılaştır.$lesson$::text as lesson_content, $exam$**TYT:** Yaylak-kışlak, konargöçerlik, hayvancılık, boy, kağan, kurultay ve töre.

**AYT:** Bozkır coğrafyasının ekonomi, siyasi teşkilatlanma, askerî yapı ve kültürel etkileşim üzerindeki etkileri.

**Dikkat:** Bütün Türk topluluklarını ve dönemlerini tek tip konargöçer yaşamla açıklamak tarihsel genelleme hatasıdır.$exam$::text as exam_notes, 7::int as sort_order, '[{"title":"MEB Türkiye Yüzyılı Maarif Modeli - Eski Çağ Medeniyetleri","url":"https://tymm.meb.gov.tr/tarih-dersi/unite/27"},{"title":"MEB 9. Sınıf Tarih Ders Kitabı","url":"https://tymm.meb.gov.tr/upload/kitap/tarih_9.pdf"},{"title":"OGM Materyal - İlk ve Orta Çağlarda Türk Dünyası","url":"https://ogmmateryal.eba.gov.tr/dersler-cepte?ders=Tarih&sinif=9"}]'::jsonb as sources from public.history_periods p where p.slug='insanligin-ilk-donemleri'
union all
select p.id as period_id, 'Orta Çağ''da kitlesel göçler'::text as title, 'orta-cagda-kitlesel-gocler'::text as slug, 'Avrupa ve Asya''daki kitlesel göçlerin nedenlerini, güzergâhlarını ve siyasi, sosyal, ekonomik ve kültürel sonuçlarını karşılaştıracaksın.'::text as summary, $lesson$## Göçlerin nedenleri ve türleri

Orta Çağ boyunca kuraklık, otlak ve kaynak arayışı, nüfus baskısı, siyasi mücadeleler, savaşlar, güvenlik sorunları ve yeni ticaret imkânları toplulukların yer değiştirmesine yol açtı. Göçler tek bir nedene indirgenemez; çevresel, ekonomik ve siyasi etkenler çoğu zaman birlikte rol oynadı.

Göç; bireysel veya kitlesel, gönüllü veya zorunlu, geçici veya kalıcı olabilir. Tarihsel bir göçü incelerken hareket eden topluluğun kim olduğunu, hangi güzergâhı izlediğini, hangi koşullarda hareket ettiğini ve göçün yerleşilen bölgelerde ne tür değişimler oluşturduğunu sorgulamak gerekir.

## Avrupa ve Asya'da hareketlilik

375 yılı geleneksel Avrupa merkezli dönemlendirmede Kavimler Göçü'nün başlangıcı kabul edilir. Hunların batıya yönelişi, farklı Germen topluluklarının hareketleri ve Roma sınırlarındaki baskılar Avrupa'nın siyasi yapısını etkileyen süreçlerden biri oldu. Ancak bu hareketlilik tek bir anda gerçekleşmiş, bütün Avrupa'yı aynı biçimde değiştirmiş bir olay değildir.

Asya'da Türk topluluklarının farklı dönemlerde batıya, güneye ve başka bölgelere yönelen hareketleri siyasi ve kültürel ilişkileri etkiledi. Göçlerin nedenleri arasında otlak ve kaynak arayışı, siyasi rekabet, iklim koşulları ve askerî baskılar bulunabiliyordu. Her göç dalgasının zamanı, güzergâhı ve sonucu ayrı incelenmelidir.

## Siyasi ve toplumsal sonuçlar

Göçler bazı bölgelerde nüfus dağılımını değiştirdi; yeni siyasi birliklerin kurulmasına, mevcut devletlerin sınır ve yönetim sorunları yaşamasına veya yeni güç dengelerinin ortaya çıkmasına katkı sağladı. Roma İmparatorluğu'nun batı eyaletlerindeki dönüşüm, Germen krallıklarının kurulması ve Avrupa'da yeni siyasi yapıların gelişmesi bu uzun süreç içinde değerlendirilir.

Göç eden topluluklarla yerleşik halklar arasında çatışma kadar ticaret, evlilik, askerî hizmet, dil ve kültür alışverişi de yaşandı. Bu nedenle göçleri yalnızca yıkım veya istilayla açıklamak eksik olur. Sonuçlar bölgeye ve döneme göre değişti.

## TYT için temel çerçeve

- Göçlerin çevresel, ekonomik, siyasi ve askerî nedenleri olabilir.
- Kavimler Göçü, Avrupa'daki siyasi dönüşümleri etkileyen uzun bir hareketlilik sürecidir.
- Göçler nüfus, devlet yapısı, kültür ve ekonomik ilişkileri değiştirebilir.
- Her göçün nedeni ve sonucu ayrı değerlendirilmelidir.

## AYT için derinleştirme

Göçleri neden-sonuç ilişkisi içinde incelerken kaynakların bakış açısını ve dönemlendirme sorunlarını dikkate al. Bir topluluğun hareketinin hem çıkış bölgesinde hem de yerleştiği bölgede doğurduğu sonuçları karşılaştır. Kavimler Göçü'nü Roma'nın dönüşümündeki tek neden olarak sunma; iç siyasi, ekonomik ve askerî etkenlerle birlikte değerlendir.$lesson$::text as lesson_content, $exam$**TYT:** Göç nedenleri, Kavimler Göçü, Hunlar, Germen toplulukları ve siyasi sonuçlar.

**AYT:** Göçlerin Avrupa ve Asya'da oluşturduğu değişimi çok nedenli biçimde açıklama; göç eden ve göç alan bölgeleri karşılaştırma.

**Dikkat:** Kavimler Göçü'nü Roma'nın yıkılışının tek nedeni olarak göstermek yanlıştır. Batı Roma'nın 476'da sona ermesi daha geniş bir dönüşüm sürecinin sonucudur.$exam$::text as exam_notes, 4::int as sort_order, '[{"title":"MEB Türkiye Yüzyılı Maarif Modeli - Orta Çağ Medeniyetleri","url":"https://tymm.meb.gov.tr/tarih-dersi/unite/29"},{"title":"MEB 9. Sınıf Tarih Ders Kitabı","url":"https://tymm.meb.gov.tr/upload/kitap/tarih_9.pdf"},{"title":"OGM Materyal - Tarih 9, Orta Çağ''da Dünya","url":"https://ogmmateryal.eba.gov.tr/panel/panel/EKitapUniteOnizle.aspx?Id=178"}]'::jsonb as sources from public.history_periods p where p.slug='orta-cagda-dunya'
union all
select p.id as period_id, 'Orta Çağ''da bilim, kültür ve sanat'::text as title, 'orta-cagda-bilim-kultur-sanat'::text as slug, 'İslam, Batı ve Asya medeniyet havzalarında bilimsel üretim, eğitim, mimari ve sanatın gelişimini; kültürler arası aktarım ve etkileşimle birlikte inceleyeceksin.'::text as summary, $lesson$## Orta Çağ'ı tek bir kültürle açıklamamak

Orta Çağ, Avrupa, Asya ve Afrika'da farklı siyasi ve kültürel merkezlerin aynı zaman diliminde var olduğu geniş bir dönemdir. Bu dönemi yalnızca Avrupa'daki feodalite veya yalnızca İslam dünyasındaki gelişmeler üzerinden anlatmak eksik olur. İslam, Batı Avrupa, Bizans, Çin, Hindistan ve bozkır toplumları farklı bilgi ve sanat gelenekleri geliştirdi.

## İslam medeniyet havzası

İslam dünyasında şehirler, medreseler, kütüphaneler, hastaneler, rasathaneler ve tercüme faaliyetleri bilgi üretimi ve aktarımında rol oynadı. Matematik, astronomi, tıp, coğrafya ve felsefe alanlarında farklı dönemlerde önemli çalışmalar yapıldı. Bu gelişmeler önceki Yunan, Hint, İran ve başka geleneklerden gelen eserlerin çevrilmesi, eleştirilmesi ve yeni çalışmalarla geliştirilmesiyle ilerledi.

Bilimsel üretim tek bir merkezde veya yalnızca bir topluluğun katkısıyla oluşmadı. Farklı inanç ve dillerden bilginler, çevirmenler, zanaatkârlar ve kurumlar bilgi dolaşımına katkı sağladı.

## Bizans ve Batı Avrupa

Bizans, Roma'nın idari ve hukuki mirasının bazı unsurlarını sürdürürken Hristiyan sanatını, mimariyi ve el yazması üretimini geliştirdi. Ayasofya gibi yapılar mimarlık ve mühendislik tarihinin önemli örneklerindendir.

Batı Avrupa'da manastırlar ve katedral okulları yazılı kültürün korunması ve aktarılmasında rol oynadı. Romanesk ve Gotik mimari farklı dönemlerde gelişti. Üniversitelerin ortaya çıkışı, skolastik düşünce ve Latince yazılı kültür eğitim hayatını etkiledi. Bu gelişmeler Avrupa'nın bütün bölgelerinde aynı anda ve aynı yoğunlukta yaşanmadı.

## Asya medeniyet havzaları ve kültürel aktarım

Çin'de kâğıt, matbaa, pusula ve barutla ilişkili teknolojik birikim farklı dönemlerde gelişti ve zamanla geniş coğrafyalara yayıldı. Hindistan'da matematik, astronomi ve tıp alanlarında önemli bilgi gelenekleri vardı. İpek Yolu ve diğer kara-deniz bağlantıları yalnızca mal değil, teknik bilgi, din, sanat ve düşüncelerin de dolaşımını sağladı.

## Mimari, sanat ve gündelik kültür

Cami, medrese, türbe, kilise, manastır, saray, kale, köprü ve kervansaray gibi yapılar toplumların inanç, yönetim, ekonomi ve teknik imkânlarıyla bağlantılıdır. Minyatür, hat, tezhip, ikon, mozaik, seramik ve dokuma gibi sanat alanları farklı bölgelerde farklı biçimlerde gelişti. Eserleri değerlendirirken üretildiği yer, dönem, patronaj ilişkisi, kullanılan malzeme ve işlevi birlikte düşünülmelidir.

## TYT için temel çerçeve

- Orta Çağ'da İslam, Bizans, Batı Avrupa ve Asya havzalarında farklı bilgi ve sanat gelenekleri gelişti.
- Tercüme, ticaret ve eğitim kurumları bilgi aktarımını destekledi.
- İpek Yolu gibi ağlar mal ve fikir dolaşımına katkı sağladı.
- Mimari eserler dönemin inanç, yönetim ve teknik düzeyine ilişkin kanıttır.

## AYT için derinleştirme

Bilim ve sanat tarihini tek yönlü bir aktarım olarak değil, farklı toplumların katkıda bulunduğu etkileşim ağı olarak değerlendir. Bir bilimsel gelişmenin ortaya çıktığı çevreyi, onu koruyan kurumları ve başka bölgelere aktarılma yollarını analiz et. Kültürel benzerlikleri doğrudan kopyalama olarak yorumlamadan tarihsel temas ve dönüşüm bağlamında açıkla.$lesson$::text as lesson_content, $exam$**TYT:** İslam medeniyeti, Bizans, Batı Avrupa, Çin, Hindistan; medrese, manastır, üniversite, kervansaray ve temel sanat-mimari kavramları.

**AYT:** Bilgi aktarım ağları, tercüme faaliyetleri, ticaret yolları ve kültürler arası etkileşim; mimari ve sanat eserlerinin tarihsel bağlamda yorumlanması.

**Dikkat:** Orta Çağ'ı Avrupa'da bütünüyle bilimsel durgunluk, diğer bölgelerde ise tek yönlü ilerleme dönemi olarak genelleme.$exam$::text as exam_notes, 5::int as sort_order, '[{"title":"MEB Türkiye Yüzyılı Maarif Modeli - Orta Çağ Medeniyetleri","url":"https://tymm.meb.gov.tr/tarih-dersi/unite/29"},{"title":"MEB 9. Sınıf Tarih Ders Kitabı","url":"https://tymm.meb.gov.tr/upload/kitap/tarih_9.pdf"},{"title":"OGM Materyal - Orta Çağ''da Dünya","url":"https://ogmmateryal.eba.gov.tr/panel/panel/EKitapUniteOnizle.aspx?Id=178"}]'::jsonb as sources from public.history_periods p where p.slug='orta-cagda-dunya'
)
insert into public.history_topics (period_id,title,slug,summary,lesson_content,exam_notes,sort_order,sources,source_verified,needs_review,published)
select period_id,title,slug,summary,lesson_content,exam_notes,sort_order,sources,true,false,true from topic_data
on conflict (slug) do update set
 period_id=excluded.period_id,
 title=excluded.title,
 summary=excluded.summary,
 lesson_content=excluded.lesson_content,
 exam_notes=excluded.exam_notes,
 sort_order=excluded.sort_order,
 sources=excluded.sources,
 source_verified=true,
 needs_review=false,
 published=true,
 updated_at=now();

-- Complete the first unit's current curriculum requirement on digital history research.
update public.history_topics
set lesson_content = lesson_content || E'\n\n## Tarih araştırmalarında dijitalleşme\nDijital arşivler, kataloglar, veri tabanları, sayısallaştırılmış belgeler ve çevrim içi koleksiyonlar araştırmacıların kaynaklara erişimini kolaylaştırır. Metin tanıma, görüntü işleme ve veri analizi gibi araçlar büyük belge kümelerinin incelenmesine yardımcı olabilir. Bununla birlikte dijital ortamda bulunan her bilgi güvenilir değildir. Belgenin kurumsal kaynağı, yazarı, tarihi, bütünlüğü, dijital kimliği ve başka kaynaklarla tutarlılığı sorgulanmalıdır. Sayısallaştırma sırasında bağlam kaybı, eksik metadata, hatalı OCR ve arşivlerin temsil sınırlılıkları oluşabilir. Dijital araçlar tarihçinin kaynak eleştirisinin yerini almaz; araştırmayı destekler.\n\n## Tarih öğrenmenin birey ve toplum için önemi\nTarih öğrenmek, geçmiş deneyimleri kanıta dayanarak değerlendirmeyi, değişim ve sürekliliği fark etmeyi, farklı toplumların deneyimlerini anlamayı ve güncel iddiaları sorgulamayı destekler. Tarihsel bilgi, geçmişi bugünün değerleriyle basitçe yargılamak yerine olayları kendi koşulları içinde açıklamayı gerektirir. Tarihsel yorumlar yeni kanıtlar ve farklı sorularla yeniden değerlendirilebilir.'
  , sources = sources || jsonb_build_array(jsonb_build_object('title','MEB Türkiye Yüzyılı Maarif Modeli - Geçmişin İnşa Sürecinde Tarih','url','https://tymm.meb.gov.tr/tarih-dersi/unite/26')),
  source_verified=true, needs_review=false, published=true, updated_at=now()
where slug='tarih-bilimi-konusu-yontemi'
  and lesson_content not like '%## Tarih araştırmalarında dijitalleşme%';
