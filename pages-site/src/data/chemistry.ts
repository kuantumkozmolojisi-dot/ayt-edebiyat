// Netrota Kimya · 2026–2027 okul programı ayrımı: 9–11 TYMM, 12 önceki program.
export type ChemistryTopic={id:string;grade:string;theme:string;title:string;exams:Array<"TYT"|"AYT">;summary:string;content:string;example:string;keyPoint:string;sourceUrl:string;priority:string};
export const chemistryTopics:ChemistryTopic[]=[
  {
    "id": "chem-9-life",
    "grade": "9",
    "theme": "1. Tema · Etkileşim",
    "title": "Kimya bilimi, günlük yaşam ve güvenli çalışma",
    "exams": [
      "TYT"
    ],
    "summary": "Kimyanın günlük yaşam, sağlık, teknoloji, çevre ve üretimle ilişkisini; laboratuvar güvenliğini ve kimya disiplinlerini açıklar.",
    "content": "## Kimya biliminin kapsamı\n- Kimya; maddenin bileşimini, yapısını, özelliklerini, dönüşümlerini ve bu dönüşümlerdeki enerji değişimlerini inceler. Mutfakta pişirme, metallerin paslanması, ilaçların geliştirilmesi, su arıtımı ve pil teknolojileri kimyanın günlük yaşamdaki uygulamalarına örnektir.\n- Analitik kimya maddelerin bileşimini belirler; organik kimya karbon bileşiklerini; anorganik kimya çoğu karbon dışı bileşik ve minerali; biyokimya canlı sistemlerdeki kimyasal süreçleri; fizikokimya enerji, hız ve denge ilişkilerini inceler. Polimer ve endüstriyel kimya da üretim ve malzeme teknolojilerinde önemlidir.\n- Kimyager maddenin yapısını ve tepkimelerini araştırır; kimya mühendisi kimyasal süreçlerin endüstriyel ölçekte tasarım ve işletilmesine odaklanır. Eczacılık, çevre, gıda, tekstil, enerji ve malzeme alanları kimya bilgisi gerektirir.\n\n## Laboratuvar güvenliği\n- Kimyasal maddeler etiketleri ve güvenlik bilgi formları okunmadan kullanılmamalıdır. Koruyucu gözlük, önlük ve uygun eldiven kullanılmalı; laboratuvarda yiyecek-içecek tüketilmemeli ve maddeler doğrudan koklanmamalıdır.\n- Asit seyreltilirken suyun üzerine asit yavaşça eklenir; işlem sırasında ısı açığa çıkabileceği için sıçrama riski dikkate alınır. Temizlik ürünleri gelişigüzel karıştırılmamalıdır; özellikle çamaşır suyu asitli ürünlerle veya amonyak içeren temizleyicilerle birleştirilmemelidir.\n- Tehlike piktogramları yanıcılık, aşındırıcılık, akut toksisite, oksitleyicilik ve çevresel tehlike gibi riskleri bildirir. Atıklar lavaboya dökülmek yerine uygun atık sınıfına göre toplanmalıdır.\n\n## Bilimsel bilgi ve simyadan kimyaya\n- Simya; deneysel uygulamalar, metal işleme, boya, cam ve ilaç hazırlama gibi alanlarda bilgi birikimi oluşturmuş, ancak modern kimyanın ölçülebilir ve sınanabilir bilimsel yöntemiyle aynı değildir.\n- Boyle, Lavoisier ve diğer araştırmacıların ölçüm, deney ve nicel açıklamaları kimyanın bilim olarak gelişmesini hızlandırmıştır. Bilimsel modeller yeni kanıtlarla değişebilir; model bir doğa olayının açıklayıcı temsilidir.",
    "example": "Bir öğrenci banyo temizleyicilerinin etiketlerini karşılaştırırken ürünlerin pH, aşındırıcılık ve kullanım uyarılarını inceler. Kimya bilgisini günlük yaşamda güvenli karar vermek için kullanır.",
    "keyPoint": "Kimyasal ürünler aynı amaçla kullanılsa bile içerikleri ve tehlikeleri farklı olabilir. Etiketi okumak ve maddeleri karıştırmamak temel güvenlik kuralıdır.",
    "sourceUrl": "https://tymm.meb.gov.tr/kimya-dersi/unite/92",
    "priority": "temel"
  },
  {
    "id": "chem-9-atom",
    "grade": "9",
    "theme": "1. Tema · Etkileşim",
    "title": "Atomun yapısı, atom modelleri ve periyodik tablo",
    "exams": [
      "TYT",
      "AYT"
    ],
    "summary": "Atom modellerinin tarihsel gelişimini, atom altı parçacıkları, elektron dizilimini ve periyodik özelliklerin değişimini açıklar.",
    "content": "## Atom modelleri ve atom altı parçacıklar\n- Dalton atomu bölünemez küre olarak modellemiş; Thomson pozitif yük içinde dağılmış elektronları önermiştir. Rutherford saçılma deneyleriyle küçük, yoğun ve pozitif yüklü çekirdeği ortaya koymuştur. Bohr, hidrojen atomunun enerji düzeylerini açıklamış; modern atom teorisi elektronu belirli bir yörüngede değil, bulunma olasılığının yüksek olduğu orbital bölgelerinde ele almıştır.\n- Proton pozitif, elektron negatif yüklüdür; nötron yüksüzdür. Atom numarası proton sayısına, kütle numarası proton ve nötron sayılarının toplamına eşittir. Nötr atomda proton ve elektron sayısı eşittir.\n- İzotoplar proton sayısı aynı, nötron sayısı farklı atomlardır. İyon oluşurken elektron sayısı değişir; proton sayısı değişmez. Katyon elektron vererek pozitif, anyon elektron alarak negatif yük kazanır.\n\n## Elektron dizilimi ve periyodik tablo\n- Elektronlar orbitallere artan enerji sırasına göre yerleşir. Aufbau ilkesi, Pauli dışlama ilkesi ve Hund kuralı elektron dizilimini düzenler. Bir orbital en fazla zıt spinli iki elektron bulundurabilir.\n- En dış enerji düzeyindeki elektronlar elementin kimyasal özelliklerini belirlemede önemlidir. Periyot numarası temel enerji düzeyiyle; ana grup elementlerinde grup numarası değerlik elektronlarıyla ilişkilidir.\n- Aynı periyotta soldan sağa etkin çekirdek çekimi genellikle artar ve atom yarıçapı küçülür. Aynı grupta aşağı indikçe katman sayısı arttığından atom yarıçapı genellikle büyür. İyonlaşma enerjisi ve elektronegatiflik genel olarak sağa ve yukarı doğru artma eğilimindedir; istisnalar elektron dizilimindeki kararlılıkla açıklanır.",
    "example": "Elektron sayısı 17 olan nötr atom klor atomudur. Bir elektron aldığında Cl⁻ iyonuna dönüşür; proton sayısı değişmeden elektron sayısı 18 olur.",
    "keyPoint": "Atom numarası proton sayısını belirler. İyonlaşmada proton değil elektron sayısı değişir; periyodik eğilimler genel kuraldır ve bazı istisnalar içerir.",
    "sourceUrl": "https://tymm.meb.gov.tr/kimya-dersi/unite/92",
    "priority": "yüksek"
  },
  {
    "id": "chem-9-bonds",
    "grade": "9",
    "theme": "2. Tema · Çeşitlilik",
    "title": "Kimyasal türler arası etkileşimler ve molekül yapısı",
    "exams": [
      "TYT",
      "AYT"
    ],
    "summary": "İyonik, kovalent ve metalik bağları; Lewis gösterimini, molekül polaritesini ve moleküller arası etkileşimleri karşılaştırır.",
    "content": "## Kimyasal bağların oluşumu\n- Kimyasal bağlar atom veya iyonları bir arada tutan etkileşimlerdir. İyonik bağ, elektron alışverişiyle oluşan zıt yüklü iyonlar arasındaki elektrostatik çekimdir. NaCl kristalinde tek tek moleküller değil, düzenli iyon örgüsü bulunur.\n- Kovalent bağ, atomların elektron çiftlerini ortaklaşa kullanmasıyla oluşur. Elektronların eşit paylaşılmadığı bağlar polar kovalent olabilir. Metalik bağda metal atomlarının değerlik elektronları kristal boyunca ortaklaşa hareket edebilen bir elektron denizi modeliyle açıklanır.\n- Lewis nokta yapısı, değerlik elektronlarının sembol çevresinde gösterilmesidir. Oktet kuralı birçok ana grup atomunun bağlanma eğilimini açıklar; hidrojen duet düzenine ulaşır. Lewis yapısı çizilirken bağ yapan ve ortaklanmamış elektron çiftleri dikkate alınır.\n\n## Molekül geometrisi ve polarite\n- Bağların polar olması tek başına molekülün polar olduğunu göstermez. Molekül geometrisi ve bağ dipollerinin vektörel toplamı önemlidir. CO₂ doğrusal ve simetrik olduğundan bağ dipolleri birbirini götürür; H₂O açısal yapısından dolayı polardır.\n- Bileşik adlandırmasında iyon yükleri, atom sayıları ve formül yazımı doğru kullanılmalıdır. İyonik bileşiklerde toplam yük sıfır olacak şekilde formül kurulur.\n\n## Moleküller arası etkileşimler\n- London kuvvetleri tüm atom ve moleküllerde bulunabilir; elektron bulutunun anlık kutuplaşmasından kaynaklanır. Dipol-dipol etkileşimi polar moleküller arasında görülür. Hidrojen bağı, H atomunun F, O veya N atomuna bağlı olduğu moleküller arasında belirgin bir etkileşimdir.\n- Moleküller arası etkileşimler kaynama noktası, viskozite, yüzey gerilimi ve uçuculuk gibi fiziksel özellikleri etkiler. Daha güçlü çekimler çoğu durumda kaynama noktasını yükseltir.",
    "example": "Su molekülleri arasındaki hidrojen bağları, suyun benzer molekül kütlesindeki bazı maddelere kıyasla yüksek kaynama noktasına ve yüksek yüzey gerilimine sahip olmasına katkı sağlar.",
    "keyPoint": "Bağ polaritesi ile molekül polaritesi aynı şey değildir. Molekülün şekli ve bağ dipollerinin toplamı birlikte değerlendirilmelidir.",
    "sourceUrl": "https://tymm.meb.gov.tr/kimya-dersi/unite/121",
    "priority": "yüksek"
  },
  {
    "id": "chem-9-sustain",
    "grade": "9",
    "theme": "3. Tema · Sürdürülebilirlik",
    "title": "Nanoparçacıklar, yeşil kimya ve ekolojik sürdürülebilirlik",
    "exams": [
      "TYT"
    ],
    "summary": "Nanoparçacıkların özelliklerini, yeşil kimyanın atık azaltma ilkelerini ve metal/alaşımların çevresel etkilerini değerlendirir.",
    "content": "## Nanoteknoloji ve nanoparçacıklar\n- Nanometre, metrenin milyarda biridir. Nanoparçacıkların küçük boyutları nedeniyle yüzey alanı/hacim oranı büyüyebilir; bu durum optik, elektriksel, katalitik ve mekanik özellikleri etkileyebilir.\n- Bir malzemenin nano ölçekteki davranışı, yalnızca daha küçük olmasından değil; yüzey atomlarının oranı, şekli, bileşimi ve çevresiyle etkileşiminden kaynaklanabilir. Nano malzemenin yararlı bir uygulaması olabileceği gibi çevre ve sağlık bakımından ayrıca değerlendirilmesi gereken riskleri de vardır.\n\n## Yeşil kimya\n- Yeşil kimya, tehlikeli madde kullanımını ve atık oluşumunu kaynağında azaltmayı hedefler. Atık önleme, daha güvenli çözücü seçimi, enerji verimliliği, yenilenebilir ham madde kullanımı ve katalizörlerden yararlanma temel yaklaşımlardandır.\n- Atom ekonomisi, tepkimeye giren atomların ne kadarının istenen ürüne geçtiğini değerlendirir. Yüksek atom ekonomisi, daha az yan ürün ve atık oluşmasına katkı sağlayabilir.\n\n## Çevresel etkiler\n- Metaller, alaşımlar ve metal nanoparçacıklar üretim ve kullanım sonunda suya, toprağa veya canlılara ulaşabilir. Etki; maddenin kimyasal biçimine, derişimine, çözünürlüğüne ve maruziyet yoluna bağlıdır.\n- Sürdürülebilir üretimde ürünün yalnızca işlevi değil, üretimden atığa kadar bütün yaşam döngüsü incelenmelidir. Atıkların ayrıştırılması, geri kazanım ve gerçek zamanlı çevresel analiz kirliliği azaltmaya yardımcı olur.",
    "example": "Bir tekstil işletmesi, aynı ürünü daha düşük sıcaklıkta ve daha az zararlı çözücüyle üretebilen bir yönteme geçerse enerji ihtiyacını ve tehlikeli atık miktarını azaltabilir.",
    "keyPoint": "Yeşil kimyanın önceliği atık oluştuktan sonra temizlemek değil, atık ve tehlikeyi tasarım aşamasında azaltmaktır.",
    "sourceUrl": "https://tymm.meb.gov.tr/kimya-dersi/unite/137",
    "priority": "orta"
  },
  {
    "id": "chem-10-reactions",
    "grade": "10",
    "theme": "1. Tema · Etkileşim",
    "title": "Kimyasal değişimler, tepkime türleri ve denkleştirme",
    "exams": [
      "TYT",
      "AYT"
    ],
    "summary": "Kimyasal tepkime kanıtlarını, taneciklerin yeniden düzenlenmesini, tepkime türlerini ve kütlenin korunumu ilkesine göre denklem denkleştirmeyi açıklar.",
    "content": "## Kimyasal değişimin kanıtları\n- Renk değişimi, gaz çıkışı, çökelek oluşumu, sıcaklık değişimi veya ışık açığa çıkması kimyasal tepkimeye işaret edebilir. Tek bir gözlem her zaman kesin kanıt değildir; olayın tamamı ve yeni madde oluşumu değerlendirilmelidir.\n- Kimyasal tepkimede atom türü ve sayısı korunur; atomlar farklı bağlarla yeniden düzenlenir. Kapalı sistemde toplam kütle korunur. Denklem denkleştirilirken formüller değiştirilmez, yalnızca katsayılar düzenlenir.\n\n## Tepkime türleri\n- Sentez tepkimesinde birden fazla madde birleşerek daha basit sayıda ürün oluşturabilir. Analiz tepkimesinde bir bileşik daha basit maddelere ayrılır. Yanma tepkimelerinde madde oksijenle tepkimeye girer ve çoğu zaman enerji açığa çıkar.\n- Asit-baz tepkimelerinde proton aktarımı veya sulu ortamda nötralleşme gerçekleşebilir. Çökelme tepkimelerinde suda çözünmeyen bir katı oluşur. Redoks tepkimelerinde elektron aktarımı ve yükseltgenme basamaklarındaki değişim incelenir.\n\n## Denklem denkleştirme\n- Kimyasal denklemde giren ve ürünlerdeki her elementin atom sayısı eşit olmalıdır. Örneğin 2H₂+O₂→2H₂O denkleminde iki tarafta dört hidrojen ve iki oksijen atomu vardır.\n- Denkleştirme, kütlenin korunumu ilkesinin sembolik gösterimidir. Tepkime denklemi denkleştirilmeden mol oranları üzerinden güvenilir hesaplama yapılamaz.",
    "example": "Demirin oksijenle tepkimeye girerek pas oluşturması kimyasal değişimdir. Görünen renk değişimi tek başına değil, yeni bileşik oluşumuyla birlikte değerlendirilir.",
    "keyPoint": "Denkleştirme sırasında molekül formüllerini değiştirme; atom sayısını eşitlemek için yalnızca katsayı kullan.",
    "sourceUrl": "https://tymm.meb.gov.tr/kimya-dersi/unite/138",
    "priority": "yüksek"
  },
  {
    "id": "chem-10-mol",
    "grade": "10",
    "theme": "1. Tema · Etkileşim",
    "title": "Mol kavramı, stokiyometri ve kimyasal hesaplamalar",
    "exams": [
      "TYT",
      "AYT"
    ],
    "summary": "Mol, Avogadro sayısı, mol kütlesi, tepkime katsayıları, sınırlayıcı bileşen ve yüzde verim arasındaki ilişkileri kurar.",
    "content": "## Mol ve tanecik sayısı\n- Mol, madde miktarının SI birimidir. Bir mol tanecik yaklaşık 6,022×10²³ temel birim içerir. Tanecik atom, molekül, iyon veya formül birimi olabilir; soruda hangi taneciğin sayıldığına dikkat edilmelidir.\n- Mol sayısı n=m/M bağıntısıyla kütleden hesaplanır. Burada m gram cinsinden kütle, M mol kütlesidir. Tanecik sayısı N=n×Nₐ ile bulunur. Gazlar için mol-hacim ilişkisi kullanılırken koşullar açıkça belirtilmelidir.\n\n## Tepkime hesaplamaları\n- Denkleştirilmiş tepkimede katsayılar mol oranlarını verir. Katsayılar kütle oranı değildir; kütleye geçmek için mol kütlesi kullanılır.\n- Sınırlayıcı bileşen, tepkime tamamlandığında ilk tükenen ve oluşabilecek ürün miktarını belirleyen maddedir. Artan bileşen tepkime sonunda bir miktar kalır.\n- Kuramsal verim, stokiyometrik hesaplamayla bulunur. Gerçek verim deneyde elde edilen ürün miktarıdır. Yüzde verim=(gerçek verim/kuramsal verim)×100 bağıntısıyla hesaplanır.",
    "example": "2H₂+O₂→2H₂O denkleminde 4 mol H₂ tamamen tepkimeye girerse 2 mol O₂ gerekir ve 4 mol H₂O oluşur.",
    "keyPoint": "Katsayılar mol oranını verir; kütle oranını bulmak için mol kütlesiyle çarpma gerekir.",
    "sourceUrl": "https://tymm.meb.gov.tr/kimya-dersi/unite/138",
    "priority": "yüksek"
  },
  {
    "id": "chem-10-gases",
    "grade": "10",
    "theme": "1. Tema · Etkileşim",
    "title": "Gazlar, gaz yasaları ve ideal gaz modeli",
    "exams": [
      "TYT",
      "AYT"
    ],
    "summary": "Gazların basınç, hacim, sıcaklık ve madde miktarı değişkenleri arasındaki ilişkileri tanecikli modelle açıklar.",
    "content": "## Gazların temel özellikleri\n- Gaz tanecikleri aralarında büyük boşluklar bulunan, sürekli ve rastgele hareket eden taneciklerdir. Bulundukları kabı doldurur, sıkıştırılabilir ve birbirleriyle karışabilirler.\n- Gaz basıncı, taneciklerin kap yüzeyine çarpmasıyla oluşur. Sıcaklık mutlak sıcaklık ölçeğinde Kelvin cinsinden kullanılmalıdır. 0 °C yaklaşık 273 K'dir.\n\n## Gaz yasaları\n- Boyle yasasında sıcaklık ve mol sayısı sabitken basınç hacimle ters orantılıdır. Charles yasasında basınç ve mol sayısı sabitken hacim mutlak sıcaklıkla doğru orantılıdır.\n- Avogadro yasasına göre aynı sıcaklık ve basınçta gaz hacmi mol sayısıyla doğru orantılıdır. Bu ilişkiler birleştirilerek ideal gaz denklemi PV=nRT elde edilir.\n- Gerçek gazlar özellikle yüksek basınç ve düşük sıcaklıkta ideal modelden sapabilir; çünkü taneciklerin hacmi ve aralarındaki etkileşimler ihmal edilemez.\n\n## Difüzyon ve efüzyon\n- Difüzyon gaz taneciklerinin ortamda yayılıp karışmasıdır. Efüzyon, gazın küçük bir delikten daha düşük basınçlı bölgeye geçmesidir. Graham yasasına göre aynı koşullarda yayılma/efüzyon hızı mol kütlesinin kareköküyle ters orantılıdır.",
    "example": "Bir şırınganın ucu kapalıyken piston içeri itildiğinde gazın hacmi azalır ve sıcaklık sabit tutulursa basıncı artar; bu Boyle yasasıdır.",
    "keyPoint": "Gaz hesaplarında sıcaklığı Kelvin'e çevir. Basınç-hacim ilişkisi ile sıcaklık-hacim ilişkisini karıştırma.",
    "sourceUrl": "https://tymm.meb.gov.tr/kimya-dersi/unite/138",
    "priority": "yüksek"
  },
  {
    "id": "chem-10-solutions",
    "grade": "10",
    "theme": "2. Tema · Çeşitlilik",
    "title": "Çözeltiler, derişim ve çözünürlük",
    "exams": [
      "TYT",
      "AYT"
    ],
    "summary": "Çözünme sürecini, çözücü-çözünen etkileşimlerini, derişimi, çözünürlüğü ve çözünürlüğe etki eden faktörleri inceler.",
    "content": "## Çözelti ve çözünme\n- Çözelti, çözünen taneciklerin çözücü içinde homojen dağıldığı karışımdır. Çözücü genellikle miktarı fazla olan bileşendir; ancak tanımlar yalnızca miktara değil, çözünme ortamının işlevine de bağlıdır.\n- Çözünme sırasında çözünen-çözünen ve çözücü-çözücü etkileşimleri zayıflarken çözünen-çözücü etkileşimleri oluşur. Polar maddeler çoğunlukla polar çözücülerde, apolar maddeler apolar çözücülerde daha iyi çözünür; bu genellemenin istisnaları olabilir.\n\n## Derişim\n- Molarite, bir litre çözeltide bulunan çözünenin mol sayısıdır: M=n/V. Hacim litre cinsinden kullanılmalıdır.\n- Kütlece yüzde, çözünen kütlesinin çözelti kütlesine oranının yüzdeyle ifade edilmesidir. Seyreltmede çözünen mol sayısı değişmez; su eklenmesiyle hacim artar ve derişim azalır.\n\n## Çözünürlük\n- Bir maddenin belirli sıcaklık ve basınçta belirli miktar çözücüde çözünebilen en fazla miktarı çözünürlük olarak tanımlanır. Katıların çoğunda sıcaklık artışı çözünürlüğü artırabilir; gazların sıvılardaki çözünürlüğü genellikle sıcaklık artınca azalır.\n- Gazların sıvıda çözünürlüğü basınç arttıkça çoğu durumda artar. Doymuş çözelti çözünürlük sınırına ulaşmıştır; aşırı doymuş çözelti uygun koşullarda kararsız olabilir.\n- Çözünen tanecik sayısı, çözücüdeki kaynama ve donma noktası gibi koligatif özellikleri etkiler.",
    "example": "Gazlı içecek şişesi açıldığında basınç düşer ve çözünmüş karbondioksit kabarcıklar hâlinde ayrılır. Bu, gaz çözünürlüğünün basınçla ilişkisini gösterir.",
    "keyPoint": "Çözünürlük ile çözünme hızı farklı kavramlardır. Karıştırma hızı artırabilir; ancak denge çözünürlüğünü tek başına değiştirmez.",
    "sourceUrl": "https://tymm.meb.gov.tr/kimya-dersi/unite/159",
    "priority": "yüksek"
  },
  {
    "id": "chem-10-green",
    "grade": "10",
    "theme": "3. Tema · Sürdürülebilirlik",
    "title": "Yeşil kimya, su ayak izi ve çevresel sürdürülebilirlik",
    "exams": [
      "TYT"
    ],
    "summary": "Yeşil kimya ilkelerini, atom ekonomisini, su ve karbon ayak izini, kimyasal üretimin ekosisteme etkilerini değerlendirir.",
    "content": "## Yeşil kimya yaklaşımı\n- Yeşil kimya, kimyasal ürün ve süreçlerin tasarımında tehlikeli maddelerin kullanımını ve oluşumunu azaltmayı hedefler. Atığı kaynağında önlemek, daha güvenli çözücü ve ham madde seçmek, enerji ihtiyacını azaltmak ve katalizör kullanmak temel yaklaşımlardandır.\n- Atom ekonomisi, giren maddelerin atomlarının ne kadarının istenen üründe yer aldığını gösterir. Yan ürün ve atık oluşturan süreçler kaynak kullanımını artırabilir.\n- Su ayak izi bir ürün veya faaliyetin doğrudan ve dolaylı su kullanımını; karbon ayak izi ise sera gazı salımlarıyla ilişkili toplam etkiyi ifade eder.\n\n## Çevresel kimya\n- Fosil yakıtların yanması CO₂, azot oksitler ve kükürt oksitler gibi gazların salımına neden olabilir. Bu gazların çevresel etkileri, atmosferdeki kimyasal dönüşümler ve salım miktarlarıyla ilişkilidir.\n- Atıkların kaynağında azaltılması, geri kazanım, arıtma ve gerçek zamanlı analiz su ve toprak kirliliğinin yönetiminde önemlidir. Kimyasal maddelerin riskleri, yalnızca doğal ya da sentetik olmalarına göre değil, maruziyet ve doz gibi etkenlerle değerlendirilmelidir.",
    "example": "Bir üretici, aynı miktarda ürün elde etmek için daha az çözücü, daha düşük sıcaklık ve daha az yan ürün oluşturan bir süreç seçerse kaynak tüketimini ve atığı azaltabilir.",
    "keyPoint": "Yeşil kimya yalnızca geri dönüşüm değildir; zararlı madde ve atık oluşumunu süreç tasarımında azaltmayı hedefler.",
    "sourceUrl": "https://tymm.meb.gov.tr/kimya-dersi/unite/160",
    "priority": "orta"
  },
  {
    "id": "chem-11-thermo",
    "grade": "11",
    "theme": "1. Tema · Etkileşim",
    "title": "Tepkimelerde enerji, entalpi ve bağ enerjisi",
    "exams": [
      "AYT"
    ],
    "summary": "Fiziksel ve kimyasal olaylardaki enerji değişimini, tepkime entalpisini, bağ enerjilerini ve standart oluşum entalpilerini ilişkilendirir.",
    "content": "## Enerji ve entalpi\n- Kimyasal tepkimelerde bağların kopması enerji gerektirir; yeni bağların oluşması enerji açığa çıkarır. Toplam enerji bilançosu tepkimenin endotermik veya ekzotermik olmasını belirler.\n- Ekzotermik tepkimede sistem çevreye ısı verir ve sabit basınç koşullarında entalpi değişimi negatiftir. Endotermik tepkimede sistem çevreden ısı alır ve ΔH pozitiftir.\n- Entalpi bir hâl fonksiyonudur. Tepkime entalpisi başlangıç ve son durumlara bağlıdır; izlenen yolun ayrıntısından bağımsızdır. Hess yasası, tepkime basamakları toplanarak toplam entalpi değişiminin bulunmasına imkân verir.\n\n## Bağ enerjisi\n- Bağ koparmak enerji alır, bağ oluşturmak enerji verir. Tepkime entalpisi yaklaşık olarak koparılan bağların enerjileri toplamından oluşan bağların enerjileri toplamının çıkarılmasıyla tahmin edilebilir.\n- Standart oluşum entalpileri kullanılarak ΔH°tepkime=ΣnΔH°f(ürünler)−ΣnΔH°f(girenler) bağıntısı uygulanır. Katsayılar mutlaka hesaba katılır.\n- Tepkime entalpisi, tepkime denklemindeki madde miktarıyla orantılıdır. Denklem ters çevrilirse ΔH işareti değişir; bütün katsayılar k ile çarpılırsa ΔH de k ile çarpılır.",
    "example": "Yakıtın yanması çevreye ısı veriyorsa sistem ekzotermiktir ve tepkime entalpisi negatiftir.",
    "keyPoint": "Bağ kopması enerji alır, bağ oluşması enerji verir. ΔH işaretini sistemin çevreyle ısı alışverişine göre belirle.",
    "sourceUrl": "https://tymm.meb.gov.tr/kimya-dersi/unite/161",
    "priority": "yüksek"
  },
  {
    "id": "chem-11-rate",
    "grade": "11",
    "theme": "1. Tema · Etkileşim",
    "title": "Kimyasal tepkime hızı ve katalizörler",
    "exams": [
      "AYT"
    ],
    "summary": "Tepkime hızını, etkin çarpışma teorisini, aktivasyon enerjisini ve hız üzerine etki eden değişkenleri yorumlar.",
    "content": "## Tepkime hızı\n- Tepkime hızı, girenlerin derişiminin zamanla azalması veya ürünlerin derişiminin artması üzerinden tanımlanır. Hız ölçümünde derişim-zaman grafikleri ve uygun tepkime katsayıları kullanılır.\n- Etkin çarpışma teorisine göre taneciklerin tepkime oluşturabilmesi için yeterli enerjiyle ve uygun yönelimde çarpışması gerekir. Aktivasyon enerjisi, tepkime için aşılması gereken enerji engelidir.\n- Derişimin artırılması, gazlarda basıncın yükseltilmesi, sıcaklığın artırılması ve katı yüzey alanının büyütülmesi çoğu durumda etkili çarpışma sıklığını artırır.\n\n## Katalizör ve hız denklemi\n- Katalizör, alternatif ve daha düşük aktivasyon enerjili bir yol sağlayarak tepkime hızını artırır. Tepkime sonunda yeniden oluşur; denge sabitini ve denge konumunu değiştirmez, yalnızca dengeye ulaşma süresini kısaltır.\n- Hız denklemi deneysel verilerden belirlenir. Tepkime katsayıları genel olarak hız denklemindeki üsleri doğrudan vermez; deneysel hız bağıntısı kullanılmalıdır.\n- Sıcaklık artışı taneciklerin kinetik enerjisini ve aktivasyon enerjisini aşan tanecik oranını artırır.",
    "example": "Bir gıda üretim tesisinde enzim kullanımı, aynı ürünün daha düşük sıcaklıkta ve daha hızlı elde edilmesini sağlayabilir; enzim katalizör görevi görür.",
    "keyPoint": "Katalizör denge sabitini değiştirmez. Tepkimenin hem ileri hem geri yönünü hızlandırarak dengeye daha çabuk ulaşılmasını sağlar.",
    "sourceUrl": "https://tymm.meb.gov.tr/kimya-dersi/unite/161",
    "priority": "yüksek"
  },
  {
    "id": "chem-11-equilibrium",
    "grade": "11",
    "theme": "2. Tema · Çeşitlilik",
    "title": "Kimyasal denge, asit-baz dengesi ve çözünürlük",
    "exams": [
      "AYT"
    ],
    "summary": "Tersinir tepkimelerde dinamik dengeyi, denge sabitini, Le Châtelier ilkesini, asit-baz kuramlarını ve çözünürlük dengesini açıklar.",
    "content": "## Kimyasal denge\n- Tersinir tepkimelerde ileri ve geri tepkime hızları eşitlendiğinde dinamik denge oluşur. Denge anında derişimler sabit kalır; ancak tepkimeler mikroskobik düzeyde sürer.\n- Denge sabiti, ürün ve girenlerin denge derişimlerinden tepkime katsayılarına göre kurulur. Saf katılar ve saf sıvılar denge bağıntısına alınmaz.\n- Sıcaklık denge sabitini değiştirebilir. Derişim veya basınç değişimi denge konumunu etkiler; katalizör denge konumunu değiştirmez.\n\n## Asit-baz dengesi\n- Arrhenius'a göre asitler suda H⁺/H₃O⁺, bazlar OH⁻ derişimini artıran maddelerdir. Brønsted-Lowry yaklaşımında asit proton veren, baz proton alan türdür. Bu yaklaşım sulu ortam dışındaki proton aktarımını da açıklayabilir.\n- Kuvvetli asit veya bazlar suda büyük ölçüde iyonlaşır; zayıf olanlar kısmen iyonlaşır. Derişim ve kuvvet aynı kavram değildir.\n- pH=-log[H₃O⁺] bağıntısıyla tanımlanır. 25 °C'de nötr sulu çözeltide pH yaklaşık 7'dir; sıcaklık ve derişim koşulları dikkate alınmalıdır. Titrasyon, derişimi bilinen çözeltiyle bilinmeyen çözeltinin miktarını belirleme yöntemidir.\n\n## Çözünürlük dengesi\n- Az çözünen iyonik katılarda çözünme ve çökelme dengesi oluşabilir. Çözünürlük çarpımı Kçç, dengedeki iyon derişimlerinin uygun üslerle çarpımıdır.\n- Ortak iyon eklenmesi çoğu durumda çözünürlüğü azaltır. Çözelti iyon çarpımı Kçç'yi aşarsa çökelme gerçekleşebilir.",
    "example": "Zayıf bir asit suda tamamen iyonlaşmaz. Bu nedenle aynı derişimdeki kuvvetli aside göre genellikle daha düşük H₃O⁺ derişimi oluşturur.",
    "keyPoint": "Asit/baz kuvveti ile derişimini karıştırma. Denge sorularında sıcaklık değişimi K'yı, derişim değişimi ise denge konumunu etkiler.",
    "sourceUrl": "https://tymm.meb.gov.tr/kimya-dersi/unite/162",
    "priority": "yüksek"
  },
  {
    "id": "chem-11-sustain",
    "grade": "11",
    "theme": "3. Tema · Sürdürülebilirlik",
    "title": "Nanoteknoloji, yeşil hidrojen ve mikroplastikler",
    "exams": [
      "AYT"
    ],
    "summary": "Nanoteknolojik ürünleri, hidrojen enerjisini, mikroplastik ve nanoplastiklerin çevresel etkilerini bilimsel kanıtlarla değerlendirir.",
    "content": "## Nanoteknoloji\n- Nanomalzemelerin boyutları genellikle 1–100 nm ölçeğinde ele alınır. Küçük boyut ve yüksek yüzey alanı; kataliz, optik özellikler, sensörler, kaplamalar ve ilaç taşıma gibi uygulamalarda farklı davranışlar oluşturabilir.\n- Nanomalzeme seçilirken işlev, üretim maliyeti, dayanıklılık, toksisite, çevresel hareketlilik ve kullanım sonu bertaraf koşulları birlikte değerlendirilmelidir.\n\n## Hidrojen enerjisi\n- Hidrojen bir enerji taşıyıcısıdır; doğada serbest hâlde sınırsız bir yakıt kaynağı olarak bulunmaz. Üretilmesi için enerji gerekir. Elektrolizle suyun hidrojen ve oksijene ayrılması mümkündür.\n- Kullanılan elektriğin kaynağı yenilenebilir ise yaşam döngüsü boyunca karbon salımı azaltılabilir; ancak üretim, sıkıştırma, taşıma ve depolama aşamalarının enerji gereksinimi de hesaba katılmalıdır.\n- Hidrojenin yanması veya yakıt hücresinde kullanılması sırasında su oluşabilir; yine de toplam çevresel etki, hidrojenin hangi yöntemle üretildiğine bağlıdır.\n\n## Mikroplastik ve nanoplastik\n- Plastik atıkların fiziksel, kimyasal ve biyolojik etkilerle küçük parçacıklara ayrılması mikroplastik ve nanoplastik oluşumuna katkı verir. Bu parçacıklar su ve toprak sistemlerinde taşınabilir; canlılarla etkileşebilir.\n- Kirliliği azaltmak için atık oluşumunu önlemek, yeniden kullanım, uygun geri dönüşüm, atık su arıtımı ve kaynakta izleme önemlidir.",
    "example": "Elektrolizle hidrojen üretiminde kullanılan elektrik yenilenebilir kaynaklardan sağlanıyorsa, üretim kaynaklı sera gazı salımları fosil kaynaklı elektrik kullanımına göre azaltılabilir.",
    "keyPoint": "Hidrojenin 'temiz' olup olmadığı yalnızca kullanım noktasındaki ürüne bakılarak belirlenmez; üretim ve taşıma zinciri de değerlendirilir.",
    "sourceUrl": "https://tymm.meb.gov.tr/kimya-dersi/unite/163",
    "priority": "orta"
  },
  {
    "id": "chem-12-electro",
    "grade": "12",
    "theme": "Önceki program · Kimya ve Elektrik",
    "title": "Elektrokimya, piller ve elektroliz",
    "exams": [
      "AYT"
    ],
    "summary": "Yükseltgenme-indirgenme tepkimelerini, galvanik hücreleri, pil potansiyelini, elektrolizi ve Faraday ilişkilerini açıklar.",
    "content": "## Redoks tepkimeleri\n- Yükseltgenme elektron verme, indirgenme elektron alma olayıdır. Bir tepkimede elektron veren tür yükseltgenir; elektron alan tür indirgenir. Yükseltgenme basamağı değişimleri elektron aktarımını izlemeye yardım eder.\n- Galvanik hücrelerde istemli redoks tepkimesi kimyasal enerjiyi elektrik enerjisine dönüştürür. Anotta yükseltgenme, katotta indirgenme gerçekleşir; elektronlar dış devrede anottan katoda akar.\n- Tuz köprüsü veya gözenekli ayırıcı, iyonların hareketine izin vererek devrede yük dengesinin korunmasına katkı sağlar.\n\n## Pil potansiyeli ve elektroliz\n- Standart indirgenme potansiyelleri kullanılarak hücrenin standart potansiyeli E°hücre=E°katot−E°anot bağıntısıyla hesaplanır. Pozitif hücre potansiyeli standart koşullarda tepkimenin istemli olduğunu gösterir.\n- Elektrolizde istemsiz redoks tepkimesi dışarıdan elektrik enerjisi verilerek gerçekleştirilir. Elektroliz; metal kaplama, saflaştırma ve bazı kimyasal maddelerin üretiminde kullanılır.\n- Faraday yasaları, elektrottan geçen yük ile oluşan/harcanan madde miktarı arasındaki ilişkiyi kurar. Yük Q=I·t bağıntısıyla bulunur.",
    "example": "Bir galvanik pilde elektronlar dış devrede anottan katoda gider. Elektroliz hücresinde ise tepkimeyi sürdürmek için dışarıdan elektrik enerjisi gerekir.",
    "keyPoint": "Galvanik hücrede anotta yükseltgenme; elektrolizde de anotta yükseltgenme gerçekleşir. Elektrot adı tepkime türüne göre değil, gerçekleşen olaya göre tanımlanır.",
    "sourceUrl": "https://ttkb.meb.gov.tr/dosyalar/duyurular/ekler/tytaytveydtsinav.pdf",
    "priority": "yüksek"
  },
  {
    "id": "chem-12-carbon",
    "grade": "12",
    "theme": "Önceki program · Karbon Kimyası",
    "title": "Karbon kimyasına giriş ve organik bileşikler",
    "exams": [
      "AYT"
    ],
    "summary": "Karbonun bağ yapma özelliklerini, organik bileşiklerin sınıflandırılmasını, formül gösterimlerini ve izomerlik kavramını ele alır.",
    "content": "## Karbonun kimyasal çeşitliliği\n- Karbon atomu dört kovalent bağ oluşturabilir. C-C bağlarıyla uzun zincirler, dallanmış yapılar ve halkalar meydana getirebilir. Tekli, çiftli ve üçlü bağlar organik bileşiklerin geometrisini ve tepkime davranışını etkiler.\n- Organik bileşikler çoğunlukla C ve H içerir; O, N, S, halojen ve başka elementler de yapıya katılabilir. Karbon içeren her bileşik organik kabul edilmez; CO, CO₂, karbonatlar ve bazı basit tuzlar geleneksel sınıflamada anorganik olarak ele alınır.\n\n## Formüller ve izomerlik\n- Molekül formülü atom türü ve sayısını; açık/yarı açık yapı formülü atomların bağlanma düzenini gösterir. Aynı molekül formülüne sahip farklı yapıdaki bileşikler yapı izomeridir.\n- Doymuş hidrokarbonlar alkanlardır ve yalnızca tekli C-C bağları içerir. Alkenlerde en az bir çift bağ, alkinlerde en az bir üçlü bağ bulunur. Aromatik bileşiklerde özel kararlılık gösteren halka sistemleri yer alır.\n- Fonksiyonel grup, organik bileşiğin karakteristik tepkimelerini belirleyen atom veya atom grubudur. Adlandırmada en uzun ana zincir, fonksiyonel grup ve çoklu bağların konumu dikkate alınır.",
    "example": "Etanol ve dimetil eter aynı molekül formülüne (C₂H₆O) sahip olsa da farklı atom bağlanma düzenleri nedeniyle farklı fiziksel ve kimyasal özellikler gösterir.",
    "keyPoint": "Organik bileşiklerde yalnızca molekül formülü değil, atomların bağlanma sırası da önemlidir; aynı formül farklı izomerleri gösterebilir.",
    "sourceUrl": "https://ttkb.meb.gov.tr/dosyalar/duyurular/ekler/tytaytveydtsinav.pdf",
    "priority": "yüksek"
  },
  {
    "id": "chem-12-organic",
    "grade": "12",
    "theme": "Önceki program · Organik Bileşikler",
    "title": "Hidrokarbonlar ve temel fonksiyonel gruplar",
    "exams": [
      "AYT"
    ],
    "summary": "Alkan, alken, alkin ve aromatik bileşikleri; alkoller, eterler, karbonil bileşikleri, karboksilik asitler ve esterleri tanır.",
    "content": "## Hidrokarbonlar\n- Alkanların genel formülü açık zincirde CₙH₂ₙ₊₂, alkenlerin tek çift bağ içeren açık zincirli örneklerinde CₙH₂ₙ, alkinlerin tek üçlü bağ içeren açık zincirli örneklerinde CₙH₂ₙ₋₂ biçimindedir. Halkalı ve çoklu doymamış bileşiklerde formül değişebilir.\n- Alkanlar genellikle yer değiştirme, alken ve alkinler ise katılma tepkimeleri verebilir. Yanma tepkimelerinde yeterli oksijen varsa CO₂ ve H₂O; oksijen yetersizse CO veya is oluşabilir.\n- Benzen aromatik halka yapısına sahiptir. Aromatik kararlılık nedeniyle tepkime davranışı basit alkenlerden farklıdır.\n\n## Oksijenli ve azotlu bileşikler\n- Alkollerde hidroksil (−OH), eterlerde iki karbon grubunu bağlayan −O−, aldehitlerde uçta −CHO, ketonlarda zincir içinde karbonil (C=O) grubu bulunur.\n- Karboksilik asitler −COOH, esterler −COO−, aminler azot içeren fonksiyonel gruplar taşır. Fonksiyonel grup, bileşiğin adlandırılmasını ve karakteristik tepkimelerini belirler.\n- Esterleşmede uygun koşullarda karboksilik asit ile alkol tepkimeye girerek ester ve su oluşturabilir. Tepkime koşulları ve denge dikkate alınmalıdır.",
    "example": "Bir meyve aromasının ester içermesi, esterlerin hoş kokulu birçok doğal ve yapay aroma bileşiğinde kullanılmasına örnektir.",
    "keyPoint": "Organik bileşiklerde fonksiyonel grubu doğru tanımak adlandırma ve tepkime türünü anlamanın temelidir.",
    "sourceUrl": "https://ttkb.meb.gov.tr/dosyalar/duyurular/ekler/tytaytveydtsinav.pdf",
    "priority": "yüksek"
  },
  {
    "id": "chem-12-energy",
    "grade": "12",
    "theme": "Önceki program · Enerji ve Çevre",
    "title": "Yakıtlar, enerji kaynakları ve kimyanın çevresel etkileri",
    "exams": [
      "AYT"
    ],
    "summary": "Yakıtların kimyasal enerjisini, fosil ve yenilenebilir kaynakları, sera gazlarını ve enerji dönüşümünün çevresel boyutunu değerlendirir.",
    "content": "## Yakıtlar ve enerji\n- Yakıtların yanması kimyasal enerjinin çoğunlukla ısı ve ışık enerjisine dönüşmesini sağlar. Kalorifik değer, yakıtın birim kütle veya hacmi başına açığa çıkardığı enerjiyle ilişkilidir.\n- Kömür, petrol ve doğal gaz fosil yakıtlardır; oluşumları jeolojik zaman ölçeğinde gerçekleşir. Yanma sırasında CO₂ ve koşullara bağlı olarak NOₓ, SO₂ ve partikül maddeler açığa çıkabilir.\n- Güneş, rüzgâr, hidroelektrik, jeotermal ve biyokütle yenilenebilir kaynaklardır; her birinin arazi, su, depolama, malzeme ve yaşam döngüsü etkileri ayrı değerlendirilmelidir.\n\n## Çevresel kimya\n- Sera gazları atmosferde ısı enerjisinin tutulmasına katkı verir. CO₂, CH₄ ve N₂O insan kaynaklı iklim değişikliğinde önemli gazlardır.\n- Kükürt ve azot oksitler atmosferde dönüşerek asit yağışına katkı sağlayabilir. Hava ve su kalitesi, kimyasal ölçüm ve analiz yöntemleriyle izlenir.\n- Enerji kaynağı seçilirken üretim, taşıma, kullanım ve atık aşamalarının toplam etkisi değerlendirilmelidir. Enerji verimliliği, kayıp azaltma ve temiz üretim sürdürülebilirliğe katkı sağlar.",
    "example": "Bir elektrikli aracın egzoz borusunda yanma gazı oluşmaması, aracın bütün yaşam döngüsünde hiç emisyon bulunmadığı anlamına gelmez; elektrik üretimi ve batarya üretimi de hesaba katılmalıdır.",
    "keyPoint": "Enerji kaynaklarını yalnızca kullanım noktasındaki emisyonla değil, üretimden bertarafa kadar yaşam döngüsüyle değerlendir.",
    "sourceUrl": "https://ttkb.meb.gov.tr/dosyalar/duyurular/ekler/tytaytveydtsinav.pdf",
    "priority": "orta"
  }
];

export const chemistryOfficialSources = [
  {
    "label": "MEB · Kimya Dersi Öğretim Programı",
    "url": "https://tymm.meb.gov.tr/ogretim-programlari/ders/kimya-dersi"
  },
  {
    "label": "MEB · 9. sınıf Kimya / Etkileşim",
    "url": "https://tymm.meb.gov.tr/kimya-dersi/unite/92"
  },
  {
    "label": "MEB · 9. sınıf Kimya / Çeşitlilik",
    "url": "https://tymm.meb.gov.tr/kimya-dersi/unite/121"
  },
  {
    "label": "MEB · 9. sınıf Kimya / Sürdürülebilirlik",
    "url": "https://tymm.meb.gov.tr/kimya-dersi/unite/137"
  },
  {
    "label": "MEB · 10. sınıf Kimya / Etkileşim",
    "url": "https://tymm.meb.gov.tr/kimya-dersi/unite/138"
  },
  {
    "label": "MEB · 10. sınıf Kimya / Çeşitlilik",
    "url": "https://tymm.meb.gov.tr/kimya-dersi/unite/159"
  },
  {
    "label": "MEB · 10. sınıf Kimya / Sürdürülebilirlik",
    "url": "https://tymm.meb.gov.tr/kimya-dersi/unite/160"
  },
  {
    "label": "MEB · 11. sınıf Kimya / Etkileşim",
    "url": "https://tymm.meb.gov.tr/kimya-dersi/unite/161"
  },
  {
    "label": "MEB · 11. sınıf Kimya / Çeşitlilik",
    "url": "https://tymm.meb.gov.tr/kimya-dersi/unite/162"
  },
  {
    "label": "MEB · 11. sınıf Kimya / Sürdürülebilirlik",
    "url": "https://tymm.meb.gov.tr/kimya-dersi/unite/163"
  },
  {
    "label": "TTKB · 2027 YKS konu ve kazanımları",
    "url": "https://ttkb.meb.gov.tr/www/osym-tarafindan-2027-yilinda-gerceklestirilecek-yuksekogretim-kurumlari-sinavi039na-yks-esas-derslere-ait-konu-ve-kazanimlar-bakanligimizca-belirlendi/icerik/950/tr"
  },
  {
    "label": "MEB · 2026–2027 TYMM uygulama takvimi",
    "url": "https://ogm.meb.gov.tr/www/2026-2027-egitim-ogretim-yili-turkiye-yuzyili-maarif-modeli-taslak-cerceve-planlar-yayimlandi/icerik/2633"
  }
];
