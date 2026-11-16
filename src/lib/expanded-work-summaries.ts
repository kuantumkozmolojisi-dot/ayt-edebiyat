export type ExpandedWorkSummary = {
  overview: string;
  plot: string;
  people: string[];
  themes: string[];
  examNote: string;
};

// These editorial notes are deliberately attached to exact catalogue slugs.
// They supplement the short catalogue blurb; they do not replace the source record.
export const expandedWorkSummaries: Record<string, ExpandedWorkSummary> = {
  "kutadgu-bilig": {
    overview: "Yusuf Has Hacib'in 11. yüzyılda Karahanlı hükümdarı Tabgaç Buğra Han'a sunduğu eser, devlet yönetimi ve insanın mutlu yaşaması üzerine kurulmuş öğretici bir mesnevidir. Adı genel olarak 'mutluluk veren bilgi' şeklinde açıklanır. Eser, yöneticinin adaletli olması, aklı ve bilgiyi kullanması, ahlaklı davranması gerektiğini anlatır.",
    plot: "Eser, dört sembolik kişinin konuşmaları ve karşılıklı öğütleri üzerinden ilerler. Kün Togdı adaleti ve kanunu, Ay Toldı mutluluğu/devlet talihini, Ögdülmiş aklı ve bilgiyi, Odgurmış ise akıbeti ve kanaati temsil eder. Bu kişiler arasındaki konuşmalar, iyi yönetimin ve dengeli bir hayatın nasıl kurulacağını tartışır.",
    people: ["Kün Togdı — adalet ve hükümdarlık", "Ay Toldı — saadet ve devlet talihi", "Ögdülmiş — akıl ve bilgi", "Odgurmış — akıbet ve kanaat"],
    themes: ["Adaletli yönetim", "Bilgi ve aklın önemi", "Ahlak ve erdem", "Dünya ve ahiret dengesi"],
    examNote: "Karahanlı Türkçesiyle yazılmıştır; aruz ölçüsü ve mesnevi nazım biçimi kullanılır. Türk edebiyatının ilk büyük siyasetname örneklerinden ve ilk İslami dönem eserlerinden biridir. Dört alegorik karakterin temsil ettiği kavramlar sıkça sorulur."
  },
  "divanu-lugati-t-turk": {
    overview: "Kaşgarlı Mahmud'un 11. yüzyılda Araplara Türkçeyi öğretmek ve Türkçenin zenginliğini göstermek amacıyla hazırladığı kapsamlı sözlüktür. Eser yalnızca kelimelerin anlamlarını vermez; Türk boylarının dili, yaşayışı, gelenekleri ve sözlü edebiyatı hakkında da bilgiler sunar.",
    plot: "Madde başları Türkçe kelimelerden oluşur ve açıklamalar Arapça yapılır. Örneklerde atasözleri, şiir parçaları ve deyimler kullanılır. Eserde Türk boylarının yaşadığı bölgeleri gösteren bir harita da bulunur. Bu yönüyle sözlük, dil kaynağı olmanın yanında dönemin kültürünü belgeleyen bir başvuru eseridir.",
    people: ["Kaşgarlı Mahmud — eserin yazarı ve derleyicisi"],
    themes: ["Türk dili ve lehçeleri", "Türk boylarının kültürü", "Atasözleri ve sözlü edebiyat", "Dil bilinci"],
    examNote: "Arapça yazılmıştır; Türkçenin bilinen ilk kapsamlı sözlüğü kabul edilir. Türk dünyasına ait harita, atasözü ve şiir örnekleri içerir. Yusuf Has Hacib'in Kutadgu Bilig'iyle aynı dönemin temel eserlerindendir."
  },
  "atebetul-hakayik": {
    overview: "Edip Ahmet Yükneki'ye ait olan eser, insanlara ahlaki ve dinî öğütler veren didaktik bir metindir. Başlığının anlamı 'hakikatlerin eşiği' olarak açıklanır. Bilginin değeri, cömertlik, alçak gönüllülük, doğruluk ve dilin doğru kullanılması gibi konular üzerinde durur.",
    plot: "Eser olay örgüsüne dayalı bir hikâye anlatmaz. Bölümler hâlinde ilerleyen öğütlerde insanın bilgisizliğini gidermesi, kibirden kaçınması, iyilik yapması ve sözünü ölçerek söylemesi gerektiği vurgulanır. Düşünceler ayet ve hadislerden beslenen ahlaki bir çerçevede sunulur.",
    people: ["Edip Ahmet Yükneki — eserin yazarı"],
    themes: ["Bilginin ve bilginin değerinin önemi", "Cömertlik ve tevazu", "Doğru sözlülük", "Ahlak ve dinî öğüt"],
    examNote: "Karahanlı Türkçesiyle yazılmıştır. Didaktik niteliklidir ve mesnevi biçimiyle birlikte dörtlüklerden de yararlanır. Kutadgu Bilig ve Divanü Lügati't-Türk ile aynı dönemin önemli İslami Türk edebiyatı eserleri arasında anılır."
  },
  "divan-i-hikmet": {
    overview: "Ahmet Yesevi'ye bağlanan hikmetlerin bir araya getirildiği tasavvufi şiir külliyatıdır. Şiirlerde Allah sevgisi, peygamber sevgisi, nefis terbiyesi, dünyanın geçiciliği ve insanın manevi olgunlaşması işlenir. Halkın anlayabileceği sade bir söyleyiş hedeflenmiştir.",
    plot: "Tek bir olay örgüsü yoktur. Her hikmet, okuyucuya manevi bir ders veren bağımsız bir şiir niteliği taşır. Şair; insanı kibirden, gösterişten ve dünya malına aşırı bağlanmaktan uzaklaştırıp sevgiye, tevazuya ve güzel ahlaka yöneltir.",
    people: ["Ahmet Yesevi — tasavvufi geleneğin öncü ismi"],
    themes: ["Allah ve peygamber sevgisi", "Nefis terbiyesi", "Dünyanın geçiciliği", "İnsan sevgisi ve güzel ahlak"],
    examNote: "Hikmet adı verilen tasavvufi şiirlerden oluşur. Hece ölçüsü ve dörtlük yaygındır; sade Türkçe kullanılır. Tek bir nüshaya dayanan sabit bir kitap düzeninden çok, Yesevi geleneğinde aktarılan şiirler bütünü olarak düşünülmelidir."
  },
  "taassuk-i-talat-ve-fitnat": {
    overview: "Şemsettin Sami'nin 1872'de yayımlanan romanı, görücü usulü evliliğin ve kadınların kendi hayatları hakkında söz sahibi olamamasının doğurduğu sorunları ele alır. Talat ile Fitnat'ın birbirlerine duydukları sevgi, aile baskısı ve geleneksel evlilik anlayışı nedeniyle trajik bir biçimde gelişir.",
    plot: "Talat, Fitnat'ı görüp ona âşık olur; ancak gençlerin özgürce görüşmesi ve evlenmesi mümkün değildir. Fitnat'ın ailesinin aldığı kararlar, iki gencin ilişkisini çıkmaza sürükler. Yanlış tanıma, sırların açığa çıkması ve zorla evlendirme, eserin trajik sonucunu hazırlar.",
    people: ["Talat — Fitnat'a âşık genç", "Fitnat — kendi iradesi dışında evliliğe sürüklenen genç kadın", "Ali Bey — olayların trajik yönünü belirleyen baba figürü"],
    themes: ["Görücü usulü evlilik eleştirisi", "Kadının toplumdaki konumu", "Aşk ve aile baskısı", "Gelenek ile bireysel irade çatışması"],
    examNote: "Türk edebiyatında ilk yerli roman olarak kabul edilir. Şemsettin Sami'nin eseridir; toplumsal eleştiri ve yanlış evlilik düzeni öne çıkar. İlk roman tartışmalarında Ahmet Mithat'ın Hasan Mellah'ı ve diğer erken romanlarla karıştırılmamalıdır."
  },
  "sair-evlenmesi": {
    overview: "Şinasi'nin 1860'ta yayımlanan tek perdelik komedisidir. Görücü usulü evliliği, mahalle baskısını ve kişilerin birbirini tanımadan karar vermesini mizah yoluyla eleştirir. Geleneksel orta oyunu ve halk tiyatrosundan izler taşırken Batılı anlamda tiyatronun başlangıç eserlerinden sayılır.",
    plot: "Müştak Bey, sevdiği Kumru Hanım'la evlendiğini düşünür; fakat araya giren kişiler ve yanlış anlaşılmalar sonucunda kendisine Kumru'nun yaşça büyük ablası Sakine'nin nikâhlanması planlanır. Hikmet Efendi'nin müdahalesiyle karışıklık çözülür ve komedi mutlu sonla biter.",
    people: ["Müştak Bey — evlenmek isteyen genç", "Kumru Hanım — Müştak Bey'in sevdiği kişi", "Sakine Hanım — yanlışlıkla gelin yapılmak istenen abla", "Hikmet Efendi — sorunu çözen kişi"],
    themes: ["Görücü usulü evlilik", "Yanlış anlaşılma ve mahalle düzeni", "Toplumsal alışkanlıkların eleştirisi"],
    examNote: "Şinasi'nin eseridir; 1860'ta yayımlanmıştır. Türk edebiyatında Batılı anlamda yazılmış ilk tiyatro eseri kabul edilir. Tek perdelik komedidir; görücü usulünü eleştirir."
  },
  "intibah": {
    overview: "Namık Kemal'in 1876'da yayımlanan romanı, yanlış seçimlerin ve tutkuların insan hayatını nasıl yıkıma sürükleyebileceğini anlatır. Başlığındaki 'uyanış' anlamı, Ali Bey'in yaşadığı olaylardan sonra gerçekleri fark etmesiyle ilişkilidir. Eser, Tanzimat romanının ahlaki ve romantik anlatım özelliklerini taşır.",
    plot: "Varlıklı ve iyi eğitimli Ali Bey, Mahpeyker'e kapılarak ailesinden ve sağduyusundan uzaklaşır. Mahpeyker'in etkisi altındaki ilişkisi giderek kıskançlık ve entrikaya dönüşür. Ali Bey'in hayatına Dilaşub'un girmesi de çatışmayı bitirmez; yanlış kararlar ve intikam, olayları trajik sona götürür.",
    people: ["Ali Bey — deneyimsiz ve tutkulu genç", "Mahpeyker — Ali Bey'in hayatını etkileyen kadın", "Dilaşub — iyilik ve fedakârlıkla öne çıkan kişi"],
    themes: ["Tutku ve akıl çatışması", "Yanlış arkadaşlık ve çevre", "Ahlaki çöküş", "Pişmanlık ve uyanış"],
    examNote: "Namık Kemal'in ilk edebî romanı ve Türk edebiyatının ilk edebî romanı kabul edilir. Romantik etkiler, iyi-kötü karşıtlığı ve yazarın okuyucuya doğrudan seslenmesi belirgindir."
  },
  "cezmi": {
    overview: "Namık Kemal'in 1880'de yayımlanan tarihî romanıdır. 16. yüzyıldaki Osmanlı-Safevi mücadeleleri ve Kırım hanlığı çevresindeki olaylardan hareket eder. Eserde tarihî kişilikler ve olaylar, kahramanlık ve vatan düşüncesiyle birlikte işlenir.",
    plot: "Romanın merkezinde cesareti ve idealizmiyle öne çıkan Cezmi bulunur. Osmanlı ordusunun İran seferi sırasında Cezmi'nin yolu Kırım hanedanından Adil Giray ve Perihan'ın yaşadığı siyasi ve duygusal çatışmalarla kesişir. Saray entrikaları ve iktidar mücadeleleri, kahramanların kaderini belirler.",
    people: ["Cezmi — cesur Osmanlı askeri", "Adil Giray — Kırım hanedanından tarihî kişi", "Perihan — olayların duygusal ve siyasi çatışmasında yer alan kişi"],
    themes: ["Vatan ve kahramanlık", "Tarih ve millî bilinç", "Aşk ve fedakârlık", "İktidar mücadelesi"],
    examNote: "Türk edebiyatının ilk tarihî romanı kabul edilir. Namık Kemal'e aittir. İntibah ile aynı yazarın romanlarıdır; İntibah edebî roman, Cezmi tarihî roman olarak ayırt edilir."
  },
  "felatun-bey-ile-rakim-efendi": {
    overview: "Ahmet Mithat Efendi'nin 1875 tarihli romanı, Batı'yı yüzeysel biçimde taklit eden alafranga züppe tipiyle çalışkan, bilgili ve ölçülü bir Osmanlı aydınını karşılaştırır. Yazar, Batılılaşmanın özünü anlamadan giyim-kuşam ve eğlence alışkanlıklarını taklit etmenin doğurduğu sorunları eleştirir.",
    plot: "Felatun Bey, babasından kalan serveti gösteriş ve eğlence için harcarken Rakım Efendi kendi emeğiyle ilerler; çalışır, dil öğrenir ve çevresine karşı sorumluluk taşır. İki karakterin hayatındaki gelişmeler, yanlış Batılılaşma ile bilinçli yenileşme arasındaki farkı görünür kılar.",
    people: ["Felatun Bey — gösterişçi ve savurgan alafranga tipi", "Rakım Efendi — çalışkan, bilgili ve ölçülü genç", "Canan — Rakım Efendi'nin hayatında önemli yeri olan kişi"],
    themes: ["Yanlış Batılılaşma", "Çalışma ve eğitim", "Görgü ve ahlak", "Doğu-Batı karşılaştırması"],
    examNote: "Ahmet Mithat Efendi'nin romanıdır. Felatun Bey olumsuz alafranga züppe tipinin, Rakım Efendi ise idealize edilen çalışkan ve kültürlü tipin örneğidir. Yazarın öğretici ve müdahaleci anlatımı belirgindir."
  },
  "araba-sevdasi": {
    overview: "Recaizade Mahmut Ekrem'in 1896'da kitap olarak yayımlanan romanı, Batılılaşmayı yalnızca dış görünüş ve gösterişten ibaret sanan Bihruz Bey'i merkeze alır. Eser, alafranga özentiliğini, dil ve davranış taklitçiliğini ince bir mizahla eleştirir.",
    plot: "Bihruz Bey, zenginliğinin ve gösteriş merakının etkisiyle gerçek hayattan kopuk yaşar. Çamlıca'da gördüğü Periveş'e âşık olduğunu sanır; ancak onu tanımadan kurduğu hayaller ve yanlış anlamalar giderek komik bir hâl alır. Bihruz'un hayal dünyası ile gerçekler arasındaki uçurum, romanın temel çatışmasını oluşturur.",
    people: ["Bihruz Bey — alafranga özentisi, gerçeklikten kopuk genç", "Periveş Hanım — Bihruz'un hayallerinin merkezindeki kadın", "Keşfi Bey — yalanlarıyla olayları etkileyen kişi"],
    themes: ["Yanlış Batılılaşma", "Gösteriş ve tüketim", "Gerçeklik ile hayal çatışması", "Toplumsal hiciv"],
    examNote: "Recaizade Mahmut Ekrem'in eseridir ve Türk edebiyatında realist romanın ilk başarılı örneklerinden sayılır. Bihruz Bey, alafranga züppe tipinin en bilinen örneklerindendir."
  },
  "serguzest": {
    overview: "Samipaşazade Sezai'nin 1888'de yayımlanan romanı, esaret kurumunun insan onurunu zedeleyen yönlerini ve köle ticaretinin yarattığı acıları işler. Eser, romantik duygulanımı gerçekçi gözlemlerle birleştirerek toplumsal bir sorunu görünür kılar.",
    plot: "Kafkasya'dan kaçırılarak İstanbul'da köle olarak satılan Dilber, farklı evlerde hizmet etmek zorunda kalır. Son olarak Celal Bey'in ailesinin yanında bulunur ve Celal Bey'le aralarında sevgi doğar. Ancak toplumsal konum, aile baskısı ve esaret düzeni bu ilişkinin önüne geçer; Dilber'in özgürlük arayışı trajik bir sonla sonuçlanır.",
    people: ["Dilber — esaret altında yaşayan genç kadın", "Celal Bey — Dilber'e âşık olan genç", "Celal Bey'in annesi — sınıfsal ve geleneksel engellerin temsilcisi"],
    themes: ["Esaret ve özgürlük", "İnsan onuru", "Sınıf ve toplumsal eşitsizlik", "Aşk ve fedakârlık"],
    examNote: "Samipaşazade Sezai'nin eseridir. Esaret temasını işler; romantizmden realizme geçişin önemli örneklerindendir. Dilber'in trajik hikâyesiyle hatırlanır."
  },
  "mai-ve-siyah": {
    overview: "Halit Ziya Uşaklıgil'in 1897 tarihli romanı, sanatçı olma hayali kuran Ahmet Cemil'in umutları ile hayatın sert gerçekleri arasındaki çatışmayı anlatır. 'Mai' hayalleri ve umutları, 'siyah' ise hayal kırıklığını ve karamsarlığı simgeler.",
    plot: "Ahmet Cemil, büyük bir şair olmayı ve sevdiği Lamia ile bir hayat kurmayı düşler. Ailesinin geçimini sağlama sorumluluğu, edebiyat çevresindeki rekabet ve yakınlarının yaşadığı acılar bu hayalleri giderek yıpratır. Kız kardeşi İkbal'in mutsuzluğu ve Lamia'yla ilgili gelişmeler, Ahmet Cemil'in umut dünyasını yıkar.",
    people: ["Ahmet Cemil — şair olma hayali kuran başkişi", "Lamia — Ahmet Cemil'in sevdiği kadın", "İkbal — Ahmet Cemil'in kız kardeşi", "Raci — Ahmet Cemil'in karşısındaki edebiyatçı tipi"],
    themes: ["Hayal-gerçek çatışması", "Sanatçı duyarlılığı", "Yoksulluk ve sorumluluk", "Hayal kırıklığı"],
    examNote: "Servetifünun romanının temel eserlerindendir. Halit Ziya Uşaklıgil'e aittir. Mai umut ve hayali, siyah karamsarlık ve yıkılışı simgeler; psikolojik çözümlemeler ve realist anlatım öne çıkar."
  },
  "ask-i-memnu": {
    overview: "Halit Ziya Uşaklıgil'in 1899'da yayımlanan romanı, İstanbul'daki varlıklı bir çevrede yaşanan yasak aşkı ve bu ilişkinin aile içindeki yıkıcı sonuçlarını anlatır. Eser, bireylerin arzuları, toplumsal görünüş ve ahlaki sorumluluk arasındaki gerilimi psikolojik çözümlemelerle işler.",
    plot: "Adnan Bey, genç eşi Bihter ve çocukları Nihal ile Bülent'le birlikte yaşar. Bihter ile Adnan Bey'in yeğeni Behlül arasında başlayan ilişki, evin içindeki dengeleri bozar. Behlül'ün kararsızlığı ve Bihter'in giderek artan çaresizliği, sırrın açığa çıkmasına ve trajik sona yol açar.",
    people: ["Bihter — yasak ilişkinin merkezindeki kişi", "Behlül — Adnan Bey'in yeğeni", "Adnan Bey — ailenin babası", "Nihal — Adnan Bey'in kızı"],
    themes: ["Yasak aşk ve sadakat", "Aile ve toplumsal itibar", "Arzu, kıskançlık ve suçluluk", "Psikolojik çatışma"],
    examNote: "Servetifünun döneminin realist ve psikolojik romanıdır. Halit Ziya Uşaklıgil'e aittir. Bihter-Behlül ilişkisi, Adnan Bey ve Nihal çevresindeki aile yapısının çözülmesine neden olur."
  },
  "eylul": {
    overview: "Mehmet Rauf'un 1901'de yayımlanan romanı, evli Suat ile aile dostu Necip arasında gelişen duygusal yakınlığı ve bu yakınlığın yarattığı iç çatışmaları anlatır. Dış olaylardan çok kişilerin düşünce ve duygularına odaklanır.",
    plot: "Suat, eşi Süreyya ile evliliğinde duygusal bir yalnızlık yaşar. Süreyya'nın arkadaşı Necip, Suat'a yakınlık duymaya başlar; Suat da bu duygulara karşılık verir. Toplumsal ve ahlaki sınırlar nedeniyle dile getirilemeyen aşk, karakterleri giderek ağırlaşan bir ruhsal çıkmaza sürükler.",
    people: ["Suat — evliliğinde yalnızlık yaşayan kadın", "Süreyya — Suat'ın eşi", "Necip — Suat'a âşık olan aile dostu"],
    themes: ["İç dünya ve psikolojik çözümleme", "Aşk ve sadakat", "Evlilikte iletişimsizlik", "Toplumsal ahlak ve bireysel duygu"],
    examNote: "Mehmet Rauf'un eseridir ve Türk edebiyatında ilk psikolojik roman kabul edilir. Servetifünun dönemindedir. Olaydan çok ruhsal çözümleme ve iç çatışma önemlidir."
  },
  "calikusu": {
    overview: "Reşat Nuri Güntekin'in romanı, hareketli ve idealist Feride'nin yaşadıklarını onun bakış açısından aktarır. Feride'nin aşk, gurur, meslek ve Anadolu deneyimi boyunca geçirdiği değişim, bireysel bir hikâyeyi toplumsal gözlemlerle birleştirir.",
    plot: "İstanbul'da yetişen Feride, Kamran'la evlenmeye hazırlanırken yaşadığı hayal kırıklığı üzerine Anadolu'ya gider ve öğretmenlik yapmaya başlar. Farklı kasaba ve köylerde karşılaştığı insanlar, yoksulluk ve önyargılar onun hayatını şekillendirir. Günlük/hatıra biçimindeki anlatım, Feride'nin duygularını ve yaşadığı dönüşümü görünür kılar.",
    people: ["Feride — idealist ve hareketli öğretmen", "Kamran — Feride'nin sevdiği kişi", "Hayrullah Bey — Feride'ye destek olan doktor"],
    themes: ["Aşk ve gurur", "Anadolu ve eğitim", "Kadının toplumdaki yeri", "Fedakârlık ve olgunlaşma"],
    examNote: "Reşat Nuri Güntekin'in eseridir. Feride'nin öğretmenlik deneyimi ve Anadolu gözlemleri önemlidir. Hatıra/günlük anlatımından yararlanılır; eser Millî Edebiyat zevk ve anlayışını sürdüren romanlar arasında değerlendirilir."
  },
  "atesten-gomlek": {
    overview: "Halide Edib Adıvar'ın 1922'de yayımlanan romanı, Millî Mücadele yıllarını ve işgal altındaki İstanbul'dan cepheye uzanan direnişi anlatır. Savaşın yalnızca askerî değil, kişisel ve toplumsal bedellerini de ele alır.",
    plot: "İzmir'in işgali ve yaşanan acılar, Ayşe'yi Millî Mücadele'ye katılmaya yöneltir. Peyami ve İhsan da mücadeleye katılır; cephe koşulları, fedakârlık, aşk ve vatan sevgisi iç içe geçer. Anlatı, savaşın insanlar üzerinde bıraktığı fiziksel ve ruhsal izleri gösterir.",
    people: ["Ayşe — işgalin ardından direnişe katılan kadın", "Peyami — olayları aktaran anlatıcı", "İhsan — Millî Mücadele'de görev alan subay"],
    themes: ["Millî Mücadele ve bağımsızlık", "Vatan sevgisi", "Fedakârlık", "Savaşın bireysel bedeli"],
    examNote: "Halide Edib Adıvar'ın Millî Mücadele'yi konu alan romanıdır. 1922'de yayımlanmıştır. Ateşten Gömlek, Kurtuluş Savaşı'nı romanlaştıran öncü eserlerden biridir."
  },
  "sinekli-bakkal": {
    overview: "Halide Edib Adıvar'ın 1936'da yayımlanan romanı, II. Abdülhamit dönemi İstanbul'unda Sinekli Bakkal mahallesini ve bu çevrede yaşayan Rabia'nın hayatını anlatır. Doğu-Batı kültürleri, gelenek, din, sanat ve modernleşme arasındaki ilişkiler eserin temel eksenini oluşturur.",
    plot: "Mahallenin imamının torunu Rabia, güzel sesiyle mevlit ve Kur'an okuyarak tanınır. Babası Kız Tevfik'in geleneksel tiyatro ve eğlence dünyasıyla ilişkisi, Rabia'nın yetiştiği çevreyi çeşitlendirir. Rabia'nın Peregrini ile yakınlaşması, farklı kültür ve inanç dünyalarının karşılaşmasını simgeler.",
    people: ["Rabia — güçlü sesi ve iradesiyle öne çıkan genç kadın", "Kız Tevfik — ortaoyunu sanatçısı, Rabia'nın babası", "Peregrini — Batılı müzisyen", "İmam — geleneksel dinî çevrenin temsilcisi"],
    themes: ["Doğu-Batı karşılaşması", "Gelenek ve modernleşme", "Din, sanat ve toplum", "Kadının kimliği"],
    examNote: "Halide Edib Adıvar'a aittir. II. Abdülhamit dönemi İstanbul'unda geçer. Rabia, Kız Tevfik ve Peregrini karakterleriyle Doğu-Batı sentezi ve kültürel karşılaşma öne çıkar."
  },
  "yaban": {
    overview: "Yakup Kadri Karaosmanoğlu'nun 1932 tarihli romanı, Millî Mücadele döneminde Anadolu köylüsü ile aydın arasındaki uzaklığı sorgular. Savaşta bir kolunu kaybetmiş subay Ahmet Celal'in bir köye yerleşmesiyle, aydınların halkı tanımaması ve köylünün yaşadığı gerçekler arasındaki kopukluk görünür hâle gelir.",
    plot: "Ahmet Celal, emir eri Mehmet Ali'nin köyüne yerleşir; ancak köylülerle ortak bir dil kurmakta zorlanır. Köylülerin yoksulluğu, savaş karşısındaki tutumları ve dış dünyaya mesafeleri, Ahmet Celal'in beklentileriyle çatışır. İşgal ve savaşın köye ulaşmasıyla bu yabancılaşma daha da derinleşir.",
    people: ["Ahmet Celal — köye yerleşen eski subay ve anlatıcı", "Mehmet Ali — Ahmet Celal'in emir eri", "Emine — Ahmet Celal'in ilgi duyduğu köylü kadın"],
    themes: ["Aydın-halk çatışması", "Anadolu'nun gerçekleri", "Yabancılaşma", "Millî Mücadele ve toplumsal bilinç"],
    examNote: "Yakup Kadri Karaosmanoğlu'nun eseridir. Aydın ile köylü arasındaki kopukluk temel konudur. Ahmet Celal'in gözlemleri üzerinden Anadolu'nun savaş yıllarındaki koşulları eleştirel biçimde verilir."
  },
  "kiralik-konak": {
    overview: "Yakup Kadri Karaosmanoğlu'nun 1922'de yayımlanan romanı, Osmanlı'nın son döneminde üç kuşak arasındaki değer ve yaşam tarzı çatışmasını bir konak çevresinde anlatır. Konak, değişen toplum düzeninin ve çözülmekte olan geleneksel ailenin simgesidir.",
    plot: "Naim Efendi geleneksel değerlere bağlıdır; torunu Seniha ise Batılı yaşam tarzına ve özgürlüğe yönelir. Damat Servet Bey'in yüzeysel Batılılaşması ve Hakkı Celis'in içe dönük, idealist tutumu kuşaklar arasındaki gerilimi artırır. Aile bağları zayıfladıkça konak da eski işlevini kaybeder.",
    people: ["Naim Efendi — geleneksel kuşağın temsilcisi", "Seniha — yeni kuşağın değişen değerleri", "Servet Bey — alafranga yaşamı taklit eden damat", "Hakkı Celis — duyarlı ve idealist genç"],
    themes: ["Kuşak çatışması", "Yanlış Batılılaşma", "Aile kurumunun çözülmesi", "Toplumsal değişim"],
    examNote: "Yakup Kadri Karaosmanoğlu'nun romanıdır. Naim Efendi-Seniha çatışması kuşak çatışmasının tipik örneğidir. Konak, Osmanlı toplumundaki çözülmeyi simgeler."
  },
  "huzur": {
    overview: "Ahmet Hamdi Tanpınar'ın 1949'da kitaplaşan romanı, Mümtaz ile Nuran'ın aşkı çevresinde bireyin iç dünyasını, İstanbul'u, musikiyi, tarihi ve modernleşme sorununu birlikte işler. Romanın asıl ağırlığı yalnızca aşk hikâyesinde değil, geçmiş ile bugün arasında denge arayan düşünce dünyasındadır.",
    plot: "Mümtaz, sevdiği Nuran'la bir gelecek kurmayı ister; ancak geçmişten gelen acılar, çevresindeki insanların sorunları ve özellikle Suat'ın etkisi bu ilişkiyi zorlar. İhsan'ın hastalığı ve dönemin yaklaşan savaş atmosferi, bireysel huzur arayışını toplumsal kaygılarla iç içe geçirir.",
    people: ["Mümtaz — geçmiş ve bugün arasında denge arayan başkişi", "Nuran — Mümtaz'ın sevdiği kadın", "İhsan — Mümtaz'ın düşünsel rehberi", "Suat — huzuru bozan çatışmaların önemli figürü"],
    themes: ["Aşk ve huzur arayışı", "Zaman ve hafıza", "Doğu-Batı meselesi", "İstanbul, musiki ve kültür"],
    examNote: "Ahmet Hamdi Tanpınar'ın romanıdır. Zaman, rüya, musiki ve İstanbul önemli unsurlardır. Roman dört bölümden oluşur: İhsan, Nuran, Suat ve Mümtaz."
  },
  "saatleri-ayarlama-enstitusu": {
    overview: "Ahmet Hamdi Tanpınar'ın 1961 tarihli romanı, modernleşme sürecindeki toplumun kurumlarını, bürokrasiyi ve Doğu-Batı ikilemini mizah ve ironiyle eleştirir. Hayri İrdal'ın hayatı üzerinden geleneksel alışkanlıklarla modern görünme çabası arasındaki çelişkiler anlatılır.",
    plot: "Hayri İrdal, geçmişte yaşadığı olayları ve çevresindeki kişileri anlatırken Halit Ayarcı ile tanışır. İkili, saatleri doğru ayarlama iddiasıyla bir enstitü kurar. Kurum kısa sürede büyür; ancak işleyişi, toplumsal ihtiyaçtan çok gösteriş, bürokrasi ve çıkar ilişkileriyle şekillenir.",
    people: ["Hayri İrdal — olayları anlatan, geçmişe bağlı başkişi", "Halit Ayarcı — enstitünün kurucusu ve girişimci", "Nuri Efendi — saatçilik geleneğini temsil eden usta"],
    themes: ["Yanlış modernleşme", "Bürokrasi ve kurum eleştirisi", "Zaman ve düzen", "Gerçeklik ile görünüş"],
    examNote: "Ahmet Hamdi Tanpınar'ın modernist ve ironik romanıdır. Hayri İrdal ve Halit Ayarcı temel karakterlerdir. Saatleri Ayarlama Enstitüsü, toplumdaki taklitçi modernleşmeyi ve bürokratik yapıyı hicveder."
  },
  "ince-memed": {
    overview: "Yaşar Kemal'in 1955'te yayımlanan romanı, Çukurova'da ağalık düzeninin baskısı altında yaşayan Memed'in zulme karşı başkaldırısını anlatır. Doğa tasvirleri, halk anlatısı geleneği ve toplumsal gerçekçi bakış bir arada kullanılır.",
    plot: "Abdi Ağa'nın köylüler üzerindeki baskısı, Memed'in çocukluğundan itibaren hayatını belirler. Hatçe ile birlikte özgür bir hayat kurmak isteyen Memed, ağanın zulmü ve takipleri nedeniyle dağa çıkar. Zamanla yalnızca kendi hesabını gören biri olmaktan çıkarak köylüler için umut ve direniş simgesine dönüşür.",
    people: ["İnce Memed — zulme başkaldıran genç", "Abdi Ağa — sömürücü ve baskıcı ağa", "Hatçe — Memed'in sevdiği kadın"],
    themes: ["Ağa-köylü çatışması", "Adalet ve özgürlük", "Baş kaldırma ve direniş", "Doğa ve insan ilişkisi"],
    examNote: "Yaşar Kemal'in İnce Memed serisinin ilk romanıdır. Çukurova, ağalık düzeni ve eşkıyalık/başkaldırı temalarıyla tanınır. Toplumsal gerçekçilik ve güçlü doğa tasvirleri belirgindir."
  },
  "kurk-mantolu-madonna": {
    overview: "Sabahattin Ali'nin 1943'te kitaplaşan romanı, içine kapanık Raif Efendi'nin geçmişte yaşadığı aşkı ve bu aşkın onun kişiliğinde bıraktığı izleri anlatır. Çerçeve anlatı ile Raif Efendi'nin defteri iç içe geçer; böylece dışarıdan silik görünen bir insanın derin iç dünyası açığa çıkar.",
    plot: "Anlatıcı, iş yerinde sessiz ve önemsiz görülen Raif Efendi'yi tanır. Raif'in defterini okuduğunda onun gençliğinde Berlin'de Maria Puder'le tanıştığını ve güçlü bir duygusal bağ kurduğunu öğrenir. Geçmişte yaşananlar, Raif'in bugünkü yalnızlığını ve suskunluğunu anlamamızı sağlar.",
    people: ["Raif Efendi — içine kapanık başkişi", "Maria Puder — Berlin'de tanıştığı ressam ve sevgilisi", "Çerçeve anlatıcısı — Raif'in defterini okuyan kişi"],
    themes: ["Yalnızlık ve yabancılaşma", "Aşk ve kayıp", "Kadın-erkek ilişkilerinde kalıp yargılar", "İç dünya ve görünüş"],
    examNote: "Sabahattin Ali'nin romanıdır. Berlin'de geçen Raif-Maria Puder ilişkisi, defter/hatıra anlatımı ve psikolojik derinlik önemlidir. Eserin çerçeve anlatısı ile iç anlatısı ayırt edilmelidir."
  },
  "kuyucakli-yusuf": {
    overview: "Sabahattin Ali'nin 1937'de yayımlanan romanı, küçük bir Anadolu kasabasında adaletsizlik, çıkar ilişkileri ve toplumsal baskı içinde yaşamaya çalışan Yusuf'un hikâyesini anlatır. Yusuf'un doğayla ve özgürlükle kurduğu bağ, kasaba düzeninin yozlaşmış ilişkileriyle çatışır.",
    plot: "Küçük yaşta ailesini kaybeden Yusuf, kaymakam Salahattin Bey tarafından evlat edinilir. Muazzez'le birlikte büyür; ancak kasabadaki nüfuzlu ailelerin çıkarları ve Şakir'in davranışları onların hayatını zorlaştırır. Yusuf'un adaletsizliğe karşı tavrı, onu çevresindeki düzenle karşı karşıya getirir.",
    people: ["Yusuf — içine kapanık, adalet duygusu güçlü başkişi", "Muazzez — Yusuf'un sevdiği genç kadın", "Salahattin Bey — Yusuf'u evlat edinen kaymakam", "Şakir — kasabanın nüfuzlu çevresinden zorba genç"],
    themes: ["Toplumsal adaletsizlik", "Kasaba yaşamı ve yozlaşma", "Özgürlük ve birey", "Aşk ve çaresizlik"],
    examNote: "Sabahattin Ali'nin ilk romanıdır. Anadolu kasabasında güç, çıkar ve adaletsizlik ilişkilerini ele alır. Yusuf'un toplumla uyumsuzluğu ve Muazzez'le ilişkisi merkezîdir."
  },
  "tutunamayanlar": {
    overview: "Oğuz Atay'ın 1971-1972'de yayımlanan romanı, modern toplumda kendine yer bulamayan bireyin yalnızlığını, kimlik arayışını ve dilin sınırlarını deneysel bir anlatımla işler. Geleneksel olay örgüsünden uzaklaşır; farklı metin türleri, parodiler ve anlatım biçimleri iç içe geçer.",
    plot: "Turgut Özben, arkadaşı Selim Işık'ın ölümünün ardından onun hayatını ve kişiliğini anlamaya çalışır. Selim'i tanıyan kişilerle görüşür, belgeleri ve notları inceler. Bu araştırma Turgut'un kendi hayatını da sorgulamasına neden olur; arayış giderek bir iç hesaplaşmaya dönüşür.",
    people: ["Turgut Özben — Selim'in izini süren başkişi", "Selim Işık — toplumla uyum sağlayamayan, romanın merkezindeki kişi", "Süleyman Kargı ve diğer tanıklar — Selim'in farklı yönlerini açığa çıkaran kişiler"],
    themes: ["Tutunamama ve yabancılaşma", "Bireyin kimlik arayışı", "Modern toplum eleştirisi", "Dil, ironi ve parodi"],
    examNote: "Oğuz Atay'ın modernist/postmodern anlatı özellikleri taşıyan romanıdır. Turgut Özben'in Selim Işık'ı araştırması temel çerçevedir. Parçalı kurgu, ironi, metinlerarasılık ve oyunlu dil öne çıkar."
  },
  "anayurt-oteli": {
    overview: "Yusuf Atılgan'ın 1973 tarihli romanı, taşra kasabasındaki bir oteli işleten Zebercet'in yalnızlığını, takıntılarını ve giderek bozulan ruhsal dengesini anlatır. Sıradan görünen gündelik hayatın altında biriken yabancılaşma ve iletişimsizlik, dar bir mekân üzerinden derinleştirilir.",
    plot: "Zebercet'in oteline bir gece gelen gecikmeli Ankara treni yolcusu kadın, onun hayatında takıntılı bir bekleyiş başlatır. Kadının yeniden gelmesini beklerken oteldeki çalışanlarla ve müşterilerle ilişkisi bozulur. Zaman algısı, rutinler ve içe kapanma giderek ağırlaşır.",
    people: ["Zebercet — otelin içine kapanık işletmecisi", "Gecikmeli Ankara treniyle gelen kadın — Zebercet'in takıntısının odağı", "Zeynep — otelde çalışan hizmetçi"],
    themes: ["Yalnızlık ve yabancılaşma", "Takıntı ve ruhsal çözülme", "İletişimsizlik", "Zaman ve rutin"],
    examNote: "Yusuf Atılgan'ın modernist romanıdır. Dar mekân, bilinç akışı/psikolojik çözümleme, yalnızlık ve yabancılaşma öne çıkar. Başkişi Zebercet'tir."
  },
  "aylak-adam": {
    overview: "Yusuf Atılgan'ın 1959 tarihli romanı, kent yaşamında kendine anlamlı bir yer bulamayan C.'nin gündelik ilişkilerini, arayışlarını ve yalnızlığını anlatır. Geleneksel aile ve toplum kalıplarına mesafeli duran başkişi, gerçek bir sevgi ve sahicilik arar.",
    plot: "C., İstanbul'da amaçsız gibi görünen gezintiler yapar, farklı kadınlarla tanışır ve çevresindeki ilişkileri sorgular. B. ve G. ile yaşadığı karşılaşmalar, onun aradığı sevgi ve yakınlığı bulup bulamayacağı sorusunu öne çıkarır. Roman, C.'nin iç dünyasını ve kentteki yabancılaşmasını izler.",
    people: ["C. — aylaklığı bir yaşam biçimine dönüşmüş başkişi", "B. — C.'nin ilişki kurduğu kadınlardan biri", "G. — C.'nin arayışında önemli yeri olan kadın"],
    themes: ["Kentte yalnızlık", "Yabancılaşma", "Sahici sevgi arayışı", "Birey-toplum çatışması"],
    examNote: "Yusuf Atılgan'ın modernist romanıdır. Başkişi C. adıyla anılır; kentli bireyin yalnızlığı ve sahici ilişki arayışı işlenir. Anayurt Oteli ile birlikte modernist roman örneği olarak hatırlanır."
  },
  "safahat": {
    overview: "Mehmet Âkif Ersoy'un şiirlerini bir araya getiren yedi kitaplık külliyattır. Şair, yaşadığı dönemin sosyal sorunlarını, yoksulluğu, cehaleti, ahlaki çözülmeyi, inancı ve vatan sevgisini güçlü gözlem ve anlatımla işler. Şiirlerinde toplumun aksayan yönlerini gösterirken çözüm için çalışma, dayanışma ve ahlakı öne çıkarır.",
    plot: "Tek bir olay örgüsü bulunmaz. Şiirlerde İstanbul sokaklarından mahalle yaşamına, yoksul ailelerden tarihî ve dinî konulara uzanan farklı sahneler yer alır. Manzum hikâyelerde sıradan insanların yaşadığı sıkıntılar anlatılır; düşünce şiirlerinde ise inanç, sorumluluk ve toplumsal görev üzerinde durulur.",
    people: ["Mehmet Âkif Ersoy — şair ve düşünce insanı", "Şiirlerdeki halk tipleri — yoksul, emekçi ve toplumun farklı kesimleri"],
    themes: ["Toplumsal sorunlar ve yoksulluk", "İslam ahlakı ve inanç", "Çalışma ve sorumluluk", "Vatan ve millet sevgisi"],
    examNote: "Mehmet Âkif Ersoy'un yedi kitaplık şiir külliyatıdır. Manzum hikâye tekniği, gerçekçi gözlem, aruz ölçüsü ve toplumsal içerik önemlidir. İstiklâl Marşı Safahat'ın içinde yer almaz."
  },
  "han-duvarlari": {
    overview: "Faruk Nafiz Çamlıbel'in aynı adlı ünlü şiiri, şairin Anadolu'ya yaptığı yolculuk sırasında edindiği izlenimleri anlatır. Anadolu'nun coğrafyası, insanları, yoksulluğu ve tarihî hafızası yolculuk atmosferi içinde görünür hâle gelir.",
    plot: "Şiirde şair, İstanbul'dan Anadolu'ya doğru yaptığı yolculukta hanlarda konaklar ve duvarlarda karşılaştığı yazılar üzerinden kendinden önce geçen yolcuların izlerini takip eder. Özellikle Maraşlı Şeyhoğlu Satılmış'ın duvara yazdığı dizeler, yolculuğu kişisel bir hikâyeye dönüştürür.",
    people: ["Şair/anlatıcı — Anadolu yolculuğunu aktaran kişi", "Maraşlı Şeyhoğlu Satılmış — han duvarındaki şiiriyle iz bırakan yolcu"],
    themes: ["Anadolu ve memleket sevgisi", "Yolculuk ve yalnızlık", "Halkın yaşam koşulları", "Tarih ve ortak hafıza"],
    examNote: "Faruk Nafiz Çamlıbel'in Beş Hececiler çizgisiyle ilişkilendirilen ünlü şiiridir. Anadolu gerçekleri, hece ölçüsü ve memleket edebiyatı anlayışıyla hatırlanır."
  },
  "cile": {
    overview: "Necip Fazıl Kısakürek'in şiirlerini bir araya getiren ve farklı dönemlerde genişletilen temel şiir kitabıdır. Şairin metafizik arayışlarını, varlık ve ölüm düşüncesini, korku, yalnızlık, inanç ve insanın iç hesaplaşmasını yansıtır.",
    plot: "Bir olay örgüsü yoktur. Şiirler, insanın kendisiyle, evrenle ve Allah'la ilişkisini sorgulayan bir iç yolculuk oluşturur. Şairin gençlik dönemindeki bireysel bunalımları ile sonraki yıllardaki dinî-metafizik yönelişi kitapta birlikte izlenebilir.",
    people: ["Necip Fazıl Kısakürek — şair"],
    themes: ["Metafizik arayış", "Ölüm ve varoluş", "Yalnızlık ve korku", "İnanç ve iç hesaplaşma"],
    examNote: "Necip Fazıl'ın şiir kitabıdır. Bireysel bunalım, metafizik ve dinî duyarlılık temel çizgilerdir. Şiirlerinde güçlü imge, ses ve biçim titizliği dikkat çeker."
  }
};
