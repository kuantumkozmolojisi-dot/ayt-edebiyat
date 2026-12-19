export type BiologyTopic = {
  id: string;
  grade: "9" | "10" | "11" | "12";
  theme: string;
  title: string;
  exams: Array<"TYT" | "AYT">;
  summary: string;
  lesson: string[];
  example: string;
  keyPoint: string;
  tyt2026?: number;
  ayt2026?: number;
};

export const biologyTopics: BiologyTopic[] = [
  {
    id: "bio-9-life", grade: "9", theme: "Yaşam", title: "Biyolojiye giriş ve canlılığın ortak özellikleri",
    exams: ["TYT"], summary: "Biyolojinin neyi incelediğini, bilimsel bilginin nasıl üretildiğini ve canlıları cansızlardan ayıran temel özellikleri öğren.",
    lesson: [
      "Biyoloji, canlıları ve canlıların birbiriyle ve çevreleriyle ilişkilerini inceler. Hücre, organizma, popülasyon, komünite, ekosistem ve biyosfer kavramları canlılığın farklı örgütlenme düzeylerini anlatır. Bir hücre tek başına canlı olabilir; çok hücreli canlılarda ise hücreler doku ve organları oluşturacak şekilde iş bölümü yapar.",
      "Canlılarda hücresel yapı, organizasyon, beslenme, enerji dönüşümü, metabolizma, boşaltım, büyüme ve gelişme, uyarılara tepki, iç dengeyi koruma, üreme ve kalıtsal çeşitlilik gibi ortak özellikler görülür. Her canlı bu özellikleri aynı biçimde gerçekleştirmez; örneğin bitkiler fotosentez yaparken hayvanlar besinlerini dışarıdan alır.",
      "Bilimsel araştırmada gözlem ve problem belirleme, hipotez kurma, kontrollü deney, veri toplama ve sonuçları değerlendirme adımları kullanılır. Hipotez test edilebilir bir açıklamadır; tek bir deney sonucu onu kesin ve değişmez bir yasa hâline getirmez. Deneyde bağımsız değişken araştırmacının değiştirdiği, bağımlı değişken ölçtüğü, kontrol edilen değişkenler ise sabit tuttuğu koşullardır."
    ],
    example: "Bir öğrenci ışığın fasulye büyümesine etkisini araştırıyorsa ışık miktarını bağımsız değişken, bitkinin boyunu bağımlı değişken seçer. Su, toprak, saksı ve sıcaklığı aynı tutarak adil bir karşılaştırma yapar.",
    keyPoint: "Üreme bireyin yaşaması için değil, türün devamı için gereklidir. Kısır bireyler de canlıdır; bu nedenle üreme canlılığın her bireyde zorunlu olarak görülen bir ölçütü değildir."
  },
  {
    id: "bio-9-classification", grade: "9", theme: "Yaşam ve Organizasyon", title: "Sınıflandırma, üç üst âlem ve biyoçeşitlilik",
    exams: ["TYT", "AYT"], summary: "Canlıların benzerlik ve akrabalıklarına göre nasıl gruplandırıldığını; bakteri, arke ve ökaryot ayrımını kavra.",
    lesson: [
      "Sınıflandırma, canlı çeşitliliğini düzenli incelemeyi sağlar. Yapay sınıflandırma birkaç dış görünüş özelliğine dayanabilir; doğal (filogenetik) sınıflandırma ise hücresel yapı, biyokimyasal özellikler, DNA ve protein benzerlikleri gibi çok sayıda kanıtı birlikte değerlendirir.",
      "Modern sınıflandırmada canlılar Bacteria, Archaea ve Eukarya üst âlemlerinde incelenir. Bakteriler ve arkeler prokaryottur; zarla çevrili çekirdekleri yoktur. Ökaryotlarda çekirdek ve zarlı organeller bulunur. Protistler, mantarlar, bitkiler ve hayvanlar ökaryot canlı gruplarıdır.",
      "Tür, doğal koşullarda çiftleşerek verimli döl oluşturabilen bireyler topluluğu olarak tanımlanır. İkili adlandırmada ilk sözcük cins adını, ikinci sözcük tanımlayıcı adı gösterir. Biyoçeşitlilik genetik, tür ve ekosistem çeşitliliğinin birlikte oluşturduğu zenginliktir."
    ],
    example: "İnsan ile şempanzenin DNA dizilerindeki benzerlik, yalnızca iki canlının dış görünüşüne bakmaktan daha güçlü bir akrabalık kanıtıdır. Mantarlar fotosentez yapmadığı ve hücre duvarları kitinden oluştuğu için bitkilerden ayrı bir âlemde sınıflandırılır.",
    keyPoint: "Bakteri ve arkelerin ikisi de prokaryottur; fakat hücre zarı, hücre duvarı ve genetik mekanizmalarında önemli farklılıklar vardır.",
    tyt2026: 1
  },
  {
    id: "bio-9-inorganic", grade: "9", theme: "Yaşam", title: "İnorganik bileşikler: su ve mineraller",
    exams: ["TYT", "AYT"], summary: "Suyun çözücü, taşıyıcı ve sıcaklık dengeleyici özelliklerini; minerallerin düzenleyici görevlerini öğren.",
    lesson: [
      "Su, canlı kütlesinin önemli bir bölümünü oluşturur. Polar yapısı sayesinde birçok iyonik ve polar maddeyi çözer. Hücre içi tepkimelerin gerçekleştiği ortamı sağlar, maddelerin taşınmasına yardım eder ve yüksek özgül ısısı sayesinde sıcaklık değişimlerini yavaşlatır.",
      "Kohezyon su moleküllerinin birbirini çekmesi, adezyon suyun başka yüzeylere tutunmasıdır. Bu özellikler bitkilerde suyun dar iletim borularında yükselmesine katkı verir. Buharlaşma sırasında ısı alınması terleme ile serinlemeyi sağlar.",
      "Mineraller enerji verici değildir; ancak enzimlerin çalışması, ozmotik denge, sinir iletimi, kemik yapısı ve kanın oksijen taşıması gibi görevlerde kullanılır. Demir hemoglobinin, iyot tiroit hormonlarının, kalsiyum kemik ve kas işlevlerinin önemli bileşenidir."
    ],
    example: "Demir eksikliğinde hemoglobin üretimi ve oksijen taşıma kapasitesi azalabilir. Su kaybı arttığında hücrelerin su dengesi ve dolaşım işlevleri etkilenebilir.",
    keyPoint: "Su ve mineraller enerji kaynağı değildir; yaşamsal tepkimelerin gerçekleşmesi ve düzenlenmesi için gereklidir."
  },
  {
    id: "bio-9-organic", grade: "9", theme: "Yaşam", title: "Organik moleküller ve enzimler",
    exams: ["TYT", "AYT"], summary: "Karbonhidrat, yağ, protein, vitamin ve nükleik asitleri görevleriyle karşılaştır; enzimlerin çalışma mantığını anla.",
    lesson: [
      "Karbonhidratlar hücrelerin hızlı kullanabildiği enerji kaynaklarıdır. Glikoz bir monosakkarittir; nişasta bitkilerde, glikojen hayvan ve mantarlarda depo edilir. Selüloz bitki hücre duvarının yapısına katılır ve insan sindirim enzimleriyle parçalanamaz.",
      "Lipitler uzun süreli enerji depolama, ısı yalıtımı, hücre zarı yapısı ve bazı hormonların sentezinde görev alır. Trigliseritler gliserol ve yağ asitlerinden oluşur; fosfolipitler hücre zarının çift katlı temel yapısını meydana getirir.",
      "Proteinler amino asitlerden oluşur. Enzimlerin çoğu protein yapılı biyolojik katalizördür; aktivasyon enerjisini düşürerek tepkime hızını artırır. Enzim, substratına özgül bağlanır. Sıcaklık ve pH optimum aralıktan uzaklaştığında etkinlik düşebilir; aşırı koşullarda denatürasyon gerçekleşebilir.",
      "DNA ve RNA nükleotitlerden oluşan nükleik asitlerdir. DNA kalıtsal bilgiyi depolar; RNA protein sentezinde görev alır. Vitaminler enerji vermez; enzimlerin çalışmasına ve düzenleyici süreçlere destek olur."
    ],
    example: "Ağızda tükürük amilazı nişastanın parçalanmasını başlatır. Çok yüksek sıcaklıkta enzimin üç boyutlu yapısı bozulursa substratına uygun bağlanma bölgesi kaybolabilir.",
    keyPoint: "Enzim tepkime sonunda harcanmaz; ancak sıcaklık ve pH değişimleri enzimin yapısını ve hızını etkileyebilir.",
    tyt2026: 1
  },
  {
    id: "bio-9-cell", grade: "9", theme: "Organizasyon", title: "Hücre, organeller ve hücresel organizasyon",
    exams: ["TYT", "AYT"], summary: "Prokaryot ve ökaryot hücreleri; organellerin görevlerini ve hücre-doku-organ ilişkisini öğren.",
    lesson: [
      "Hücre, canlıların yapısal ve işlevsel temel birimidir. Prokaryot hücrelerde DNA sitoplazmadaki nükleoit bölgede bulunur; zarlı çekirdek ve mitokondri gibi zarlı organeller yoktur. Ökaryot hücrelerde DNA çekirdek içinde yer alır ve zarlı organeller bulunur.",
      "Ribozom protein sentezler. Mitokondri hücresel solunumla ATP üretiminde görevlidir. Kloroplast fotosentez yapan ökaryot hücrelerde bulunur. Endoplazmik retikulum madde sentezi ve taşınmasına, Golgi aygıtı düzenleme ve paketlemeye, lizozom hücre içi sindirime katkı sağlar.",
      "Bitki hücrelerinde selüloz yapılı hücre duvarı, plastitler ve genellikle büyük merkezi koful bulunur. Hayvan hücrelerinde hücre duvarı ve kloroplast bulunmaz. Her iki hücre tipi de hücre zarı, sitoplazma, DNA ve ribozom içerir.",
      "Çok hücreli canlılarda benzer görevli hücreler dokuları, dokular organları, organlar sistemleri oluşturur. Bu iş bölümü, canlı vücudunun tek tek hücrelerin yapamayacağı karmaşık görevleri yerine getirmesini sağlar."
    ],
    example: "Kas hücrelerinde enerji ihtiyacı yüksek olduğu için mitokondri sayısı genellikle fazladır. Yaprak mezofil hücrelerinde ise fotosentez nedeniyle kloroplast yoğunluğu yüksektir.",
    keyPoint: "Ribozom hem prokaryot hem ökaryot hücrelerde bulunur. Mitokondri ise prokaryotlarda bulunmaz.",
    tyt2026: 1
  },
  {
    id: "bio-9-membrane", grade: "9", theme: "Organizasyon", title: "Hücre zarı ve madde geçişleri",
    exams: ["TYT", "AYT"], summary: "Difüzyon, osmoz, kolaylaştırılmış difüzyon, aktif taşıma ve veziküler taşımayı karşılaştır.",
    lesson: [
      "Hücre zarı fosfolipit çift tabakası ve zar proteinlerinden oluşur. Fosfolipitlerin suyu seven başları sulu ortamlara, sudan kaçınan kuyrukları zarın iç kısmına yönelir. Zar seçici geçirgendir; hücre ile çevresi arasında madde alışverişini düzenler.",
      "Basit difüzyon, maddelerin çok oldukları ortamdan az oldukları ortama net geçişidir ve ATP harcanmaz. Kolaylaştırılmış difüzyonda kanal veya taşıyıcı protein kullanılır; madde yine derişim farkı yönünde ilerler. Osmoz, suyun seçici geçirgen zardan su potansiyeli yüksek ortamdan düşük ortama net hareketidir.",
      "Aktif taşımada maddeler derişim farkına karşı taşınabilir ve enerji gerekir. Endositoz büyük maddelerin vezikülle hücre içine alınması, ekzositoz ise vezikülle hücre dışına bırakılmasıdır. Taşıma biçimi maddenin büyüklüğüne, yüküne ve hücrenin ihtiyacına bağlıdır."
    ],
    example: "Tuzlu ortamda bekleyen bir bitki hücresinden su çıkarsa koful küçülebilir ve zar hücre duvarından ayrılabilir. Bu olay plazmoliz olarak adlandırılır.",
    keyPoint: "Difüzyon ve osmoz pasif taşımadır. Aktif taşıma ve çoğu veziküler taşıma enerji gerektirir.",
    tyt2026: 1
  },
  {
    id: "bio-10-energy", grade: "10", theme: "Enerji", title: "ATP, metabolizma ve enerji dönüşümleri",
    exams: ["TYT", "AYT"], summary: "ATP'nin hücrede neden doğrudan kullanılan enerji aktarım molekülü olduğunu ve anabolizma-katabolizma ilişkisini öğren.",
    lesson: [
      "Canlılar hareket, sentez, aktif taşıma, büyüme ve onarım gibi süreçler için enerjiye ihtiyaç duyar. ATP, adenozin ve üç fosfat grubundan oluşur. Son fosfatın ayrılmasıyla ATP, ADP'ye dönüşür ve hücresel işlerde kullanılabilen enerji aktarılır.",
      "Katabolik tepkimeler büyük molekülleri daha küçük yapılara parçalar ve çoğu zaman enerji açığa çıkarır. Anabolik tepkimeler küçük moleküllerden büyük moleküller oluşturur ve enerji gerektirir. Metabolizma bu iki süreçlerin tümüdür.",
      "ATP uzun süreli depo yakıtı değildir; hücre içinde sürekli üretilir ve tüketilir. Fotosentez ışık enerjisini kimyasal enerjiye dönüştürür; hücresel solunum organik moleküllerdeki enerjiyi ATP'ye aktarır."
    ],
    example: "Kas kasılması sırasında miyozin başlarının hareketi ATP gerektirir. Kas hücresi ATP'yi hücresel solunumla yeniler.",
    keyPoint: "ATP enerji depolama deposu değil, hücre içi enerji aktarım aracıdır."
  },
  {
    id: "bio-10-digestion", grade: "10", theme: "Enerji", title: "Sindirim, emilim ve besinlerin taşınması",
    exams: ["TYT", "AYT"], summary: "Besinlerin yapı taşlarına ayrılmasını, ince bağırsakta emilimini ve hücrelere taşınmasını öğren.",
    lesson: [
      "Sindirim, büyük besin moleküllerinin hücre zarından geçebilecek küçük moleküllere ayrılmasıdır. Mekanik sindirim besinlerin fiziksel olarak küçültülmesidir; kimyasal sindirim enzimlerle bağların parçalanmasıdır.",
      "Karbonhidratlar monosakkaritlere, proteinler amino asitlere, trigliseritler yağ asitleri ve monogliseritlere kadar parçalanır. İnce bağırsak, sindirim ve emilimin temel merkezidir. Bağırsak villusları ve mikrovilluslar emilim yüzeyini artırır.",
      "Glikoz ve amino asitler çoğunlukla kan kılcallarına, yağların sindirim ürünleri ise büyük ölçüde lenf kılcallarına geçer. Dolaşım sistemi emilen maddeleri hücrelere taşır; hücreler bu maddeleri enerji üretimi veya sentez için kullanır."
    ],
    example: "Yumurta proteinleri amino asitlere ayrılır. Bu amino asitler kanla hücrelere taşınarak kas proteinlerinin yapımında kullanılabilir.",
    keyPoint: "Sindirim ile emilim aynı olay değildir: sindirim molekülü parçalar, emilim oluşan küçük molekülleri vücut sıvılarına geçirir."
  },
  {
    id: "bio-10-photosynthesis", grade: "10", theme: "Enerji", title: "Fotosentez ve kemosentez",
    exams: ["TYT", "AYT"], summary: "Işık enerjisinin organik besinlerde depolanmasını ve ototrof canlıların enerji kaynaklarını öğren.",
    lesson: [
      "Fotosentez, ışık enerjisi kullanılarak karbondioksit ve sudan organik madde sentezlenmesidir. Ökaryot bitkilerde kloroplastta gerçekleşir. Işığa bağlı tepkimelerde suyun fotoliziyle elektron, proton ve oksijen oluşur; ATP ve NADPH üretilir.",
      "Calvin döngüsünde karbondioksit organik moleküllere bağlanır ve ışığa bağlı tepkimelerde üretilen ATP ile NADPH kullanılır. Oksijen gazı, fotosentez sırasında parçalanan sudan kaynaklanır.",
      "Kemosentezde bazı prokaryot canlılar inorganik maddelerin oksidasyonundan elde ettikleri kimyasal enerjiyle organik madde üretir. Bu süreç için ışık gerekmez."
    ],
    example: "Bir bitki ışık altında fotosentez yaparken karbondioksit alır ve oksijen açığa çıkarabilir. Kemosentetik bakteriler ise ışığın ulaşmadığı ortamlarda kimyasal enerji kullanarak üretici rolü üstlenebilir.",
    keyPoint: "Fotosentezde açığa çıkan oksijenin kaynağı CO₂ değil, H₂O'dur.",
    ayt2026: 1
  },
  {
    id: "bio-10-respiration", grade: "10", theme: "Enerji", title: "Hücresel solunum ve fermantasyon",
    exams: ["TYT", "AYT"], summary: "Glikozun parçalanmasıyla ATP üretimini; oksijenli solunum, oksijensiz solunum ve fermantasyonu karşılaştır.",
    lesson: [
      "Hücresel solunum organik moleküllerdeki kimyasal enerjinin ATP'ye aktarılmasıdır. Glikoliz sitoplazmada gerçekleşir ve glikozu iki pirüvata dönüştürür. Oksijenli solunumda pirüvatın devamındaki basamaklar ökaryotlarda mitokondriyle ilişkilidir.",
      "Oksijenli solunumda elektron taşıma sistemi ve kemiozmoz yoluyla ATP üretimi yüksek miktardadır. Oksijen son elektron alıcısı olarak görev yapar. Karbondioksit ve su, sürecin temel son ürünleri arasındadır.",
      "Fermantasyon oksijen kullanılmadan gerçekleşen, glikolizden sonra organik ara ürünlerin dönüştürüldüğü bir süreçtir. Laktik asit fermantasyonu bazı bakterilerde ve yoğun çalışan kas hücrelerinde; etil alkol fermantasyonu maya hücrelerinde görülür."
    ],
    example: "Ekmek hamurunda maya, şekerleri fermantasyonla dönüştürür; oluşan karbondioksit hamurun kabarmasına katkı verir.",
    keyPoint: "Glikoliz hem oksijenli solunumda hem fermantasyonda ortak ilk basamaktır.",
    ayt2026: 1
  },
  {
    id: "bio-10-ecology", grade: "10", theme: "Ekoloji", title: "Ekosistem, popülasyon ve canlılar arası ilişkiler",
    exams: ["TYT", "AYT"], summary: "Ekosistemin canlı ve cansız bileşenlerini, popülasyon dinamiklerini ve türler arası etkileşimleri kavra.",
    lesson: [
      "Ekosistem, belirli bir alandaki canlı toplulukları ile bunların cansız çevresinin etkileşimidir. Popülasyon aynı türün belirli yerde ve zamandaki bireylerinden, komünite ise farklı türlerin popülasyonlarından oluşur.",
      "Türler arasında rekabet, av-avcı ilişkisi, parazitlik, mutualizm ve kommensalizm gibi etkileşimler bulunur. Bu ilişkiler bir türün sayısını, dağılımını ve topluluk yapısını etkileyebilir.",
      "Popülasyon büyüklüğü doğum, ölüm, içe göç ve dışa göçle değişir. Kaynaklar sınırlı olduğunda çevrenin taşıma kapasitesi popülasyon büyümesini sınırlar. Süksesyon, bir alandaki komünitenin zaman içinde değişmesidir."
    ],
    example: "Bir gölde avcı balık sayısı azalırsa av türlerinin sayısı önce artabilir; fakat besin ve yaşam alanı sınırlı olduğundan artış sürekli devam etmek zorunda değildir.",
    keyPoint: "Popülasyon büyüklüğünü yalnızca doğum ve ölüm değil, göç de değiştirir.",
    ayt2026: 1
  },
  {
    id: "bio-10-cycles", grade: "10", theme: "Ekoloji", title: "Besin zinciri, enerji piramitleri ve madde döngüleri",
    exams: ["TYT", "AYT"], summary: "Trofik düzeyler arasında enerji aktarımını, biyolojik birikimi ve su-karbon-azot döngülerini öğren.",
    lesson: [
      "Üreticiler ışık veya kimyasal enerji kullanarak organik madde üretir. Tüketiciler diğer canlıları besin olarak alır; ayrıştırıcılar organik atıkları ve ölü kalıntıları parçalayarak maddelerin ekosisteme geri dönmesini sağlar.",
      "Besin zinciri enerji ve maddenin beslenme yoluyla aktarımını gösterir. Besin ağları birden fazla zincirin bağlantısından oluşur. Enerji her trofik düzeyde solunum ve ısı kaybı nedeniyle azalır; madde ise döngülerle yeniden kullanılır.",
      "Yağda çözünen ve zor parçalanan bazı toksik maddeler besin zincirinin üst basamaklarında daha yüksek derişimlere ulaşabilir. Bu olaya biyolojik birikim veya trofik düzeyler boyunca artışına vurgu yapıldığında biyolojik büyütme denir."
    ],
    example: "Suda kalıcı bir kirletici varsa fitoplanktondan küçük balığa, büyük balığa ve balıkla beslenen kuşa geçerken üst basamaklarda daha yüksek derişimlerde birikebilir.",
    keyPoint: "Enerji ekosistemde tek yönlü akar; karbon, azot ve su gibi maddeler döngü yapar.",
    tyt2026: 1,
    ayt2026: 1
  },
  {
    id: "bio-11-response", grade: "11", theme: "Tepki", title: "Sinir sistemi, duyu ve refleksler",
    exams: ["AYT"], summary: "Uyartının reseptörden merkezî sinir sistemine, oradan tepki organına nasıl taşındığını öğren.",
    lesson: [
      "Canlılar ışık, ses, sıcaklık, kimyasal madde ve dokunma gibi uyartıları reseptörlerle algılar. Sinir hücreleri (nöronlar) elektriksel impulsları iletir; sinapslarda kimyasal ileticiler veya bazı özel durumlarda elektriksel bağlantılar kullanılır.",
      "Merkezî sinir sistemi beyin ve omurilikten oluşur. Çevresel sinir sistemi merkezî sinir sistemi ile organlar arasındaki iletişimi sağlar. Refleks, belirli uyartılara hızlı ve çoğunlukla istemsiz verilen tepkidir; refleks yayı reseptör, duyu nöronu, ara nöron, motor nöron ve tepki organını içerebilir.",
      "Duyu organlarında reseptörler uygun uyartıyı sinirsel sinyale dönüştürür. Bitkilerde ise sinir sistemi bulunmaz; tropizma ve nasti gibi hareket tepkileri büyüme veya turgor değişimleriyle gerçekleşir."
    ],
    example: "Sıcak bir yüzeye dokunulduğunda elin hızla çekilmesi, omurilik düzeyinde düzenlenen refleks yanıtına örnektir.",
    keyPoint: "Refleksin hızlı olması, beynin hiçbir zaman bilgilendirilmediği anlamına gelmez; bazı reflekslerde beyin sonradan duyusal bilgiyi alır."
  },
  {
    id: "bio-11-muscle", grade: "11", theme: "Homeostazi", title: "Kas sistemi ve kasılmanın mekanizması",
    exams: ["AYT"], summary: "Sarkomer yapısını, aktin-miyozin etkileşimini ve kas kasılması sırasında gerçekleşen değişimleri öğren.",
    lesson: [
      "İskelet kası çizgili ve istemli çalışır. Kas lifleri miyofibriller, miyofibriller ise tekrar eden sarkomerlerden oluşur. Sarkomer Z çizgileri arasında kalan kasılma birimidir. İnce filamentte aktin, kalın filamentte miyozin bulunur.",
      "Sinirsel uyarı kas hücresinde kalsiyum iyonlarının salınmasını sağlar. Kalsiyum troponine bağlanınca tropomiyozin yer değiştirir ve aktin üzerindeki miyozin bağlanma bölgeleri açılır. ATP kullanan miyozin başları aktinle etkileşerek filamentlerin birbirinin üzerinden kaymasını sağlar.",
      "Kasılmada filamentlerin kendisi kısalmaz; sarkomer kısalır. Z çizgileri yaklaşır, I bandı ve H bölgesi daralır; A bandının boyu değişmez. Gevşeme için kalsiyumun tekrar depolanması gerekir."
    ],
    example: "Ağırlık kaldırırken kas liflerinde çok sayıda sarkomer eş zamanlı kısalır. Kasın kuvvet üretmesi aktin-miyozin çapraz köprü döngüsüne ve ATP'ye bağlıdır.",
    keyPoint: "A bandı kalın filamentin uzunluğunu temsil ettiği için kasılma sırasında sabit kalır.",
    ayt2026: 1
  },
  {
    id: "bio-11-homeostasis", grade: "11", theme: "Homeostazi", title: "Endokrin sistem ve hormonlar",
    exams: ["AYT"], summary: "Hormonların hedef hücreleri nasıl etkilediğini, bezlerin görevlerini ve geri bildirim düzenini kavra.",
    lesson: [
      "Endokrin bezler hormonlarını doğrudan kana verir. Hormonlar kanla taşınır; yalnızca kendilerine uygun reseptör taşıyan hedef hücrelerde etki oluşturur. Sinirsel iletim genellikle hızlı ve kısa süreli, hormonal düzenleme ise çoğunlukla daha yavaş ve uzun sürelidir.",
      "Hipofiz bezi birçok endokrin bezin etkinliğini düzenleyen hormonlar salgılar; ancak her hormonun kaynağı hipofiz değildir. Tiroit metabolizma hızının düzenlenmesinde, pankreas kan glikozunun kontrolünde, böbrek üstü bezleri stres yanıtlarında görev alır.",
      "Negatif geri bildirimde sonuç, başlangıçtaki değişimi azaltacak yönde etki eder. Pozitif geri bildirimde ise süreç belirli bir olay tamamlanana kadar güçlenir. Hormon düzeylerinin düzenlenmesi çoğunlukla negatif geri bildirimle yürür."
    ],
    example: "Kan glikozu yükseldiğinde pankreas beta hücreleri insülin salgılar. İnsülin hücrelerin glikoz alımını artırarak kan glikozunun düşmesine yardımcı olur.",
    keyPoint: "Melatonin epifiz bezinden salgılanır; karanlıkta salgılanması artar ve biyolojik saatin düzenlenmesine katkı verir.",
    ayt2026: 1
  },
  {
    id: "bio-11-circulation", grade: "11", theme: "Homeostazi", title: "Dolaşım ve kalp",
    exams: ["AYT"], summary: "Kalbin odacıklarını, kapakçıklarını, damarları ve kanın dolaşım yönünü anlamlandır.",
    lesson: [
      "İnsanlarda dolaşım sistemi kalp, kan ve damarlardan oluşur. Kalp dört odacıklıdır: sağ ve sol kulakçıklar kanı alır, sağ ve sol karıncıklar kanı pompalar. Sağ kalp oksijence fakir kanı akciğere, sol kalp oksijence zengin kanı vücuda gönderir.",
      "Kapakçıklar kanın tek yönde ilerlemesini sağlar. Triküspit kapak sağ kulakçık ile sağ karıncık, mitral kapak sol kulakçık ile sol karıncık arasındadır. Aort ve akciğer atardamarı çıkışlarında yarım ay kapakçıkları bulunur.",
      "Atardamarlar kanı kalpten uzaklaştırır; toplardamarlar kalbe getirir. Kılcal damarlar ince duvarları sayesinde madde alışverişinin gerçekleştiği yerdir. Damarın adı oksijen miktarına göre değil, kanın kalbe göre hareket yönüne göre belirlenir."
    ],
    example: "Akciğer atardamarı oksijence fakir kan taşır ama yine de atardamardır; çünkü kanı kalpten akciğere götürür.",
    keyPoint: "Atardamar kalpten uzaklaşan, toplardamar kalbe dönen damardır; oksijen miktarı tanım ölçütü değildir.",
    ayt2026: 1
  },
  {
    id: "bio-11-excretion", grade: "11", theme: "Homeostazi", title: "Boşaltım sistemi ve nefron",
    exams: ["AYT"], summary: "Böbreğin kanı süzmesini, nefron bölümlerini ve idrarın oluşum basamaklarını öğren.",
    lesson: [
      "Böbrekler kanın su, iyon ve metabolik atık içeriğini düzenler. Böbreğin işlevsel birimi nefrondur. Nefron; glomerulus, Bowman kapsülü, proksimal tüp, Henle kulpu, distal tüp ve toplama kanalı gibi yapılardan oluşur.",
      "Süzülme glomerulustan Bowman kapsülüne doğru gerçekleşir. Geri emilim, yararlı maddelerin ve suyun tüp sıvısından kana alınmasıdır. Salgılama ise bazı maddelerin kandan tüp sıvısına aktarılmasıdır. Bu süreçlerin dengesi idrarın hacmini ve bileşimini belirler.",
      "ADH suyun geri emilimini artırarak idrarı daha yoğun hâle getirebilir. Aldosteron sodyum geri emilimini ve potasyum atılımını etkiler. Böbrekler boşaltımın yanında kan basıncı, pH ve sıvı-elektrolit dengesine de katkı verir."
    ],
    example: "Vücut susuz kaldığında ADH salgısı artar; böbrek kanallarından daha fazla su geri emilir ve idrar hacmi azalır.",
    keyPoint: "Nefronda süzülme glomerulusta başlar; geri emilim ve salgılama tüp bölümlerinde gerçekleşir.",
    ayt2026: 1
  },
  {
    id: "bio-11-immunity", grade: "11", theme: "Tepki ve Homeostazi", title: "Bağışıklık sistemi ve savunma",
    exams: ["AYT"], summary: "Doğuştan gelen ve kazanılmış bağışıklığı; antijen, antikor ve bağışıklık belleğini ayırt et.",
    lesson: [
      "Doğuştan gelen bağışıklık hızlı ve genel savunma sağlar. Deri, mukus, mide asidi, fagositik hücreler ve iltihap tepkisi bu savunmanın parçalarıdır. Edinilmiş bağışıklık belirli antijenlere karşı özgül yanıt geliştirir.",
      "B lenfositleri antikor üretebilen plazma hücrelerine dönüşebilir. T lenfositleri hücresel bağışıklıkta görev alır. Bellek hücreleri aynı antijenle yeniden karşılaşıldığında daha hızlı ve güçlü yanıt oluşmasına katkı sağlar.",
      "Aşılar bağışıklık sistemine antijeni veya antijen bilgisini güvenli biçimde tanıtarak bağışıklık belleği oluşturmayı amaçlar. Alerji, bağışıklık sisteminin normalde zararsız olabilen maddelere aşırı yanıt vermesidir."
    ],
    example: "Bir kişi aynı mikroorganizmayla ikinci kez karşılaştığında bellek hücreleri sayesinde antikor yanıtı daha hızlı gelişebilir.",
    keyPoint: "Aşı koruyucu bağışıklık belleği oluşturmayı hedefler; antibiyotikler virüslere karşı etkili değildir."
  },
  {
    id: "bio-12-reproduction", grade: "12", theme: "Üreme ve gelişme", title: "Üreme, mayoz ve gamet oluşumu",
    exams: ["AYT"], summary: "Mitoz ve mayozu karşılaştır; oogenez ve spermatogenezin temel aşamalarını kavra.",
    lesson: [
      "Üreme, türün devamını sağlar. Eşeysiz üremede tek ata canlıdan genellikle genetik olarak benzer yavrular oluşur. Eşeyli üremede mayozla oluşan gametler döllenme sırasında birleşir ve genetik çeşitlilik artar.",
      "Mayozda DNA bir kez eşlenir, çekirdek iki kez bölünür. Profaz I sırasında homolog kromozomlar arasında parça değişimi olabilir; metafaz I dizilişi ve homologların ayrılması da çeşitliliğe katkı verir. Mitozda kromozom sayısı korunur ve genellikle iki yavru hücre oluşur.",
      "Oogenezde birincil oosit mayoz bölünmeler geçirir; sitoplazma eşit paylaşılmadığı için bir büyük yumurta hücresi ve kutup hücreleri oluşur. Spermatogenezde ise birincil spermatositten genellikle dört işlevsel sperm hücresi gelişir."
    ],
    example: "İnsanda birincil oosit mayoz I sonunda ikincil oosit ve birinci kutup hücresini oluşturur. İkincil oosit mayoz II'yi genellikle döllenme gerçekleştiğinde tamamlar.",
    keyPoint: "Oogenezde sitoplazma eşit dağılmaz; spermatogenezde dört işlevsel gamet oluşabilir.",
    ayt2026: 1
  },
  {
    id: "bio-12-genetics", grade: "12", theme: "Gen ve kalıtım", title: "DNA, RNA, replikasyon ve protein sentezi",
    exams: ["TYT", "AYT"], summary: "Genetik bilginin DNA'da saklanmasını, DNA'nın eşlenmesini ve gen ifadesinin proteine dönüşmesini takip et.",
    lesson: [
      "DNA nükleotitlerden oluşur; her nükleotit deoksiriboz, fosfat ve organik baz içerir. DNA'da adenin timinle, guanin sitozinle eşleşir. RNA'da riboz bulunur ve timin yerine urasil yer alır.",
      "DNA replikasyonu yarı korunumlu gerçekleşir: yeni DNA moleküllerinin her birinde eski zincirlerden biri, yeni sentezlenmiş bir zincir bulunur. DNA polimeraz yeni zinciri kalıp zincire tamamlayıcı olacak biçimde sentezler.",
      "Transkripsiyonda DNA'daki gen bilgisi mRNA'ya aktarılır. Translasyonda ribozom mRNA kodonlarını okur; tRNA uygun amino asitleri getirir ve polipeptit zinciri oluşur. Gen ifadesi, DNA bilgisinin işlevsel RNA veya proteine dönüşmesidir."
    ],
    example: "DNA kalıp zincirindeki baz dizisi RNA sentezinde tamamlayıcı eşleşme kurallarına göre mRNA'ya aktarılır. mRNA'daki üçlü kodonlar amino asit dizisini belirler.",
    keyPoint: "DNA'da timin, RNA'da urasil bulunur; DNA replikasyonu ile transkripsiyon aynı olay değildir.",
    ayt2026: 2
  },
  {
    id: "bio-12-inheritance", grade: "12", theme: "Gen ve kalıtım", title: "Mendel kalıtımı, soy ağacı ve genetik problemler",
    exams: ["TYT", "AYT"], summary: "Alel, genotip, fenotip ve baskınlık ilişkisini kullanarak tek ve çok karakterli kalıtım sorularını çöz.",
    lesson: [
      "Gen, belirli bir ürünün oluşumunda rol alan DNA bölgesidir. Aynı karakter üzerinde etkili gen biçimleri alel olarak adlandırılır. Homozigot birey iki aynı alele, heterozigot birey iki farklı alele sahiptir. Genotip genetik yapıyı, fenotip gözlenen özelliği ifade eder.",
      "Mendel'in ayrılma ilkesi, gamet oluşurken bir genin alellerinin birbirinden ayrılmasını açıklar. Bağımsız dağılım ilkesi ise farklı kromozomlarda veya birbirinden yeterince uzakta bulunan genlerin gametlere bağımsız dağılabilmesiyle ilgilidir.",
      "Soy ağacında hastalığın kuşaklar ve cinsiyetler boyunca görülme biçimi kalıtım modeline dair ipucu verir. Otozomal çekinik özellik, sağlıklı taşıyıcı anne ve babadan hasta çocuk oluşmasına izin verir. X'e bağlı kalıtımda erkeklerin tek X kromozomu nedeniyle çekinik aleli göstermesi daha olasıdır."
    ],
    example: "Aa × Aa çaprazlamasında, tam baskınlık varsayılırsa genotip oranı 1 AA : 2 Aa : 1 aa; fenotip oranı 3 baskın : 1 çekinik olur.",
    keyPoint: "Bir soy ağacında tek bir sembole bakarak kalıtım biçimi kesinleştirilmez; tüm kuşaklar ve olası genotipler birlikte incelenir.",
    tyt2026: 1
  },
  {
    id: "bio-12-plant", grade: "12", theme: "Bitki biyolojisi", title: "Bitkilerde taşıma, terleme ve su dengesi",
    exams: ["AYT"], summary: "Ksilem ve floemin görevlerini, terleme ve gutasyonun farkını ve bitkide su taşınmasını öğren.",
    lesson: [
      "Ksilem su ve mineralleri çoğunlukla kökten gövde ve yapraklara taşır. Olgun ksilem iletim elemanları genellikle ölüdür ve ligninleşmiş hücre duvarları taşıma boruları oluşturur. Terleme, yapraklardan su buharı kaybıdır ve ksilemde yukarı yönlü su hareketine katkı sağlar.",
      "Floem fotosentez ürünleri gibi organik maddeleri kaynak dokulardan tüketici veya depo dokulara taşır. Floem iletimi canlı kalburlu boru elemanları ve arkadaş hücreleriyle ilişkilidir; taşınma yalnızca kökten yaprağa tek yönlü olmak zorunda değildir.",
      "Stomalar gaz alışverişi ve su kaybının düzenlenmesinde görev alır. Hidatotlar bazı bitkilerde yaprak kenarı veya uçlarında sıvı suyun dışarı verilmesini sağlayabilir; bu olay gutasyon olarak adlandırılır. Gutasyon, terleme gibi su buharı kaybı değildir."
    ],
    example: "Sabah erken saatlerde yaprak kenarında damla görülmesi gutasyon olabilir. Öğle saatlerinde sıcak ve kuru havada su buharı kaybının artması ise terlemedir.",
    keyPoint: "Ksilem su-mineral, floem organik madde taşır. Hidatotlardan sıvı su çıkışı gutasyondur.",
    ayt2026: 2
  },
  {
    id: "bio-12-evolution", grade: "12", theme: "Canlılar ve çevre", title: "Adaptasyon, doğal seçilim ve evrimsel değişim",
    exams: ["AYT"], summary: "Popülasyonlarda kalıtsal çeşitliliğin ve çevresel seçilim baskılarının nesiller boyunca nasıl değişim oluşturduğunu kavra.",
    lesson: [
      "Popülasyonlarda mutasyon ve eşeyli üreme gibi süreçlerle kalıtsal çeşitlilik oluşur. Doğal seçilim, belirli çevre koşullarında üreme başarısını artıran kalıtsal özelliklerin nesiller boyunca daha yaygın hâle gelmesine yol açabilir.",
      "Adaptasyon, popülasyonun uzun zaman ölçeğinde çevre koşullarına uyumunu artıran kalıtsal özelliklerdir. Tek bir birey yaşamı içinde ihtiyacına göre kalıtsal yapısını değiştirmez; doğal seçilim popülasyonun genetik bileşimini kuşaklar boyunca etkiler.",
      "Genetik sürüklenme, özellikle küçük popülasyonlarda alel sıklıklarının rastlantısal değişmesidir. Gen akışı popülasyonlar arasında alel taşınmasına yol açar. Bu süreçler doğal seçilimle birlikte popülasyonların genetik yapısını etkiler."
    ],
    example: "Bir böcek popülasyonunda böcek ilacına dayanıklılık sağlayan aleli taşıyan bireyler hayatta kalıp daha çok üreyebilir. Birkaç nesil sonra direnç alelinin sıklığı artabilir.",
    keyPoint: "Bireyler evrimleşmez; popülasyonların kalıtsal özelliklerinin sıklığı nesiller boyunca değişir."
  }
];

export const biologyExamTrend2026 = {
  tyt: {
    totalScienceQuestions: 20,
    biologyQuestions: 6,
    range: "2026-TYT Fen Bilimleri, 15–20. sorular",
    topics: [
      "Hücre zarından madde taşınması",
      "Amino asitler ve proteinlerin yapısı",
      "Ökaryot hücre ve organeller",
      "Hücre bölünmesi ve DNA miktarı",
      "Soy ağacı ve kalıtım",
      "Ekosistemde biyolojik birikim"
    ]
  },
  ayt: {
    totalScienceQuestions: 40,
    biologyQuestions: 13,
    range: "2026-AYT Fen Bilimleri, 28–40. sorular",
    topics: [
      "Kas kasılması ve sarkomer",
      "Oogenez ve mayoz",
      "Böbrek, nefron ve idrar oluşumu",
      "Melatonin ve endokrin sistem",
      "Kalbin yapısı ve dolaşım",
      "Popülasyon büyüklüğü",
      "Komünite ve türler arası etkileşim",
      "DNA ve RNA'nın ortak özellikleri",
      "DNA replikasyonu",
      "Kloroplast ve fotosentez",
      "Oksijenli solunum",
      "Hidatot ve gutasyon",
      "Ksilem ve floem"
    ]
  }
} as const;

export const biologyOfficialSources = [
  { label: "MEB 2026 Biyoloji Öğretim Programı", url: "https://mufredat.meb.gov.tr/ProgramDetay.aspx?PID=2250" },
  { label: "Türkiye Yüzyılı Maarif Modeli – Biyoloji", url: "https://tymm.meb.gov.tr/ogretim-programlari/ders/biyoloji-dersi" },
  { label: "2026–2027 sınıf düzeyi uygulama takvimi", url: "https://ogm.meb.gov.tr/www/2026-2027-egitim-ogretim-yili-turkiye-yuzyili-maarif-modeli-taslak-cerceve-planlar-yayimlandi/icerik/2633/tr" },
  { label: "ÖSYM 2026 YKS soru kitapçıkları", url: "https://www.osym.gov.tr/2026yks-tyt-ayt-ve-ydt-temel-soru-kitapciklari-ve-cevap-anahtarlari" },
  { label: "ÖSYM 2025 YKS soru kitapçıkları", url: "https://www.osym.gov.tr/2025yks-tyt-ayt-ve-ydt-temel-soru-kitapciklari-ve-cevap-anahtarlari" },
  { label: "ÖSYM 2024 YKS soru kitapçıkları", url: "https://www.osym.gov.tr/2024yks-tyt-ayt-ve-ydt-temel-soru-kitapciklari-ve-cevap-anahtarlari" }
] as const;
