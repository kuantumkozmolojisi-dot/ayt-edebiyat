import { buildAssessmentQuestionBank, type AssessmentQuestionDraft } from "@/lib/assessment-question";

const drafts: AssessmentQuestionDraft[] = [
  {
    id: "history-ayt-20-01",
    body: "Osmanlı Beyliği'nin kuruluş döneminde batı yönünde genişlemesini kolaylaştıran koşulları açıklayan bir araştırmacı, aşağıdakilerden hangisini özellikle vurgulamalıdır?",
    options: ["Anadolu'nun doğusunda güçlü bir Bizans merkezî yönetiminin bulunmasını", "Bizans sınırında yer almasını ve uç bölgesindeki siyasi parçalanmayı", "Karadeniz'in kuzeyinde deniz ticaretini tek başına denetlemesini", "Arap Yarımadası'ndaki kutsal şehirleri başlangıçta yönetmesini", "Safevî Devleti'nin desteğiyle kurulmasını"],
    correctOption: "B",
    explanation: "Osmanlı Beyliği'nin Bizans sınırında kurulması, Bizans'ın merkezî otorite kaybı ve uç bölgesindeki siyasi ortam batı yönündeki genişlemeyi kolaylaştırdı.",
    distractorExplanations: {
      A: "Dönemin Bizans'ı güçlü ve bütünleşik bir merkezî yapı sergilemiyordu.",
      C: "Karadeniz'in kuzeyindeki deniz ticaretini tek başına denetlemek kuruluşun temel koşulu değildi.",
      D: "Osmanlı Beyliği kuruluşta Arap Yarımadası'ndaki kutsal şehirleri yönetmiyordu.",
      E: "Safevî Devleti Osmanlı Beyliği'nin kuruluş döneminden çok sonra ortaya çıktı."
    },
    difficulty: "easy",
    questionType: "cikarim",
    learningObjective: "Osmanlı Beyliği'nin kuruluş coğrafyası ile siyasi genişlemesi arasındaki ilişkiyi açıklar.",
    sourceTitle: "MEB OGM Materyal — Tarih 10, Osmanlı-Bizans ilişkileri",
    sourceUrl: "https://ogmmateryal.eba.gov.tr/panel/upload/etkilesimli/kitap/tarih/10/unite2/files/basic-html/page11.html"
  },
  {
    id: "history-ayt-20-02",
    body: "Bir Osmanlı köyünde üretim yapan reaya, belirli vergileri ödemekte; bu gelirlerin bir bölümü de bölgedeki atlı askerin donatılması için kullanılmaktadır. Bu düzen en doğrudan hangi uygulamayla ilişkilidir?",
    options: ["İltizam sistemi", "Devşirme sistemi", "Tımar sistemi", "Kapitülasyon sistemi", "Lonca sistemi"],
    correctOption: "C",
    explanation: "Tımar sisteminde belirli vergi gelirleri hizmet karşılığında sipahilere bırakılır; sipahiler de askerî yükümlülüklerini yerine getirirdi.",
    distractorExplanations: {
      A: "İltizam, vergi gelirlerinin belirli süreyle mültezim aracılığıyla toplanmasına dayanır.",
      B: "Devşirme, merkezî askerî ve idarî kadrolara insan kaynağı sağlamaya yönelik bir uygulamadır.",
      D: "Kapitülasyonlar yabancı tüccarlara tanınan ticari ve hukuki ayrıcalıklardır.",
      E: "Lonca, aynı meslek kolundaki esnaf ve zanaatkârların örgütlenmesiyle ilgilidir."
    },
    difficulty: "easy",
    questionType: "kavram",
    learningObjective: "Tımar sisteminin vergi geliri ve askerî hizmet arasındaki bağını tanımlar.",
    sourceTitle: "MEB OGM Materyal — Tarih 10 Çalışma Defteri, Tımar ve askerî yapı",
    sourceUrl: "https://ogmmateryal.eba.gov.tr/panel/upload/etkilesimli/kitap/calisma_defteri/f4/10/tarih/tarih.pdf#page=10"
  },
  {
    id: "history-ayt-20-03",
    body: "Devşirme sistemiyle yetiştirilen kişilerin bir bölümünün saray hizmetlerinde ve yönetim kademelerinde görev alabilmesi, Osmanlı merkezî yönetimine hangi katkıyı sağlamıştır?",
    options: ["Merkezî yönetime doğrudan bağlı askerî ve idarî insan kaynağını güçlendirmesini", "Taşra yöneticilerinin görevlerini kalıtsal hâle getirmesini", "Tımarlı sipahilerin vergi toplama yetkisini tamamen kaldırmasını", "Yabancı devletlerin Osmanlı divanını yönetmesini", "Bütün eyaletlerde yerel hanedanların bağımsızlaşmasını"],
    correctOption: "A",
    explanation: "Devşirme yoluyla yetiştirilen kişiler kapıkulu askerî ve idarî kadrolarında görev alarak merkezî otoriteye bağlı insan kaynağını destekledi.",
    distractorExplanations: {
      B: "Devşirme, taşra görevlerini kalıtsal hâle getiren bir sistem değildi.",
      C: "Tımar sistemi ve tımarlı sipahilerin görevleri devşirme uygulamasından farklıydı.",
      D: "Sistemin amacı yabancı devletlere yönetim yetkisi vermek değildi.",
      E: "Devşirme, eyaletlerin bağımsızlaşmasını değil merkezle bağın güçlenmesini destekledi."
    },
    difficulty: "medium",
    questionType: "cikarim",
    learningObjective: "Devşirme sisteminin askerî kadrolar ve merkezî otorite üzerindeki etkisini yorumlar.",
    sourceTitle: "MEB OGM Materyal — Tarih 10 Çalışma Defteri, Devşirme ve Kapıkulu",
    sourceUrl: "https://ogmmateryal.eba.gov.tr/panel/upload/etkilesimli/kitap/calisma_defteri/f4/10/tarih/tarih.pdf#page=10"
  },
  {
    id: "history-ayt-20-04",
    body: "II. Mehmet'in İstanbul'u fethetme hedefini yalnızca sembolik bir başkent kazanımı olarak görmemek gerekir. Aşağıdakilerden hangisi fethin askerî ve coğrafi önemini en kapsamlı biçimde açıklar?",
    options: ["Osmanlı'nın Akdeniz'deki bütün adaları aynı anda ele geçirmesini sağlaması", "Anadolu'daki bütün beyliklerin aynı gün ortadan kalkmasını sağlaması", "Avrupa'daki tüm devletlerin Osmanlı'ya bağlı hâle gelmesini sağlaması", "Boğazlar üzerindeki denetimi güçlendirerek Avrupa ve Asya toprakları arasındaki bağlantıyı sağlamlaştırması", "Osmanlı'nın kara ordusuna ihtiyaç duymadan genişlemesini sağlaması"],
    correctOption: "D",
    explanation: "İstanbul'un fethi, Boğazlar ve iki kıtadaki Osmanlı toprakları arasındaki bağlantı bakımından stratejik bir dönüm noktasıydı.",
    distractorExplanations: {
      A: "Fetih, Akdeniz'deki tüm adaların aynı anda ele geçirilmesi anlamına gelmez.",
      B: "Anadolu beyliklerinin tasfiyesi tek bir olayla ve aynı gün gerçekleşmedi.",
      C: "Avrupa devletleri fetih sonrasında Osmanlı'ya bağlanmadı.",
      E: "Fetih, kara ordusunun önemini ortadan kaldırmadı."
    },
    difficulty: "hard",
    questionType: "karsilastirma",
    learningObjective: "İstanbul'un fethini jeopolitik konum ve devlet bütünlüğü bakımından değerlendirir.",
    sourceTitle: "MEB OGM Materyal — İstanbul'un Fethi ve Önemi",
    sourceUrl: "https://ogmmateryal.eba.gov.tr/panel/upload/etkilesimli/kitap/calisma_defteri/f6/10/tarih/tarih.pdf#page=24"
  },
  {
    id: "history-ayt-20-05",
    body: "1453 yılında İstanbul'un Osmanlı hâkimiyetine girmesi, dünya siyasi tarihi bakımından aşağıdaki gelişmelerden hangisiyle doğrudan ilişkilendirilir?",
    options: ["Bizans İmparatorluğu'nun siyasi varlığının sona ermesiyle", "Roma İmparatorluğu'nun Batı kolunun 476'da yıkılmasıyla", "Anadolu Selçuklu Devleti'nin kurulmasıyla", "Haçlı Seferleri'nin başlamasıyla", "Kavimler Göçü'nün sona ermesiyle"],
    correctOption: "A",
    explanation: "İstanbul'un fethi 1453'te Bizans İmparatorluğu'nun siyasi varlığını sona erdirdi.",
    distractorExplanations: {
      B: "Batı Roma İmparatorluğu'nun yıkılışı 476 yılına tarihlenir.",
      C: "Anadolu Selçuklu Devleti İstanbul'un fethinden çok önce kurulmuştur.",
      D: "Haçlı Seferleri 11. yüzyılın sonunda başlamıştır.",
      E: "Kavimler Göçü'nün başlangıcı ve sona erişi farklı bir tarihsel süreci ifade eder."
    },
    difficulty: "easy",
    questionType: "bilgi",
    learningObjective: "İstanbul'un fethinin Bizans'ın siyasi varlığı üzerindeki sonucunu belirler.",
    sourceTitle: "TDV İslâm Ansiklopedisi — İstanbul",
    sourceUrl: "https://islamansiklopedisi.org.tr/istanbul#2"
  },
  {
    id: "history-ayt-20-06",
    body: "Lâle Devri'nin başlangıç ve bitişini doğru eşleştiren seçenek aşağıdakilerden hangisidir?",
    options: ["Karlofça Antlaşması — Pasarofça Antlaşması", "Zitvatorok Antlaşması — Küçük Kaynarca Antlaşması", "Pasarofça Antlaşması — Patrona Halil İsyanı", "Küçük Kaynarca Antlaşması — Kabakçı Mustafa İsyanı", "Yaş Antlaşması — Sened-i İttifak"],
    correctOption: "C",
    explanation: "Lâle Devri, 1718 Pasarofça Antlaşması sonrasında başladı ve 1730 Patrona Halil İsyanı ile sona erdi.",
    distractorExplanations: {
      A: "Karlofça ve Pasarofça antlaşmaları Lâle Devri'nin iki sınır olayı değildir.",
      B: "Zitvatorok ve Küçük Kaynarca farklı yüzyıllardaki gelişmelerdir.",
      D: "Küçük Kaynarca 1774, Kabakçı Mustafa İsyanı ise 1807 tarihlidir.",
      E: "Yaş Antlaşması 1792, Sened-i İttifak 1808 tarihlidir."
    },
    difficulty: "medium",
    questionType: "bilgi",
    learningObjective: "Lâle Devri'nin kronolojik sınırlarını temel siyasi gelişmelerle eşleştirir.",
    sourceTitle: "MEB OGM Materyal — 56. Fasikül, Lâle Devri Yenilikleri",
    sourceUrl: "https://ogmmateryal.eba.gov.tr/panel/upload/fasikul/ncmkzfr0ygj.pdf#page=1"
  },
  {
    id: "history-ayt-20-07",
    body: "İbrahim Müteferrika'nın matbaasında 31 Ocak 1729'da basılan ilk kitap aşağıdakilerden hangisidir?",
    options: ["Seyahatnâme", "Vankulu Lügati", "Cihannümâ", "Kâtib Çelebi'nin Düstûrü'l-Amel'i", "Nâbî'nin Hayriyye'si"],
    correctOption: "B",
    explanation: "İbrahim Müteferrika matbaasında basılan ilk kitap 1729'da yayımlanan Vankulu Lügati'dir.",
    distractorExplanations: {
      A: "Seyahatnâme, Evliya Çelebi'nin eseridir; matbaanın ilk kitabı değildir.",
      C: "Cihannümâ, Kâtib Çelebi'nin coğrafya alanındaki eseridir.",
      D: "Düstûrü'l-Amel Kâtib Çelebi'nin devlet düzeniyle ilgili risalesidir.",
      E: "Hayriyye, Nâbî'nin 17. yüzyılda yazdığı nasihatnâme niteliğinde bir eserdir."
    },
    difficulty: "easy",
    questionType: "bilgi",
    learningObjective: "Osmanlı'da matbaanın kuruluş sürecini Lâle Devri'ndeki kültürel gelişmelerle ilişkilendirir.",
    sourceTitle: "MEB OGM Materyal — 56. Fasikül, Lâle Devri Yenilikleri",
    sourceUrl: "https://ogmmateryal.eba.gov.tr/panel/upload/fasikul/ncmkzfr0ygj.pdf#page=1"
  },
  {
    id: "history-ayt-20-08",
    body: "1839 tarihli Tanzimat Fermanı'nın hükümleri birlikte değerlendirildiğinde, Osmanlı Devleti'nin öncelikle hangi alanda düzenli bir dönüşüm hedeflediği söylenebilir?",
    options: ["Taşra hanedanlarının bağımsızlığını tanıma", "Yalnızca deniz kuvvetlerini büyütme", "Dış borçları tamamen sona erdirme", "Saltanatı kaldırarak cumhuriyete geçme", "Can, mal ve namus güvenliği ile vergi ve yargı uygulamalarını kurallara bağlama"],
    correctOption: "E",
    explanation: "Tanzimat Fermanı can, mal ve namus güvenliği; verginin düzenli alınması ve yargı güvencesi gibi alanlarda devlet-toplum ilişkisini hukukî esaslara bağlamayı amaçladı.",
    distractorExplanations: {
      A: "Ferman, taşra hanedanlarına bağımsızlık tanımadı.",
      B: "Düzenleme yalnızca askerî ve denizcilik alanıyla sınırlı değildi.",
      C: "Tanzimat Fermanı dış borç sorununu sona erdirmedi.",
      D: "Saltanatın kaldırılması 1922'de gerçekleşti."
    },
    difficulty: "medium",
    questionType: "kavram",
    learningObjective: "Tanzimat Fermanı'nın hukuk, vergi ve güvenlik alanlarındaki temel ilkelerini yorumlar.",
    sourceTitle: "MEB OGM Materyal — Tarih 11, Ünite 4, Tanzimat Fermanı",
    sourceUrl: "https://ogmmateryal.eba.gov.tr/panel/upload/etkilesimli/kitap/tarih/11/unite4/files/basic-html/page43.html"
  },
  {
    id: "history-ayt-20-09",
    body: "1856 Islahat Fermanı'nın hazırlanmasında ve ilanında dış politika koşullarının etkili olması, aşağıdaki gelişmelerden hangisiyle doğrudan bağlantılıdır?",
    options: ["Karlofça Antlaşması'nın imzalanması", "Lozan Barış Konferansı'nın toplanması", "Balkan Savaşları'nın başlaması", "Mondros Ateşkes Antlaşması'nın imzalanması", "Kırım Savaşı sonrasında Avrupa devletlerinin Osmanlı'daki reform taleplerinin artması"],
    correctOption: "E",
    explanation: "Islahat Fermanı, Kırım Savaşı sonrasında toplanan Paris Kongresi bağlamında Avrupa devletlerinin reform beklentileriyle yakından ilişkilidir.",
    distractorExplanations: {
      A: "Karlofça Antlaşması 1699'da imzalandı ve Islahat Fermanı'nın doğrudan bağlamı değildir.",
      C: "Balkan Savaşları 1912-1913 yıllarında gerçekleşti.",
      D: "Mondros 1918'de imzalandı; Islahat Fermanı'ndan çok sonradır.",
      B: "Lozan Konferansı 1922-1923 yıllarında toplandı."
    },
    difficulty: "medium",
    questionType: "cikarim",
    learningObjective: "Islahat Fermanı'nı Kırım Savaşı ve Paris Antlaşması bağlamında değerlendirir.",
    sourceTitle: "MEB OGM Materyal — Tarih 11, Ünite 4, Islahat Fermanı",
    sourceUrl: "https://ogmmateryal.eba.gov.tr/panel/upload/etkilesimli/kitap/tarih/11/unite4/files/basic-html/page45.html"
  },
  {
    id: "history-ayt-20-10",
    body: "1876'da Kanun-ı Esasi'nin ilan edilmesiyle Osmanlı Devleti'nde aşağıdaki yönetim değişikliklerinden hangisi gerçekleşmiştir?",
    options: ["Cumhuriyet yönetimine geçilmesi", "Saltanatın kaldırılması", "Halifeliğin kaldırılması", "Anayasal monarşi ve meclisli yönetime geçişin başlatılması", "Çok partili hayatın kesintisiz biçimde kurulması"],
    correctOption: "D",
    explanation: "Kanun-ı Esasi Osmanlı Devleti'nin ilk anayasasıdır; 1876'da I. Meşrutiyet ve meclisli yönetim sürecini başlattı.",
    distractorExplanations: {
      A: "Cumhuriyet 1923'te ilan edildi.",
      B: "Saltanat 1 Kasım 1922'de kaldırıldı.",
      C: "Halifelik 3 Mart 1924'te kaldırıldı.",
      E: "1876'da kesintisiz ve günümüz anlamında çok partili hayat kurulmadı."
    },
    difficulty: "medium",
    questionType: "bilgi",
    learningObjective: "Kanun-ı Esasi'nin ilanını Osmanlı anayasal gelişmeleri içinde konumlandırır.",
    sourceTitle: "MEB OGM Materyal — Tarih 11, Ünite 4, Kanun-ı Esasi",
    sourceUrl: "https://ogmmateryal.eba.gov.tr/panel/upload/etkilesimli/kitap/tarih/11/unite4/files/basic-html/page49.html"
  },
  {
    id: "history-ayt-20-11",
    body: "1881'de kurulan Düyûn-ı Umûmiye İdaresi'nin mali yapı üzerindeki etkisini en doğru açıklayan seçenek hangisidir?",
    options: ["Kendisine bırakılan bazı gelirleri doğrudan toplayarak dış borçların ödenmesini denetlemesi", "Osmanlı'nın bütün vergilerini kaldırması", "Merkez bankası gibi para basma yetkisini tek başına kullanması", "Tüm dış borçları karşılıksız biçimde silmesi", "Tımar sistemini yeniden kurması"],
    correctOption: "A",
    explanation: "Düyûn-ı Umûmiye, alacaklıların temsil edildiği bir idare olarak kendisine ayrılan gelirleri doğrudan topluyor ve borç ödemelerini yürütüyordu.",
    distractorExplanations: {
      B: "İdare vergileri kaldırmadı; belirli gelirleri toplama yetkisi aldı.",
      C: "Düyûn-ı Umûmiye bir merkez bankası veya para basma kurumu değildi.",
      D: "Dış borçları karşılıksız biçimde silmedi; tahsilat ve ödeme düzeni kurdu.",
      E: "Tımar sistemiyle tarihsel veya kurumsal bir bağı yoktu."
    },
    difficulty: "medium",
    questionType: "cikarim",
    learningObjective: "Düyûn-ı Umûmiye'nin Osmanlı mali egemenliği üzerindeki etkisini açıklar.",
    sourceTitle: "MEB OGM Materyal — Tarih 11 Beceri Temelli Etkinlik, Düyûn-ı Umûmiye",
    sourceUrl: "https://ogmmateryal.eba.gov.tr/panel/upload/etkilesimli/kitap/beceri_temelli/11/tarih/files/basic-html/page82.html"
  },
  {
    id: "history-ayt-20-12",
    body: "Osmanlı yönetiminin 1914'te kapitülasyonları kaldırdığını ve Düyûn-ı Umûmiye faaliyetlerini askıya aldığını açıklaması, hangi politika hedefiyle daha doğrudan ilişkilidir?",
    options: ["Tımar sistemini canlandırmak", "Yeniçeri Ocağı'nı yeniden kurmak", "Ekonomik bağımsızlığı ve millî iktisat uygulamalarını güçlendirmek", "Osmanlı topraklarında feodal derebeylikleri artırmak", "Avrupa devletlerine yeni vergi toplama yetkileri vermek"],
    correctOption: "C",
    explanation: "Kapitülasyonların kaldırılması ve Düyûn-ı Umûmiye faaliyetlerinin askıya alınması, millî iktisat ve ekonomik egemenlik arayışının parçasıydı.",
    distractorExplanations: {
      A: "Bu düzenlemeler tımar sisteminin yeniden kurulmasıyla ilgili değildir.",
      B: "Yeniçeri Ocağı 1826'da kaldırılmıştı; 1914 düzenlemesi askerî ocakları hedeflemez.",
      D: "Feodal yapıların güçlendirilmesi ekonomik bağımsızlık hedefiyle bağdaşmaz.",
      E: "Amaç yabancı devletlere yeni vergi toplama imtiyazları vermek değildi."
    },
    difficulty: "medium",
    questionType: "cikarim",
    learningObjective: "Kapitülasyonların kaldırılmasını millî iktisat ve ekonomik egemenlik bağlamında değerlendirir.",
    sourceTitle: "MEB OGM Materyal — Tarih 11, Ünite 5, Millî iktisat politikaları",
    sourceUrl: "https://ogmmateryal.eba.gov.tr/panel/upload/etkilesimli/kitap/tarih/11/unite5/files/basic-html/page19.html"
  },
  {
    id: "history-ayt-20-13",
    body: "Mondros Ateşkes Antlaşması'nın 7. maddesi, İtilaf Devletlerine güvenliklerini tehdit eden bir durum gördüklerinde istedikleri stratejik noktayı işgal etme imkânı veriyordu. Bu maddenin en önemli sonucu aşağıdakilerden hangisidir?",
    options: ["Osmanlı ordusunun güçlenmesini sağlaması", "İtilaf Devletlerinin Anadolu'daki işgallerine hukuki gerekçe olarak kullanılması", "Kapitülasyonları sona erdirmesi", "TBMM'yi resmen tanıması", "Doğu Trakya'nın Türkiye'ye bırakılması"],
    correctOption: "B",
    explanation: "7. madde, İtilaf Devletlerinin güvenlik gerekçesi ileri sürerek stratejik gördükleri bölgeleri işgal etmelerine imkân veren geniş bir hüküm içeriyordu.",
    distractorExplanations: {
      A: "Ateşkes ordunun terhis edilmesini ve askerî imkânların sınırlandırılmasını öngörüyordu.",
      C: "Kapitülasyonların kaldırılması Mondros'un 7. maddesinin sonucu değildi.",
      D: "TBMM Mondros'tan sonra, 1920'de açıldı.",
      E: "Doğu Trakya'nın teslimi 1922 Mudanya Ateşkes Anlaşması'yla ilişkilidir."
    },
    difficulty: "medium",
    questionType: "metin_yorumlama",
    learningObjective: "Mondros Ateşkes Antlaşması'nın 7. maddesini işgallerin hukuki-siyasi zemini bakımından yorumlar.",
    sourceTitle: "MEB OGM Materyal — Mondros Ateşkes Antlaşması, madde 7",
    sourceUrl: "https://ogmmateryal.eba.gov.tr/panel/upload/files/p5vzllnnduh.pdf#page=33"
  },
  {
    id: "history-ayt-20-14",
    body: "Amasya Genelgesi'nde yer alan 'Milletin bağımsızlığını yine milletin azim ve kararı kurtaracaktır.' ifadesi, Millî Mücadele'nin hangi temel ilkesini ortaya koyar?",
    options: ["Hanedan egemenliğinin güçlendirilmesini", "Saltanatın koşulsuz biçimde sürmesini", "İşgal yönetimlerinin kalıcı hâle gelmesini", "Mandater yönetimin zorunlu olduğunu", "Millî irade ve milletin kendi kaderini belirlemesini"],
    correctOption: "E",
    explanation: "Amasya Genelgesi, bağımsızlığın milletin iradesi ve kararlılığıyla sağlanacağını belirterek millî egemenlik anlayışını öne çıkardı.",
    distractorExplanations: {
      A: "İfade hanedan egemenliğini değil milletin iradesini vurgular.",
      C: "Genelgenin amacı işgalleri kalıcılaştırmak değildir.",
      D: "Mandater yönetim, bağımsızlığın millet iradesiyle kazanılması fikriyle çelişir.",
      B: "Saltanatın koşulsuz devamı bu cümlenin temel mesajı değildir."
    },
    difficulty: "medium",
    questionType: "metin_yorumlama",
    learningObjective: "Amasya Genelgesi'nin millî egemenlik anlayışını yorumlar.",
    sourceTitle: "MEB OGM Materyal — T.C. İnkılap Tarihi 12, Millî Mücadele",
    sourceUrl: "https://ogmmateryal.eba.gov.tr/panel/upload/etkilesimli/kitap/beceri_temelli/12/tarih/files/basic-html/page21.html"
  },
  {
    id: "history-ayt-20-15",
    body: "Erzurum Kongresi kararlarında vatanın bir bütün olduğu ve parçalanamayacağı belirtilmiş, manda ve himaye kabul edilmemiştir. Bu kararlar birlikte değerlendirildiğinde hangi sonuca ulaşılır?",
    options: ["Mücadelenin yalnızca Doğu Anadolu ile sınırlı tutulduğuna", "İşgaller karşısında bölgesel yönetimlerin bağımsızlık ilan ettiğine", "Yabancı bir devletin koruyuculuğunun zorunlu görüldüğüne", "Millî sınırlar içinde tam bağımsızlık hedefinin benimsendiğine", "Millî iradenin siyasetin dışında bırakıldığına"],
    correctOption: "D",
    explanation: "Erzurum Kongresi'nin kararları bölgesel bir kongrede alınmış olsa da vatanın bütünlüğü ve manda-himayenin reddi gibi ülke çapında geçerli ilkeler içerir.",
    distractorExplanations: {
      A: "Kararlar yalnızca Doğu Anadolu'ya özgü bir savunmayı değil vatanın bütünlüğünü vurgular.",
      B: "Kongre bağımsız bölgesel yönetimler kurmayı amaçlamadı.",
      C: "Manda ve himaye açıkça reddedildi.",
      E: "Millî irade dışlanmadı; mücadelede temel dayanaklardan biri olarak öne çıktı."
    },
    difficulty: "hard",
    questionType: "cikarim",
    learningObjective: "Erzurum Kongresi kararlarını tam bağımsızlık ve vatanın bütünlüğü ilkeleriyle ilişkilendirir.",
    sourceTitle: "MEB OGM Materyal — T.C. İnkılap Tarihi 12, Erzurum Kongresi",
    sourceUrl: "https://ogmmateryal.eba.gov.tr/panel/upload/etkilesimli/kitap/beceri_temelli/12/tarih/files/basic-html/page21.html"
  },
  {
    id: "history-ayt-20-16",
    body: "4-11 Eylül 1919 tarihli Sivas Kongresi'nin Millî Mücadele'nin örgütlenmesine yaptığı en belirgin katkı aşağıdakilerden hangisidir?",
    options: ["Bölgesel direniş cemiyetlerini Anadolu ve Rumeli Müdafaa-i Hukuk Cemiyeti adıyla birleştirmesi", "Saltanatı kaldırarak cumhuriyeti ilan etmesi", "Lozan Barış Antlaşması'nı imzalaması", "TBMM'yi açarak yeni anayasayı kabul etmesi", "Mondros Ateşkes Antlaşması'nı yürürlükten kaldırması"],
    correctOption: "A",
    explanation: "Sivas Kongresi'nde farklı bölgelerdeki millî cemiyetler Anadolu ve Rumeli Müdafaa-i Hukuk Cemiyeti adı altında birleştirildi.",
    distractorExplanations: {
      B: "Saltanatın kaldırılması 1922'de, cumhuriyetin ilanı 1923'te gerçekleşti.",
      C: "Lozan Barış Antlaşması 1923'te imzalandı.",
      D: "TBMM 23 Nisan 1920'de açıldı.",
      E: "Mondros'u Sivas Kongresi yürürlükten kaldırmadı; Millî Mücadele bu ateşkes sonrasında örgütlendi."
    },
    difficulty: "medium",
    questionType: "bilgi",
    learningObjective: "Sivas Kongresi'nin millî teşkilatlanma üzerindeki sonucunu açıklar.",
    sourceTitle: "MEB OGM Materyal — Sivas Kongresi, 4-11 Eylül 1919",
    sourceUrl: "https://ogmmateryal.eba.gov.tr/panel/upload/files/p5vzllnnduh.pdf#page=63"
  },
  {
    id: "history-ayt-20-17",
    body: "Millî Mücadele'nin hazırlık ve teşkilatlanma sürecini kronolojik sıraya koyan bir öğrenci aşağıdaki dizilişlerden hangisini kullanmalıdır?",
    options: ["Erzurum Kongresi → Amasya Genelgesi → TBMM'nin açılması → Sivas Kongresi", "Sivas Kongresi → Erzurum Kongresi → Amasya Genelgesi → TBMM'nin açılması", "Amasya Genelgesi → Sivas Kongresi → Erzurum Kongresi → TBMM'nin açılması", "Amasya Genelgesi → Erzurum Kongresi → Sivas Kongresi → TBMM'nin açılması", "TBMM'nin açılması → Amasya Genelgesi → Erzurum Kongresi → Sivas Kongresi"],
    correctOption: "D",
    explanation: "Amasya Genelgesi Haziran 1919'da, Erzurum Kongresi Temmuz-Ağustos 1919'da, Sivas Kongresi Eylül 1919'da gerçekleşti; TBMM ise 23 Nisan 1920'de açıldı.",
    distractorExplanations: {
      A: "Erzurum Kongresi Amasya Genelgesi'nden sonra, TBMM açılışı da Sivas Kongresi'nden sonra gerçekleşti.",
      B: "Sivas Kongresi, Erzurum Kongresi ve Amasya Genelgesi'nden daha sonradır.",
      C: "Erzurum Kongresi Sivas Kongresi'nden önce toplanmıştır.",
      E: "TBMM'nin açılması hazırlık kongrelerinden sonra gerçekleşti."
    },
    difficulty: "hard",
    questionType: "karsilastirma",
    learningObjective: "Millî Mücadele'nin hazırlık aşamasındaki temel gelişmeleri kronolojik olarak sıralar.",
    sourceTitle: "MEB OGM Materyal — Millî Mücadele hazırlık dönemi",
    sourceUrl: "https://ogmmateryal.eba.gov.tr/panel/upload/etkilesimli/kitap/beceri_temelli/12/tarih/files/basic-html/page21.html"
  },
  {
    id: "history-ayt-20-18",
    body: "11 Ekim 1922 tarihli Mudanya Ateşkes Anlaşması'nın askerî ve siyasi sonuçlarını birlikte değerlendiren seçenek hangisidir?",
    options: ["İstanbul'un fethini ve Bizans'ın yıkılışını sağlaması", "Millî Mücadele'nin askerî safhasını sona erdirmesi ve Doğu Trakya'nın savaş yapılmadan teslimini sağlaması", "Kapitülasyonları ilk kez kaldırması ve dış borçları tamamen silmesi", "TBMM'yi kapatıp saltanatı yeniden yürürlüğe koyması", "Türkiye'nin bütün sınır sorunlarını aynı gün kesin olarak çözmesi"],
    correctOption: "B",
    explanation: "Mudanya Ateşkesi askerî safhayı sona erdirdi; Doğu Trakya'nın savaş yapılmadan TBMM yönetimine devredilmesinin yolunu açtı.",
    distractorExplanations: {
      A: "İstanbul'un fethi 1453'te gerçekleşti.",
      C: "Kapitülasyonlar ve dış borç meselesi Lozan görüşmelerinde ele alındı; Mudanya bunları çözmedi.",
      D: "Mudanya TBMM'yi kapatmadı ve saltanatı geri getirmedi.",
      E: "Bütün sınır sorunları Mudanya'da değil, daha sonraki barış görüşmelerinde ele alındı."
    },
    difficulty: "medium",
    questionType: "cikarim",
    learningObjective: "Mudanya Ateşkes Anlaşması'nı askerî mücadelenin sona ermesi ve diplomatik sürece geçiş bakımından değerlendirir.",
    sourceTitle: "MEB OGM Materyal — Mudanya'dan Lozan'a",
    sourceUrl: "https://ogmmateryal.eba.gov.tr/panel/upload/etkilesimli/kitap/tcinkilaptarihiveataturkculuk/12/unite2/icerik/uniteozeti.pdf#page=20"
  },
  {
    id: "history-ayt-20-19",
    body: "24 Temmuz 1923 tarihli Lozan Barış Antlaşması'nın Türkiye açısından en temel diplomatik kazanımı aşağıdakilerden hangisidir?",
    options: ["Osmanlı Devleti'nin yeniden kurulması", "Mondros Ateşkes Antlaşması'nın yürürlüğe girmesi", "İstanbul'un ilk kez Türk hâkimiyetine geçmesi", "Türkiye'nin başka bir devletin mandasına girmesi", "Yeni Türk devletinin bağımsızlığının uluslararası alanda tanınması ve Sevr'in geçersiz kalması"],
    correctOption: "E",
    explanation: "Lozan Antlaşması yeni Türk devletinin bağımsızlığını uluslararası alanda tanıttı ve Sevr Antlaşması'nın öngördüğü düzeni geçersiz kıldı.",
    distractorExplanations: {
      A: "Lozan Osmanlı Devleti'ni yeniden kurmadı; yeni Türk devletinin uluslararası konumunu belirledi.",
      B: "Mondros 1918 tarihli ateşkestir ve Lozan'ın sonucu değildir.",
      C: "İstanbul'un fethi 1453'te gerçekleşti.",
      D: "Lozan bir manda anlaşması değildir; bağımsızlık temelinde imzalanmıştır."
    },
    difficulty: "medium",
    questionType: "bilgi",
    learningObjective: "Lozan Barış Antlaşması'nın bağımsızlık ve uluslararası tanınma bakımından önemini açıklar.",
    sourceTitle: "MEB OGM Materyal — T.C. İnkılap Tarihi 12, Lozan Barış Antlaşması",
    sourceUrl: "https://ogmmateryal.eba.gov.tr/panel/upload/etkilesimli/kitap/tcinkilaptarihiveataturkculuk/12/unite2/files/basic-html/page38.html"
  },
  {
    id: "history-ayt-20-20",
    body: "Sevr ve Lozan antlaşmalarını karşılaştıran bir tarihçi, iki belgenin Türk siyasi varlığına yaklaşımındaki temel farkı hangi seçenekte doğru ortaya koyar?",
    options: ["Her iki antlaşmanın da Türkiye'nin bağımsızlığını aynı ölçüde güvence altına aldığını", "Sevr'in kapitülasyonları kaldırdığını, Lozan'ın yeniden yürürlüğe koyduğunu", "Sevr'in Osmanlı topraklarını parçalamayı öngördüğünü; Lozan'ın bağımsız Türk devletini uluslararası alanda tanıdığını", "Lozan'ın TBMM'yi kapatıp Osmanlı yönetimini geri getirdiğini", "Sevr'in 1923'te, Lozan'ın 1918'de imzalandığını"],
    correctOption: "C",
    explanation: "Sevr Osmanlı topraklarını ağır biçimde parçalamayı öngörürken Lozan bağımsız Türk devletinin uluslararası alanda tanınmasını sağladı.",
    distractorExplanations: {
      A: "İki antlaşmanın siyasi sonuçları ve bağımsızlığa yaklaşımı birbirinin aynı değildir.",
      B: "Lozan kapitülasyonları kaldırdı; Sevr'in temel özelliği kapitülasyonları kaldırmak değildi.",
      D: "Lozan TBMM yönetimini kapatmadı; yeni Türk devletinin uluslararası statüsünü belirledi.",
      E: "Sevr 1920, Lozan 1923 tarihlidir."
    },
    difficulty: "hard",
    questionType: "karsilastirma",
    learningObjective: "Sevr ve Lozan antlaşmalarını egemenlik ve bağımsızlık bakımından karşılaştırır.",
    sourceTitle: "MEB OGM Materyal — Millî Mücadele ve Lozan, karşılaştırmalı kaynak",
    sourceUrl: "https://ogmmateryal.eba.gov.tr/panel/upload/etkilesimli/kitap/beceri_temelli/12/tarih/files/basic-html/page40.html"
  }
];

export const HISTORY_EXAM_PREVIEW_20 = buildAssessmentQuestionBank(drafts);
