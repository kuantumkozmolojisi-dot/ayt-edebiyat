// Netrota · Tarih konu haritası. 9–10 TYMM 2026–2027; TYT–AYT TTKB 2027 kazanımları.
export type HistoryTopic={id:string;title:string;period:string;summary:string;content:string;mapFocus:string;priority:string;examNote:string};
export type HistoryPath={id:string;label:string;level:string;title:string;description:string;scopeNote:string;topics:HistoryTopic[];sources:{label:string;url:string}[]};
export const historyPaths:HistoryPath[]=[
  {
    "id": "grade-9",
    "label": "9. Sınıf",
    "level": "TYMM · 2026–2027",
    "title": "9. Sınıf Tarih",
    "description": "Tarihsel bilginin üretimi, Eski Çağ ve Orta Çağ medeniyetleri.",
    "scopeNote": "2026–2027 yılında 9. sınıfta uygulanan Türkiye Yüzyılı Maarif Modeli tarih dersi temaları esas alınmıştır.",
    "topics": [
      {
        "id": "h9-1",
        "title": "Geçmişin İnşa Sürecinde Tarih",
        "period": "9. Sınıf · TYMM",
        "summary": "Tarihî bilginin ne olduğu, hangi kaynaklardan üretildiği ve tarihçinin kanıtları nasıl değerlendirdiği. Kronoloji, olay-olgu, neden-sonuç, değişim-süreklilik ve dijital tarih bu ünitenin omurgasıdır.",
        "content": "## Tarihsel düşünme\n- Tarih, geçmişte yaşamış insan topluluklarının faaliyetlerini yer, zaman ve neden-sonuç ilişkisi içinde; kanıtlara dayanarak inceler. Sadece savaş ve hükümdarları değil, ekonomi, gündelik yaşam, inanç, teknoloji, çevre, göç ve kültürü de konu edinir.\n- Tarihî olay belirli bir zaman ve yerde gerçekleşen tekil gelişmedir; tarihî olgu ise benzer olayların uzun süreçte ortaya çıkardığı genel durumdur. Bir savaş olay, savaşların nüfus ve sınırları uzun süre değiştirmesi olgu olarak ele alınabilir.\n- Tarihî gelişmeler çok nedenlidir. Siyasi, ekonomik, coğrafi, toplumsal ve kültürel etkenler birlikte değerlendirilmelidir. Tek bir nedeni bütün süreci açıklayan kesin sebep saymak yanıltıcıdır.\n\n## Kaynak ve kanıt\n- Yazılı kaynaklar (kitabe, ferman, mektup, kronik, vergi ve nüfus defteri), sözlü kaynaklar (tanıklık, destan, türkü), görsel kaynaklar (fotoğraf, minyatür, harita) ve maddi kalıntılar (seramik, mezar, yapı, araç) araştırmada kullanılır.\n- Olayın yaşandığı dönemde üretilmiş belge veya buluntu birinci el kaynak; bunları sonradan inceleyen araştırma kitabı ve makale ikinci el kaynaktır. Birinci el kaynak olması, belgenin tarafsız veya hatasız olduğu anlamına gelmez.\n- Tarihçi kaynağın kim tarafından, ne zaman, hangi amaçla ve hangi koşullarda üretildiğini sorgular; farklı kaynakları karşılaştırır, çelişkileri açıklar ve kanıtın sınırlarını gözetir.\n\n## Zaman ve yorum\n- Kronoloji olayları zaman sırasına koyar. Milattan önce tarihler geriye, milattan sonra tarihler ileri doğru ilerler. Yüzyıl bulunurken yılın ilk iki hanesine bir eklenir; 1453, 15. yüzyıldadır.\n- Hicrî takvim ay yılına, Miladî takvim güneş yılına dayanır. Türk toplulukları farklı dönemlerde On İki Hayvanlı Türk, Hicrî, Celâlî, Rûmî ve Miladî takvimlerden yararlanmıştır.\n- Anakronizm, geçmişi kendi koşulları yerine bugünün kavramlarıyla açıklama hatasıdır. Tarihsel yorum kanıta dayanır; yeni belgeler bulunduğunda yorum gelişebilir.\n- Dijital arşiv, veri tabanı ve haritalama araştırmayı kolaylaştırır; çevrim içi her içerik güvenilir kabul edilmemeli, kaynak kimliği ve bağlamı doğrulanmalıdır.",
        "mapFocus": "Zaman çizelgesinde olayları sıralarken yerlerini de işaretle. Haritada lejant, ölçek, tarih ve güzergâhı birlikte oku; harita tek başına neden-sonuç açıklamaz.",
        "priority": "temel",
        "examNote": "Kaynak türü, birinci/ikinci el ayrımı, kronoloji, olay-olgu ve anakronizm birlikte sorulabilir."
      },
      {
        "id": "h9-2",
        "title": "Eski Çağ Medeniyetleri",
        "period": "9. Sınıf · TYMM",
        "summary": "Tarım Devrimi'nin yerleşik yaşama etkisini; Eski Çağ toplumlarının yönetim, ordu, hukuk, inanç, bilim ve sanat özelliklerini coğrafi koşullarla birlikte açıklar.",
        "content": "## Tarım Devrimi ve yerleşik yaşam\n- İklim koşullarının değişmesiyle bazı topluluklar bitki yetiştirmeye ve hayvanları evcilleştirmeye yöneldi. Düzenli üretim ve artı ürün; kalıcı köyleri, nüfus artışını, depolamayı ve iş bölümünü destekledi.\n- Artı ürünün paylaşımı mülkiyet ve yönetim ilişkilerini karmaşıklaştırdı. Sulama, ambar ve savunma ortak emek gerektirdi; yöneticiler, askerler, din görevlileri ve zanaatkârlar gibi uzmanlaşmış roller gelişti.\n- Konargöçer yaşam ise çevre koşullarına uyarlanmış hayvancılık düzenidir; yerleşik hayatın gerisinde veya düzensiz bir biçim olarak görülmemelidir.\n\n## Başlıca medeniyet havzaları\n- Mezopotamya'da Sümerler çivi yazısı ve şehir devletleriyle; Babiller yazılı hukukla; Asurlular ticaret kolonileriyle öne çıktı. Fırat ve Dicle, tarım ve ulaşımı destekledi.\n- Nil çevresindeki Mısır'da düzenli taşkınlar tarımı güçlendirdi. Firavun merkezli yönetim, piramit mimarisi, hiyeroglif ve takvim bilgisi gelişti.\n- Anadolu'da Hitit, Frig, Lidya, Urartu ve İyon toplulukları farklı siyasi ve kültürel miras bıraktı. Lidyalılar madeni paranın yayılmasında, İyonya bilimsel düşüncede, Hititler antlaşma ve yıllıklarda önemlidir.\n- Fenikeliler deniz ticareti ve alfabenin yayılmasında; Yunanlar polis, felsefe ve siyasal düşüncede; Roma hukuk, yol, ordu ve imparatorluk yönetiminde etkili oldu.\n\n## Yönetim ve kültür\n- İlk Çağ'da şehir devleti, krallık, imparatorluk, aristokrasi ve cumhuriyet gibi farklı yönetim biçimleri vardı. Yönetim; vergi, ordu, üretimin korunması ve hukukla bağlantılıydı.\n- Dinî inançlar tapınak, sanat, takvim ve siyasi meşruiyet üzerinde etkili oldu. Matematik, astronomi, tıp ve mühendislik çoğu zaman tarım, ticaret ve yapı ihtiyaçlarıyla gelişti.\n- Coğrafya ve su kaynakları üretim biçimini ve yerleşme konumunu etkiledi. Medeniyetlerin özellikleri ezberlenirken çevreyle kurdukları ilişki de açıklanmalıdır.",
        "mapFocus": "Fırat-Dicle, Nil, Anadolu geçitleri, Ege ve Akdeniz'i işaretle. Su, tarım, ticaret ve şehirleşme arasındaki ilişkiyi harita üzerinden çıkar.",
        "priority": "yüksek",
        "examNote": "Tarım Devrimi'nin sonuçları, yazı ve hukuk, Mezopotamya-Mısır-Anadolu farkları ve coğrafya."
      },
      {
        "id": "h9-3",
        "title": "Orta Çağ Medeniyetleri",
        "period": "9. Sınıf · TYMM",
        "summary": "Orta Çağ'da göçlerin etkilerini, devlet ve ordu yapılarını, ticaret yollarını, bilim, kültür ve sanat havzalarını bölgesel farklılıkları dikkate alarak inceler.",
        "content": "## Göçler ve siyasi dönüşüm\n- İklim, nüfus, savaş, otlak ihtiyacı ve siyasi baskılar toplulukların yer değiştirmesine neden oldu. Hun hareketleri ve Kavimler Göçü Avrupa'da nüfus ve siyasi dengeleri değiştirdi; Batı Roma'nın çözülmesine ve yeni krallıkların ortaya çıkmasına katkıda bulundu.\n- Göçler yalnızca nüfusun yer değiştirmesi değildir. Yeni siyasi birlikler, dil ve kültür etkileşimi, ekonomik ağların değişmesi ve yeni yerleşmeler doğurabilir.\n\n## Devlet ve ordu yapıları\n- Avrupa'nın bazı bölgelerinde feodal düzen, toprağa dayalı hiyerarşik ilişkiler ve yerel askerî güçlerle şekillendi. Merkezî krallıkların gücü bölge ve döneme göre değişti.\n- Bizans merkezî bürokrasi ve thema düzeninden yararlandı. Çin'de bürokratik devlet, İslam dünyasında halifelik ve farklı hanedanlar; bozkır topluluklarında hareketli süvari orduları öne çıktı.\n- Devlet gücü yalnızca asker sayısına bağlı değildir; vergi, lojistik, haberleşme, coğrafyaya uyum ve meşruiyet de önemlidir.\n\n## Ticaret ve kültürel etkileşim\n- İpek Yolu Çin ve Orta Asya'yı İran, Anadolu ve Akdeniz'e bağlayan geniş bir ağdı. Baharat yolları Hint Okyanusu, Kızıldeniz ve Akdeniz üzerinden farklı limanları birleştirdi.\n- Kervansaraylar güvenli konaklama ve ticareti destekledi. Ticaret, mal yanında din, teknik bilgi, sanat üslubu ve düşünceleri de taşıdı.\n- Orta Çağ tek biçimli bir gerileme dönemi değildir. İslam dünyasında çeviri ve bilim çalışmaları, Avrupa'da manastır ve üniversiteler, Bizans'ta antik mirasın aktarımı farklı alanlarda gelişti.",
        "mapFocus": "İpek Yolu'nun Orta Asya-Anadolu-Akdeniz bağlantısını; Baharat güzergâhının Hint Okyanusu-Kızıldeniz hattını karşılaştır. Liman, geçit ve kervan yollarını siyasi güçle ilişkilendir.",
        "priority": "yüksek",
        "examNote": "Feodalite, göçlerin sonuçları, ticaret yolları ve bilim-kültür aktarımı."
      }
    ],
    "sources": [
      {
        "label": "MEB · 9. sınıf tarih programı",
        "url": "https://tymm.meb.gov.tr/ogretim-programlari/tarih-dersi/11"
      },
      {
        "label": "Geçmişin İnşa Sürecinde Tarih",
        "url": "https://tymm.meb.gov.tr/tarih-dersi/unite/26"
      },
      {
        "label": "Eski Çağ Medeniyetleri",
        "url": "https://tymm.meb.gov.tr/tarih-dersi/unite/27"
      },
      {
        "label": "Orta Çağ Medeniyetleri",
        "url": "https://tymm.meb.gov.tr/tarih-dersi/unite/29"
      }
    ]
  },
  {
    "id": "grade-10",
    "label": "10. Sınıf",
    "level": "TYMM · 2026–2027",
    "title": "10. Sınıf Tarih",
    "description": "Türkistan'dan Türkiye'ye, Osmanlı'nın kuruluşu ve 1453–1683 arasında dünya gücü hâline geliş.",
    "scopeNote": "2026–2027 yılında 10. sınıfta uygulanan Türkiye Yüzyılı Maarif Modeli tarih dersi temaları esas alınmıştır.",
    "topics": [
      {
        "id": "h10-1",
        "title": "Türkistan'dan Türkiye'ye (1040–1299)",
        "period": "10. Sınıf · TYMM",
        "summary": "Türklerin batıya hareketini, önemli savaşları, devlet ve ordu yapısındaki değişimi, Anadolu'nun Türkleşmesini ve Türk-İslam kurumlarını birlikte açıklar.",
        "content": "## Batıya yöneliş ve mücadeleler\n- Oğuz/Türkmen topluluklarının batıya hareketinde otlak ve geçim ihtiyacı, nüfus hareketleri, siyasi rekabet, İslam dünyasıyla ilişkiler ve yeni yurt arayışı etkili oldu.\n- 1040 Dandanakan, Büyük Selçuklu Devleti'nin bağımsızlığını pekiştirdi. 1048 Pasinler ve 1071 Malazgirt, Bizans'ın doğu sınırındaki gücünü sarstı ve Anadolu'daki Türk yerleşimini hızlandırdı.\n- 1176 Miryokefalon, Bizans'ın Anadolu'dan Türkleri çıkarma umudunu zayıflattı. 1243 Kösedağ, Türkiye Selçuklularını Moğol baskısı altına soktu ve siyasi parçalanmayı hızlandırdı.\n\n## Devlet, ordu ve kurumlar\n- Büyük Selçuklular Türk bozkır geleneğini İran-İslam bürokrasisiyle birleştirdi. Sultan, divan, vezirlik, ikta ve gulam askerî sistemi yönetimin önemli parçalarıydı.\n- İkta, belirli vergi gelirlerinin hizmet karşılığında tahsis edilmesi ve askerî/idari yükümlülüklerin yerine getirilmesidir. Nizâmülmülk'ün Siyasetnâme'si adaletli yönetimi öğütler; Nizamiye medreseleri eğitim hayatını etkiler.\n\n## Anadolu'nun Türkleşmesi ve sosyal hayat\n- Saltuklu, Danişmentli, Mengücekli ve Artuklu gibi beylikler Anadolu'da siyasi varlık kurdu; Türkiye Selçukluları Konya merkezli güçlendi. Haçlı Seferleri Anadolu ve Doğu Akdeniz'de uzun mücadelelere yol açtı.\n- İskân, vakıf, imar ve ticaret politikaları kalıcı yerleşimi destekledi. Kervansaraylar ticaret ve yol güvenliğini; medreseler eğitimi; tekke ve zaviyeler sosyal-dinî hayatı güçlendirdi.\n- Ahilik, esnaf ve zanaatkârlar arasında meslek ahlakı, kalite, dayanışma ve eğitim düzeni kurmaya katkı verdi. Tarım, hayvancılık, zanaat ve uzun mesafeli ticaret birlikte gelişti.",
        "mapFocus": "Dandanakan'ı Horasan'da; Pasinler ve Malazgirt'i Doğu Anadolu'da; Miryokefalon'u Anadolu içlerinde; Kösedağ'ı Erzincan-Sivas çevresinde işaretle. Savaşların siyasi sonuçlarını zaman ve yerle eşleştir.",
        "priority": "yüksek",
        "examNote": "1040, 1048, 1071, 1176, 1243 kronolojisi; ikta, Ahilik ve Anadolu beyliklerinin rolü."
      },
      {
        "id": "h10-2",
        "title": "Beylikten Devlete Osmanlı (1299–1453)",
        "period": "10. Sınıf · TYMM",
        "summary": "Osmanlı'nın kuruluşuna ilişkin görüşleri, Anadolu ve Rumeli mücadelelerini, devletleşme, ordu-hukuk-toprak sistemlerini ve fethedilen yerlerde kalıcılık politikalarını ele alır.",
        "content": "## Kuruluş ortamı ve yorumlar\n- Osmanlı Beyliği, 13. yüzyıl sonlarında Anadolu'daki siyasi parçalanma, Bizans sınırındaki uç koşulları, Türkmen nüfus hareketleri, yerel ittifaklar ve liderlik kapasitesi içinde güç kazandı.\n- Kuruluşu tek nedene indirgemek doğru değildir. Gaza düşüncesi, aşiret ve uç örgütlenmesi, ekonomik çıkarlar, Bizans'ın durumu ve yerel topluluklarla ilişkiler birlikte değerlendirilir.\n- Osman Bey çevresinde Bilecik-Yenişehir'de güçlenme; Orhan Bey döneminde Bursa'nın 1326'da alınması ve kurumların gelişmesi devletleşmeyi hızlandırdı.\n\n## Anadolu ve Rumeli'de siyasi mücadele\n- Edirne'nin 1361'de alınması Rumeli'de kalıcı ilerleyişi güçlendirdi. Sırpsındığı, I. Kosova ve Niğbolu gibi mücadeleler Balkanlardaki dengeyi etkiledi.\n- Ankara Savaşı (1402) sonrasında Fetret Devri yaşandı. Çelebi Mehmet siyasi birliği yeniden kurdu; Varna (1444) ve II. Kosova (1448) zaferleri Balkanlardaki Osmanlı konumunu güçlendirdi.\n\n## Devletleşme ve toprak düzeni\n- Yaya-müsellem, kapıkulu ve tımarlı sipahiler gibi askerî yapılar büyüyen devletin ihtiyaçlarına göre gelişti. Tımar sisteminde belirli vergi gelirleri sipahiye hizmet karşılığında bırakılır; sipahi asker yetiştirir ve sefere katılır.\n- Şer'î hukuk dinî kaynaklara; örfî hukuk hükümdar ve devlet düzenlemelerine dayanır. Divan ve kadılar merkezî idare ve yargıda rol oynar.\n- İskân politikası nüfus ve üretim düzenini; istimalet yerel halkın desteğini ve yönetime uyumu hedefledi. Vakıflar cami, medrese, köprü, imaret ve su yapıları gibi hizmetleri destekledi.",
        "mapFocus": "Bursa-Edirne-İstanbul hattını, Balkan geçişlerini ve Ankara Savaşı çevresini incele. Fetihlerin ardından iskân, vakıf ve ticaret ağlarının kalıcılığa katkısını harita üzerinde izle.",
        "priority": "yüksek",
        "examNote": "Kuruluşta çoklu etkenler, 1402 Fetret Devri, 1444/1448 mücadeleleri, tımar-iskân-istimalet."
      },
      {
        "id": "h10-3",
        "title": "Cihan Devleti Osmanlı (1453–1683)",
        "period": "10. Sınıf · TYMM",
        "summary": "Osmanlı'nın siyasi-askerî genişlemesini, merkezî yönetim ve ordu yapısını, Avrupa sömürgeciliğini, isyanları ve kültür-bilim hayatını açıklar.",
        "content": "## Fetihten dünya gücüne\n- İstanbul'un 1453'te fethi Bizans'ı sona erdirdi; Osmanlı'nın başkentini ve boğazlar üzerindeki konumunu güçlendirdi. Fatih döneminde merkezî yönetim ve kanun düzenlemeleri geliştirildi.\n- Yavuz Sultan Selim'in Çaldıran (1514), Mercidabık (1516) ve Ridaniye (1517) seferleri doğu ve güney siyasetini değiştirdi; Memlük Devleti sona erdi.\n- Kanuni döneminde Belgrad (1521), Rodos (1522), Mohaç (1526) ve Preveze (1538) Osmanlı'nın Avrupa ve Akdeniz gücünü gösterdi. Genişleme, lojistik ve mali kaynak ihtiyacını da artırdı.\n\n## Yönetim ve ordu\n- Padişah merkezli yönetim divan, vezirler ve bürokratik görev alanlarıyla yürütüldü. Taşrada sancak ve eyalet örgütlenmesi kullanıldı.\n- Kapıkulu askerleri merkezî orduyu, tımarlı sipahiler taşra askerî gücünü oluşturdu. Donanma Akdeniz ve Karadeniz siyasetinde önem kazandı; ateşli silahlar askerî düzeni dönüştürdü.\n- Devşirme ve kul sistemi merkezî yönetime bağlı askerî-idari kadroların yetiştirilmesinde kullanıldı; kurumların uygulaması dönem içinde değişti.\n\n## Dünya ekonomisi, isyanlar ve kültür\n- Coğrafi Keşifler okyanus ticaretini ve Avrupa sömürgeciliğini büyüttü. Atlantik ticareti Akdeniz'in eski düzenini etkiledi; Osmanlı Hint Okyanusu'nda Portekiz etkisini sınırlamaya çalıştı.\n- Celali, yeniçeri ve taşra isyanlarında mali sorunlar, fiyat artışları, tımar düzenindeki değişim ve merkez-taşra ilişkileri etkiliydi.\n- Mimar Sinan ve klasik Osmanlı mimarisi, külliyeler, vakıflar, divan ve halk edebiyatı ile bilimsel çalışmalar kültürel hayatı şekillendirdi. 1683 II. Viyana Kuşatması yeni bir güç dengesi döneminin başlangıcıdır.",
        "mapFocus": "İstanbul, Belgrad, Rodos, Mohaç, Çaldıran, Mercidabık-Ridaniye ve Preveze'yi haritada ilişkilendir. Okyanus ticaretinin Akdeniz güzergâhlarına etkisini karşılaştır.",
        "priority": "yüksek",
        "examNote": "Fetihlerin siyasi sonucu, 16. yüzyıl seferleri, Coğrafi Keşifler, Celali isyanları ve 1683."
      }
    ],
    "sources": [
      {
        "label": "MEB · 10. sınıf tarih programı",
        "url": "https://tymm.meb.gov.tr/ogretim-programlari/tarih-dersi/12"
      },
      {
        "label": "Türkistan'dan Türkiye'ye",
        "url": "https://tymm.meb.gov.tr/tarih-dersi/unite/36"
      },
      {
        "label": "Beylikten Devlete Osmanlı",
        "url": "https://tymm.meb.gov.tr/tarih-dersi/unite/39"
      },
      {
        "label": "Cihan Devleti Osmanlı",
        "url": "https://tymm.meb.gov.tr/tarih-dersi/unite/48"
      }
    ]
  },
  {
    "id": "tyt",
    "label": "TYT Tarih",
    "level": "2027 YKS · TTKB kapsamı",
    "title": "TYT Tarih Konu Haritası",
    "description": "Tarihsel düşünmeden İlk Çağ'a, Türk ve İslam tarihinden Osmanlı'ya ve Millî Mücadele'ye temel tekrar yolu.",
    "scopeNote": "Başlıklar TTKB'nin 2027 YKS için yayımladığı tarih ve T.C. İnkılap Tarihi kazanımları temel alınarak Netrota tarafından çalışma başlıklarına ayrılmıştır. ÖSYM'nin resmî yıllık konu başına soru sayısı tablosu değildir.",
    "topics": [
      {
        "id": "ht-1",
        "title": "Tarih bilimi, zaman ve kaynak",
        "period": "TYT · Tarihsel okuryazarlık",
        "summary": "Tarih araştırmasının yöntemi, kaynak eleştirisi, kronoloji, neden-sonuç ve değişim-süreklilik kavramları.",
        "content": "## Bilinmesi gerekenler\n- Tarih geçmişteki insan faaliyetlerini yer, zaman ve kanıt temelinde inceler. Olay tekil ve belirli; olgu uzun süreçte ortaya çıkan genel durumdur.\n- Kaynaklar yazılı, sözlü, görsel ve maddi olabilir. Döneminde üretilen kaynak birinci el, sonradan yorumlayan çalışma ikinci el kaynaktır. Kaynağın yazarı, amacı, tarihi ve bağlamı sorgulanır.\n- Kronoloji tarihleri sıraya koyar; Milattan önce geriye, Milattan sonra ileriye gider. Hicrî ay, Miladî güneş yılıdır. Anakronizm geçmişi bugünün kavramlarıyla değerlendirme hatasıdır.\n- Tarihsel bilgi kanıta dayanır; yeni belge yorumları geliştirebilir. Dijital içeriklerin de kaynağı ve doğruluğu kontrol edilmelidir.",
        "mapFocus": "Zaman çizelgesi ve haritada olayın hem tarihini hem konumunu işaretle; harita ölçeği ve lejantını dikkate al.",
        "priority": "temel",
        "examNote": "Kaynak, takvim, yüzyıl, olay-olgu ve anakronizm ayrımları."
      },
      {
        "id": "ht-2",
        "title": "İlk Çağ ve insanlığın ilk dönemleri",
        "period": "TYT · İlk Çağ",
        "summary": "Avcı-toplayıcı hayattan tarım ve yerleşik yaşama geçişi; yazı, şehir, hukuk ve ilk medeniyetleri kapsar.",
        "content": "## Üretim ve yerleşme\n- Paleolitik dönemde avcılık-toplayıcılık ve hareketli yaşam; Neolitik dönemde tarım, hayvan evcilleştirme ve yerleşik köyler öne çıktı.\n- Artı ürün, depolama, iş bölümü, nüfus artışı ve yönetim kurumlarının gelişmesini kolaylaştırdı. Yazı, ticaret ve devlet kayıtlarını tutmada etkili oldu.\n\n## Uygarlıklar\n- Sümerlerde çivi yazısı ve şehir devletleri; Babillerde yazılı hukuk; Asurlularda ticaret kolonileri öne çıktı. Mısır'da Nil taşkınları, firavun yönetimi ve hiyeroglif önemlidir.\n- Anadolu'da Hitit, Frig, Lidya, Urartu ve İyon; Akdeniz'de Fenike, Yunan ve Roma farklı siyasi-kültürel miras bıraktı. Lidya'da para, Fenike'de alfabe, Roma'da hukuk ve yol ağı dikkat çeker.\n- Coğrafya, su, iklim ve ticaret yolları uygarlıkların üretim ve yerleşme biçimini etkiledi.",
        "mapFocus": "Mezopotamya, Nil, Anadolu, Ege ve Akdeniz'i haritada işaretle; nehir ve deniz ticaretinin şehirleşmeye etkisini çıkar.",
        "priority": "yüksek",
        "examNote": "Tarım Devrimi, yazı, hukuk ve uygarlıkların coğrafi-ekonomik özellikleri."
      },
      {
        "id": "ht-3",
        "title": "Orta Çağ'da dünya ve medeniyetler arası etkileşim",
        "period": "TYT · Orta Çağ",
        "summary": "Feodalite, göçler, devlet yapıları, İpek ve Baharat yolları ile kültürel aktarımı karşılaştırır.",
        "content": "## Siyasi düzen\n- Avrupa'nın bazı bölgelerinde feodalite toprağa dayalı hiyerarşik ilişkiler ve yerel askerî güçlerle şekillendi. Bizans merkezî bürokrasisini sürdürdü; Çin ve İslam devletleri farklı yönetim biçimleri geliştirdi.\n- Hun hareketleri ve diğer göçler Avrupa'nın siyasi haritasını, nüfusunu ve kültürel yapısını etkiledi.\n\n## Ticaret ve bilgi\n- İpek Yolu Orta Asya'yı Çin, İran, Anadolu ve Akdeniz'e; Baharat yolları Hint Okyanusu'nu Kızıldeniz ve Akdeniz'e bağladı.\n- Ticaret mal yanında din, bilim, teknik, sanat ve düşünceyi de taşıdı. İslam dünyasında çeviri ve bilim; Avrupa'da manastır ve üniversiteler; Bizans'ta antik mirasın korunması önemlidir.",
        "mapFocus": "İpek Yolu'nun kara güzergâhlarıyla Baharat Yolu'nun deniz bağlantılarını karşılaştır; geçit ve limanların kontrolünü düşün.",
        "priority": "orta",
        "examNote": "Feodalite, göç, ticaret yolları, medeniyetler arası aktarım."
      },
      {
        "id": "ht-4",
        "title": "İslamiyet öncesi Türk tarihi",
        "period": "TYT · Türk dünyası",
        "summary": "Bozkır yaşamı, Türk devlet teşkilatı, ordu, kültür ve önemli siyasi birliklerin özelliklerini açıklar.",
        "content": "## Bozkır yaşamı\n- Orta Asya'nın iklim ve otlak koşulları hayvancılık, yaylak-kışlak hareketliliği ve atlı ulaşımı destekledi. Konargöçer yaşam kurallı bir ekonomik ve toplumsal düzendi.\n- Atlı süvari ve hareketli ordu, geniş alanlarda hızlı mücadele imkânı verdi. Töre toplumsal ve siyasi düzeni biçimlendirdi.\n\n## Devlet ve kültür\n- Asya Hun, Göktürk ve Uygur devletleri temel örneklerdir. Göktürkler Türk adını devlet adı olarak kullandı; Orhun Yazıtları bağımsızlık, yönetim ve millet düşüncesini yansıttı.\n- Kut hükümdarlık yetkisinin ilahî kaynaklı kabulünü, kurultay danışmayı, töre hukuk-gelenek düzenini ifade eder. Onlu sistem askerî teşkilatı düzenledi.\n- Uygurlar yerleşik yaşam, şehir, tarım ve yazılı kültür alanlarında gelişti.",
        "mapFocus": "Ötüken, Orhun bölgesi ve Türk topluluklarının göç güzergâhlarını haritada izle; coğrafya-ordu-ekonomi ilişkisini kur.",
        "priority": "yüksek",
        "examNote": "Kut, töre, kurultay, onlu sistem, Orhun Yazıtları ve Uygurlar."
      },
      {
        "id": "ht-5",
        "title": "İslam medeniyetinin doğuşu ve gelişmesi",
        "period": "TYT · İslam tarihi",
        "summary": "İslamiyet'in doğuşu, Hicret, Dört Halife, Emevî ve Abbâsî dönemleri ile bilim-kültür gelişmelerini kapsar.",
        "content": "## Doğuş ve siyasi gelişim\n- 610'da ilk vahiy ile İslamiyet'in tebliği başladı. 622 Hicret, Medine'de siyasi ve toplumsal örgütlenmenin kurulmasında dönüm noktasıdır. Medine Sözleşmesi farklı topluluklar arasındaki ilişkileri düzenledi.\n- Bedir, Uhud ve Hendek mücadeleleri; Hudeybiye Barışı ve Mekke'nin Fethi erken İslam tarihinin önemli gelişmeleridir.\n- Dört Halife döneminde fetihler genişledi. Emevîlerde hanedan yönetimi ve Arap unsurunun ağırlığı; Abbâsîlerde Bağdat merkezli bilim ve kültür ortamı öne çıktı.\n\n## Bilim ve kültür\n- Beytü'l-Hikme çeviri ve araştırma merkeziydi. Hârizmî matematik, İbn Sina tıp ve felsefe, Birûnî astronomi ve coğrafya alanlarında önemli katkılar sundu. Endülüs de Akdeniz'de bilimsel-kültürel etkileşimi güçlendirdi.",
        "mapFocus": "Mekke, Medine, Şam, Kudüs, Bağdat ve Endülüs'ü haritada bul; Hicret ve siyasi genişleme alanlarını ayırt et.",
        "priority": "yüksek",
        "examNote": "Hicret 622, Medine Sözleşmesi, halifelik dönemleri ve bilim merkezleri."
      },
      {
        "id": "ht-6",
        "title": "İlk Türk-İslam devletleri ve Büyük Selçuklu",
        "period": "TYT · Türk-İslam tarihi",
        "summary": "Karahanlı, Gazneli ve Büyük Selçuklu devletlerini; İslamiyet'in kabulünü, kurumları ve Türk-İslam kültürünü inceler.",
        "content": "## Türklerin İslamiyet'i kabulü\n- Talas Savaşı (751), Türklerle Müslüman Araplar arasındaki ilişkileri etkiledi; İslamlaşma ticaret, komşuluk, siyasi bağlar ve tasavvuf çevreleriyle uzun süreçte gerçekleşti.\n- Karahanlılar ilk büyük Müslüman Türk hanedanlarından biridir. Gazneliler Hindistan seferleriyle, Büyük Selçuklular Horasan ve İran merkezli siyasi güçleriyle öne çıktı.\n\n## Selçuklu kurumları ve eserler\n- Dandanakan (1040) Büyük Selçuklu bağımsızlığını pekiştirdi. İkta sistemi vergi gelirleriyle hizmet ve askerî yükümlülükleri ilişkilendirdi; divan ve vezirlik merkezî yönetimi destekledi.\n- Nizâmülmülk'ün Siyasetnâme'si yönetim öğütlerini; Nizamiye medreseleri eğitimi temsil eder. Kutadgu Bilig, Dîvânu Lugâti't-Türk, Atabetü'l-Hakayık ve Dîvân-ı Hikmet Türk-İslam kültürünün önemli eserleridir.",
        "mapFocus": "Talas, Dandanakan, Pasinler ve Malazgirt'i kronolojik işaretle; Karahanlı, Gazneli ve Selçuklu merkezlerini eşleştir.",
        "priority": "yüksek",
        "examNote": "Talas 751, Dandanakan 1040, Malazgirt 1071, eser-yazar ve ikta."
      },
      {
        "id": "ht-7",
        "title": "Anadolu Selçukluları ve Anadolu'nun Türkleşmesi",
        "period": "TYT · Anadolu tarihi",
        "summary": "Anadolu beyliklerini, Türkiye Selçuklularını, Haçlı mücadelelerini, ticaret ve sosyal kurumları açıklar.",
        "content": "## Siyasi gelişmeler\n- Malazgirt sonrasında Saltuklu, Danişmentli, Mengücekli ve Artuklu beylikleri kuruldu. Türkiye Selçukluları Konya merkezli siyasi birliği güçlendirdi.\n- Miryokefalon (1176) Bizans'ın Anadolu'daki Türk varlığını sona erdirme umudunu zayıflattı. Kösedağ (1243) Moğol baskısını ve siyasi parçalanmayı hızlandırdı.\n- Haçlı Seferleri'nin dinî, siyasi ve ekonomik nedenleri vardı. Anadolu güzergâhları şehirleri ve ticaret yollarını etkiledi.\n\n## Ekonomi ve kültür\n- Kervansaraylar yol güvenliği ve ticareti, medreseler eğitimi, vakıflar toplumsal hizmeti destekledi. Ahilik esnaf dayanışması, meslek ahlakı ve kalite anlayışını güçlendirdi.\n- Anadolu'nun Türkleşmesi yalnızca savaşla değil, iskân, üretim, şehirleşme, ticaret ve kültür kurumlarıyla gerçekleşti.",
        "mapFocus": "Anadolu beyliklerini, Konya'yı, Haçlı güzergâhlarını, Miryokefalon ve Kösedağ bölgelerini haritada incele.",
        "priority": "yüksek",
        "examNote": "Miryokefalon ve Kösedağ sonuçları, Haçlılar, Ahilik ve kervansaray."
      },
      {
        "id": "ht-8",
        "title": "Beylikten devlete Osmanlı ve yükselme",
        "period": "TYT · Osmanlı tarihi",
        "summary": "Osmanlı'nın kuruluşu, Balkan ilerleyişi, devletleşme kurumları, İstanbul'un fethi ve 16. yüzyıl gücünü inceler.",
        "content": "## Kuruluş ve Balkanlar\n- Osmanlı Beyliği; Anadolu'daki siyasi parçalanma, Bizans sınırındaki uç koşulları, Türkmen göçleri, yerel ittifaklar ve liderlik etkisiyle güç kazandı. Kuruluşu tek sebebe bağlamak doğru değildir.\n- Bursa 1326, Edirne 1361 ve İstanbul 1453 siyasi merkezlerin değişimini gösterir. Ankara Savaşı (1402) sonrası Fetret Devri yaşandı; Çelebi Mehmet birliği yeniden kurdu.\n\n## Kurumlar ve genişleme\n- Divan, kapıkulu, tımar, devşirme, kadılık ve taşra düzeni büyüyen devleti destekledi. İskân ve istimalet, fethedilen bölgelerde kalıcılık ve uyum hedefledi.\n- Fatih merkezî yönetimi güçlendirdi. Yavuz'un Çaldıran, Mercidabık ve Ridaniye seferleri; Kanuni'nin Mohaç ve Preveze zaferleri Osmanlı'nın bölgesel gücünü artırdı.\n- Coğrafi Keşifler okyanus ticaretini büyüterek Akdeniz'in göreli önemini etkiledi.",
        "mapFocus": "Bursa-Edirne-İstanbul, Belgrad, Rodos, Mohaç, Çaldıran ve Preveze'yi harita üzerinde ilişkilendir.",
        "priority": "yüksek",
        "examNote": "Fetret, İstanbul'un Fethi, tımar, istimalet, iskân ve 16. yüzyıl seferleri."
      },
      {
        "id": "ht-9",
        "title": "Değişen dünya ve Osmanlı'da dönüşüm (1595–1914)",
        "period": "TYT · Yeni ve Yakın Çağ",
        "summary": "Osmanlı'nın 17–19. yüzyıl siyasi, askerî ve mali dönüşümünü Avrupa'daki bilimsel, ekonomik ve siyasi değişimlerle birlikte açıklar.",
        "content": "## Antlaşmalar ve iç sorunlar\n- Zitvatorok (1606), Kasr-ı Şirin (1639), Karlofça (1699) ve Küçük Kaynarca (1774), Osmanlı'nın Avrupa ve doğudaki güç dengelerinin değişimini gösterir.\n- Tımarın çözülmesi, iltizam ve malikâne, mali kaynakların toplanma biçimini değiştirdi. Celali isyanlarında vergi baskısı, güvenlik, üretim ve merkez-taşra ilişkileri etkiliydi.\n\n## Avrupa'da dönüşüm ve Osmanlı ıslahatları\n- Rönesans, Reform, Bilim Devrimi ve Aydınlanma düşünce dünyasını; Coğrafi Keşifler ve Sanayi Devrimi ekonomi ve askerî gücü dönüştürdü. Fransız İhtilali milliyetçilik düşüncesini yaydı.\n- III. Selim'in Nizam-ı Cedid'i ve II. Mahmud'un merkezîleşme reformları; Tanzimat (1839), Islahat (1856), Kanun-ı Esasi (1876) ve II. Meşrutiyet (1908) siyasi-hukuki dönüşümü gösterir.\n- Trablusgarp ve Balkan Savaşları, imparatorluğun toprak ve güç kaybını hızlandırdı.",
        "mapFocus": "Karlofça sonrası sınırları, Kırım'ı, Balkanları, Boğazları ve okyanus ticaret yollarını haritada karşılaştır.",
        "priority": "yüksek",
        "examNote": "Antlaşmaların sonuçları, Fransız İhtilali, Sanayi Devrimi, Tanzimat ve Meşrutiyet."
      },
      {
        "id": "ht-10",
        "title": "XX. yüzyıl başında Osmanlı, Millî Mücadele ve Cumhuriyet",
        "period": "TYT · 20. yüzyıl ve inkılap tarihi",
        "summary": "I. Dünya Savaşı, Mondros, ulusal örgütlenme, TBMM, cepheler, Lozan ve Cumhuriyet inkılaplarını bir süreç olarak ele alır.",
        "content": "## Osmanlı ve dünya savaşı\n- Sömürgecilik, bloklaşma ve silahlanma I. Dünya Savaşı'nı hazırladı. Osmanlı Kafkas, Çanakkale, Irak, Suriye-Filistin, Hicaz-Yemen ve Kanal cephelerinde savaştı.\n- Mondros Ateşkesi (30 Ekim 1918) işgallere zemin hazırladı. Yerel direniş ve cemiyetler, ulusal örgütlenmeye yöneldi.\n\n## Millî Mücadele\n- Samsun'a çıkış (19 Mayıs 1919), Amasya Genelgesi, Erzurum ve Sivas kongreleri, Misak-ı Millî ve TBMM'nin 23 Nisan 1920'de açılması ulusal egemenlik yolunu oluşturdu.\n- Doğu Cephesi, Güney Cephesi ve Batı Cephesi'nde mücadele edildi. Sakarya ve Büyük Taarruz askeri sonucu belirledi; Mudanya Ateşkesi ve Lozan diplomatik süreci tamamladı.\n\n## Cumhuriyet ve inkılaplar\n- Saltanat 1922'de kaldırıldı, Cumhuriyet 29 Ekim 1923'te ilan edildi, halifelik 1924'te kaldırıldı. Eğitim, hukuk, harf, ekonomi ve toplumsal alanlarda yenilikler yapıldı.\n- Cumhuriyetçilik, milliyetçilik, halkçılık, devletçilik, laiklik ve inkılapçılık birlikte değerlendirilmelidir.",
        "mapFocus": "Samsun-Amasya-Erzurum-Sivas-Ankara hattını, üç cepheyi, Sakarya ve Büyük Taarruz alanlarını haritada işaretle.",
        "priority": "yüksek",
        "examNote": "Kongre sırası, TBMM, cepheler, Mudanya-Lozan ve inkılapların alanı/amacı."
      }
    ],
    "sources": [
      {
        "label": "TTKB · 2027 YKS konu ve kazanımları (PDF)",
        "url": "https://ttkb.meb.gov.tr/dosyalar/duyurular/ekler/tytaytveydtsinav.pdf"
      },
      {
        "label": "TTKB · 2027 YKS duyurusu",
        "url": "https://ttkb.meb.gov.tr/www/osym-tarafindan-2027-yilinda-gerceklestirilecek-yuksekogretim-kurumlari-sinavina-yks-esas-derslere-ait-konu-ve-kazanimlar-bakanligimizca-belirlendi/icerik/950/tr"
      }
    ]
  },
  {
    "id": "ayt",
    "label": "AYT Tarih",
    "level": "2027 YKS · TTKB kapsamı",
    "title": "AYT Tarih Konu Haritası",
    "description": "Osmanlı dönüşümü, modern dünya, Millî Mücadele ve Cumhuriyet dönemine yönelik daha analitik çalışma yolu.",
    "scopeNote": "Bu yol, TTKB'nin 2027 YKS tarih ve T.C. İnkılap Tarihi kazanımlarını AYT tekrarına uygun ayrıntılı başlıklara böler. Öncelik etiketleri Netrota çalışma önerisidir; resmî ÖSYM soru ağırlığı değildir.",
    "topics": [
      {
        "id": "ha-1",
        "title": "Osmanlı'da değişen güç dengeleri (1595–1774)",
        "period": "AYT · Osmanlı siyaseti",
        "summary": "17. yüzyıl savaşları ve antlaşmaları, merkez-taşra ilişkileri, mali ve askerî sorunlar ile Avrupa güç dengesini derinleştirir.",
        "content": "## Siyasi gelişmeler\n- Zitvatorok (1606), Osmanlı-Habsburg ilişkilerindeki diplomatik dengeyi; Kasr-ı Şirin (1639), Osmanlı-Safevî sınırının uzun süreli çerçevesini belirledi.\n- Girit'in Fethi, II. Viyana Kuşatması (1683), Karlofça (1699) ve Küçük Kaynarca (1774), Osmanlı'nın Avrupa ve Karadeniz çevresindeki güç kaybını gösteren dönüm noktalarıdır.\n\n## Mali ve idari dönüşüm\n- Tımar sisteminin çözülmesi, iltizam ve malikâne uygulamalarının yaygınlaşması vergi toplama ve taşra ilişkilerini değiştirdi. Celali isyanlarında mali baskı, fiyat artışları, güvenlik ve üretim sorunları birlikte etkiliydi.\n- Ayanların güçlenmesi merkez-taşra ilişkilerini dönüştürdü. Savaşın uzaması, ordunun dönüşümü ve mali kaynak ihtiyacı ıslahat arayışlarını artırdı.",
        "mapFocus": "Karlofça sonrası sınır değişimini ve Küçük Kaynarca ile Karadeniz'deki dengeyi karşılaştır.",
        "priority": "yüksek",
        "examNote": "Zitvatorok, Kasr-ı Şirin, Karlofça, Küçük Kaynarca; tımar-iltizam ve ayanlar."
      },
      {
        "id": "ha-2",
        "title": "Avrupa'da düşünce, bilim ve ekonomi dönüşümü",
        "period": "AYT · Erken modern Avrupa",
        "summary": "Rönesans, Reform, Bilim Devrimi, Aydınlanma, Coğrafi Keşifler ve Sanayi Devrimi'nin dünya güç dengesine etkilerini açıklar.",
        "content": "## Fikrî dönüşüm\n- Rönesans antik kültür ve insan merkezli düşünceye yönelişi; Reform Katolik Kilisesi'nin otoritesini sorgulayan dinî hareketleri temsil eder.\n- Bilim Devrimi gözlem, deney ve matematiksel açıklamayı güçlendirdi. Aydınlanma; akıl, birey, doğal haklar ve hukuk devleti fikirlerini öne çıkardı.\n\n## Ekonomik dönüşüm\n- Coğrafi Keşifler okyanus ticaretini, sömürge ağlarını ve değerli maden akışını büyüttü. Merkantilizm devletin ihracat ve değerli maden birikimini destekleyen ekonomi anlayışıdır.\n- Sanayi Devrimi makineleşme, fabrika üretimi, sermaye birikimi ve işçi sınıfının büyümesini hızlandırdı. Avrupa'nın askerî-ekonomik kapasitesi arttı; Osmanlı'nın geleneksel ticaret ve maliye yapısı baskı gördü.",
        "mapFocus": "Atlantik kıyıları, Afrika, Amerika, Hint Okyanusu ve Akdeniz bağlantılarını haritada izle; ticaret merkezlerinin değişimini yorumla.",
        "priority": "yüksek",
        "examNote": "Rönesans-Reform-Bilim Devrimi-Aydınlanma ayrımı; keşifler ve sanayileşmenin sonuçları."
      },
      {
        "id": "ha-3",
        "title": "18. ve 19. yüzyılda Osmanlı ıslahatları ve modernleşme",
        "period": "AYT · Osmanlı modernleşmesi",
        "summary": "Askerî-idari yeniliklerden Tanzimat, Islahat ve Meşrutiyet'e uzanan süreci merkezîleşme, hukuk ve vatandaşlık bakımından açıklar.",
        "content": "## Askerî ve idari reform\n- III. Selim'in Nizam-ı Cedid'i yeni ordu, mali kaynak ve diplomatik temsil arayışını bir araya getirdi. Kabakçı Mustafa İsyanı reformların dirençle karşılaşmasını gösterir.\n- II. Mahmud 1826'da Yeniçeri Ocağı'nı kaldırdı; ordu, bürokrasi, eğitim ve taşra idaresinde merkezîleşme girişimleri yaptı.\n\n## Hukuk ve anayasal gelişmeler\n- Tanzimat Fermanı (1839) can, mal, namus güvenliği ile vergi ve askerlik düzeninde yeni ilkeler getirdi. Islahat Fermanı (1856) gayrimüslimlerin haklarını genişletti.\n- Kanun-ı Esasi (1876) anayasal yönetim deneyimini başlattı. I. Meşrutiyet, meclisin açılması; II. Meşrutiyet (1908) anayasal siyasetin yeniden yürürlüğe girmesiyle ilişkilidir.\n- Reformların başarısında mali kaynak, yetişmiş personel, toplumsal kabul ve uluslararası ortam belirleyicidir.",
        "mapFocus": "İstanbul'u taşra merkezleri, limanlar ve demir yollarıyla birlikte incele; haberleşme ağlarının merkezîleşmeye etkisini değerlendir.",
        "priority": "yüksek",
        "examNote": "Nizam-ı Cedid, Yeniçeri Ocağı'nın kaldırılması, Tanzimat, Islahat ve meşrutiyet."
      },
      {
        "id": "ha-4",
        "title": "19. yüzyılda dünya siyaseti, milliyetçilik ve emperyalizm",
        "period": "AYT · Yakın Çağ",
        "summary": "Fransız İhtilali, ulus-devlet, sanayileşme, sömürgecilik ve Balkan milliyetçiliğinin Osmanlı üzerindeki etkilerini inceler.",
        "content": "## Fikir akımları ve ulus-devlet\n- Fransız İhtilali (1789), egemenlik, vatandaşlık ve eşitlik düşüncelerini yaydı. Milliyetçilik çok uluslu imparatorluklarda ayrılıkçı hareketleri güçlendirebildi.\n- Liberalizm, muhafazakârlık, sosyalizm ve milliyetçilik farklı devlet ve toplum modelleri önerdi; her ülkedeki etkileri aynı olmadı.\n\n## Emperyalizm ve Osmanlı\n- Sanayi Devrimi'nin ham madde ve pazar ihtiyacı, Avrupa'nın Afrika ve Asya'da sömürge alanları kurmasını hızlandırdı. Demir yolu, buharlı gemi, telgraf ve modern silahlar askerî-idari kapasiteyi değiştirdi.\n- Sırp ve Yunan isyanları, 1877-78 Osmanlı-Rus Savaşı, Balkan Savaşları ve büyük devlet müdahaleleri toprak bütünlüğünü zorladı.\n- Kapitülasyonlar, dış borç ve Düyun-u Umumiye ekonomik bağımsızlığı sınırladı.",
        "mapFocus": "Balkanlar, Doğu Akdeniz, Kuzey Afrika, Boğazlar ve Avrupa güç merkezlerini karşılaştır.",
        "priority": "yüksek",
        "examNote": "Milliyetçilik, emperyalizm, Balkanlar ve büyük devletlerin Osmanlı politikası."
      },
      {
        "id": "ha-5",
        "title": "XX. yüzyıl başında Osmanlı ve Birinci Dünya Savaşı",
        "period": "AYT · 1911–1918",
        "summary": "Trablusgarp ve Balkan Savaşlarından I. Dünya Savaşı cephelerine, Mondros ve işgallere uzanan süreci inceler.",
        "content": "## Savaş öncesi ortam\n- Sömürgecilik, silahlanma, bloklaşma ve uluslararası rekabet Avrupa'daki gerilimi artırdı. Trablusgarp (1911-12) ve Balkan Savaşları (1912-13), Osmanlı'nın toprak kayıplarını ve nüfus hareketlerini hızlandırdı.\n- Osmanlı'nın İttifak Devletleri yanında savaşa girişinde siyasi yalnızlık, askerî iş birliği, toprakları geri alma düşüncesi ve uluslararası denge arayışı etkili oldu.\n\n## Cepheler ve sonuç\n- Osmanlı Kafkas, Çanakkale, Irak, Suriye-Filistin, Hicaz-Yemen ve Kanal cephelerinde savaştı. Çanakkale'de Boğazların savunulması ve Mustafa Kemal'in askerî liderliği önemlidir.\n- Mondros Ateşkesi (30 Ekim 1918) ordunun terhisi ve stratejik bölgelerin işgaline zemin hazırladı. İşgaller, direniş cemiyetleri ve Millî Mücadele'nin örgütlenmesini hızlandırdı.",
        "mapFocus": "Çanakkale, Kafkas, Irak ve Suriye-Filistin cephelerini ikmal ve ulaşım koşullarıyla birlikte haritada incele.",
        "priority": "yüksek",
        "examNote": "Osmanlı'nın savaşa giriş nedenleri, cephe özellikleri, Çanakkale ve Mondros."
      },
      {
        "id": "ha-6",
        "title": "Millî Mücadele: örgütlenme, meclis ve cepheler",
        "period": "AYT · 1919–1922",
        "summary": "Genelgeler, kongreler, Misak-ı Millî, TBMM, cepheler ve diplomatik sonuçları ulusal egemenlik bağlamında açıklar.",
        "content": "## Ulusal örgütlenme\n- Samsun'a çıkış (19 Mayıs 1919), Havza ve Amasya süreci, Erzurum ve Sivas kongreleri, Temsil Heyeti ve Misak-ı Millî yerel direnişi ulusal programa dönüştürdü.\n- Amasya Genelgesi, bağımsızlığın milletin kararlılığıyla kazanılacağını vurguladı. Erzurum Kongresi bölgesel toplanmasına rağmen ulusal kararlar aldı; Sivas Kongresi cemiyetleri birleştirdi.\n- TBMM 23 Nisan 1920'de açıldı; olağanüstü koşullarda yasama ve yürütme gücünü üstlendi.\n\n## Cepheler ve diplomasi\n- Doğu Cephesi'nde Gümrü; Güney Cephesi'nde Antep, Maraş, Urfa direnişleri ve Ankara Antlaşması; Batı Cephesi'nde İnönü, Sakarya ve Büyük Taarruz öne çıktı.\n- Mudanya Ateşkesi silahlı çatışmayı bitirme sürecini başlattı. Lozan, bağımsız Türkiye'yi uluslararası alanda tanıttı. Sevr ile egemenlik, sınır ve kapitülasyonlar açısından karşılaştırılmalıdır.",
        "mapFocus": "Samsun-Amasya-Erzurum-Sivas-Ankara hattını ve doğu, güney, batı cephelerini haritada farklılaştır.",
        "priority": "yüksek",
        "examNote": "Genelge-kongre sırası, TBMM, cepheler, Mudanya ve Lozan."
      },
      {
        "id": "ha-7",
        "title": "Cumhuriyet'in kuruluşu ve siyasi inkılaplar",
        "period": "AYT · Cumhuriyet tarihi",
        "summary": "Saltanatın ve halifeliğin kaldırılması, Cumhuriyet'in ilanı, anayasa ve çok partili hayata geçiş süreçlerini inceler.",
        "content": "## Egemenlik ve kurumlar\n- Saltanatın 1 Kasım 1922'de kaldırılması egemenliğin hanedandan millete geçişini hızlandırdı. Cumhuriyet 29 Ekim 1923'te ilan edildi; halifelik 3 Mart 1924'te kaldırıldı.\n- 1924 Anayasası yeni devlet kurumlarının çerçevesini düzenledi. Ankara'nın başkent oluşu ve TBMM'nin merkezî rolü devletin yönetim coğrafyasını şekillendirdi.\n- Terakkiperver Cumhuriyet Fırkası ve Serbest Cumhuriyet Fırkası deneyimleri, çok partili hayata geçiş arayışlarını ve dönemin siyasi gerilimlerini gösterir.",
        "mapFocus": "Ankara'nın başkent oluşunu ve 1922–1924 dönüm noktalarını harita-zaman çizelgesinde birlikte göster.",
        "priority": "yüksek",
        "examNote": "1922 saltanat, 1923 Cumhuriyet, 1924 halifelik ve anayasal düzen."
      },
      {
        "id": "ha-8",
        "title": "Hukuk, eğitim, kültür ve toplumsal yaşamda dönüşüm",
        "period": "AYT · Cumhuriyet inkılapları",
        "summary": "Hukuk birliği, eğitim reformu, harf, dil-tarih kurumları ve kadın haklarını amaç-sonuç ilişkisiyle değerlendirir.",
        "content": "## Hukuk ve eğitim\n- Tevhid-i Tedrisat Kanunu eğitim kurumlarını tek çatı altında topladı; eğitimde birlik ve laikleşmeyi hedefledi.\n- Türk Medeni Kanunu aile ve hukuk düzeninde laikleşme ve kadın-erkek eşitliği yönünde önemli değişiklikler yaptı. Hukuk kurumları vatandaşlık ilişkilerini dönüştürdü.\n- Harf İnkılabı (1928), Millet Mektepleriyle birlikte okuryazarlık ve eğitim seferberliğini destekledi.\n\n## Kültür ve toplumsal yaşam\n- Türk Dil Kurumu ve Türk Tarih Kurumu dil ve tarih araştırmalarını desteklemek amacıyla kuruldu. Üniversite reformu bilimsel üretimi geliştirmeyi hedefledi.\n- Kadınların belediye, muhtarlık ve milletvekili seçimlerinde hak kazanması siyasal katılımı genişletti. İnkılapları siyasi, hukuk, eğitim, kültür ve toplumsal alanlarda sınıflandırmak gerekir.",
        "mapFocus": "Eğitim ve kültür kurumlarının yayılışını; demir yolu ve kentleşme ağlarıyla ilişkilendir.",
        "priority": "orta",
        "examNote": "Tevhid-i Tedrisat, Medeni Kanun, Harf İnkılabı, TDK-TTK ve kadın hakları."
      },
      {
        "id": "ha-9",
        "title": "Ekonomi politikaları ve Atatürk ilkeleri",
        "period": "AYT · Cumhuriyet dönemi",
        "summary": "Millî ekonomi, İzmir İktisat Kongresi, devletçilik ve kalkınma politikalarını altı ilkeyle ilişkilendirir.",
        "content": "## Ekonomi politikaları\n- İzmir İktisat Kongresi (1923), ekonomik bağımsızlık ve üretim kapasitesini geliştirme hedeflerini ortaya koydu. Tarım, sanayi, ticaret, ulaşım ve sermaye birikimi öncelikler arasındaydı.\n- Devletçilik, özel girişimin yetersiz kaldığı alanlarda devletin yatırımcı ve düzenleyici rol almasıdır; tüm üretimin devletçe yürütülmesi anlamına gelmez.\n- 1929 Dünya Ekonomik Bunalımı dış ticaret ve tarım gelirlerini etkiledi; devletin planlama ve yatırım rolü arttı.\n\n## Altı ilke\n- Cumhuriyetçilik millî egemenliği; milliyetçilik ortak tarih ve kültür bilincini; halkçılık ayrıcalıkların reddini ve eşit vatandaşlığı savunur.\n- Devletçilik kalkınmada devletin rolünü; laiklik din ve devlet işlerinin ayrılmasını; inkılapçılık çağdaşlaşma doğrultusunda yenilenmeyi ifade eder.\n- Bir uygulama birden fazla ilkeyle ilişkili olabilir; soru kökünde vurgulanan amaç ve sonuç belirleyicidir.",
        "mapFocus": "Sanayi yatırımları, limanlar, demir yolları ve tarım havzalarını haritada ilişkilendir.",
        "priority": "orta",
        "examNote": "İzmir İktisat Kongresi, 1929 Bunalımı ve ilkelerin uygulamalarla eşleştirilmesi."
      },
      {
        "id": "ha-10",
        "title": "İki dünya savaşı arası dünya ve Türkiye",
        "period": "AYT · 1918–1939",
        "summary": "Milletler Cemiyeti, 1929 Bunalımı, ideolojiler ve Türkiye'nin dış politikasını uluslararası güç dengeleri içinde ele alır.",
        "content": "## Dünya düzeni\n- Birinci Dünya Savaşı sonrasında Milletler Cemiyeti ve çeşitli barış girişimleri kalıcı güvenlik sağlamayı hedefledi. Revizyonist devletlerin güçlenmesi ve ekonomik krizler düzeni zayıflattı.\n- 1929 Dünya Ekonomik Bunalımı üretim, ticaret ve istihdamı sarstı; korumacılık ve aşırıcı siyasi hareketleri güçlendirdi.\n\n## Türkiye'nin dış politikası\n- Türkiye Lozan sonrasında sınır güvenliği, uluslararası tanınma ve barışçı diplomasi hedefledi. Musul ve Boğazlar gibi konular görüşmelerle ele alındı.\n- Montrö Boğazlar Sözleşmesi (1936), Türkiye'nin Boğazlar üzerindeki egemenliğini güçlendirdi. Hatay'ın 1939'da katılması diplomatik sürecin önemli sonucudur.",
        "mapFocus": "Balkanlar, Boğazlar ve Hatay'ı haritada; Türkiye'nin güvenlik öncelikleriyle ilişkilendir.",
        "priority": "orta",
        "examNote": "1929 Bunalımı, Milletler Cemiyeti, Montrö ve Hatay."
      },
      {
        "id": "ha-11",
        "title": "İkinci Dünya Savaşı ve iki kutuplu dünya",
        "period": "AYT · 1939 sonrası",
        "summary": "II. Dünya Savaşı, Türkiye'nin savaş politikası, Birleşmiş Milletler ve Soğuk Savaş düzenini açıklar.",
        "content": "## İkinci Dünya Savaşı\n- Almanya'nın yayılmacılığı, İtalya ve Japonya'nın saldırganlığı, Versailles düzenine tepki ve uluslararası güvenlik sisteminin yetersizliği savaşı hazırladı.\n- Türkiye savaş boyunca denge politikası izleyerek doğrudan savaşa girmekten kaçındı. Seferberlik ve ekonomik tedbirler toplumsal yaşamı etkiledi.\n- Yalta ve Potsdam konferansları savaş sonrası düzeni şekillendirdi. Birleşmiş Milletler uluslararası barış ve güvenliği desteklemek amacıyla kuruldu.\n\n## Soğuk Savaş\n- ABD ve Sovyetler Birliği iki süper güç oldu. Truman Doktrini ve Marshall Planı Batı blokunun ekonomik-siyasi örgütlenmesini güçlendirdi.\n- Türkiye Kore Savaşı'na katıldı ve 1952'de NATO'ya üye oldu. Soğuk Savaş, ittifaklar, bölgesel krizler ve ideolojik rekabet üzerinden yürüdü.",
        "mapFocus": "Avrupa, Atlantik, Doğu Akdeniz, Kore ve NATO'nun coğrafi kapsamını harita üzerinde incele.",
        "priority": "orta",
        "examNote": "Türkiye'nin II. Dünya Savaşı politikası, Truman Doktrini, Marshall Planı ve NATO."
      },
      {
        "id": "ha-12",
        "title": "Çok partili hayat ve çağdaş Türkiye",
        "period": "AYT · 1945 sonrası",
        "summary": "Çok partili hayata geçişi, toplumsal-ekonomik dönüşümü ve Türkiye'nin uluslararası ilişkilerini tarihsel bağlamda değerlendirir.",
        "content": "## Siyasi değişim\n- II. Dünya Savaşı sonrasında uluslararası demokratikleşme ve değişen dış politika koşulları Türkiye'de çok partili hayata geçişi hızlandırdı. 1946 seçimleri ve 1950'de iktidarın seçimle değişmesi önemli dönüm noktalarıdır.\n- Demokrat Parti dönemi tarımda makineleşme, kara yolu yatırımları ve köyden kente göç gibi değişimlerle ilişkilidir.\n\n## Toplumsal-ekonomik dönüşüm\n- Traktör kullanımı tarımsal üretim ve istihdam yapısını etkiledi. Kentlerde sanayi ve hizmet sektörü büyüdü; yeni iş alanları ve şehirleşme sorunları ortaya çıktı.\n- NATO ve Avrupa Konseyi ilişkileri, dış politika ve güvenlik yönelimini etkiledi. Çağdaş Türkiye tarihi siyasi kurumlar, ekonomik politikalar ve uluslararası gelişmelerle birlikte okunmalıdır.",
        "mapFocus": "Sanayi merkezleri, tarım havzaları, limanlar ve göç alan kentleri harita üzerinde ilişkilendir.",
        "priority": "temel",
        "examNote": "1946/1950 seçimleri, çok partili hayat, makineleşme, göç ve dış politika."
      }
    ],
    "sources": [
      {
        "label": "TTKB · 2027 YKS konu ve kazanımları (PDF)",
        "url": "https://ttkb.meb.gov.tr/dosyalar/duyurular/ekler/tytaytveydtsinav.pdf"
      },
      {
        "label": "MEB · 2026–2027 ortaöğretim planları",
        "url": "https://ogm.meb.gov.tr/www/2026-2027-egitim-ogretim-yili-turkiye-yuzyili-maarif-modeli-taslak-cerceve-planlar-yayimlandi/icerik/2633/tr"
      }
    ]
  }
];