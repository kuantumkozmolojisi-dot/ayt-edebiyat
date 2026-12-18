export type TopicLesson = {
  summary: string;
  detail: string;
  exam_note: string;
};

export const topicLessons: Record<string, TopicLesson> = {
  "islamiyet-oncesi-turk-edebiyati": {
    summary: "İslamiyet öncesi Türk edebiyatı, sözlü gelenek ile yazılı kültürün birlikte izlendiği; destan, sav, sagu ve koşuk gibi ürünlerle Türklerin yaşayışını, inançlarını ve devlet anlayışını yansıtan dönemdir.",
    detail: `## Dönemin tarihî ve kültürel çerçevesi
- Türk edebiyatının İslamiyet öncesi ürünleri, Orta Asya'daki bozkır yaşamı, göçebe hayat, doğa koşulları, savaşlar, törenler ve toplum düzeniyle yakından ilişkilidir.
- Ürünler sözlü gelenekte kuşaktan kuşağa aktarılmış; yazıya geçirilen örneklerin bir bölümü çok daha sonraki yüzyıllarda kaydedilmiştir. Bu nedenle sözlü ürünlerin yazıya geçirildiği tarihi, ilk söylendikleri tarihle aynı kabul etme.
- Dönem genel olarak sözlü ve yazılı ürünler başlıkları altında incelenir. Bu ayrım, toplumun sözlü kültürden yazılı anıtlara geçişini anlamayı kolaylaştırır.

## Sözlü edebiyatın ortak özellikleri
- Şiirlerde hece ölçüsü, dörtlük nazım birimi ve yarım uyak yaygındır; kopuz eşliğinde ezgili söyleyiş öne çıkar.
- Şiir söyleyen kişiler için ozan, baksı, kam gibi adlar kullanılmıştır. Bu adlandırmalar topluluklara ve dönemlere göre değişebilir.
- Doğa, aşk, yiğitlik, av, şölen, ölüm, yas ve toplumsal hafıza temel konulardır.
- Sözlü ürünlerin dili, gündelik konuşmaya yakın ve somut anlatımlıdır. Kalıplaşmış söyleyişler, tekrarlar ve ses uyumu ezberlenip aktarılmasını kolaylaştırır.

## Sözlü ürünler: sav, sagu, koşuk ve destan
- Sav: Atasözü niteliğindeki özlü sözlerdir. Toplumun deneyimini, gözlemini ve hayat görüşünü kısa bir anlatımla aktarır. Sav örnekleri Dîvânu Lugâti't-Türk'te de kaydedilmiştir.
- Sagu: Yuğ adı verilen yas törenlerinde ölen kişinin ardından söylenen ağıt türüdür. Ölen kişinin yiğitliği, erdemleri ve ölümünden duyulan acı anlatılır. En bilinen örneklerden biri Alp Er Tunga Sagusu'dur.
- Koşuk: Sığır (av) ve şölen (ziyafet) çevresinde söylenen, aşkı, doğayı ve kahramanlığı işleyen ezgili şiirlerdir. İslamiyet sonrasındaki koşma ile ad benzerliği olsa da tarihî bağlamları farklıdır.
- Destan: Bir toplumu derinden etkileyen savaş, göç, kıtlık, kahramanlık veya türeyiş gibi olayları olağanüstü unsurlarla anlatan uzun anlatılardır. Sözlü gelenekte oluşur; yazıya geçirilmiş biçimleri farklılaşabilir.

## Törenleri ve ürünleri eşleştir
- Sığır: Av törenidir; koşukların söylendiği ortamlardan biridir.
- Şölen: Ziyafet ve toplu kutlama törenidir; koşuklarla ilişkilidir.
- Yuğ: Ölümün ardından yapılan yas törenidir; sagunun söylendiği ortamdır.
- Sav bir tören türü değildir; atasözü niteliğinde sözlü üründür.

## Destanlar ve ilişkilendirildikleri topluluklar
- Saka/İskit geleneği: Alp Er Tunga ve Şu anlatıları. Alp Er Tunga, İran kaynaklarında Afrâsiyâb adıyla anılan hükümdarla ilişkilendirilir.
- Hun geleneği: Oğuz Kağan Destanı. Günümüze ulaşan önemli yazılı biçimlerinden biri Uygur harfli Oğuz Kağan anlatısıdır.
- Göktürk geleneği: Bozkurt ve Ergenekon destanları. Ergenekon, kuşatılmış bir yurttan çıkış ve yeniden güçlenme düşüncesiyle anlatılır.
- Uygur geleneği: Türeyiş ve Göç destanları. Göç anlatısında kutsal taşın ülkeden çıkarılmasıyla başlayan felaket ve göç motifi öne çıkar.
- Destan adları ile topluluk eşleştirmesi sınavda sık kullanılır; anlatıların tarihî belge değil, tarihî hafızayı taşıyan edebî metinler olduğu unutulmamalıdır.

## Yazılı dönem: Orhon Yazıtları
- Kül Tigin Yazıtı 732, Bilge Kağan Yazıtı 735 yılına tarihlenir. Tonyukuk yazıtlarının dikiliş tarihi için yaklaşık tarihler verilir; kesinlik derecesi diğer iki yazıttan farklıdır.
- Yazıtlar II. Göktürk Kağanlığı'nın siyasi mücadelesini, devlet yönetimini, halkın birliğini ve bağımsızlığın önemini anlatır. Tarihî bilgiyle söylev ve öğüt iç içedir.
- Kül Tigin Yazıtı, Kül Tigin'in anısına ağabeyi Bilge Kağan tarafından diktirilmiştir. Bilge Kağan Yazıtı ise onun ölümünden sonra oğlu Tengri Kağan döneminde dikilmiştir.
- Tonyukuk Yazıtı, devlet adamı Tonyukuk'un ağzından anlatılan birinci kişi söyleyişiyle ayrılır. Tonyukuk olayların içinde yer alan bir devlet aklı olarak konuşur.
- Kül Tigin ve Bilge Kağan yazıtlarının metninin hazırlanması ve taşlara kazınması Yolluğ Tigin adıyla ilişkilendirilir. Bu kişiyi yazıtlarda anlatılan hükümdarlarla karıştırma.
- Yazıtlar Göktürk (runik) harfleriyle, Eski Türkçe yazılmıştır. Vilhelm Thomsen yazıyı 1893'te çözmüştür.

## Uygur dönemi ve dinî çevre
- Uygurların farklı dönemlerde Maniheizm ve Budizm gibi inanç çevreleriyle temas etmesi, yazılı edebiyatın konu ve türlerini etkilemiştir.
- Altun Yaruk ve Sekiz Yükmek, Budist çevrede oluşmuş dinî-öğretici metinlerdir. Kalyanamkara ve Papamkara, iyilik-kötülük karşıtlığı üzerinden ilerleyen Budist anlatı örneğidir.
- Irk Bitig, fal ve kehanet yorumları içeren eski Türkçe bir eserdir; diğer birçok Uygur metninden farklı olarak Göktürk/runik harfleriyle yazılmış olmasıyla dikkat çeker.
- Aprın Çor Tigin, Maniheist Uygur çevresinde adı bilinen erken dönem Türk şairlerinden biridir. Ona bağlanan şiirler arasında Mani'yi öven şiir ve “Sevgili” adlı lirik şiir anılır; şiirlerin sayısı ve “ilk” nitelemesi kaynakların kapsamına göre dikkatle kullanılmalıdır.

## Kaynak ve çalışma notu
- OGM Materyal, Türk Dili ve Edebiyatı 10: https://ogmmateryal.eba.gov.tr/kitap/telafi-egitimi/egitim-materyalleri/tde/10/tde.pdf
- TDV İslâm Ansiklopedisi, Orhon Yazıtları: https://islamansiklopedisi.org.tr/orhon-yazitlari
- TDV İslâm Ansiklopedisi, Atasözü: https://islamansiklopedisi.org.tr/atasozu`,
    exam_note: `Sav = atasözü; sagu = yuğ töreninde ağıt; koşuk = av/şölen çevresinde ezgili şiir; destan = olağanüstü unsurlu uzun anlatı.
Sığır ve şölen koşukla, yuğ sagu ile eşleştirilir.
Alp Er Tunga ve Şu: Saka; Oğuz Kağan: Hun; Bozkurt ve Ergenekon: Göktürk; Türeyiş ve Göç: Uygur.
Kül Tigin 732, Bilge Kağan 735; yazıtların dili Eski Türkçe, alfabesi Göktürk alfabesidir. Thomsen yazıyı 1893'te çözmüştür.
Yolluğ Tigin'i, yazıtların metin ve kazıma süreciyle; Tonyukuk'u kendi yazıtının anlatıcı/öznesi olmasıyla hatırla.
Altun Yaruk ve Sekiz Yükmek Budist çevreye; Uygur metinlerinin bir bölümü Maniheist çevreye aittir.`
  },

  "gecis-donemi-eserleri": {
    summary: "Geçiş Dönemi, Türklerin İslamiyet'i kabul ettiği Karahanlı çevresinde eski Türk kültürü ile İslamî düşüncenin birleştiği; dört temel eserin dil, tür ve amaç bakımından öne çıktığı dönemdir.",
    detail: `## Geçiş Dönemi neden önemlidir?
- 11. ve 12. yüzyıllarda gelişen bu edebiyat, İslamiyet öncesi Türk kültüründen gelen dil ve anlatım özellikleriyle İslamî kavramları bir araya getirir.
- Karahanlı Türkçesiyle verilen eserler, Türkçenin din, devlet yönetimi, sözlükçülük ve tasavvuf gibi farklı alanlarda yazı dili olarak kullanıldığını gösterir.
- Dört temel eser; Kutadgu Bilig, Dîvânu Lugâti't-Türk, Atebetü'l-Hakâyık ve Dîvân-ı Hikmet'tir. Yazar-eser, amaç, dil ve ölçü eşleştirmeleri önemlidir.

## Kutadgu Bilig — Yusuf Has Hacib
- 1069-1070 dolaylarında tamamlanarak Karahanlı hükümdarına sunulmuştur. Adı “mutluluk veren bilgi” veya “kutlu olma bilgisi” biçiminde açıklanır.
- Karahanlı Türkçesiyle, aruz ölçüsü ve mesnevi nazım biçimiyle yazılmış didaktik/siyasetname niteliğinde bir eserdir.
- Devlet yönetimi, adalet, akıl, mutluluk, ahlak ve hükümdarın sorumlulukları üzerinde durur. Yalnızca öğüt kitabı değil, ideal toplum ve devlet düzeni tasarımıdır.
- Dört sembolik kişi üzerinden ilerler: Kün Togdı adaleti/hükümdarı; Ay Toldı saadet ve kutu; Ögdülmiş akıl ve bilgeliği; Odgurmış akıbet ve kanaati temsil eder.
- Türk edebiyatında İslamî dönemin ilk büyük mesnevisi ve ilk siyasetname örneklerinden biri kabul edilir.

## Dîvânu Lugâti't-Türk — Kâşgarlı Mahmud
- 11. yüzyılda Araplara Türkçe öğretmek ve Türkçenin zenginliğini göstermek amacıyla Arapça yazılmıştır.
- Türkçenin bilinen ilk kapsamlı sözlüğü ve dil bilgisi kaynaklarından biridir. Yalnızca sözlük değildir; Türk boyları, ağız özellikleri, atasözleri, şiir parçaları ve kültürel bilgiler de içerir.
- Eserde Türk boylarının yaşadığı bölgeleri gösteren meşhur bir harita bulunur.
- Sav ve koşuk örnekleri, daha eski sözlü edebiyat ürünlerinin günümüze ulaşmasını sağlamıştır.
- Yazarın amacı ile eserin dilini karıştırma: Türkçeyi öğretmek için yazıldığı hâlde eser Arapçadır.

## Atebetü'l-Hakâyık — Edib Ahmed Yüknekî
- Adı “hakikatlerin eşiği” anlamına gelir. Ahlak, bilgi, cömertlik, alçak gönüllülük ve dilin korunması gibi konuları işler.
- Öğüt verici, didaktik bir eserdir; İslamî ahlak ve düşünce dünyasını Türkçe şiirle aktarır.
- Karahanlı Türkçesinin önemli eserlerindendir. Aruz ve nazım düzeni bakımından klasik İslamî şiirin etkisini taşır.
- Eserin nüshaları ve yazılış tarihi konusunda ayrıntılar farklı araştırmalarda tartışılabildiğinden kesin olmayan ayrıntıları ezber bilgi gibi sunmamak gerekir.

## Dîvân-ı Hikmet — Ahmed Yesevî
- Ahmed Yesevî'nin dinî-tasavvufi şiirlerine “hikmet” denir; eser bu hikmetlerin bir araya gelmesiyle anılır.
- Allah sevgisi, Peygamber sevgisi, nefis terbiyesi, dünya hayatının geçiciliği ve ahlaklı yaşama gibi temalar öne çıkar.
- Halkın anlayabileceği söyleyişe yönelmesi ve hece ölçüsünün yaygın kullanımı, eserin geniş kitlelere ulaşmasını sağlamıştır. Nüshalarda aruzla yazılmış parçalar ve sonraki dönemlerin dil özellikleri de görülebilir.
- Günümüze ulaşan nüshaların doğrudan Ahmed Yesevî'nin yaşadığı dönemin dilini aynen yansıtmadığı; aktarım sürecinde değişiklikler oluştuğu unutulmamalıdır.

## Dört eseri karşılaştır
- Kutadgu Bilig: Yusuf Has Hacib; devlet yönetimi ve mutluluk; mesnevi, aruz.
- Dîvânu Lugâti't-Türk: Kâşgarlı Mahmud; Türkçe sözlük ve dil-kültür kaynağı; Arapça yazılmıştır.
- Atebetü'l-Hakâyık: Edib Ahmed Yüknekî; ahlak ve öğüt; didaktik eser.
- Dîvân-ı Hikmet: Ahmed Yesevî; tasavvufî hikmetler; hece yaygındır.

## Kaynak ve çalışma notu
- OGM Materyal, 10. sınıf Türk Dili ve Edebiyatı: https://ogmmateryal.eba.gov.tr/panel/upload/etkilesimli/kitap/defterim/10/tde/files/basic-html/page15.html
- TDV İslâm Ansiklopedisi, Divan Edebiyatı: https://islamansiklopedisi.org.tr/divan-edebiyati
- TDV İslâm Ansiklopedisi, Karahanlılar: https://islamansiklopedisi.org.tr/karahanlilar`,
    exam_note: `Kutadgu Bilig = Yusuf Has Hacib; devlet yönetimi/siyasetname; mesnevi ve aruz.
Dîvânu Lugâti't-Türk = Kâşgarlı Mahmud; Türkçeyi Araplara öğretmek için Arapça yazılmış sözlük; harita ve şiir örnekleri içerir.
Atebetü'l-Hakâyık = Edib Ahmed Yüknekî; ahlak ve öğüt.
Dîvân-ı Hikmet = Ahmed Yesevî; tasavvufî hikmetler; hece ölçüsü yaygındır.
Kutadgu Bilig'deki sembolik kişiler: Kün Togdı (adalet), Ay Toldı (saadet/kut), Ögdülmiş (akıl), Odgurmış (akıbet/kanaat).
“Eser hangi dilde yazıldı?” sorusunda Dîvânu Lugâti't-Türk'ün Arapça olduğunu unutma.`
  },

  "halk-edebiyati": {
    summary: "Halk edebiyatı, halkın ortak söyleyişinden ve sözlü kültürden beslenir. Anonim, âşık tarzı ve dinî-tasavvufi (tekke) kolları; sade dil, ezgi ve toplumsal hafızayla öne çıkar.",
    detail: `## Halk edebiyatının genel çerçevesi
- Halk edebiyatı, halkın yaşamı, inancı, sevinci, acısı ve değerleriyle iç içe gelişir. Sözlü aktarım, ezgi ve günlük konuşma diline yakınlık belirgindir.
- Şiirde dörtlük ve hece ölçüsü yaygındır; 7'li, 8'li ve 11'li kalıplar sık kullanılır. Bununla birlikte aruzla yazılmış halk şiiri örnekleri de vardır.
- Halk edebiyatı genellikle anonim halk şiiri, âşık tarzı halk şiiri ve dinî-tasavvufi (tekke) halk şiiri olarak üç kolda incelenir.

## Anonim halk şiiri
- Ürünü söyleyen ilk kişi bilinmeyen, zaman içinde toplumun ortak hafızasında şekillenen ürünlerdir. Mani, türkü, ninni ve ağıt bu alanda anılır.
- Mani çoğunlukla dört dizeden ve 7'li hece ölçüsünden oluşur. İlk iki dize hazırlık/uyak işlevi görebilir; asıl duygu veya düşünce son iki dizede yoğunlaşır. Yaygın uyak düzeni aaxa olsa da farklı örnekler bulunur.
- Türkü, bent ve kavuştak (bağlama/nakarat) bölümlerinden oluşabilir; ezgi temel ayırt edici unsurudur. Konuları aşk, ayrılık, gurbet, doğa ve toplumsal olaylar olabilir.
- Ninni çocukları uyutmak için söylenir; ağıt ölüm, ayrılık veya büyük felaket karşısındaki acıyı dile getirir.

## Âşık tarzı halk şiiri
- Şairi bellidir; âşıklar şiirlerini çoğunlukla saz eşliğinde söyler, gelenek içinde usta-çırak ilişkisiyle yetişir.
- Koşma genellikle 11'li heceyle ve dörtlüklerle kurulur. Aşk ve doğa konulu güzelleme, yiğitlik konulu koçaklama, eleştiri/yergi konulu taşlama ve ölüm konulu ağıt başlıca türlerdir.
- Semai çoğunlukla 8'li heceyle söylenir; varsağıda “bre, hey, behey” gibi ünlemler ve yiğitçe söyleyiş görülebilir.
- Destan, âşık şiirinde uzun dörtlük dizileriyle toplumsal olayları, savaşları, afetleri veya olağanüstü durumları anlatabilir. Bu, anonim/epik destan kavramıyla aynı kullanıma sahip değildir.
- Karacaoğlan aşk ve doğa şiirleriyle; Köroğlu yiğitlik ve kahramanlık söyleyişiyle; Dadaloğlu göçebe Türkmen hayatı ve özgürlük duygusuyla; Âşık Veysel doğa, insan ve yaşam üzerine şiirleriyle tanınır.

## Dinî-tasavvufi (tekke) halk şiiri
- İslamî düşünceyi ve tasavvuf anlayışını geniş kitlelere ulaştırmayı amaçlar. Allah ve Peygamber sevgisi, insanın olgunlaşması, nefis terbiyesi ve birlik düşüncesi işlenir.
- İlahi, nefes, deme, nutuk ve şathiye gibi türler bu çevrede görülür. Tür adları tarikat ve yörelere göre farklılaşabilir.
- Yunus Emre ilahi ve tasavvufi şiirleriyle; Hacı Bektaş Veli düşünce geleneğiyle; Kaygusuz Abdal Bektaşi şiiriyle; Pir Sultan Abdal nefesleri ve toplumsal duyarlığıyla öne çıkar.
- İlahi genel dinî-tasavvufi şiirdir; nefes özellikle Bektaşi çevresiyle ilişkilidir. Şathiye, tasavvufi düşünceyi şaşırtıcı, mizahi veya görünüşte aykırı bir dille anlatabilir.

## Halk anlatıları ve Dede Korkut
- Dede Korkut anlatıları Oğuz Türklerinin yaşayışını, aile ve toplum düzenini, yiğitlik ve değerlerini yansıtır. Nazım-nesir karışık anlatım, destansı unsurlar ve Dede Korkut'un kopuzuyla öğüt veren konumu ayırt edicidir.
- Kitabın Dresden ve Vatikan nüshaları başta olmak üzere yazma geleneği vardır; yaygın metin geleneğinde on iki boy bulunur. Anlatıların oluşum süreci yazıya geçirilmesinden çok daha eskidir.
- Halk hikâyesi, aşk veya kahramanlık çevresinde gelişen; nazım ve nesri bir arada kullanabilen daha geç dönem anlatı türüdür. Kerem ile Aslı ve Âşık Garip örnek olarak anılır.

## Biçim, tür ve sanatçı ayrımını yap
- Nazım biçimi, şiirin dış yapısıyla (dize sayısı, bent, uyak örgüsü, ölçü) ilgilidir: koşma, semai, mani gibi.
- Nazım türü, şiirin işlediği konu ve söyleyiş amacıdır: güzelleme, koçaklama, taşlama, ağıt gibi.
- Bir koşma biçimiyle yazılmış şiir güzelleme türünde olabilir; biçim ile türü birbirine karıştırma.

## Kaynak ve çalışma notu
- OGM Materyal, Halk Edebiyatı: https://ogmmateryal.eba.gov.tr/panel/upload/etkilesimli/kitap/defterim/10/tde/files/basic-html/page95.html
- TDV İslâm Ansiklopedisi, Âşık Edebiyatı: https://islamansiklopedisi.org.tr/asik-edebiyati
- TDV İslâm Ansiklopedisi, Tekke Edebiyatı: https://islamansiklopedisi.org.tr/tekke-edebiyati`,
    exam_note: `Anonim halk şiiri: söyleyeni bilinmez; mani, türkü, ninni, ağıt.
Âşık tarzı: şairi bellidir, saz ve usta-çırak geleneği öne çıkar.
Tekke şiiri: dinî-tasavvufi içerik; ilahi, nefes, nutuk, şathiye.
Koşma çoğunlukla 11'li; semai çoğunlukla 8'li heceyle yazılır. Mani genellikle 7'li hece ve dört dizedir.
Güzelleme = sevgi/doğa; koçaklama = yiğitlik; taşlama = eleştiri; ağıt = ölüm/acıyı anlatır.
Yunus Emre = tekke; Karacaoğlan = âşık tarzı; Âşık Veysel = âşık geleneği.
Nazım biçimi dış yapı, nazım türü konu ve amaçtır. Dede Korkut boyları nazım-nesir karışık anlatımıyla tanınır.`
  },

  "divan-edebiyati": {
    summary: "Divan edebiyatı, klasik İslam medeniyetinin estetik anlayışı içinde gelişen; aruz, mazmun, geleneksel nazım biçimleri ve işlenmiş Osmanlı Türkçesiyle şekillenen yazılı edebiyat geleneğidir.",
    detail: `## Tarihî ve kültürel zemin
- Klasik Türk edebiyatı, Anadolu ve Osmanlı sahasında yüzyıllar boyunca Arap ve özellikle Fars edebiyatıyla etkileşim içinde gelişmiştir. İslamî kültür, medrese eğitimi, saray ve şehir çevreleri bu geleneğin oluşumunda etkilidir.
- “Divan edebiyatı” adı, şairlerin şiirlerini divan adı verilen kitaplarda toplamalarıyla ilişkilidir. “Klasik Türk edebiyatı” ve “yüksek zümre edebiyatı” adları da kullanılır; bu adlar geleneğin farklı yönlerini vurgular.
- Tek bir dönemde ortaya çıkıp bitmez; 13. yüzyıldan 19. yüzyıla uzanan uzun bir gelenektir. Dönemlere ve yüzyıllara göre dil, üslup ve konu anlayışı değişir.

## Dil, ölçü ve nazım düzeni
- Şiirde aruz ölçüsü temel ölçüdür. Aruz, açık-kapalı hece düzenine dayanır; kalıp bilgisi şiirin ritmini ve vezin yapısını belirler.
- Beyit çok yaygın nazım birimidir; ancak murabba, muhammes, müseddes ve terkibibent gibi bentlerle kurulan biçimler de vardır. Dolayısıyla bütün Divan şiirini yalnızca beyit esasına indirgeme.
- Osmanlı Türkçesinde Arapça ve Farsça kelime ve tamlamalar yaygındır. Bununla birlikte her şairin dili aynı derecede ağır değildir; sade söyleyişe yaklaşan örnekler de bulunur.
- Şiirde ahenk; aruzun yanında kafiye, redif, ses tekrarları ve söz sanatlarıyla kurulur.

## Mazmun ve hayal dünyası
- Mazmun, klasik şiirde ortak kültür ve gelenek içinde anlam kazanan kalıplaşmış imge ve çağrışımlardır. Örneğin gül sevgiliyi, bülbül âşığı, pervane kendini ateşe atan âşığı çağrıştırabilir.
- Sevgili çoğu zaman idealize edilir; gül-bülbül, şem-pervane, ok-yay, kadeh-saki gibi imge ilişkileri şiirler arasında ortak bir söz varlığı oluşturur.
- Mazmunu yalnızca ezberlenmiş sembol olarak görme: Şair, geleneğin ortak imge dünyasını özgün söyleyiş ve anlam ilişkileriyle yeniden kurar.

## Başlıca nazım biçimleri ve türleri
- Gazel: Genellikle aşk, güzellik, şarap, tasavvuf ve hayat üzerine yazılır; beyitlerle kurulur. İlk beyit matla, son beyit makta, şairin mahlasını kullandığı beyit mahlas beyti, en güzel beyit beytü'l-gazel/beytü'l-kaside olarak anılabilir.
- Kaside: Çoğunlukla bir kişiyi veya değeri övmek amacıyla yazılır; dinî ve toplumsal konular da işlenebilir. Nesib/teşbib, girizgâh, methiye, tegazzül, fahriye ve dua gibi bölümleri bulunabilir; her kasidede bütün bölümlerin bulunması şart değildir.
- Mesnevi: Her beyit kendi içinde uyaklıdır (aa / bb / cc); uzun hikâye, aşk, din, ahlak ve tarih anlatıları için elverişlidir.
- Rubai ve tuyuğ: Dört dizelik nazım biçimleridir. Rubai İran edebiyatı kökenli; tuyuğ Türk edebiyatına özgü kabul edilen biçimdir.
- Şarkı: Bentlerle kurulur; bestelenmeye elverişlidir ve özellikle Nedim'le anılır. Murabba ve diğer bentli biçimler de klasik şiirde yer alır.

## Nesir geleneği
- Divan nesri; süslü, sanatlı ve yer yer ağır bir dil kullanabilir. Ancak sade nesir, orta nesir ve süslü nesir gibi farklı anlatım düzeyleri vardır.
- Tarih, tezkire, seyahatname, münşeat, siyasetname ve dinî eserler nesir alanının önemli türleridir.
- Tezkireler şairlerin hayatı ve eserleri hakkında bilgi veren biyografik kaynaklardır. Latîfî Tezkiresi ve Sehî Bey Tezkiresi edebiyat tarihi için önem taşır.

## Yüzyıllara göre öne çıkan sanatçılar
- 13-14. yüzyıllar: Hoca Dehhânî, Ahmedî ve Şeyhî gibi isimler klasik şiir geleneğinin erken gelişimini temsil eder.
- 15. yüzyıl: Necâtî Bey, sade ve atasözü/deyiş etkili söyleyişiyle; Ali Şîr Nevâî ise Çağatay Türkçesinin büyük şair ve düşünürü olarak öne çıkar.
- 16. yüzyıl: Fuzûlî aşk ve ıstırap; Bâkî güçlü şiir dili ve ihtişamlı söyleyişle tanınır. Hayâlî Bey ve Taşlıcalı Yahyâ da dönemin önemli adlarıdır.
- 17. yüzyıl: Nef'î kaside ve fahriye; Nâbî hikemî şiir; Nâilî ve Neşâtî Sebk-i Hindî etkisiyle anılır.
- 18. yüzyıl: Nedim, Lale Devri ve şarkı; Şeyh Gâlib, Hüsn ü Aşk ve Sebk-i Hindî ile öne çıkar.
- Bu eşleştirmeler temsil gücü yüksek örneklerdir; sanatçıların üretimleri tek bir konu veya biçimle sınırlı değildir.

## Kaynak ve çalışma notu
- TDV İslâm Ansiklopedisi, Divan Edebiyatı: https://islamansiklopedisi.org.tr/divan-edebiyati
- OGM Materyal, Türk Dili ve Edebiyatı: https://ogmmateryal.eba.gov.tr/panel/upload/etkilesimli/kitap/defterim/10/tde/files/basic-html/page128.html`,
    exam_note: `Divan şiirinin temel ölçüsü aruzdur; beyit çok yaygındır ama bentli nazım biçimleri de vardır.
Mazmun = gelenek içinde ortak çağrışım kazanan kalıplaşmış imge.
Gazel: matla ilk, makta son beyit; mesnevi: aa / bb / cc uyak; kaside: övgü amacı ve bölümler.
Rubai İran kökenli; tuyuğ Türk edebiyatına özgü kabul edilir. Şarkı, Nedim ve Lale Devri ile sık eşleştirilir.
Fuzûlî = aşk/ıstırap; Bâkî = güçlü ve ihtişamlı söyleyiş; Nef'î = kaside/fahriye; Nâbî = hikemî şiir; Nedim = şarkı; Şeyh Gâlib = Hüsn ü Aşk.
Divan nesrinde tezkire şair biyografilerini ve eserlerini tanıtan kaynak türüdür.`
  },

  "divan-nazim-sekilleri": {
    summary: "Divan şiiri nazım biçimleri, beyitlerle kurulanlar ve bentlerle kurulanlar olarak incelenir. Şekli belirleyen ölçü, dize/bent düzeni ve uyak örgüsüdür; tür ise şiirin konusuyla ilgilidir.",
    detail: `## Nazım biçimini nasıl tanırsın?
- Nazım biçimi şiirin dış kuruluşuyla ilgilidir: nazım birimi, dize veya beyit sayısı, bentlerin düzeni, uyak örgüsü ve bazı biçimlerde ölçü belirleyicidir.
- Nazım türü ise içerik ve amaçla ilgilidir. Örneğin gazel bir biçimdir; aşk, tasavvuf veya şarap konulu olabilir. Kaside biçimi içinde tevhit, münacat, naat veya methiye türünde şiirler yazılabilir.
- Bir şiirin yalnızca konusuna bakarak nazım biçimine karar verme; önce yapı ve uyak düzenini incele.

## Beyitlerle kurulan nazım biçimleri
- Gazel: Genellikle 5-15 beyit arasında kabul edilen, ilk beyti kendi içinde uyaklı (aa), sonraki beyitleri ikinci dize üzerinden aynı uyağa bağlanan (ba / ca / da) şiirdir. Aşk, güzellik, şarap, tasavvuf ve hayat konuları işlenebilir.
- Kaside: Genellikle bir kişiyi veya değeri övmek üzere yazılır; gazelle benzer uyak düzeni vardır ancak daha uzundur. Nesib/teşbib, girizgâh, methiye, tegazzül, fahriye ve dua bölümleri bulunabilir.
- Mesnevi: Her beyit kendi içinde uyaklıdır (aa / bb / cc). Uzun olay ve düşünce anlatılarına imkân verir; mesneviyle yazılmış eserler birden çok bölümden oluşabilir.
- Kıta: İlk beyitinin dizeleri genellikle birbiriyle uyaklı değildir; ikinci dizeler kendi arasında ve sonraki beyitlerin ikinci dizeleriyle uyaklanır (xa / xa / xa). Düşünce, öğüt, tarih düşürme ve yergi gibi konular işlenebilir.
- Müstezat: Gazel veya başka bir nazım biçiminin dizelerine kısa ek dizeler eklenmesiyle oluşan biçimdir. Uzun ve kısa dizeler birlikte kullanılır.

## Bentlerle kurulan nazım biçimleri
- Murabba: Dörder dizelik bentlerden oluşur. Uyak düzeni şiire göre değişebilir; bentlerin son dizeleri ortak uyakla bağlanabilir.
- Muhammes: Beş dizelik bentlerden oluşur. Tahmis adı verilen uygulamada bir şair başka bir şairin gazelinin her beytine üç dize ekleyerek beş dizelik bent oluşturabilir.
- Müseddes: Altı dizelik bentlerden meydana gelir.
- Terkibibent: Bentlerden oluşur; her bendin sonunda vasıta beyti bulunur ve bu beyit her bendin sonunda değişir.
- Terciibent: Terkibibente benzer; ancak vasıta beyti her bent sonunda aynen tekrarlanır.
- Şarkı: Bentlerle kurulur, bestelenmeye elverişlidir; nakarat/kavuştak niteliğindeki tekrarlar görülebilir. Nedim'le özdeşleşmiştir.

## Dört dizelik biçimler: rubai ve tuyuğ
- Rubai, dört dizeden oluşur; genellikle aaxa veya aaaa uyak düzeni kullanılır. Felsefi düşünce, hayat, kader ve aşk gibi konular işlenebilir. İran edebiyatından alınmıştır.
- Tuyuğ, dört dizeden oluşur ve rubaiye benzer; Türk edebiyatına özgü bir biçim olarak tanıtılır. Cinaslı uyak kullanımına elverişlidir.
- Rubai ve tuyuğda dize sayısı aynıdır; köken ve tarihî gelenek açısından ayrılırlar.

## Gazel ve kaside bölümleri
- Gazelde matla ilk beyit, makta son beyittir. Mahlas beyti şairin mahlasını kullandığı beyittir; çoğu zaman sonlara doğru bulunur.
- Kasidede nesib/teşbib girişte konuya hazırlık yapar; girizgâh methiyeye geçiştir; methiye övgüdür; tegazzül kaside içinde gazel söylemektir; fahriye şairin kendisini övmesidir; dua kapanış bölümüdür.
- Kasidenin bütün bölümleri her eserde aynı sırayla veya eksiksiz bulunmayabilir. Bölüm işlevlerini öğrenmek, mekanik sıralamayı ezberlemekten daha yararlıdır.

## Kaynak ve çalışma notu
- OGM Materyal, Divan Şiiri Nazım Biçimleri: https://ogmmateryal.eba.gov.tr/panel/upload/etkilesimli/kitap/defterim/10/tde/files/basic-html/page128.html
- OGM Materyal, nazım şekilleri sunusu: https://ogmmateryal.eba.gov.tr/panel/upload/kitap/5aseoddzwli.pdf`,
    exam_note: `Gazel: beyit, aa / ba / ca; matla ilk, makta son beyit.
Kaside: övgü; nesib/teşbib, girizgâh, methiye, tegazzül, fahriye, dua.
Mesnevi: aa / bb / cc; uzun anlatı için elverişlidir.
Kıta: ilk beyit çoğunlukla kendi içinde uyaklı değildir; xa / xa düzeniyle tanınır.
Murabba 4, muhammes 5, müseddes 6 dizelik bentlerden oluşur.
Terkibibentte vasıta beyti değişir; terciibentte tekrar edilir.
Rubai İran kökenli; tuyuğ Türk edebiyatına özgüdür ve cinaslı uyakla ilişkilendirilir.
Nazım biçimi dış yapı, nazım türü konu/amaçtır.`
  },

  "tanzimat-1-donem": {
    summary: "Tanzimat I. Dönem (1860-1876), gazeteyle güçlenen yeni edebiyatın toplumsal faydayı, vatanı, hürriyeti ve adaleti öne çıkardığı; Batılı türlerin tanıtıldığı ilk kuşaktır.",
    detail: `## Dönemin başlaması ve tarihî zemin
- Tanzimat Fermanı 1839'da ilan edilmiş, Batılılaşma ve yenileşme hareketleri devlet ve toplum hayatında hız kazanmıştır. Edebî dönemin başlangıcı ise genellikle 1860'ta Tercümân-ı Ahvâl gazetesinin yayımlanmasıyla ilişkilendirilir.
- Tercümân-ı Ahvâl, Agâh Efendi ile Şinasi'nin çıkardığı ilk özel Türk gazetesi kabul edilir. Gazete, fikirlerin daha geniş bir okur kitlesine ulaşmasında ve makale türünün gelişmesinde belirleyici olmuştur.
- Dönemin yazarları edebiyatı toplumu eğitmenin, bilinçlendirmenin ve yeni fikirleri yaymanın aracı olarak görür.

## Sanat anlayışı ve dil
- Genel eğilim “sanat toplum içindir” düşüncesidir. Vatan, millet, hürriyet, adalet, eşitlik, hak, kanun ve eğitim gibi toplumsal kavramlar öne çıkar.
- Halkın anlayacağı bir dil hedeflenir; ancak şiir ve düzyazıda sadeleşme her zaman aynı ölçüde gerçekleşmez. Arapça ve Farsça kelime ve tamlamalar kullanılmaya devam eder.
- Şiirde içerik yenileşirken nazım biçimlerinde divan şiiri geleneği bir süre daha sürer. Batı edebiyatından alınan tür ve düşünceler yerli edebiyatla bir arada bulunur.

## Şinasi: gazetecilik, tiyatro ve düşünce yazısı
- Şinasi, Agâh Efendi ile Tercümân-ı Ahvâl'i çıkarmış; daha sonra Tasvîr-i Efkâr gazetesini yayımlamıştır.
- Tercümân-ı Ahvâl Mukaddimesi, edebiyatımızda makale türünün ilk önemli örneği kabul edilir.
- Şair Evlenmesi, Batılı anlamda Türk tiyatrosunun ilk yerli örneği kabul edilen tek perdelik komedidir. Görücü usulü evliliği eleştirir.
- Şinasi'nin dilde açıklık, akıl ve toplumsal faydaya önem veren tavrı dönemin yenileşme düşüncesini temsil eder.

## Namık Kemal ve Ziya Paşa
- Namık Kemal, hürriyet, vatan ve millet düşüncelerini şiir, tiyatro ve makalelerinde işler. Vatan yahut Silistre tiyatrosu ve İntibah romanı temel eserlerindendir; Cezmi tarihî roman örneğidir.
- Ziya Paşa, şiir ve düşünce yazılarında eski-yeni çatışmasını yansıtır. Terkibibent ve Terciibent şiirleri, Zafernâme ve Harâbât önemli eserleridir.
- Ziya Paşa'nın Şiir ve İnşa makalesi halk şiirini ve sade dili savunur gibi görünürken Harâbât antolojisinde divan şiirini öne çıkarması, düşüncesindeki değişim ve çelişki tartışmalarına konu olmuştur.

## Roman, hikâye ve tiyatrodaki yenilik
- İlk Türkçe yerli roman kabul edilen Şemsettin Sami'nin Taaşşuk-ı Talat ve Fitnat'ı 1872-1873'te yayımlanmıştır. Roman türünün ilk örneklerinde teknik kusurlar ve yazarın araya girerek açıklama yapması yaygındır.
- Ahmet Mithat Efendi, Felâtun Bey ile Râkım Efendi ve Hasan Mellah gibi eserlerinde okuyucuya bilgi veren, öğretici ve hareketli anlatımıyla tanınır.
- Namık Kemal'in İntibah'ı edebî roman geleneğinde önemli bir eşiktir; Cezmi tarihî roman örneğidir.
- Tiyatro, toplumu eğitmek ve düşünceyi yaymak için önemli görülür. Şair Evlenmesi'nin ardından Namık Kemal'in Vatan yahut Silistre'si gibi eserler sahne ve okur çevresinde etkili olur.

## Şiir ve eleştiri
- Şinasi, Namık Kemal ve Ziya Paşa divan şiirinin nazım biçimlerinden yararlanırken yeni kavram ve konuları şiire taşır.
- Namık Kemal'in eski şiir anlayışını eleştiren yazıları, yeni edebiyatın düşünsel zeminini oluşturur.
- Dönemin genel özelliklerini anlatırken sanatçıları tek bir kalıba sıkıştırma: Ahmet Mithat'ın öğretici anlatımı, Namık Kemal'in coşkulu üslubu ve Şinasi'nin akılcı yaklaşımı farklıdır.

## Kaynak ve çalışma notu
- OGM Materyal, Tanzimat Dönemi Şiiri: https://ogmmateryal.eba.gov.tr/panel/upload/fasikul/mmlq1nvzyve.pdf
- OGM Materyal, Türk Dili ve Edebiyatı 10: https://ogmmateryal.eba.gov.tr/panel/upload/etkilesimli/kitap/defterim/10/tde/files/basic-html/page15.html`,
    exam_note: `Edebî dönem 1860'ta Tercümân-ı Ahvâl ile başlatılır; gazete Agâh Efendi ve Şinasi'yle ilişkilidir.
Şinasi: Şair Evlenmesi (ilk yerli tiyatro), Tercümân-ı Ahvâl Mukaddimesi (ilk makale örneği), Tasvîr-i Efkâr.
Namık Kemal: Vatan yahut Silistre, İntibah, Cezmi; vatan-hürriyet.
Ziya Paşa: Terkibibent, Terciibent, Zafernâme, Harâbât; Şiir ve İnşa ile Harâbât arasındaki görüş farkı.
Taaşşuk-ı Talat ve Fitnat = Şemsettin Sami; ilk yerli Türk romanı kabul edilir.
Ahmet Mithat = Felâtun Bey ile Râkım Efendi; öğretici/ansiklopedik anlatım.
Birinci dönem için genel çizgi “toplum için sanat”tır; sadeleşme hedeflenmiş ama tam gerçekleşmemiştir.`
  },

  "tanzimat-2-donem": {
    summary: "Tanzimat II. Dönem (1876-1896), bireysel ve estetik konuların güçlendiği; roman ve tiyatroda teknik arayışların, realizm ve romantizm etkilerinin belirginleştiği ikinci kuşaktır.",
    detail: `## Dönemin yönelişi
- 1876'dan 1896'ya uzanan ikinci kuşakta siyasi baskı ve sansür ortamı, sanatçıların toplumsal konuları doğrudan işlemesini zorlaştırmıştır.
- Genel eğilim “sanat sanat içindir” düşüncesine yaklaşmak, bireysel duyguları ve estetik kaygıyı öne çıkarmaktır. Bu ayrım mutlak değildir; eserlerde toplumsal meseleler de görülür.
- Dil çoğu eserde ağır ve sanatlıdır. Batı edebiyatından alınan türler, anlatım teknikleri ve edebî eleştiri daha bilinçli biçimde uygulanmaya çalışılır.

## Recaizade Mahmut Ekrem
- Şiirde güzellik, ahenk ve biçim üzerinde durur; yenilikçi şiir anlayışını savunur. Takdir-i Elhan ve Talim-i Edebiyat edebiyat kuramı ve eleştiri açısından önemlidir.
- Araba Sevdası, Bihruz Bey üzerinden yüzeysel Batılılaşmayı ve alafranga özentisini eleştirir. Eser 1889'da yazılmış, 1896'da yayımlanmıştır; Türk romanında realist anlatımın önemli örneklerinden biridir.
- Recaizade, genç sanatçıları desteklemesi ve eski-yeni tartışmalarındaki etkisiyle de dönemin merkezindedir.

## Abdülhak Hâmid Tarhan
- Şiirde biçim ve konu bakımından yeniliklere yönelmiş; ölüm, tabiat, metafizik ve bireysel duyarlığı işlemiştir.
- Makber, eşinin ölümünün ardından yazılan ve ölüm düşüncesini derin biçimde ele alan şiir kitabıdır.
- Sahra, tabiatı işleyen şiirleriyle; Eşber, Finten ve Tarık tiyatro eserleriyle anılır. Tiyatrolarının bir bölümü sahnelenmekten çok okunmak üzere yazılmıştır.
- Hâmid'in şiirinde kalıp ve ölçü arayışları, geleneksel biçimlerden uzaklaşma eğilimi görülür.

## Roman ve hikâyede öne çıkanlar
- Samipaşazade Sezai'nin Sergüzeşt'i, esaret sorununu işler ve realist anlatıma yaklaşır. Küçük Şeyler, modern Türk hikâyeciliğinin gelişmesinde önemli kabul edilir.
- Nabizade Nâzım'ın Karabibik'i köy yaşamını konu alan öncü uzun hikâye/roman örneği olarak tanıtılır; kaynaklarda “ilk köy romanı” nitelemesi yaygındır. Zehra, natüralist etkiler taşıyan romanıdır.
- Mizancı Murad'ın Turfanda mı Yoksa Turfa mı? adlı romanı toplumsal ve fikrî meseleleri ele alır.
- Nabizade Nâzım'ın teknik ve gözlemci yönü, dönemde realizm ve natüralizm etkilerinin belirginleştiğini gösterir.

## Tiyatro ve edebî eleştiri
- Abdülhak Hâmid'in tiyatrolarında tarih, Doğu-Batı karşılaşması ve bireysel çatışmalar yer alır. Eserlerinin sahne tekniği her zaman sahnelenmeye uygun değildir.
- Recaizade'nin eleştiri ve edebiyat öğretimi alanındaki çalışmaları, yeni şiir anlayışının gelişmesine katkı sağlar.
- Bu dönemde Batı edebiyatındaki akımlar daha bilinçli izlenir; realizm ve natüralizm özellikle roman ve hikâye tartışmalarında öne çıkar.

## Birinci ve ikinci dönem arasındaki ana fark
- I. kuşakta vatan, hürriyet, adalet gibi toplumsal kavramlar ve halka ulaşma hedefi daha belirgindir.
- II. kuşakta bireysel temalar, estetik ve biçim arayışı güçlenir; dil genellikle ağırlaşır.
- Bu ayrım bir genellemedir; sanatçıların tüm eserleri aynı anlayışa indirgenemez.

## Kaynak ve çalışma notu
- OGM Materyal, Tanzimat Dönemi edebiyatı: https://ogmmateryal.eba.gov.tr/panel/upload/etkilesimli/kitap/defterim/10/tde/files/basic-html/page15.html
- OGM Materyal, Türk Dili ve Edebiyatı 11: https://ogmmateryal.eba.gov.tr/kitap/telafi-egitimi/egitim-materyalleri/tde/11/tde.pdf`,
    exam_note: `Recaizade Mahmut Ekrem: Araba Sevdası (Bihruz Bey), Talim-i Edebiyat, Takdir-i Elhan.
Abdülhak Hâmid: Makber, Sahra, Eşber, Finten, Tarık; ölüm ve metafizik temaları.
Samipaşazade Sezai: Sergüzeşt (esaret), Küçük Şeyler (hikâye).
Nabizade Nâzım: Karabibik (köy yaşamı/ilk köy romanı nitelemesi), Zehra (natüralist etki).
II. dönem genel çizgisi bireysel konular ve estetik kaygıdır; I. dönemden farklı olarak dil çoğunlukla ağırlaşır.
İntibah ile Araba Sevdası'nı karıştırma: İntibah Namık Kemal'e, Araba Sevdası Recaizade'ye aittir.`
  },

  "servet-i-funun": {
    summary: "Servet-i Fünun (Edebiyat-ı Cedide, 1896-1901), dergi çevresinde birleşen sanatçıların Batı edebiyatını örnek aldığı; şiir ve romanda teknik, biçim ve dil bakımından yenilik aradığı topluluktur.",
    detail: `## Topluluğun oluşumu ve ortamı
- Servet-i Fünun dergisi etrafında toplanan sanatçılar, 1896'dan itibaren Tevfik Fikret'in dergi yönetimindeki etkisiyle belirgin bir edebî topluluk hâline gelmiştir. Edebiyat-ı Cedide adı da bu topluluk için kullanılır.
- Dönem, II. Abdülhamid devrinin siyasi baskı ve sansür ortamında gelişmiştir. Sanatçılar toplumsal konulara doğrudan yönelmekte zorlanınca bireysel duyarlık, hayal kırıklığı, tabiat ve iç dünya temaları öne çıkmıştır.
- Topluluk 1896-1901 aralığıyla anılır; 1901'de dergi çevresindeki faaliyetlerin kesintiye uğraması ve topluluğun dağılması dönemin sonunu belirler.

## Sanat anlayışı, dil ve üslup
- “Sanat sanat içindir” anlayışı genel ilkedir. Sanat eseri estetik değer ve biçim bakımından özenle kurulmalıdır.
- Dil, Arapça-Farsça kelime ve tamlamaların yoğun kullanımı nedeniyle ağırlaşmıştır. Şiirde yeni tamlamalar, alışılmamış bağdaştırmalar ve musiki değeri taşıyan kelime seçimleri görülür.
- Fransız edebiyatı yakından izlenmiş; Parnasizm ve Sembolizm şiirde, Realizm ve Natüralizm roman ve hikâyede etkili olmuştur.
- Aruz ölçüsü kullanılmış; nazmın nesre yaklaştırılması (anlamın bir dizeyle sınırlı kalmayıp cümlelerin dizeler boyunca sürmesi) gibi biçim arayışları görülmüştür.

## Şiir: Tevfik Fikret ve Cenap Şahabettin
- Tevfik Fikret, biçim ve teknik yenilikleri, güçlü tasvirleri ve zamanla toplumsal eleştiriye yönelen şiirleriyle topluluğun önde gelen ismidir. Rübâb-ı Şikeste ve Haluk'un Defteri temel eserlerindendir; Sis şiiri İstanbul ve dönemin yönetim düzenine yönelik eleştirel bir imge kurar.
- Cenap Şahabettin, sembolist ve parnasyen duyarlıkla ilişkilendirilir. Elhân-ı Şitâ şiiri kış manzarasını musiki ve imgelerle kurması bakımından tanınır; Tâmât şiir kitabıdır.
- Şiirde tabiat, musiki, renk, ışık ve bireysel duygu dünyası önem kazanır. Anlamın kapalılaşması ve imge yoğunluğu okurun yorumunu gerekli kılar.

## Roman ve hikâye: Halit Ziya ve Mehmet Rauf
- Halit Ziya Uşaklıgil, roman tekniği, karakter çözümlemesi, mekân tasviri ve psikolojik derinlik bakımından Türk romanının gelişmesinde belirleyicidir.
- Mai ve Siyah, Ahmet Cemil'in sanat idealleri ile hayatın gerçekleri arasındaki çatışmasını işler. Aşk-ı Memnu, aile ve yasak aşk çevresinde gelişen psikolojik ve toplumsal bir romandır.
- Mehmet Rauf'un Eylül'ü, iç çözümlemeleri ve psikolojik çatışmalarıyla Türk edebiyatında ilk psikolojik roman olarak kabul edilir.
- Hikâyede Halit Ziya, Mehmet Rauf ve Hüseyin Cahit Yalçın gibi isimler teknik ve anlatım olanaklarını geliştirir.

## Diğer sanatçılar ve eserler
- Hüseyin Cahit Yalçın, eleştiri ve hikâyeleriyle; Ahmet Hikmet Müftüoğlu, hikâye ve dil arayışlarıyla; Süleyman Nazif ise şiir ve düzyazılarıyla topluluk çevresinde yer alır.
- Dönem sanatçıları aynı üslupta yazmaz; topluluk ortak estetik yönelim ve dergi çevresinde birleşir.
- Eserleri yazarla eşleştirirken Mai ve Siyah/Aşk-ı Memnu'nun Halit Ziya'ya, Eylül'ün Mehmet Rauf'a ait olduğunu özellikle ayırt et.

## Kaynak ve çalışma notu
- OGM Materyal, Servetifünun Romanı: https://ogmmateryal.eba.gov.tr/pdf-goster/176147
- OGM Materyal, Servetifünun topluluğu: https://ogmmateryal.eba.gov.tr/panel/upload/etkilesimli/kitap/turkdiliveedebiyati/10/unite5/files/basic-html/page23.html`,
    exam_note: `Servet-i Fünun / Edebiyat-ı Cedide: 1896-1901; dergi çevresi; “sanat sanat içindir”.
Şiir: aruz, ağır ve sanatlı dil, Parnasizm ve Sembolizm etkisi.
Tevfik Fikret: Rübâb-ı Şikeste, Haluk'un Defteri, Sis.
Cenap Şahabettin: Elhân-ı Şitâ, Tâmât.
Halit Ziya: Mai ve Siyah, Aşk-ı Memnu; Batılı roman tekniğinin gelişimi.
Mehmet Rauf: Eylül; ilk psikolojik roman kabul edilir.
Dönem romanında gözlem, mekân tasviri ve psikolojik çözümleme önemlidir.`
  },

  "fecr-i-ati": {
    summary: "Fecr-i Âti, 1909'da ortaya çıkan ve “Sanat şahsi ve muhteremdir” ilkesini benimseyen topluluktur. Servet-i Fünun estetiğini sürdürürken yeni bir edebî ortam kurmayı amaçlamıştır.",
    detail: `## Kuruluş ve tarih
- Fecr-i Âti, II. Meşrutiyet sonrasında genç şair ve yazarların bir araya gelmesiyle 1909'da ortaya çıkmıştır. İlk toplantı 20 Mart 1909'da yapılmış, topluluğun varlığı Servet-i Fünun dergisinde duyurulmuştur.
- Topluluk adını Faik Âli Ozansoy'un önerisiyle almıştır; “yarının şafağı” anlamına gelir. Ahmet Hâşim'in Sînâ-yı Emel önerisi kabul edilmemiştir.
- Ortak beyanname 1910'da yayımlanmış; topluluk sanatın ciddi bir uğraş olduğunu, Batı edebiyatının izlenmesini, çeviri ve eleştiri faaliyetlerinin geliştirilmesini savunmuştur.
- Topluluk 1912'ye doğru dağılmış; üyelerinin bir bölümü Millî Edebiyat hareketine yaklaşmıştır. Kuruluş, bildiri ve dağılma tarihlerini tek bir olaymış gibi karıştırma.

## İlke ve sanat anlayışı
- “Sanat şahsi ve muhteremdir” sözü, sanatın kişisel ve saygıdeğer bir faaliyet olduğu düşüncesini vurgular.
- Sanatçılar edebiyatın gelişmesi, Batıdaki edebî eserlerin çevrilmesi ve genç yeteneklerin desteklenmesi gerektiğini savunmuştur.
- Şiir ve düzyazıda Servet-i Fünun'un etkisi sürer; bireysel konular, estetik kaygı, ağır dil ve sembolik anlatım belirgindir.
- Topluluk ortak bir ilke ilan etse de üyelerin edebî anlayışları ve sonraki yönelimleri aynı değildir. Fecr-i Âti'yi uzun süreli ve tek çizgide ilerleyen bir okul gibi düşünme.

## Ahmet Hâşim
- Fecr-i Âti denince en güçlü ve kalıcı biçimde öne çıkan isim Ahmet Hâşim'dir. Şiirde anlamı doğrudan açıklamaktan çok musiki, imge, çağrışım ve atmosfer kurmaya önem verir.
- Göl Saatleri ve Piyâle başlıca şiir kitaplarıdır. Merdiven, O Belde ve Bir Günün Sonunda Arzu şiirleri sık anılan örneklerdendir.
- Şiir görüşünü Piyâle'nin ön sözündeki “Şiir Hakkında Bazı Mülâhazalar” yazısında açıklar. Şiir dilinin günlük konuşma dilinden ayrıldığını ve anlamın bütünüyle açıklanmak zorunda olmadığını savunur.
- Sembolizm etkisiyle renk, ses, ışık, akşam ve tabiat imgeleri üzerinden duygu oluşturur.

## Toplulukta yer alan diğer isimler
- Faik Âli Ozansoy, Emin Bülent Serdaroğlu, Tahsin Nahit, Celâl Sâhir Erozan, Şahabettin Süleyman ve Müfit Ratip topluluk çevresindeki isimlerdendir.
- Yakup Kadri Karaosmanoğlu ve Refik Halit Karay da ilk topluluk çevresinde yer almış; sonraki edebî gelişimlerinde Millî Edebiyat ve Cumhuriyet dönemiyle anılmışlardır.
- Bir sanatçının Fecr-i Âti çevresinde bulunması, bütün eserlerini bu topluluğun anlayışıyla yazdığı anlamına gelmez. Özellikle Yakup Kadri ve Refik Halit'in sonraki yönelimlerini dikkate al.

## Dağılma ve Millî Edebiyat'a geçiş
- Topluluk, ortak yayın organı oluşturma ve ortak edebî programı sürdürme konusunda kalıcı bir birlik kuramamıştır. Üyelerin farklı yönelimleri ve Millî Edebiyat'ın güçlenmesiyle etkisi azalmıştır.
- 1911'de Genç Kalemler'de Yeni Lisan hareketinin güçlenmesi, dilde sadeleşmeyi ve millî edebiyat anlayışını öne çıkarmıştır.
- Fecr-i Âti'nin şiir ve estetik merkezli dili ile Millî Edebiyat'ın sade Türkçe ve millî kaynaklara yönelişi karşılaştırılmalıdır.

## Kaynak ve çalışma notu
- TDV İslâm Ansiklopedisi, Fecr-i Âti: https://islamansiklopedisi.org.tr/fecr-i-ati
- OGM Materyal, Fecr-i Âti ve Servet-i Fünun: https://ogmmateryal.eba.gov.tr/panel/upload/etkilesimli/kitap/calisma_defteri/f2/11/edebiyat/edebiyat.pdf`,
    exam_note: `İlke: “Sanat şahsi ve muhteremdir.”
Kuruluş: 1909; ortak beyanname 1910; etkisinin zayıflaması ve dağılma 1912 dolayları.
Topluluk denince en güçlü isim Ahmet Hâşim: Göl Saatleri, Piyâle; sembolizm, musiki, imge ve anlam kapalılığı.
Yakup Kadri ve Refik Halit ilk çevrede yer alsalar da sonraki edebî çizgileri Millî Edebiyat ve Cumhuriyet dönemiyle ilişkilidir.
Fecr-i Âti, Servet-i Fünun'un estetik ve dil anlayışını büyük ölçüde sürdürür; Millî Edebiyat ise sade Türkçeyi ve millî konuları öne çıkarır.
Beyanname ve topluluğun duyurulma tarihleri farklı aşamalardır; 1909 kuruluş, 1910 ortak beyanname ayrımını koru.`
  },

  "milli-edebiyat": {
    summary: "Millî Edebiyat (1911-1923), Genç Kalemler'de yayımlanan Yeni Lisan yazısıyla belirginleşen; sade Türkçe, millî kaynaklar, halk kültürü ve toplumsal konuları öne çıkaran edebî harekettir.",
    detail: `## Ortaya çıkışı ve Yeni Lisan
- Millî Edebiyat hareketi, 1911'de Selanik'te yayımlanan Genç Kalemler dergisi çevresinde belirginleşir. Ömer Seyfettin, Ziya Gökalp ve Ali Canip Yöntem hareketin öncü isimleridir.
- Ömer Seyfettin'in Yeni Lisan makalesi, dilde sadeleşme ve millî edebiyat düşüncesinin program yazısı niteliğindedir.
- Amaç, yazı dilini konuşma diline yaklaştırmak ve İstanbul Türkçesini esas almaktır. Arapça-Farsça dil bilgisi kurallarına göre kurulan tamlamalardan uzaklaşma savunulur.
- Türkçede yerleşmiş yabancı kökenli kelimelerin tümünü bir anda atmak değil, dili anlaşılır hâle getirmek hedeflenir. Yeni Lisan, yalnızca kelime temizliği değil, dilin yapısını ve edebiyatın yönünü tartışan bir harekettir.

## Dil ve sanat anlayışı
- Sade, anlaşılır ve doğal Türkçe kullanımı öne çıkar. Halkın dili ve halk edebiyatı geleneği edebî kaynak olarak görülür.
- Millî tarih, Anadolu, halk yaşamı, toplumsal sorunlar ve millî kimlik temaları önem kazanır.
- Şiirde hece ölçüsü yaygınlaşır; ancak dönemin bütün şairleri hece kullanmaz. Yahya Kemal ve Mehmet Âkif gibi isimler aruzla yazmayı sürdürür.
- Roman ve hikâyede Anadolu insanı, köy ve kasaba yaşamı, savaşlar, toplumsal değişim ve tarihî konular işlenir.

## Ömer Seyfettin ve Ziya Gökalp
- Ömer Seyfettin, kısa ve olay merkezli hikâyeleriyle tanınır. Konularını tarihten, çocukluk ve askerlik anılarından, günlük hayattan ve millî meselelerden alır.
- Kaşağı, Falaka, Pembe İncili Kaftan, Diyet, Bomba, Yüksek Ökçeler, Efruz Bey ve Beyaz Lale bilinen hikâye/kitap adlarıdır.
- Ziya Gökalp, Türkçülük düşüncesini sistemleştirir; Türkçülüğün Esasları, Kızıl Elma ve Yeni Hayat eserleriyle anılır. Dil, kültür, toplum ve millî kimlik konularında etkilidir.
- Ali Canip Yöntem, Yeni Lisan hareketinin kuramsal savunucularından ve dönemin edebî çevresinin önemli isimlerindendir.

## Şiirde millî kaynaklara yöneliş
- Beş Hececiler, hece ölçüsü, sade dil ve memleket konularıyla Millî Edebiyat anlayışını Cumhuriyet'in ilk yıllarına taşımıştır.
- Beş Hececiler: Faruk Nafiz Çamlıbel, Halit Fahri Ozansoy, Orhan Seyfi Orhon, Yusuf Ziya Ortaç ve Enis Behiç Koryürek.
- Mehmet Emin Yurdakul, millî ve toplumsal söyleyişiyle öncü isimlerdendir. Mehmet Âkif Ersoy, aruz kullansa da millî ve toplumsal meseleleri güçlü biçimde işler.
- Yahya Kemal Beyatlı, tarih ve medeniyet duyarlığıyla dönemin şiir çevresinde anılır; aruz kullanması nedeniyle Beş Hececiler içinde değerlendirilmez.

## Roman ve hikâyede Anadolu
- Halide Edib Adıvar, Millî Mücadele ve toplumsal dönüşümü Ateşten Gömlek, Vurun Kahpeye ve Sinekli Bakkal gibi eserlerinde işler.
- Yakup Kadri Karaosmanoğlu, Kiralık Konak, Yaban, Ankara ve Sodom ve Gomore'de toplumsal değişimi farklı dönemler üzerinden ele alır.
- Reşat Nuri Güntekin, Çalıkuşu, Yeşil Gece ve Yaprak Dökümü gibi eserlerinde Anadolu, eğitim ve aile-toplum ilişkilerini işler.
- Refik Halit Karay, Memleket Hikâyeleri ve Gurbet Hikâyeleri ile Anadolu insanını ve farklı çevreleri gözleme dayalı, güçlü bir anlatımla yansıtır.
- Bu yazarların eserleri tek bir ortak üsluba sahip değildir; hareketin sade dil ve millî konu yönelimi içinde farklı gerçekçi anlatım biçimleri geliştirirler.

## Millî Edebiyat ile Cumhuriyet dönemi ilişkisi
- 1923, siyasi tarih bakımından önemli bir eşiktir; edebî anlayışlar bir gecede değişmez. Millî Edebiyat sanatçılarının çoğu Cumhuriyet döneminde de eser vermeyi sürdürür.
- Beş Hececiler ve Millî Edebiyat'ta yetişen romancılar Cumhuriyet dönemi edebiyatının ilk kuşaklarını etkiler.
- Dönemleri yalnızca takvim yılına göre değil, dil, konu, sanatçı ve edebî hareket özelliklerine göre ayırt etmek gerekir.

## Kaynak ve çalışma notu
- OGM Materyal, Millî Edebiyat: https://ogmmateryal.eba.gov.tr/panel/upload/etkilesimli/kitap/defterim/10/tde/files/basic-html/page16.html
- OGM Materyal, Yeni Lisan ve Ömer Seyfettin: https://ogmmateryal.eba.gov.tr/kitap/telafi-egitimi/egitim-materyalleri/tde/10/tde.pdf`,
    exam_note: `Başlangıç: 1911, Genç Kalemler ve Ömer Seyfettin'in Yeni Lisan makalesi.
Öncüler: Ömer Seyfettin, Ziya Gökalp, Ali Canip Yöntem.
Yeni Lisan: konuşma diline yakın sade Türkçe; Arapça-Farsça dil bilgisi kurallarıyla yapılan tamlamalardan uzaklaşma.
Beş Hececiler: Faruk Nafiz, Halit Fahri, Orhan Seyfi, Yusuf Ziya, Enis Behiç.
Yahya Kemal ve Mehmet Âkif aruzla yazdıkları için Beş Hececiler değildir.
Ömer Seyfettin = olay hikâyesi; Memleket Hikâyeleri = Refik Halit; Çalıkuşu = Reşat Nuri; Yaban = Yakup Kadri; Ateşten Gömlek = Halide Edib.
1923 sonrası da Millî Edebiyat sanatçıları eser vermeyi sürdürür; dönem geçişi keskin değildir.`
  },

  "cumhuriyet-donemi-siir": {
    summary: "Cumhuriyet Dönemi şiiri tek bir akıma bağlı değildir; hece şiiri, saf şiir, toplumcu gerçekçilik, Garip, İkinci Yeni ve sonraki kuşakların farklı estetik arayışları birlikte gelişir.",
    detail: `## Cumhuriyet şiirinin çoğul yapısı
- 1923 sonrasında şiir, hem Millî Edebiyat'tan gelen sade dil ve hece anlayışını sürdürür hem de yeni toplum, şehir, birey ve modern hayat deneyimlerine yönelir.
- Tek bir ortak biçim veya sanat anlayışından söz edilemez. Şairler gelenek, ölçü, imge, toplumsal sorumluluk ve bireysel duyarlık bakımından farklı çizgiler geliştirir.
- Sınavda şiir akımlarını yalnızca tarihleriyle değil; dil, biçim, tema ve temsilci şairleriyle eşleştirmek gerekir.

## Hece şiiri ve memleketçi duyarlık
- Millî Edebiyat'tan gelen hece ölçüsü ve halk şiiri kaynakları Cumhuriyet'in ilk yıllarında etkisini sürdürür.
- Beş Hececiler, memleket manzaraları, Anadolu, yurt sevgisi ve günlük hayatı sade söyleyişle işler.
- Faruk Nafiz Çamlıbel'in Han Duvarları şiiri, Anadolu gözlemi ve memleketçi şiirin bilinen örneklerindendir.
- Hece ölçüsünü sürdüren şairler arasında Halit Fahri Ozansoy, Orhan Seyfi Orhon, Yusuf Ziya Ortaç ve Enis Behiç Koryürek de sayılır.

## Saf (öz) şiir anlayışı
- Şiirin öncelikle estetik bir yapı, ses ve imge düzeni olduğu düşüncesi öne çıkar. Açık bir toplumsal mesajdan çok şiirin kendi dili ve duyarlığı önem kazanır.
- Ahmet Hamdi Tanpınar, Ahmet Muhip Dıranas, Necip Fazıl Kısakürek ve Cahit Sıtkı Tarancı farklı yönleriyle bu başlık altında ele alınabilir.
- Tanpınar'da zaman, rüya ve musiki; Dıranas'ta ses ve tabiat; Cahit Sıtkı'da ölüm, yaşama sevinci ve zaman; Necip Fazıl'da metafizik ve iç dünya temaları belirgindir.
- Saf şiir, şairlerin tüm şiirlerini açıklayan katı bir etiket değil, estetik önceliği anlatan bir eğilimdir.

## Toplumcu gerçekçi şiir
- Şiirde emek, sınıf, yoksulluk, eşitsizlik, savaş, özgürlük ve toplumsal mücadele gibi konular öne çıkar.
- Nâzım Hikmet, serbest nazmı ve güçlü ritim anlayışıyla modern Türk şiirinde belirleyici olmuştur. Şiirinde toplumsal gerçekçilik, insan sevgisi ve tarih bilinci birlikte bulunur.
- Rıfat Ilgaz, Ahmed Arif, Ceyhun Atuf Kansu ve sonraki kuşaklardan farklı şairler toplumcu duyarlığın çeşitli biçimlerini sürdürmüştür.
- Toplumcu şiiri yalnızca slogan olarak düşünme; imge, ritim, anlatıcı ve şiirsel kurgu bakımından da farklı örnekler vardır.

## Garip (Birinci Yeni)
- Orhan Veli Kanık, Melih Cevdet Anday ve Oktay Rifat'ın 1941'de yayımlanan Garip kitabı çevresinde belirginleşmiştir.
- Ölçü ve uyağın zorunlu olmadığını savunur; günlük konuşma dili, sıradan insan, sokak, küçük olaylar ve mizah şiire girer.
- Geleneksel şiir kalıplarına, yapay söyleyişe ve süslü dile tepki gösterir. Şiirde şaşırtıcı bakış ve yalınlık önemlidir.
- Orhan Veli'nin Anlatamıyorum, İstanbul'u Dinliyorum; Melih Cevdet'in Rahatı Kaçan Ağaç; Oktay Rifat'ın Perçemli Sokak gibi eserleri farklı dönem ve yönelimlerini gösterir.

## İkinci Yeni
- 1950'lerden itibaren Garip'in yalın ve gündelik söyleyişine tepki olarak gelişen şiir anlayışıdır.
- Alışılmamış bağdaştırmalar, yoğun imge, çağrışım, dilde sapmalar, kapalı anlatım ve bireysel duyarlık öne çıkar.
- Cemal Süreya, Turgut Uyar, Edip Cansever, İlhan Berk, Ece Ayhan ve Sezai Karakoç bu şiir çevresinde anılan başlıca isimlerdir; her birinin poetikası farklıdır.
- İkinci Yeni'de anlam tümüyle yok değildir; anlam, doğrudan açıklama yerine imgeler ve çağrışım ilişkileriyle kurulur.

## Sonraki dönemler ve farklı çizgiler
- 1960 sonrası toplumcu şiir, modernist şiir, dinî-metafizik duyarlık, gelenekle ilişki ve bireysel arayışlar yan yana var olur.
- 1980 sonrası şiirde dil, kimlik, şehir, gündelik hayat ve bireysel deneyim etrafında çok farklı üsluplar gelişmiştir.
- Cumhuriyet şiirini bir çizgiden ibaret görmemek; aynı dönemde farklı estetik anlayışların birlikte var olabildiğini bilmek gerekir.

## Kaynak ve çalışma notu
- OGM Materyal, Türk Dili ve Edebiyatı 12. sınıf şiir üniteleri: https://ogmmateryal.eba.gov.tr/dersler-cepte?ders=Türk+Dili+ve+Edebiyatı&sinif=12
- OGM Materyal, Türk Dili ve Edebiyatı 11. sınıf: https://ogmmateryal.eba.gov.tr/dersler-cepte?ders=Türk+Dili+ve+Edebiyatı&sinif=11`,
    exam_note: `Beş Hececiler: Faruk Nafiz, Halit Fahri, Orhan Seyfi, Yusuf Ziya, Enis Behiç; hece ve memleket teması.
Saf şiir: estetik, ses, imge; Tanpınar, Dıranas, Cahit Sıtkı, Necip Fazıl farklı örneklerle anılır.
Toplumcu gerçekçi şiir: Nâzım Hikmet başta olmak üzere emek, eşitsizlik ve toplumsal mücadele.
Garip / Birinci Yeni: Orhan Veli, Melih Cevdet, Oktay Rifat; günlük dil, sıradan insan, ölçü ve uyağa itiraz.
İkinci Yeni: 1950'ler; yoğun imge, çağrışım, alışılmamış bağdaştırma; Cemal Süreya, Turgut Uyar, Edip Cansever, İlhan Berk, Ece Ayhan, Sezai Karakoç.
Garip yalın ve gündelik söyleyişe, İkinci Yeni imgesel ve çağrışıma dayalı dile yönelir; ikisini karıştırma.`
  },

  "cumhuriyet-donemi-roman-hikaye": {
    summary: "Cumhuriyet Dönemi roman ve hikâyesi, Millî Mücadele'den köy ve kent sorunlarına, toplumcu gerçekçilikten bireyin iç dünyasına ve modernist anlatıma uzanan geniş bir konu ve teknik çeşitliliği gösterir.",
    detail: `## Dönemin genel gelişimi
- 1923 sonrasında roman ve hikâye, yeni toplumsal düzeni, Millî Mücadele'yi, Cumhuriyet'in kurumlarını, Anadolu'yu, kentleşmeyi ve bireyin değişen hayatını konu edinir.
- Dönemi tek bir akıma indirgemek doğru değildir. Gerçekçi, toplumcu gerçekçi, psikolojik, bireyin iç dünyasını esas alan, modernist ve postmodern anlatılar yan yana gelişir.
- Olay örgüsü, anlatıcı, bakış açısı, zaman, mekân ve karakter çözümlemesi; yazar-eser eşleştirmesi kadar önemlidir.

## 1923-1950: Millî Mücadele ve toplumsal değişim
- Yakup Kadri Karaosmanoğlu, Kiralık Konak'ta kuşak çatışmasını; Yaban'da aydın-halk ilişkisini; Ankara'da Cumhuriyet'in kuruluş sürecine dair idealleri ve hayal kırıklıklarını işler.
- Halide Edib Adıvar, Ateşten Gömlek'te Millî Mücadele'yi; Vurun Kahpeye'de Anadolu'daki eğitim ve toplumsal çatışmaları; Sinekli Bakkal'da kültür ve kimlik meselelerini ele alır.
- Reşat Nuri Güntekin, Çalıkuşu'nda Anadolu'ya giden öğretmen Feride üzerinden eğitim ve toplum hayatını; Yeşil Gece'de toplumsal dönüşümü işler.
- Peyami Safa, Dokuzuncu Hariciye Koğuşu'nda hastalık, acı ve psikolojik çözümlemeyi; Fatih-Harbiye'de Doğu-Batı çatışmasını ele alır.
- Memduh Şevket Esendal, sade anlatım ve gündelik hayat gözlemiyle; Sait Faik ise durum hikâyeciliğinin gelişimindeki rolüyle öne çıkar.

## Hikâyede olay ve durum anlatımı
- Olay hikâyesi, belirgin bir olay örgüsü ve merak unsuru çevresinde ilerler; sonuç veya çözüm daha belirgindir. Ömer Seyfettin olay hikâyeciliğinin güçlü temsilcisidir.
- Durum hikâyesinde günlük yaşamdan bir kesit, insan hâli veya atmosfer öne çıkar; kesin bir sonuç ve büyük olay şart değildir. Sait Faik Abasıyanık bu anlayışın en tanınan temsilcisidir.
- Bu ayrım bir anlatım tercihini gösterir; her yazarın bütün hikâyeleri tek tip yapıda değildir.

## 1950-1980: Köy, emek, kent ve birey
- Toplumcu gerçekçi romanda köy, tarım düzeni, işçi hayatı, göç, yoksulluk, sınıf ilişkileri ve toplumsal adaletsizlik işlenir.
- Yaşar Kemal, İnce Memed ve Dağın Öte Yüzü üçlemesiyle; Orhan Kemal, Bereketli Topraklar Üzerinde ve Murtaza ile; Kemal Tahir, Devlet Ana ve Esir Şehrin İnsanları ile anılır.
- Sabahattin Ali, Kuyucaklı Yusuf ve İçimizdeki Şeytan'da birey-toplum ilişkilerini; köy, kasaba ve kent çevresindeki baskıları işler.
- Bireyin iç dünyasını esas alan romanlarda psikoloji, yalnızlık, zaman ve hatıra öne çıkar. Ahmet Hamdi Tanpınar'ın Huzur'u ve Abdülhak Şinasi Hisar'ın eserleri bu çizgide değerlendirilir.
- Modernist anlatıda geleneksel olay örgüsü kırılabilir; bilinç akışı, iç monolog, geriye dönüş ve çoklu bakış açısı gibi teknikler kullanılabilir.

## Modernist ve postmodern anlatı
- Yusuf Atılgan'ın Aylak Adam ve Anayurt Oteli romanlarında yabancılaşma, yalnızlık ve bireyin iç dünyası öne çıkar.
- Oğuz Atay'ın Tutunamayanlar'ı modernist anlatım, ironi, metinlerarasılık ve parçalı yapı açısından önemlidir; Tehlikeli Oyunlar da temel eserlerindendir.
- Adalet Ağaoğlu'nun Ölmeye Yatmak romanı birey, toplum ve yakın tarih ilişkisini farklı anlatım teknikleriyle ele alır.
- 1980 sonrasında postmodern anlatı, tarih ve kurmacanın ilişkisini, metinlerarasılığı, üstkurmacayı ve anlatının kendi yapısını sorgulayan yöntemleri kullanır. Orhan Pamuk ve başka yazarların eserleri bu çerçevede farklı biçimlerde incelenir.

## Yazar-eser bağlantılarını kur
- Yakup Kadri: Yaban, Kiralık Konak, Ankara.
- Halide Edib: Ateşten Gömlek, Vurun Kahpeye, Sinekli Bakkal.
- Reşat Nuri: Çalıkuşu, Yaprak Dökümü, Yeşil Gece.
- Peyami Safa: Dokuzuncu Hariciye Koğuşu, Fatih-Harbiye.
- Sabahattin Ali: Kuyucaklı Yusuf, Kürk Mantolu Madonna, İçimizdeki Şeytan.
- Yaşar Kemal: İnce Memed.
- Orhan Kemal: Bereketli Topraklar Üzerinde, Murtaza.
- Sait Faik: Semaver, Lüzumsuz Adam, Alemdağ'da Var Bir Yılan.
- Oğuz Atay: Tutunamayanlar, Tehlikeli Oyunlar.

## Kaynak ve çalışma notu
- OGM Materyal, Türk Dili ve Edebiyatı 12. sınıf roman ve hikâye üniteleri: https://ogmmateryal.eba.gov.tr/dersler-cepte?ders=Türk+Dili+ve+Edebiyatı&sinif=12
- OGM Materyal, Türk Dili ve Edebiyatı 11. sınıf: https://ogmmateryal.eba.gov.tr/dersler-cepte?ders=Türk+Dili+ve+Edebiyatı&sinif=11`,
    exam_note: `Olay hikâyesi: belirgin olay örgüsü; Ömer Seyfettin. Durum hikâyesi: günlük kesit/atmosfer; Sait Faik.
Yakup Kadri: Yaban, Kiralık Konak, Ankara. Halide Edib: Ateşten Gömlek, Vurun Kahpeye, Sinekli Bakkal.
Reşat Nuri: Çalıkuşu, Yaprak Dökümü. Peyami Safa: Dokuzuncu Hariciye Koğuşu, Fatih-Harbiye.
Sabahattin Ali: Kuyucaklı Yusuf. Yaşar Kemal: İnce Memed. Orhan Kemal: Bereketli Topraklar Üzerinde, Murtaza.
Yusuf Atılgan: Aylak Adam, Anayurt Oteli. Oğuz Atay: Tutunamayanlar, Tehlikeli Oyunlar.
Modernist anlatıda iç monolog, bilinç akışı ve zaman kırılması; postmodern anlatıda metinlerarasılık ve üstkurmaca öne çıkabilir.`
  },

  "edebi-akimlar": {
    summary: "Edebî akımlar, sanatçıların insanı, doğayı, toplumu ve sanatı yorumlama biçimlerinde ortaklaşan estetik eğilimlerdir. Akımları düşünce, konu, biçim ve temsilcileriyle birlikte öğrenmek gerekir.",
    detail: `## Edebî akımlar nasıl anlaşılır?
- Bir akım, aynı dönemdeki bütün sanatçıların aynı biçimde yazdığı anlamına gelmez; ortak estetik ilkeler ve düşünce eğilimleri çevresinde oluşan bir yaklaşımı anlatır.
- Akımları ayırt ederken dört soruyu sor: Gerçeğe nasıl bakıyor? Duygu ve akla hangisini önceliyor? Sanatın amacı ne? Hangi anlatım/biçim özelliklerini benimsiyor?
- Türk edebiyatında Batı kaynaklı akımlar özellikle Tanzimat sonrasında şiir, roman, tiyatro ve eleştiri yoluyla etkili olmuştur.

## Klasisizm
- 17. yüzyıl Fransa'sında güçlenen klasik anlayış; akıl, ölçü, düzen, kurallara bağlılık ve kusursuz biçimi önemser.
- Antik Yunan ve Latin edebiyatı örnek alınır. Türlerin kurallarına ve üslup tutarlılığına önem verilir.
- Dünya edebiyatında Molière, Racine, Corneille ve La Fontaine öne çıkan adlardır. Türk edebiyatında doğrudan ve güçlü bir klasisizm dönemi oluşmamıştır.

## Romantizm
- Klasisizmin akıl ve kural ağırlıklı tutumuna tepki olarak 18. yüzyıl sonu ve 19. yüzyılda gelişir.
- Duygu, hayal, özgürlük, doğa, birey ve tarihî konular önemlidir. İyi-kötü karşıtlığı ve tesadüfler belirgin olabilir.
- Victor Hugo, Lamartine, Goethe ve Alexandre Dumas akımın öne çıkan isimleridir. Türk edebiyatında Namık Kemal'in roman ve tiyatrolarında romantik etkiler görülür.

## Realizm
- Romantizmin aşırı duygu ve hayal ağırlığına tepkiyle gelişir. Gözlem, nesnellik, çevre ve karakterlerin toplumsal koşullarla ilişkisi önemlidir.
- Yazar, kişileri ve olayları inandırıcı ayrıntılarla verir; günlük hayat ve sıradan insanlar edebiyatın konusu olur.
- Balzac, Stendhal, Flaubert ve Tolstoy dünya edebiyatında öne çıkar. Türk edebiyatında Recaizade Mahmut Ekrem, Halit Ziya ve bazı Cumhuriyet dönemi romancılarında realist etkiler görülür.

## Natüralizm
- Realizmin daha belirleyici ve bilimci bir yorumudur. 19. yüzyılda pozitivizm ve deneysel bilim düşüncesinden etkilenir.
- İnsan davranışlarında kalıtım, çevre ve toplumsal koşulların belirleyiciliği üzerinde durur. Gözlem ve belgeleme anlayışı öne çıkar.
- Émile Zola akımın başlıca kuramcı ve temsilcisidir. Türk edebiyatında Nabizade Nâzım'ın Zehra romanı natüralist etkiyle anılır.

## Parnasizm
- Şiirde biçim kusursuzluğu, dış dünyanın gözleme dayalı tasviri, ölçü ve uyak işçiliği önemlidir.
- Duyguyu doğrudan anlatmaktan kaçınan, betimleyici ve plastik bir şiir anlayışı görülür. “Sanat için sanat” düşüncesiyle ilişkilidir.
- Théophile Gautier, Leconte de Lisle ve José-Maria de Heredia öne çıkan adlardır. Türk şiirinde Tevfik Fikret ve Cenap Şahabettin'in bazı şiirlerinde Parnasizm etkisi görülür.

## Sembolizm
- Şiirde doğrudan açıklama yerine sembol, ses, musiki, çağrışım ve sezgiyle anlam kurar.
- Dış dünyanın kesin tasvirinden çok şairin iç izlenimi ve ruh hâli önemlidir. Anlamın kapalı veya çok katmanlı olması mümkündür.
- Baudelaire, Verlaine, Rimbaud ve Mallarmé önemli temsilcilerdir. Türk edebiyatında Ahmet Hâşim ve Cenap Şahabettin sembolist şiirle ilişkilendirilir.

## Empresyonizm ve Ekspresyonizm
- Empresyonizm (izlenimcilik), dış dünyanın sanatçıda bıraktığı anlık izlenimleri, ışık ve renk değişimlerini öne çıkarır.
- Ekspresyonizm (dışavurumculuk), dış gerçekliği olduğu gibi yansıtmak yerine sanatçının iç gerilimini ve öznel dünyasını çarpıtarak ifade eder.
- Bu iki akımda “görünen gerçek” ile “sanatçının iç algısı” arasındaki ilişki farklı kurulmaktadır.

## Fütürizm, Dadaizm ve Sürrealizm
- Fütürizm; hız, makine, teknoloji, hareket ve modern kent yaşamını yüceltir. Filippo Tommaso Marinetti akımın öncüsüdür.
- Dadaizm; savaşın ve yerleşik sanat değerlerinin yarattığı yıkıma tepki gösterir; rastlantı, anlamsızlık ve kuralları yıkma tutumuyla bilinir. Tristan Tzara önemli ismidir.
- Sürrealizm (gerçeküstücülük); bilinçaltı, rüya, çağrışım ve otomatik yazı gibi yöntemlerden yararlanır. André Breton'un 1924 tarihli bildirisi akımın başlangıç noktalarından biridir.

## Egzistansiyalizm ve Türk edebiyatıyla ilişki
- Egzistansiyalizm (varoluşçuluk), insanın özgürlüğü, seçimi, sorumluluğu, kaygısı ve varoluşunu sorgular. Jean-Paul Sartre ve Albert Camus önemli isimlerdir; Camus'nün felsefi konumu varoluşçulukla ilişkili olmakla birlikte kendi tanımlaması ayrıca tartışılır.
- Türk edebiyatında akımlar doğrudan kopyalanmamış; yerel toplumsal koşullar ve gelenekle birleşerek farklı eserlerde etkili olmuştur.
- Bir sanatçıyı tek bir akıma kesin biçimde hapsetmek yerine, eserde görülen özelliklerin hangi akıma yaklaştığını gerekçelendirmek daha doğrudur.

## Kaynak ve çalışma notu
- OGM Materyal, Türk Dili ve Edebiyatı 11. sınıf: https://ogmmateryal.eba.gov.tr/dersler-cepte?ders=Türk+Dili+ve+Edebiyatı&sinif=11
- OGM Materyal, Türk Dili ve Edebiyatı konu ve etkinlik materyalleri: https://ogmmateryal.eba.gov.tr/`,
    exam_note: `Klasisizm = akıl, kural, düzen; Romantizm = duygu, hayal, özgürlük.
Realizm = gözlem ve nesnel gerçeklik; Natüralizm = kalıtım, çevre ve bilimci determinizm.
Parnasizm = biçim kusursuzluğu, dış dünyanın betimi; Sembolizm = musiki, sembol, çağrışım.
Empresyonizm = anlık izlenim; Ekspresyonizm = iç dünyanın dışavurumu.
Fütürizm = hız/makine; Dadaizm = kuralları yıkma/rastlantı; Sürrealizm = bilinçaltı/rüya.
André Breton'un 1924 bildirisi Sürrealizm için önemlidir. Émile Zola Natüralizmle, Balzac ve Flaubert Realizmle, Ahmet Hâşim Sembolizmle ilişkilendirilir.`
  },

  "soz-sanatlari": {
    summary: "Söz sanatları, anlamı ve anlatımı güçlendirmek için sözcükler arasında benzerlik, karşıtlık, çağrışım veya farklı anlam ilişkileri kurar. Sanatı belirlerken sözcüğün bağlam içindeki işlevine bakılır.",
    detail: `## Söz sanatlarını çözümlemenin yolu
- Söz sanatları yalnızca süslü anlatım değildir; şiirde ve düzyazıda anlamı yoğunlaştırır, duygu oluşturur ve okurun dikkatini belirli bir ilişkiye yöneltir.
- Bir sanatı bulurken tek bir kelimeye değil, cümlenin tamamına ve bağlama bak. Aynı sözcük farklı bağlamlarda farklı sanatlara hizmet edebilir.
- Benzetme temelli sanatlar, anlam ilgisine dayalı sanatlar ve düşünceyi güçlendiren sanatlar olarak birlikte çalışılabilir.

## Teşbih (benzetme) ve istiare (eğretileme)
- Teşbihte iki varlık veya kavram arasında benzerlik kurulur. Dört öge: benzeyen, kendisine benzetilen, benzetme yönü ve benzetme edatı. Dört ögenin hepsi her örnekte açıkça bulunmayabilir.
- “Çocuk aslan gibi cesurdu” örneğinde çocuk benzeyen, aslan kendisine benzetilen, cesaret benzetme yönü, gibi benzetme edatıdır.
- İstiare, benzetmenin temel ögelerinden birinin söylenmesiyle kurulur. Açık istiarede yalnız kendisine benzetilen; kapalı istiarede benzeyen bulunur ve benzetilen söylenmeden onun bir özelliği aktarılır.
- “Aslanım sahaya çıktı” sözünde kişi aslana benzetildiği için açık istiare; “Dallar gülüyor” sözünde ağaca insan özelliği verildiği için kişileştirme de düşünülebilir. Bağlamı kontrol et.

## Mecazımürsel (ad aktarması) ve kinaye
- Mecazımürselde benzetme amacı olmadan, parça-bütün, iç-dış, yer-insan, sanatçı-eser, neden-sonuç gibi ilgilerle bir sözcük başka bir kavramın yerine kullanılır.
- “Bütün sınıf ayağa kalktı” cümlesinde sınıf sözü sınıftaki öğrenciler yerine kullanılır; benzerlik değil, yer-topluluk ilgisi vardır.
- Kinayede söz hem gerçek hem mecaz anlama gelebilecek biçimde kullanılır; asıl kastedilen mecaz anlamdır. “Ayağını yorganına göre uzat” sözünde fiziksel eylemin ötesinde imkânına göre yaşama öğüdü vardır.
- Mecazımürsel ile istiareyi karıştırma: İstiarede benzerlik ilişkisi, mecazımürselde benzerlik dışındaki bir ilgi vardır.

## Tevriye, tariz ve tezat
- Tevriye, birden çok anlamı bulunan sözün yakın anlamını düşündürürken uzak anlamını kastetme sanatıdır. Uzak anlamın bağlamda kastedilmesi belirleyicidir.
- Tariz, söylenenin tersini kastederek iğneleme veya eleştiri yapmaktır. Sözün görünür anlamıyla gerçek amaç arasında terslik bulunur.
- Tezat, karşıt kavram veya durumları bir arada kullanarak anlamı güçlendirmektir: gece-gündüz, ağlamak-gülmek gibi.
- Her karşıt kelime birlikteliği tek başına güçlü bir tezat örneği sayılmaz; karşıtlığın anlatımda işlev taşıması gerekir.

## Teşhis, intak ve mübalağa
- Teşhis (kişileştirme), insan dışındaki varlıklara insana özgü özellikler yüklemektir. “Rüzgâr öfkeyle kapıyı çaldı” ifadesinde rüzgâra insan davranışı yüklenir.
- İntak (konuşturma), insan dışındaki varlıkların konuşturulmasıdır. Konuşturma varsa kişileştirme de bulunur; her kişileştirmede konuşturma olmak zorunda değildir.
- Mübalağa (abartma), bir durumu olduğundan çok büyük veya çok küçük göstererek etkiyi artırır. “Dünyalar kadar işim var” gibi ifadelerde ölçü bilinçli biçimde aşılır.

## Hüsn-i talil, telmih, tenasüp ve irsalimesel
- Hüsn-i talil (güzel nedene bağlama), gerçek bir olayın nedenini bilinen gerçek nedeninden farklı, hayalî ve güzel bir nedene bağlamaktır.
- Telmih, herkesçe bilinen tarihî, dinî, mitolojik veya edebî bir olaya/kişiye kısa biçimde gönderme yapmaktır. Ayrıntılı anlatım değil, hatırlatma esastır.
- Tenasüp (uygunluk), anlamca ilgili sözcükleri bir arada kullanmaktır. Deniz, dalga, kıyı, gemi gibi sözcükler aynı anlam alanında ilişki kurabilir.
- İrsalimesel, düşünceyi güçlendirmek için atasözü veya özdeyişten yararlanma sanatıdır.
- Tecahül-i arif, bilinen bir gerçeği bilmiyormuş gibi sorarak veya söyleyerek anlatımı etkili kılmaktır.

## Sık karıştırılan ayrımlar
- Teşbih: benzerlik ilişkisi açıkça kurulur; istiare: benzetme ögelerinden biri eksiltilir.
- Teşhis: insan özelliği yüklenir; intak: insan dışı varlık konuşturulur. İntak varsa teşhis de vardır.
- Tevriye: çok anlamlı sözde uzak anlam kastedilir; tariz: tersini söyleyerek iğneleme yapılır.
- Hüsn-i talil: olaya hayalî ve güzel bir neden bulur; telmih: bilinen bir olayı veya kişiyi hatırlatır.
- Mecazımürsel: benzerlik dışı ilgi; istiare: benzerlik ilgisi.

## Kaynak ve çalışma notu
- OGM Materyal, edebî sanatlar konu materyali: https://ogmmateryal.eba.gov.tr/panel/upload/files/spmfhn5dz32.pdf
- OGM Materyal, Türk Dili ve Edebiyatı: https://ogmmateryal.eba.gov.tr/`,
    exam_note: `Teşbih = benzetme; istiare = benzetmenin bir temel ögesi söylenmez.
Mecazımürsel = benzerlik dışı ilgi (parça-bütün, yer-insan vb.); istiare = benzerlik.
Kinaye = gerçek anlamı mümkün sözle mecaz anlamı kastetme.
Tevriye = yakın anlamı düşündürüp uzak anlamı kastetme; tariz = tersini söyleyerek iğneleme.
Teşhis = kişileştirme; intak = konuşturma. İntak varsa teşhis de vardır.
Hüsn-i talil = gerçek nedeni güzel/hayalî nedenle değiştirme; telmih = bilinen olaya/kişiye gönderme.
Tenasüp = anlamca ilgili kelimeleri birlikte kullanma; irsalimesel = atasözü/özdeyiş aktarma.
Mübalağa = abartma; tezat = karşıt kavramları bir arada kullanma; tecahül-i arif = bilinen şeyi bilmiyormuş gibi söyleme.`
  },

  "tyt-turkce-dil-bilgisi": {
    summary: "TYT Türkçe dil bilgisi; sözcüklerin yapısını, sözcük türlerini, fiil ve fiilimsi yapılarını, ses ve yazım özelliklerini, cümle ögelerini, cümle türlerini ve anlatım bozukluklarını inceler. Konuları ezberlemek yerine sözcüğün cümledeki görevini ve aldığı eklerin işlevini birlikte değerlendirmek gerekir.",
    detail: `## 1. Sözcükte yapı ve ekler
- Kök, sözcüğün anlamlı en küçük parçasıdır. İsim kökü (göz, taş) ve fiil kökü (gel-, yaz-) ayrımı yapılır; kök ile gövdeyi karıştırma.
- Yapım eki yeni bir sözcük veya sözcük türü oluşturabilir: göz-lük, sev-gi, tuz-lu. Çekim eki ise sözcüğün cümledeki ilişkisini kurar; tek başına yeni bir sözlük birimi oluşturmaz: ev-ler, ev-den, gel-di.
- Bir sözcükte birden fazla ek bulunabilir. Ekleri soldan sağa ayır; her ekin görevini ayrı belirle. “kitapçılarımızdan” = kitap + çı (yapım) + lar (çoğul) + ımız (iyelik) + dan (ayrılma hâli).
- Basit sözcük yapım eki almamıştır; çekim eki alması basitliğini bozmaz. Türemiş sözcük en az bir yapım eki alır. Birleşik sözcük, birden fazla sözcüğün kalıplaşmasıyla oluşur.

## 2. İsimler ve isim çekim ekleri
- İsim; canlı, cansız, kavram, duygu ve varlıkları karşılayan sözcüktür. Özel isim belirli varlığı, cins isim aynı türden varlıkları karşılar.
- Somut isim duyularla algılanabilir; soyut isim duyularla algılanamayan kavram ve duyguları karşılar. Topluluk adı tekil biçimde birden çok varlığı bildirir: ordu, sürü, meclis.
- İsim hâlleri: yalın (ev), belirtme (-i: evi), yönelme (-e: eve), bulunma (-de: evde), ayrılma (-den: evden). Hâl eklerini iyelik ekiyle karıştırma.
- İyelik eki sahiplik ilişkisi kurar: kitabım, kitabın, kitabı. Tamlayan eki (-ın/-in vb.) ile tamlanan iyelik eki birlikte isim tamlaması kurabilir: çocuğun kitabı.
- Çoğul eki -ler/-lar; eşitlik eki -ce/-ca; vasıta eki -le/-la ve soru eki mi ayrı görevlerle kullanılır. Her ekin görevini cümledeki bağlam belirler.
- Belirtili isim tamlamasında iki unsur da ek alır (evin kapısı); belirtisiz isim tamlamasında tamlayan ek almaz (okul çantası); zincirleme tamlamada birden fazla tamlama ilişkisi bulunur.

## 3. Sıfatlar
- Sıfat, ismi niteleyen veya belirten sözcüktür; çoğunlukla nitelediği isimden önce gelir: eski ev, üç kitap.
- Niteleme sıfatı “nasıl?” sorusuna; belirtme sıfatları ise işaret (bu), sayı (iki), belgisiz (bazı) ve soru (hangi) anlamlarına dayanır.
- Sıfat tamlamasında sıfat + isim ilişkisi vardır. “Güzel konuştu” örneğinde güzel fiili etkilediği için sıfat değil zarftır.
- Sıfat görevindeki sözcük isim düşerse adlaşmış sıfat olur: “Yaralılar hastaneye taşındı.” Burada yaralılar, yaralı kişiler anlamında isimleşmiştir.

## 4. Zamirler
- Zamir, ismin yerini tutar: ben, sen, o; bu, şu, onlar; biri, herkes; kim, ne; kendi.
- Kişi, işaret, belgisiz, soru ve dönüşlülük zamirleri temel gruplardır.
- “Bu kitap güzel.” cümlesinde bu, kitabı belirttiği için işaret sıfatıdır; “Bu çok güzel.” cümlesinde ismin yerini tuttuğu için işaret zamiridir.
- İlgi zamiri -ki, daha önce belirtilen bir ismin yerini tutar: “Benim kalemim mavi, seninki siyah.” Bağlaç olan ki ve sıfat yapan -ki ile karıştırma.

## 5. Zarflar
- Zarf; fiili, fiilimsiyi, sıfatı veya başka bir zarfı zaman, durum, miktar, yer-yön ya da soru bakımından belirtir.
- Durum (yavaşça), zaman (dün), miktar (çok), yer-yön (ileri, geri) ve soru zarfları (nasıl, ne zaman, ne kadar) temel gruplardır.
- Bir sözcüğün türü cümledeki görevine bağlıdır: “Hızlı araba”da hızlı sıfat; “Hızlı koştu”da zarf.
- Yer-yön zarfları genellikle hâl eki almadan yükleme yönelir: “İçeri girdi.” “İçeriye girdi.” biçiminde ek alırsa isimleşmiş kabul edilir.

## 6. Edat, bağlaç ve ünlem
- Edat (ilgeç), tek başına tam anlam taşımayan ve sözcükler arasında anlam ilişkisi kuran görevli sözcüktür: gibi, kadar, için, göre, rağmen, dolayı.
- Bağlaç; sözcükleri, söz gruplarını veya cümleleri bağlar: ve, ama, fakat, çünkü, ya da, de/da, ki.
- Bağlaç olan de/da ayrı yazılır ve cümleden çıkarıldığında yapı genellikle korunur; bulunma hâli eki -de/-da bitişik yazılır. “Ben de geldim” / “evde kaldım”.
- Ünlem; sevinç, korku, seslenme, şaşma gibi duygu ve seslenmeleri bildirir: ey, ah, hey, vah.
- “Yalnız” ve “ancak” gibi sözcükler bağlama göre sıfat, zarf, edat veya bağlaç olabilir; tek başına sözcük listesine bakarak karar verme.

## 7. Fiiller ve fiilde anlam
- Fiil; iş, oluş veya durum bildirir ve kip-kişi çekimiyle yargı kurabilir: yaz-, sarar-, bekle-.
- İş/kılış fiilleri öznenin yaptığı ve nesne alabilen eylemlerdir; oluş fiilleri kendiliğinden değişimi; durum fiilleri öznenin içinde bulunduğu hâli bildirir.
- Fiil kök ve gövdeleri yapıca basit, türemiş veya birleşik olabilir. “Güzelleşmek” yapım ekiyle türemiş; “yardım etmek” yardımcı fiille kurulmuş birleşik fiildir.
- Birleşik fiiller; yardımcı fiille kurulanlar (fark etmek, yardım etmek), kurallı birleşik fiiller (yeterlik, tezlik, sürerlik, yaklaşma) ve anlamca kaynaşmış fiiller olarak incelenir.

## 8. Kip, zaman ve kişi
- Haber kipleri zaman bildirir: görülen geçmiş (-di), öğrenilen geçmiş (-miş), şimdiki (-yor), gelecek (-ecek), geniş (-r).
- Dilek kipleri tasarlama/istek anlamı taşır: gereklilik (-malı/-meli), şart (-sa/-se), istek (-a/-e), emir. Dilek kipleri her zaman gerçek zaman bildirmez.
- Kişi ekleri eylemi kimin yaptığını bildirir. Kip eki ile kişi eki farklı görevlerdir: gel-ecek-sin.
- Birleşik zamanlı fiilde çekimli fiile ek fiilin hikâye, rivayet veya şart biçimi eklenir: geliyordu, gelmişmiş, gelecekse.
- Ek fiil, isim soylu sözcükleri yüklem yapabilir (hava güzel-di) ve çekimli fiillere birleşik zaman kazandırabilir. “Yardım etmek”teki et- ise yardımcı fiildir; ek fiille aynı şey değildir.

## 9. Fiilde çatı
- Çatı, fiilin özne ve nesneyle ilişkisini gösterir; yalnızca yüklemi fiil olan cümlelerde incelenir.
- Etken çatıda işi özne yapar; edilgen çatıda işi yapan belli değildir veya geri plandadır, fiil çoğunlukla -l/-n eki alır.
- Dönüşlü çatıda özne işi kendi üzerinde yapar; işteş çatıda eylem karşılıklı veya birlikte gerçekleşir; ettirgen çatıda özne işi başkasına yaptırır.
- Çatı eki tek başına yeterli değildir; anlam ve cümledeki özne-nesne ilişkisi birlikte değerlendirilmelidir.

## 10. Fiilimsiler
- Fiilimsiler fiilden türeyen; fiil anlamını korurken cümlede isim, sıfat veya zarf görevinde kullanılan sözcüklerdir. Kip ve kişi eki alarak çekimli yüklem olmazlar.
- İsim-fiil ekleri: -ma/-me, -mak/-mek, -ış/-iş/-uş/-üş. “Kitap okumak yararlıdır.”
- Sıfat-fiil ekleri: -an/-en, -ası/-esi, -mez/-maz, -ar/-er, -dik, -ecek, -miş. “Gelen öğrenci.”
- Zarf-fiil ekleri: -ıp/-ip, -arak/-erek, -ınca/-ince, -madan/-meden, -ken, -alı/-eli, -dıkça/-dikçe vb. “Gülerek konuştu.”
- Her ek her sözcükte fiilimsi oluşturmaz: kalıplaşmış isimler ve olumsuzluk eki -ma/-me bağlam içinde ayırt edilmelidir.

## 11. Ses bilgisi
- Büyük ünlü uyumu kalınlık-incelik; küçük ünlü uyumu düzlük-yuvarlaklık ilişkisine dayanır. Türkçe sözcüklerde eğilimdir; alıntı sözcükler ve bazı ekler istisna oluşturabilir.
- Ünlü düşmesi: ağız-ağzı; ünlü daralması: başla-yor → başlıyor; ünlü türemesi: az-cık → azıcık.
- Ünsüz yumuşaması: kitap-ı → kitabı; sertleşme/benzeşme: sınıf-da → sınıfta; ünsüz türemesi: his-i → hissi; ünsüz düşmesi: küçük-cük → küçücük.
- Kaynaştırma ünsüzleri y, ş, s, n; ulama ise ünsüzle biten sözcüğün ardından ünlüyle başlayan sözcüğün akıcı okunmasıdır. Kaynaştırma harfi ile ulama aynı olay değildir.

## 12. Cümle ögeleri
- Yüklem cümlenin yargısını bildirir; isim veya fiil soylu olabilir. Özne yüklemin bildirdiği işi yapan ya da durumda bulunan ögedir.
- Nesne, geçişli fiilin etkilediği varlıktır: belirtili nesne “kimi/neyi?”, belirtisiz nesne “ne?” sorularıyla bulunur.
- Dolaylı tümleç yönelme, bulunma ve ayrılma hâl ekleriyle; zarf tümleci zaman, durum, miktar, sebep, araç gibi anlamlarla yüklemi tamamlar.
- Öge bulurken önce yüklemi belirle; sonra soruları yükleme yönelt. Kelime sırasını tek başına ölçüt alma.
- Ara söz ve cümle dışı unsur, temel öge dizilişinden ayrı değerlendirilir. Bir söz grubunu bölerek öge bulma.

## 13. Cümle türleri
- Yüklemin türüne göre fiil ve isim cümlesi; yüklemin yerine göre kurallı, devrik ve eksiltili cümle ayrımı yapılır.
- Anlamına göre olumlu, olumsuz ve soru cümleleri; yapısına göre basit, birleşik, sıralı ve bağlı cümleler incelenir.
- Birleşik cümlede temel yargıya ek olarak yan yargı bulunur; fiilimsi bulunan her cümle, kullanılan sınıflandırma yaklaşımı açıklanmadan otomatik olarak birleşik sayılmamalıdır.
- Sıralı cümleler virgül veya noktalı virgülle; bağlı cümleler bağlaçla ilişkilendirilebilir.

## 14. Anlatım bozuklukları
- Anlama dayalı bozukluklar gereksiz sözcük, yanlış anlamda sözcük, anlamca çelişen sözler, mantık hatası, deyim/atasözü yanlışlığı ve belirsizlikten doğabilir.
- Dil bilgisine dayalı bozukluklar özne-yüklem uyumsuzluğu, öge eksikliği, ek yanlışlığı, tamlama yanlışlığı, çatı uyuşmazlığı ve fiilimsi/yüklem uyumsuzluğu gibi nedenlerle oluşabilir.
- Bozukluğu düzeltirken cümlenin amaçlanan anlamını koru; yalnızca kulağa hoş gelmesine göre karar verme.

## Sınavda özellikle karıştırılanlar
- Yapım eki yeni sözcük/tür oluşturabilir; çekim eki sözcüğün cümledeki görevini ve ilişkisini kurar.
- Basit sözcük çekim eki alabilir; basitlik “hiç ek almamak” demek değildir.
- Sıfat ismi niteler/belirtir; zamir ismin yerini tutar; zarf fiili, fiilimsiyi, sıfatı veya zarfı etkiler.
- Fiilimsi fiilden türemiştir ama kip-kişi çekimiyle yargı bildiren çekimli fiil değildir.
- Ek fiil ile yardımcı fiil farklıdır; fiilde çatı yalnızca fiil yüklemlerde aranır.
- Ögeler sözcük sırasına göre değil, yüklemle kurdukları anlam ve görev ilişkisine göre bulunur.

## Kaynaklar
- OGM Materyal Türk Dili ve Edebiyatı / Türkçe içerikleri: https://ogmmateryal.eba.gov.tr/
- MEB öğretim programları ve ders materyalleri: https://mufredat.meb.gov.tr/
- Türk Dil Kurumu Güncel Türkçe Sözlük ve yazım kaynakları: https://tdk.gov.tr/
`,
    exam_note: `Yapım eki yeni sözcük/gövde kurar; çekim eki görev ve ilişki kurar. Çekim eki alan sözcük basit kalabilir.
İsim hâlleri: yalın, belirtme (-i), yönelme (-e), bulunma (-de), ayrılma (-den). İyelik eki sahiplik bildirir.
Sıfat ismi niteler/belirtir; zamir ismin yerini tutar; zarf fiil/sıfat/zarfı etkiler.
Haber kipleri: -di, -miş, -yor, -ecek, -r. Dilek kipleri: -malı, -sa, -a, emir.
Ek fiil isim soylu sözcüğü yüklem yapar veya birleşik zaman kurar; yardımcı fiil etmek/olmak/kılmak/eylemek gibi fiillerdir.
Fiilimsi: isim-fiil (-ma, -mak, -ış), sıfat-fiil (-an, -dik, -ecek vb.), zarf-fiil (-ıp, -arak, -ınca vb.); çekimli yüklem değildir.
Çatı yalnızca fiil yükleminde incelenir. Etken, edilgen, dönüşlü, işteş, ettirgen ayrımında özne-nesne ilişkisine bak.
Ögeleri bulurken önce yüklemi bul; nesne, dolaylı tümleç ve zarf tümlecini yükleme sorularla belirle.
`
  }
};

export function getTopicLesson(slug: string): TopicLesson | null {
  return topicLessons[slug] ?? null;
}
