export type PhysicsYksExam = "TYT" | "AYT";
export type PhysicsYksComplement = {
  slug: string;
  exam: PhysicsYksExam;
  title: string;
  priority: "yüksek" | "orta" | "temel";
  summary: string;
  priorityReason: string;
  detail: string;
  exam_note: string;
  objectives: string[];
  sourceUrl: string;
};

/**
 * Güncel TYMM 9–12 sınıf haritasından ayrı tutulmuş YKS tamamlayıcı konu başlıklarıdır.
 * Liste, 2021–2025 MEB Yenimahalle YKS konu dağılım çizelgesi ve 2018–2026 bağımsız
 * AYT dağılım incelemeleriyle geçmiş sınavlarda görülen kapsamı desteklemek içindir.
 * ÖSYM konu bazında gelecek sınav olasılığı yayımlamadığından öncelik etiketleri tahmin değildir.
 */
const COMPLEMENTS: Record<string, Omit<PhysicsYksComplement,"slug">> = {
  "madde-ve-ozellikleri": {
    "exam": "TYT",
    "title": "Madde ve Özellikleri",
    "priority": "yüksek",
    "summary": "Madde; kütle ve hacim gibi ölçülebilir özelliklere sahiptir. Özkütle, dayanıklılık, adezyon ve kohezyon gibi kavramlar maddenin yapısını ve davranışını tanımlar.",
    "priorityReason": "Geçmiş YKS konu dağılımlarında bu konu veya bağlı olduğu ana grup birden çok yılda tekrar etmiştir. Bu, çalışma önceliğidir; ÖSYM'nin resmî çıkma olasılığı veya gelecek sınav garantisi değildir.",
    "detail": "## 1. Kütle, hacim ve özkütle\n- Kütle madde miktarıyla ilişkili temel nicelik, hacim cismin uzayda kapladığı yerdir. Kütle kg, hacim m³ veya uygun alt birimleriyle ölçülür.\n- Özkütle (yoğunluk) ρ=m/V bağıntısıyla tanımlanır. Homojen bir maddenin aynı sıcaklık ve basınç koşullarındaki özkütlesi ayırt edici özelliktir.\n- Aynı maddeden yapılmış cisimlerin kütleleri ve hacimleri değişebilir; oranları olan özkütle aynı koşullarda sabit kalır.\n\n## 2. Özkütle karşılaştırmaları\n- Birbiriyle karışmayan sıvılarda yoğunluğu büyük olan sıvı altta kalır. Bir cismin sıvıdaki batma-yüzme durumu cismin ortalama özkütlesi ile sıvı özkütlesi karşılaştırılarak yorumlanır.\n- Karışım özkütlesi, hacimlerin toplanabildiği ve hacim değişiminin ihmal edildiği sorularda toplam kütle/toplam hacim üzerinden bulunur.\n- Hacim birimlerini dönüştürmeden işlem yapmak sonucu bin kat veya daha fazla hatalı çıkarabilir.\n\n## 3. Dayanıklılık ve geometrik ölçek\n- Dayanıklılık; malzeme türü, cismin boyutları ve biçimiyle ilişkilidir. Benzer biçimli cisimlerde boyut büyüdükçe kesit alanı ve hacim farklı oranlarda artar.\n- Dayanıklılık sorularında yalnızca kütleye bakılmaz; taşıyan kesit ile yük oluşturan hacim veya ağırlık birlikte değerlendirilir.\n\n## 4. Sınavda dikkat edilecek ayrımlar\n- Kütle, ağırlık, hacim ve özkütle farklı kavramlardır. Ağırlık yer çekimi kuvvetidir ve bulunduğu yerde g değişirse değişebilir.\n- Özkütle madde miktarına bağlı değildir; sıcaklık ve basınç gibi koşullar değişirse özellikle gazlarda değişebilir.\n- Karışım ve cisim sorularında homojenlik, boşluk ve sıvı içinde batma oranını mutlaka kontrol et.",
    "exam_note": "Öncelik: Yüksek\nGeçmiş YKS konu dağılımlarında bu konu veya bağlı olduğu ana grup birden çok yılda tekrar etmiştir. Bu, çalışma önceliğidir; ÖSYM'nin resmî çıkma olasılığı veya gelecek sınav garantisi değildir.\n- ρ=m/V; aynı madde ve aynı koşullarda özkütle ayırt edici özelliktir.\n- Kütle ile ağırlığı, hacim ile özkütleyi karıştırma.\n- MEB Yenimahalle 2021–2025 konu çizelgesinde TYT “Madde ve Özellikleri” her yıl yer alır.",
    "objectives": [
      "Kütle, hacim, ağırlık ve özkütleyi ayırt etmek.",
      "Özkütle bağıntısıyla karşılaştırma ve hesaplama yapmak.",
      "Dayanıklılığı cismin boyut ve kesit özellikleriyle ilişkilendirmek."
    ],
    "sourceUrl": "https://yenimahalle.meb.gov.tr/meb_iys_dosyalar/2025_11/19151058_2025ykskitapcikkonuvesorudagilimi.pdf"
  },
  "adezyon-kohezyon-yuzey-gerilimi-kilcallik": {
    "exam": "TYT",
    "title": "Adezyon, Kohezyon, Yüzey Gerilimi ve Kılcallık",
    "priority": "orta",
    "summary": "Sıvıların yüzey davranışı, sıvı molekülleri arasındaki kohezyon ve sıvı ile temas ettiği yüzey arasındaki adezyon etkileşimlerinden doğar. Yüzey gerilimi ve kılcallık bu etkileşimlerle açıklanır.",
    "priorityReason": "Geçmiş YKS dağılımlarında bu başlıktan veya ilişkili kazanımlardan soru örnekleri vardır; ancak tekrar sıklığı en düzenli gruplar kadar yüksek değildir. Yüzde veya garanti anlamına gelmez.",
    "detail": "## 1. Adezyon ve kohezyon\n- Kohezyon aynı tür moleküller arasındaki çekim, adezyon farklı tür maddelerin molekülleri arasındaki çekimdir.\n- Su-cam etkileşiminde adezyon güçlü olduğunda su cam yüzeyini ıslatır ve kenarlarda yükselmiş menisküs oluşturur. Cıva-cam örneğinde kohezyon baskın olduğundan menisküs dışbükey olabilir.\n- Islatma davranışı yalnızca “sıvı ağırdır” gibi bir gerekçeyle açıklanmaz; moleküller arası etkileşimler değerlendirilir.\n\n## 2. Yüzey gerilimi\n- Sıvı yüzeyindeki moleküllerin net etkileşimi, yüzeyin alanını küçültmeye çalışan bir etki oluşturur. Yüzey gerilimi kuvvet/uzunluk veya enerji/alan ile ilişkilidir.\n- Sıcaklık arttığında çoğu sıvının yüzey gerilimi azalır. Deterjan gibi yüzey aktif maddeler suyun yüzey gerilimini düşürerek ıslatmayı kolaylaştırır.\n- İnce bir iğnenin dikkatle su yüzeyinde kalması veya su böceklerinin yüzeyde hareket etmesi yüzey gerilimiyle açıklanabilir.\n\n## 3. Kılcallık\n- İnce boruda sıvının yükselmesi veya alçalması adezyon-kohezyon dengesine, sıvının yüzey gerilimine, yoğunluğuna, boru yarıçapına ve g değerine bağlıdır.\n- Yaklaşık kılcal yükselme yüksekliği h=2γcosθ/(ρgr) bağıntısıyla ilişkilidir. Burada γ yüzey gerilimi, θ temas açısı, r boru yarıçapıdır.\n- Su cam boruda yükselirken cıva cam boruda alçalabilir; temas açısı 90°'den büyükse cosθ negatif olur.\n\n## 4. Sınavda dikkat edilecek ayrımlar\n- Adezyon farklı maddeler arasında, kohezyon aynı madde molekülleri arasında etkilidir.\n- Yüzey gerilimi ile kılcallık aynı olay değildir: kılcallıkta yüzey gerilimi ve temas açısı birlikte rol alır.\n- Boru yarıçapı küçüldükçe kılcal yükselme/alçalmanın büyüklüğü artar; diğer koşullar sabit tutulmalıdır.",
    "exam_note": "Öncelik: Orta\nGeçmiş YKS dağılımlarında bu başlıktan veya ilişkili kazanımlardan soru örnekleri vardır; ancak tekrar sıklığı en düzenli gruplar kadar yüksek değildir. Yüzde veya garanti anlamına gelmez.\n- Adezyon farklı, kohezyon aynı cins moleküller arasındaki çekimdir.\n- Deterjan yüzey gerilimini azaltır; dar boruda kılcallık etkisi belirginleşir.\n- Su-cam ve cıva-cam menisküslerini karşılaştır.",
    "objectives": [
      "Adezyon ve kohezyonu örneklerle ayırt etmek.",
      "Yüzey geriliminin sıcaklık ve yüzey aktif maddelerle değişimini açıklamak.",
      "Kılcallıkta boru yarıçapı ve temas açısının etkisini yorumlamak."
    ],
    "sourceUrl": "https://yenimahalle.meb.gov.tr/meb_iys_dosyalar/2025_11/19151058_2025ykskitapcikkonuvesorudagilimi.pdf"
  },
  "genlesme": {
    "exam": "TYT",
    "title": "Genleşme",
    "priority": "orta",
    "summary": "Sıcaklık değişimi çoğu maddenin boyutlarını değiştirir. Katılarda boyca, yüzeyce ve hacimce genleşme; sıvılarda ve gazlarda hacim değişimi üzerinden incelenir.",
    "priorityReason": "Geçmiş YKS dağılımlarında bu başlıktan veya ilişkili kazanımlardan soru örnekleri vardır; ancak tekrar sıklığı en düzenli gruplar kadar yüksek değildir. Yüzde veya garanti anlamına gelmez.",
    "detail": "## 1. Katılarda genleşme\n- Sıcaklık yükseldiğinde taneciklerin ortalama titreşim genliği artar ve çoğu katının boyutları büyür. Soğumada bunun tersi gerçekleşir.\n- Boyca genleşme ΔL=αL₀ΔT; alan genleşmesi yaklaşık ΔA=βA₀ΔT; hacim genleşmesi ΔV=γV₀ΔT bağıntılarıyla incelenir.\n- İzotropik katılarda yaklaşık β≈2α ve γ≈3α kabul edilebilir. Bu yaklaşık oranlar uygun, küçük sıcaklık değişimli koşullarda kullanılır.\n\n## 2. Sıvı ve gazlarda genleşme\n- Sıvıların belirli şekli olmadığı için genleşme hacim üzerinden değerlendirilir. Sıvı bir kapta ısıtıldığında kap da genleşir; ölçülen seviye değişimi görünen genleşmedir.\n- Gerçek sıvı genleşmesi ile kabın genleşmesi birlikte düşünülür: görünen genleşme, sıvının genleşmesinden kabın hacim artışının çıkarılmasıyla bulunur.\n- Gazlarda sıcaklık, basınç ve hacim birlikte etkilidir. Basınç sabitken ideal gazın hacmi mutlak sıcaklıkla doğru orantılıdır.\n\n## 3. Günlük yaşam uygulamaları\n- Köprülerde genleşme derzleri, raylar arasında boşluk bırakılması ve elektrik tellerinin sıcak havada daha sarkık görünmesi sıcaklık değişiminin boyut etkisini gösterir.\n- Bimetal şeritlerde farklı genleşme katsayılı iki metal birlikte bulunduğu için sıcaklıkla bükülme oluşur; termostatlarda kullanılabilir.\n\n## 4. Sınavda dikkat edilecek ayrımlar\n- ΔT sıcaklık farkıdır; Celsius ve kelvin farkı sayısal olarak aynıdır. Gaz yasalarında sıcaklığın mutlak değeri kelvin kullanılmalıdır.\n- Genleşme katsayısı maddenin türüne bağlıdır; başlangıç boyutu ve sıcaklık farkı büyüdükçe genleşme miktarı artar.\n- Delikli bir metal levha ısıtıldığında delik de levhayla birlikte genleşir; delik küçülmez.",
    "exam_note": "Öncelik: Orta\nGeçmiş YKS dağılımlarında bu başlıktan veya ilişkili kazanımlardan soru örnekleri vardır; ancak tekrar sıklığı en düzenli gruplar kadar yüksek değildir. Yüzde veya garanti anlamına gelmez.\n- ΔL=αL₀ΔT; gaz yasalarında T mutlaka kelvin cinsinden kullanılmalıdır.\n- Sıvıda gerçek ve görünen genleşmeyi ayır.\n- Isıtılan levhadaki delik de genleşir.",
    "objectives": [
      "Katılarda boyca, alan ve hacim genleşmesini hesaplamak.",
      "Sıvılarda gerçek ve görünen genleşmeyi ayırt etmek.",
      "Genleşmenin günlük yaşam uygulamalarını açıklamak."
    ],
    "sourceUrl": "https://yenimahalle.meb.gov.tr/meb_iys_dosyalar/2025_11/19151058_2025ykskitapcikkonuvesorudagilimi.pdf"
  },
  "gaz-basinci": {
    "exam": "TYT",
    "title": "Gaz Basıncı",
    "priority": "orta",
    "summary": "Gaz taneciklerinin kabın duvarlarına çarpması gaz basıncını oluşturur. Gaz basıncı taneciklerin hareketine, sıcaklığa, tanecik miktarına ve kabın hacmine bağlıdır.",
    "priorityReason": "Geçmiş YKS dağılımlarında bu başlıktan veya ilişkili kazanımlardan soru örnekleri vardır; ancak tekrar sıklığı en düzenli gruplar kadar yüksek değildir. Yüzde veya garanti anlamına gelmez.",
    "detail": "## 1. Gaz basıncının mikroskobik açıklaması\n- Gaz tanecikleri düzensiz hareket eder ve kabın duvarlarına çarpar. Birim yüzeye birim zamanda aktarılan momentum, makroskobik basınç olarak gözlenir.\n- Aynı gazın sıcaklığı sabitken hacim küçültülürse çarpışma sıklığı artar ve basınç yükselir.\n- Gaz basıncı her yönde etki eder; sıvı basıncı gibi yalnızca aşağı yönlü düşünülmez.\n\n## 2. Basınç-hacim-sıcaklık ilişkisi\n- Sabit sıcaklıkta belirli miktardaki ideal gaz için Boyle yasası P₁V₁=P₂V₂ biçimindedir.\n- Basınç sabitken hacim mutlak sıcaklıkla doğru orantılıdır: V₁/T₁=V₂/T₂. Hacim sabitken P₁/T₁=P₂/T₂ olur.\n- Birleştirilmiş gaz yasası P₁V₁/T₁=P₂V₂/T₂ biçimindedir; gaz miktarı sabit ve ideal gaz yaklaşımı geçerli olmalıdır.\n\n## 3. Açık hava ve kapalı kap\n- Atmosfer basıncı açık hava basıncıdır; kapalı kaptaki gazın basıncı ise kabın içindeki gazın durumuna bağlıdır.\n- Manometre, kapalı gazın basıncını dış basınca göre ölçebilir. Açık uçlu manometrede sıvı seviye farkı basınç farkını gösterir.\n\n## 4. Sınavda dikkat edilecek ayrımlar\n- Gaz yasalarında sıcaklığı Celsius değil kelvin cinsinden kullan.\n- Sıcaklık artışı basıncı yalnızca hacim ve gaz miktarı sabitse artırır; tüm koşullarda doğrudan “sıcaklık artarsa basınç artar” deneme.\n- Açık hava basıncı ile kapalı kap gaz basıncını, mutlak basınç ile gösterge basıncını karıştırma.",
    "exam_note": "Öncelik: Orta\nGeçmiş YKS dağılımlarında bu başlıktan veya ilişkili kazanımlardan soru örnekleri vardır; ancak tekrar sıklığı en düzenli gruplar kadar yüksek değildir. Yüzde veya garanti anlamına gelmez.\n- Sabit sıcaklıkta PV sabittir; gaz yasalarında T kelvin olmalıdır.\n- Basınç artışını açıklarken hacim ve gaz miktarını da kontrol et.\n- Açık hava basıncı ve kapalı kap gaz basıncını ayır.",
    "objectives": [
      "Gaz basıncını tanecik hareketiyle açıklamak.",
      "Boyle ve birleşik gaz yasalarını uygun koşullarda kullanmak.",
      "Manometre ve atmosfer basıncı kavramlarını yorumlamak."
    ],
    "sourceUrl": "https://yenimahalle.meb.gov.tr/meb_iys_dosyalar/2025_11/19151058_2025ykskitapcikkonuvesorudagilimi.pdf"
  },
  "elektrostatik-yuk-ve-elektriklenme": {
    "exam": "TYT",
    "title": "Elektrostatik Yük ve Elektriklenme",
    "priority": "orta",
    "summary": "Elektrik yükü maddenin temel özelliklerinden biridir. Cisimler sürtünme, dokunma veya etki ile elektriklenebilir; yük korunumu ve Coulomb etkileşimi elektrostatik olayları açıklar.",
    "priorityReason": "Geçmiş YKS dağılımlarında bu başlıktan veya ilişkili kazanımlardan soru örnekleri vardır; ancak tekrar sıklığı en düzenli gruplar kadar yüksek değildir. Yüzde veya garanti anlamına gelmez.",
    "detail": "## 1. Elektrik yükü\n- Proton pozitif, elektron negatif yüklüdür; nötron yüksüzdür. Yalıtılmış sistemde toplam elektrik yükü korunur.\n- Elektrik yükü kesiklidir: q=n·e; burada e temel yük büyüklüğüdür. Nötr cisimde proton ve elektron sayıları eşittir.\n- Elektron alan cisim negatif, elektron veren cisim pozitif yüklenir. Pozitif yüklenme protonların cisimden ayrıldığı anlamına gelmez.\n\n## 2. Elektriklenme yöntemleri\n- Sürtünme ile elektriklenmede uygun iki yalıtkan yüzey arasında elektron alışverişi oluşabilir.\n- Dokunma ile elektriklenmede yüklü cisim, iletken nötr cisme temas eder; yükler paylaşılır ve sistemin toplam yükü korunur.\n- Etki ile elektriklenmede temas olmadan yük ayrışması gerçekleşir. Topraklama ve etki süreci birlikte kullanılırsa cisim net yük kazanabilir.\n\n## 3. Coulomb kuvveti\n- Noktasal iki yük arasındaki kuvvetin büyüklüğü F=k|q₁q₂|/r² ile bulunur. Aynı işaretli yükler birbirini iter, zıt işaretli yükler birbirini çeker.\n- Ortamın elektriksel özellikleri Coulomb sabitini değiştirir. Kuvvet doğrultusu yükleri birleştiren doğru üzerindedir.\n- Birden fazla yük varsa her yükün kuvveti vektörel toplanır.\n\n## 4. Sınavda dikkat edilecek ayrımlar\n- Elektronlar hareket eder; protonlar normal elektriklenme olaylarında çekirdek içinde kalır.\n- Yük korunumu, yüklerin yoktan oluşmadığını veya yok olmadığını; cisimler arasında aktarıldığını ifade eder.\n- Elektriklenme yöntemlerinde iletken-yalıtkan farkı, topraklama ve son yükün işareti birlikte değerlendirilmelidir.",
    "exam_note": "Öncelik: Orta\nGeçmiş YKS dağılımlarında bu başlıktan veya ilişkili kazanımlardan soru örnekleri vardır; ancak tekrar sıklığı en düzenli gruplar kadar yüksek değildir. Yüzde veya garanti anlamına gelmez.\n- Yük korunur; elektriklenmede normal olarak elektron alışverişi gerçekleşir.\n- Aynı yükler iter, zıt yükler çeker; F∝|q₁q₂|/r².\n- Etki ile elektriklenmeyi dokunma ile karıştırma.",
    "objectives": [
      "Yükün korunumu ve kuantalanmasını açıklamak.",
      "Sürtünme, dokunma ve etki ile elektriklenmeyi ayırt etmek.",
      "Coulomb kuvvetini yönüyle birlikte hesaplamak."
    ],
    "sourceUrl": "https://yenimahalle.meb.gov.tr/meb_iys_dosyalar/2025_11/19151058_2025ykskitapcikkonuvesorudagilimi.pdf"
  },
  "ses-dalgalari": {
    "exam": "TYT",
    "title": "Ses Dalgaları",
    "priority": "orta",
    "summary": "Ses, maddesel ortamda yayılan mekanik ve çoğunlukla boyuna bir dalgadır. Frekans sesin inceliğini-kalınlığını, genlik ise ses şiddetiyle ilişkili titreşim büyüklüğünü belirler.",
    "priorityReason": "Geçmiş YKS dağılımlarında bu başlıktan veya ilişkili kazanımlardan soru örnekleri vardır; ancak tekrar sıklığı en düzenli gruplar kadar yüksek değildir. Yüzde veya garanti anlamına gelmez.",
    "detail": "## 1. Sesin oluşumu ve yayılması\n- Ses, titreşen bir kaynağın çevresindeki ortamda basınç değişimleri oluşturmasıyla meydana gelir. Gaz ve sıvılarda boyuna dalga olarak yayılır.\n- Ses boşlukta yayılamaz; yayılmak için maddesel ortama ihtiyaç duyar. Katı, sıvı ve gazlarda yayılma hızı ortamın elastik özelliklerine ve yoğunluğuna bağlıdır.\n- Aynı ortamda ses hızı kaynağın frekansından bağımsızdır; kaynak frekansı değişirse dalga boyu değişir.\n\n## 2. Frekans, genlik ve algı\n- Frekans arttıkça ses daha ince, azaldıkça daha kalın algılanır. Genlik ve taşınan enerji arttıkça ses genellikle daha şiddetli duyulur.\n- İnsan kulağının duyabildiği frekans aralığı yaklaşık 20 Hz–20 kHz olarak verilir; kişiye ve yaşa göre değişebilir.\n- Ses şiddeti birim alandan geçen enerji akış hızıyla ilişkilidir; desibel ölçeği logaritmiktir.\n\n## 3. Yansıma ve rezonans örnekleri\n- Ses dalgaları engellerden yansıyabilir. Yankı, yansıyan sesin kaynak sesinden ayırt edilecek gecikmeyle duyulmasıdır.\n- Ultrason, insan kulağının işitme aralığının üstündeki ses frekanslarını kullanır; tıbbi görüntüleme ve mesafe ölçümünde yansıma zamanından yararlanılır.\n- Rezonans, zorlayıcı frekans sistemin doğal frekansına yaklaştığında genliğin artmasıdır.\n\n## 4. Sınavda dikkat edilecek ayrımlar\n- Sesin hızı ortamın özelliklerine bağlıdır; frekans kaynağa bağlıdır. Ortam değişiminde frekans sabit kalır, hız ve dalga boyu değişebilir.\n- Ses şiddeti ile frekansı farklı fiziksel özelliklerdir; ince ses mutlaka yüksek şiddetli değildir.\n- Ultrason ses dalgasıdır, elektromanyetik ışınım değildir.",
    "exam_note": "Öncelik: Orta\nGeçmiş YKS dağılımlarında bu başlıktan veya ilişkili kazanımlardan soru örnekleri vardır; ancak tekrar sıklığı en düzenli gruplar kadar yüksek değildir. Yüzde veya garanti anlamına gelmez.\n- Ses mekanik ve ortam gerektiren dalgadır.\n- İncelik-kalınlık frekansla, ses şiddeti genlik/enerjiyle ilişkilidir.\n- Ortam değişirse kaynak frekansı sabit kalır.",
    "objectives": [
      "Ses dalgasının mekanik ve boyuna niteliğini açıklamak.",
      "Frekans, genlik ve ses şiddetini ayırt etmek.",
      "Sesin yansıma ve ultrason uygulamalarını yorumlamak."
    ],
    "sourceUrl": "https://yenimahalle.meb.gov.tr/meb_iys_dosyalar/2025_11/19151058_2025ykskitapcikkonuvesorudagilimi.pdf"
  },
  "golge-ve-aydinlanma": {
    "exam": "TYT",
    "title": "Gölge ve Işıkta Aydınlanma",
    "priority": "temel",
    "summary": "Işığın doğrusal yayıldığı yaklaşımı, noktasal ve geniş kaynaklarda gölge oluşumunu açıklar. Aydınlanma, bir yüzeyin birim alanına düşen ışık akısıyla ilişkilidir.",
    "priorityReason": "Bu tamamlayıcı başlık, geçmiş YKS konu listelerinde yer alan kapsamı tamamlamak ve temel kavrayışı güçlendirmek için sunulur. Yüksek soru sıklığı iddiası taşımaz.",
    "detail": "## 1. Işığın doğrusal yayılması\n- Homojen ve saydam bir ortamda ışık doğrusal yayılır. Işık kaynağı, opak cisim ve ekranın konumu gölgenin yerini ve boyutunu belirler.\n- Noktasal kaynakta tam gölge keskin sınırlıdır. Geniş kaynakta tam gölgeye ek olarak yarı gölge bölgeleri oluşabilir.\n- Gölge boyutu, kaynak-cisim ve cisim-ekran uzaklıklarının benzer üçgen ilişkisiyle bulunabilir.\n\n## 2. Tam gölge ve yarı gölge\n- Noktasal kaynakta opak cismin arkasında ışığın ulaşamadığı tam gölge oluşur.\n- Geniş kaynakta kaynağın bir bölümünden ışık alan bölgeler yarı gölge, kaynağın hiçbir bölümünden ışık almayan bölge tam gölgedir.\n- Güneş ve Ay tutulmaları, ışığın doğrusal yayılması ve gölge oluşumunun büyük ölçekli örnekleridir.\n\n## 3. Aydınlanma\n- Aydınlanma, yüzeyin birim alanına düşen ışık akısıdır. Noktasal kaynağın yüzeye dik ışın gönderdiği durumda E=I/r² yaklaşımı kullanılır.\n- Yüzey normali ile ışın arasındaki açı θ ise E=Icosθ/r² bağıntısı uygulanabilir. Kaynağa uzaklık iki katına çıkarsa aydınlanma dörtte bire iner.\n- Kaynak ışık şiddeti ile yüzeyde oluşan aydınlanma aynı kavram değildir.\n\n## 4. Sınavda dikkat edilecek ayrımlar\n- Noktasal ve geniş kaynakların gölge sınırları farklıdır; yarı gölge yalnızca geniş kaynak geometrisinde oluşur.\n- Aydınlanma uzaklığın karesiyle ters orantılıdır; açı ve yüzey yönelimi de hesaba katılır.\n- Gölge problemlerinde çizim üzerinde ışınları ve benzer üçgenleri kur.",
    "exam_note": "Öncelik: Temel destek\nBu tamamlayıcı başlık, geçmiş YKS konu listelerinde yer alan kapsamı tamamlamak ve temel kavrayışı güçlendirmek için sunulur. Yüksek soru sıklığı iddiası taşımaz.\n- Noktasal kaynakta tam gölge; geniş kaynakta tam ve yarı gölge görülebilir.\n- E=I/r² yalnızca yüzeye dik ışın için; eğik gelişte kosinüs çarpanı gerekir.\n- Gölge boyutunda benzer üçgenlerden yararlan.",
    "objectives": [
      "Noktasal ve geniş kaynaklarda gölge oluşumunu açıklamak.",
      "Tam gölge ile yarı gölgeyi ayırt etmek.",
      "Aydınlanmanın uzaklık ve geliş açısıyla değişimini hesaplamak."
    ],
    "sourceUrl": "https://yenimahalle.meb.gov.tr/meb_iys_dosyalar/2025_11/19151058_2025ykskitapcikkonuvesorudagilimi.pdf"
  },
  "bagil-hareket": {
    "exam": "AYT",
    "title": "Bağıl Hareket",
    "priority": "orta",
    "summary": "Bağıl hareket, bir cismin hızının seçilen gözlemciye göre tanımlanmasıdır. Aynı hareket farklı referans sistemlerinde farklı hız değerleriyle görülebilir.",
    "priorityReason": "Geçmiş YKS dağılımlarında bu başlıktan veya ilişkili kazanımlardan soru örnekleri vardır; ancak tekrar sıklığı en düzenli gruplar kadar yüksek değildir. Yüzde veya garanti anlamına gelmez.",
    "detail": "## 1. Bağıl konum ve hız\n- A cisminin B'ye göre konumu rAB=rA−rB; hızı vAB=vA−vB biçiminde tanımlanır. Vektör çıkarma, aynı referans sisteminde ifade edilen hızlarla yapılır.\n- Aynı doğrultuda aynı yönde hareket eden iki cisim için bağıl hız büyüklüğü hızların farkı; zıt yönde hareket edenlerde hızların toplamıdır.\n- Bir otobüste oturan yolcu otobüse göre durgun, yere göre otobüsle aynı hızda hareket ediyor olabilir.\n\n## 2. Karşılaşma ve yetişme\n- Karşılaşma sorularında aradaki başlangıç mesafesi, bağıl hız ve süre ilişkilendirilir. Aynı yönde yetişmede bağıl hız genellikle hızlı cismin hızı eksi yavaş cismin hızıdır.\n- Zıt yönde birbirine yaklaşan cisimlerde yaklaşma hızı hız büyüklüklerinin toplamıdır.\n- Nehir-akıntı ve yürüyen bant problemlerinde hız vektörleri yere veya akışkana göre açıkça yazılır.\n\n## 3. İki ve üç boyutta bağıl hareket\n- Hızlar vektörel olduğundan farklı doğrultulardaki hareketlerde x-y bileşenleri ayrı çıkarılır.\n- Akıntıya göre suya dik yönelmek, yere göre hareketin tam dik olduğu anlamına gelmez; akıntı hızı bileşkeye eklenir.\n\n## 4. Sınavda dikkat edilecek ayrımlar\n- Önce “kime göre?” sorusunu yanıtla. Referans sistemi belirtilmeden hız kıyaslaması eksik kalır.\n- Bağıl hız, iki cismin hız büyüklüklerinin her zaman farkı değildir; vektörel çıkarma yapılır.\n- Hızların işaretini seçtiğin eksen yönüne göre tutarlı belirle.",
    "exam_note": "Öncelik: Orta\nGeçmiş YKS dağılımlarında bu başlıktan veya ilişkili kazanımlardan soru örnekleri vardır; ancak tekrar sıklığı en düzenli gruplar kadar yüksek değildir. Yüzde veya garanti anlamına gelmez.\n- vAB=vA−vB vektörel bağıntısını kullan.\n- Aynı yönde yetişme ve zıt yönde yaklaşmada bağıl hızları ayır.\n- Akıntı/yürüyen bant sorularında referans sistemini çiz.",
    "objectives": [
      "Bağıl konum ve hızı vektörel olarak tanımlamak.",
      "Karşılaşma ve yetişme problemlerini çözmek.",
      "Akıntı ve hareketli ortam sorularında referans sistemi seçmek."
    ],
    "sourceUrl": "https://yenimahalle.meb.gov.tr/meb_iys_dosyalar/2025_11/19151058_2025ykskitapcikkonuvesorudagilimi.pdf"
  },
  "kutle-cekim-ve-kepler-yasalari": {
    "exam": "AYT",
    "title": "Kütle Çekim ve Kepler Yasaları",
    "priority": "orta",
    "summary": "Kütle çekim kuvveti, kütleli cisimler arasında karşılıklı etkileşim oluşturur. Gezegenlerin yörünge hareketi Newton'ın kütle çekim yasası ve Kepler yasalarıyla incelenebilir.",
    "priorityReason": "Geçmiş YKS dağılımlarında bu başlıktan veya ilişkili kazanımlardan soru örnekleri vardır; ancak tekrar sıklığı en düzenli gruplar kadar yüksek değildir. Yüzde veya garanti anlamına gelmez.",
    "detail": "## 1. Newton'ın evrensel kütle çekim yasası\n- İki noktasal kütle arasındaki çekim kuvveti F=Gm₁m₂/r² bağıntısıyla verilir. Kuvvet iki kütleyi birleştiren doğrultudadır ve her zaman çekicidir.\n- Küresel simetrik bir gök cisminin dışında, kütle çekim alanı merkezde toplanmış kütle gibi modellenebilir. Yüzeyden r uzaklıkta g=GM/r² olur.\n- Yükseklik arttıkça merkeze uzaklık artar ve kütle çekim ivmesi azalır.\n\n## 2. Dairesel yörünge\n- Dairesel yörüngede kütle çekim kuvveti merkezcil kuvveti sağlar. m v²/r=GMm/r² eşitliğinden yörünge hızı v=√(GM/r) bulunur.\n- Yörünge periyodu T=2π√(r³/GM) bağıntısıyla kütleye ve yörünge yarıçapına bağlıdır.\n- Uyduya irtifa kazandırıldığında yörünge yarıçapı artar; dairesel yörünge hızı azalır, periyot artar.\n\n## 3. Kepler yasaları\n- Birinci yasa: Gezegenler Güneş çevresinde odaklarından birinde Güneş bulunan elips yörüngelerde dolanır.\n- İkinci yasa: Gezegen-Güneş doğrusu eşit zaman aralıklarında eşit alanlar tarar; gezegen Güneş'e yakınken daha hızlıdır.\n- Üçüncü yasa: Aynı merkezi cisim çevresinde dolanan cisimler için T²∝a³; burada a elipsin büyük yarı eksenidir.\n\n## 4. Sınavda dikkat edilecek ayrımlar\n- Kütle sabittir; ağırlık ve g, gök cisminin kütlesi ve merkezden uzaklığa göre değişir.\n- Uydu yörüngede ağırlıksızmış gibi hissedebilir; bunun nedeni yer çekiminin yok olması değil, uydu ve içindekilerin birlikte serbest düşmesidir.\n- Dairesel yörünge bağıntılarında r, cismin yüzeye yüksekliği değil merkeze olan uzaklıktır.",
    "exam_note": "Öncelik: Orta\nGeçmiş YKS dağılımlarında bu başlıktan veya ilişkili kazanımlardan soru örnekleri vardır; ancak tekrar sıklığı en düzenli gruplar kadar yüksek değildir. Yüzde veya garanti anlamına gelmez.\n- F=Gm₁m₂/r²; g=GM/r².\n- Dairesel yörüngede v=√(GM/r), T²∝r³.\n- Kepler 2: eşit zamanlarda eşit alan; Güneş'e yakınken hız daha büyük.",
    "objectives": [
      "Evrensel kütle çekim kuvvetini hesaplamak.",
      "Dairesel yörünge hızı ve periyodunu yorumlamak.",
      "Kepler yasalarını yörünge hareketiyle ilişkilendirmek."
    ],
    "sourceUrl": "https://yenimahalle.meb.gov.tr/meb_iys_dosyalar/2025_11/19151058_2025ykskitapcikkonuvesorudagilimi.pdf"
  },
  "basit-harmonik-hareket": {
    "exam": "AYT",
    "title": "Basit Harmonik Hareket",
    "priority": "yüksek",
    "summary": "Basit harmonik hareket, denge noktasından uzaklıkla doğru orantılı ve dengeye doğru yönelmiş geri çağırıcı kuvvetin oluşturduğu periyodik harekettir. Yay ve basit sarkaç temel örneklerdir.",
    "priorityReason": "Geçmiş YKS konu dağılımlarında bu konu veya bağlı olduğu ana grup birden çok yılda tekrar etmiştir. Bu, çalışma önceliğidir; ÖSYM'nin resmî çıkma olasılığı veya gelecek sınav garantisi değildir.",
    "detail": "## 1. Geri çağırıcı kuvvet ve hareket\n- Basit harmonik harekette F=−kx ve a=−ω²x bağıntıları geçerlidir. Eksi işaret kuvvetin ve ivmenin denge konumuna yöneldiğini gösterir.\n- Konum x=Acos(ωt+φ) veya uygun başlangıç koşuluyla sinüs biçiminde yazılabilir. A genlik, ω açısal frekans, φ başlangıç fazıdır.\n- Denge noktasında hızın büyüklüğü maksimum, geri çağırıcı kuvvet ve ivme sıfırdır. Uç noktalarda hız sıfır, kuvvet ve ivme büyüklüğü maksimumdur.\n\n## 2. Periyot ve frekans\n- Yay-kütle sisteminde ω=√(k/m), T=2π√(m/k) olur. İdeal modelde genlik, periyodu belirlemez.\n- Küçük salınımlar yapan basit sarkaçta T=2π√(L/g) kullanılır. Bu formül küçük açı yaklaşımı için geçerlidir; kütleye bağlı değildir.\n- Frekans f=1/T, açısal frekans ω=2πf biçiminde ilişkilidir.\n\n## 3. Hız, ivme ve enerji\n- En büyük hız vₘₐₓ=ωA, en büyük ivme aₘₐₓ=ω²A'dır. Hızın büyüklüğü denge noktasında, ivmenin büyüklüğü uç noktada maksimum olur.\n- Toplam mekanik enerji E=½kA² sabittir. Denge noktasında enerji kinetik; uç noktada yay potansiyel enerjisi biçimindedir.\n- Sönüm varsa mekanik enerji zamanla çevreye aktarılır ve genlik azalır; dış kuvvet doğal frekansa yakın frekansta uygulanırsa rezonans görülebilir.\n\n## 4. Sınavda dikkat edilecek ayrımlar\n- Her periyodik hareket basit harmonik değildir. Basit harmonikte geri çağırıcı kuvvet yer değiştirmeyle doğru orantılı ve ters yönlüdür.\n- Basit sarkaç formülü küçük açı yaklaşımıyla; yay formülü ideal yay ve sürtünmesiz modelle kullanılır.\n- Denge noktasında hız maksimumken ivme sıfır; uç noktada hız sıfırken ivme maksimumdur.",
    "exam_note": "Öncelik: Yüksek\nGeçmiş YKS konu dağılımlarında bu konu veya bağlı olduğu ana grup birden çok yılda tekrar etmiştir. Bu, çalışma önceliğidir; ÖSYM'nin resmî çıkma olasılığı veya gelecek sınav garantisi değildir.\n- Yay: T=2π√(m/k); basit sarkaç: T=2π√(L/g) (küçük açı).\n- Denge noktasında hız, uçlarda ivme maksimumdur.\n- Bu konu 2021–2025 MEB Yenimahalle dağılım çizelgesinde her yıl yer alır.",
    "objectives": [
      "Geri çağırıcı kuvvet ve ivmenin konuma bağlılığını açıklamak.",
      "Yay ve basit sarkaç periyotlarını hesaplamak.",
      "Hız, ivme ve enerji değişimini grafiklerle yorumlamak."
    ],
    "sourceUrl": "https://ogmmateryal.eba.gov.tr/panel/panel/EKitapUniteOnizle.aspx?Id=361"
  },
  "kutle-merkezi": {
    "exam": "AYT",
    "title": "Kütle Merkezi",
    "priority": "orta",
    "summary": "Kütle merkezi, bir sistemin kütlesinin konum bakımından temsil edilebildiği noktadır. Düzgün yer çekimi alanında ağırlık merkezi ile kütle merkezi çakışır.",
    "priorityReason": "Geçmiş YKS dağılımlarında bu başlıktan veya ilişkili kazanımlardan soru örnekleri vardır; ancak tekrar sıklığı en düzenli gruplar kadar yüksek değildir. Yüzde veya garanti anlamına gelmez.",
    "detail": "## 1. Noktasal kütle sistemleri\n- Tek boyutta kütle merkezi xₘ=(Σmᵢxᵢ)/(Σmᵢ) bağıntısıyla bulunur. Konumlar aynı eksende ve seçilen referansa göre işaretli yazılmalıdır.\n- İki cisimde kütle merkezi ağır olan cisme daha yakındır. Eşit kütlelerde iki cisim arasındaki orta noktadadır.\n- Düzlemde x ve y koordinatları için bağıntı ayrı ayrı uygulanır.\n\n## 2. Sürekli ve düzgün cisimler\n- Homojen ve simetrik cisimlerde kütle merkezi geometrik simetri noktasıyla çakışır.\n- Şekli bileşik cisimlere ayırarak her parçanın kütlesi ve kütle merkezi üzerinden toplam merkez bulunabilir. Boşluklar negatif kütleli parça gibi değerlendirilebilir.\n\n## 3. Hareket ve denge\n- Bir sistemin kütle merkezi hareketi, sisteme etki eden net dış kuvvetle ilişkilidir: M aₘ=Fnet,dış.\n- Düzgün yer çekimi alanında cismin ağırlığı kütle merkezinden uygulanıyor gibi modellenebilir. Büyük boyutlu gök cisimlerinde veya yer çekimi alanı çok değişkense ağırlık merkezi-kütle merkezi ayrımı önem kazanabilir.\n\n## 4. Sınavda dikkat edilecek ayrımlar\n- Kütle merkezi her zaman cismin maddesinin içinde olmak zorunda değildir; halka gibi cisimlerde merkez boşlukta kalabilir.\n- Kütle merkezi ile geometrik merkez yalnızca uygun yoğunluk ve simetri koşullarında aynıdır.\n- Ağırlık merkezi, kütle merkezi ve destek noktası farklı kavramlardır.",
    "exam_note": "Öncelik: Orta\nGeçmiş YKS dağılımlarında bu başlıktan veya ilişkili kazanımlardan soru örnekleri vardır; ancak tekrar sıklığı en düzenli gruplar kadar yüksek değildir. Yüzde veya garanti anlamına gelmez.\n- xₘ=Σmᵢxᵢ/Σmᵢ; iki boyutta x ve y için ayrı hesapla.\n- Kütle merkezi cismin dışında bulunabilir.\n- Bileşik cisimlerde parçaları ve boşlukları işaretli kütlelerle ele al.",
    "objectives": [
      "Noktasal kütle sistemlerinde kütle merkezi koordinatını bulmak.",
      "Simetri ve homojenlikten yararlanmak.",
      "Kütle merkezinin hareketini net dış kuvvetle ilişkilendirmek."
    ],
    "sourceUrl": "https://yenimahalle.meb.gov.tr/meb_iys_dosyalar/2025_11/19151058_2025ykskitapcikkonuvesorudagilimi.pdf"
  },
  "basit-makineler": {
    "exam": "AYT",
    "title": "Basit Makineler",
    "priority": "orta",
    "summary": "Basit makineler kuvvetin yönünü veya büyüklüğünü değiştirebilir; ideal koşullarda işten kazanç sağlamaz. Kaldıraç, makara, eğik düzlem ve çıkrık temel örneklerdir.",
    "priorityReason": "Geçmiş YKS dağılımlarında bu başlıktan veya ilişkili kazanımlardan soru örnekleri vardır; ancak tekrar sıklığı en düzenli gruplar kadar yüksek değildir. Yüzde veya garanti anlamına gelmez.",
    "detail": "## 1. İş ve mekanik avantaj\n- İdeal basit makinede giriş işi çıkış işine eşittir: Fgiriş·xgiriş=Fçıkış·xçıkış. Sürtünme varsa gerçek sistemde yararlı çıkış işi daha küçüktür.\n- Kuvvet kazancı yük kuvvetinin uygulanan kuvvete oranıdır. Kuvvetten kazanç varsa aynı oranda yoldan kayıp bulunur.\n- Makine kuvvetin yönünü değiştirebilir; enerji veya iş yoktan üretmez.\n\n## 2. Kaldıraçlar\n- Denge durumunda destek noktasına göre net tork sıfırdır. Kuvvet kolu ile yük kolunun çarpımları eşitlenir: F·dF=Y·dY.\n- Desteğin, kuvvetin ve yükün konumuna göre kaldıraçlar farklı sınıflara ayrılır. İnsan kolu, makas ve el arabası farklı düzeneklere örnektir.\n\n## 3. Makaralar ve eğik düzlem\n- Sabit makara kuvvetin yönünü değiştirir; ideal koşulda kuvvet kazancı sağlamaz. Hareketli makarada yükü taşıyan ip parçası sayısı kuvvet kazancını belirler.\n- Eğik düzlemde ideal kuvvet F=Y·h/L olur. Yol uzadıkça gereken kuvvet azalır; yapılan iş değişmez.\n- Çıkrık ve dişli sistemlerinde yarıçap, kuvvet ve dönme sayısı arasındaki oran dikkate alınır.\n\n## 4. Sınavda dikkat edilecek ayrımlar\n- Makine kuvvetten kazanç sağlarken yoldan kayıp oluşturur; enerjiden kazanç sağlamaz.\n- İdeal makine ile gerçek makineyi ayır; gerçek makinelerde sürtünme ve verim etkilidir.\n- Makaralarda ip uzunluğu ve yükü taşıyan ip parçası sayısını şekilden doğru belirle.",
    "exam_note": "Öncelik: Orta\nGeçmiş YKS dağılımlarında bu başlıktan veya ilişkili kazanımlardan soru örnekleri vardır; ancak tekrar sıklığı en düzenli gruplar kadar yüksek değildir. Yüzde veya garanti anlamına gelmez.\n- İdeal makinede giriş işi = çıkış işi.\n- Kaldıraçta F·kuvvet kolu = yük·yük kolu.\n- Sabit makara yön değiştirir; tek başına kuvvet kazancı vermez.",
    "objectives": [
      "Basit makinelerde iş ve enerji korunumu ilkesini kullanmak.",
      "Kaldıraçlarda tork dengesi kurmak.",
      "Makara ve eğik düzlemlerde kuvvet kazancını hesaplamak."
    ],
    "sourceUrl": "https://yenimahalle.meb.gov.tr/meb_iys_dosyalar/2025_11/19151058_2025ykskitapcikkonuvesorudagilimi.pdf"
  },
  "elektriksel-potansiyel-ve-potansiyel-enerji": {
    "exam": "AYT",
    "title": "Elektriksel Potansiyel ve Potansiyel Enerji",
    "priority": "orta",
    "summary": "Elektriksel potansiyel, birim pozitif test yükünün elektriksel potansiyel enerjisidir. Yüklerin konumuna göre potansiyel enerji ve elektriksel iş değişir.",
    "priorityReason": "Geçmiş YKS dağılımlarında bu başlıktan veya ilişkili kazanımlardan soru örnekleri vardır; ancak tekrar sıklığı en düzenli gruplar kadar yüksek değildir. Yüzde veya garanti anlamına gelmez.",
    "detail": "## 1. Potansiyel ve potansiyel enerji\n- Elektriksel potansiyel V=U/q olarak tanımlanır; birimi volttur. Potansiyel skaler büyüklüktür, elektrik alan ise vektöreldir.\n- Noktasal Q yükünün r uzaklığında oluşturduğu potansiyel V=kQ/r'dir. İşaret, kaynak yükün işaretini taşır.\n- Bir q yükünün potansiyel enerjisi U=qV olur. İki noktasal yük için U=kq₁q₂/r bağıntısı seçilen sıfır potansiyel referansına göre kullanılır.\n\n## 2. Elektriksel iş ve potansiyel farkı\n- Elektrik alanın yükü A'dan B'ye taşıması sırasında yaptığı iş Walan=q(VA−VB) olur; potansiyel enerji değişimi ΔU=q(VB−VA) ile bulunur.\n- Pozitif yük doğal olarak potansiyelin azaldığı yönde elektrik alan kuvvetiyle hızlanır; negatif yük için kuvvet alanın ters yönündedir.\n- Eş potansiyel yüzeyler boyunca yük taşımada elektriksel iş sıfırdır.\n\n## 3. Elektrik alanla ilişki\n- Düzgün elektrik alanda potansiyel, alan yönünde azalır. Alan büyüklüğü ile potansiyel değişimi arasında E=|ΔV|/d bağıntısı vardır.\n- Noktasal yük sistemlerinde potansiyeller cebirsel, elektrik alanlar vektörel toplanır.\n\n## 4. Sınavda dikkat edilecek ayrımlar\n- Potansiyel ile potansiyel enerji aynı değildir; potansiyel birim yüke, enerji yük miktarına bağlıdır.\n- Negatif yükte U=qV işaretini koru; enerji değişimi yükün işaretinden etkilenir.\n- Potansiyel skaler, elektrik alan vektöreldir.",
    "exam_note": "Öncelik: Orta\nGeçmiş YKS dağılımlarında bu başlıktan veya ilişkili kazanımlardan soru örnekleri vardır; ancak tekrar sıklığı en düzenli gruplar kadar yüksek değildir. Yüzde veya garanti anlamına gelmez.\n- V=U/q; noktasal yükte V=kQ/r.\n- Düzgün alanda E=|ΔV|/d; alan yönünde potansiyel azalır.\n- Potansiyel skaler, elektrik alan vektöreldir.",
    "objectives": [
      "Elektriksel potansiyel ve potansiyel enerjiyi tanımlamak.",
      "Potansiyel farkından elektriksel işi hesaplamak.",
      "Noktasal yük ve düzgün alan potansiyellerini yorumlamak."
    ],
    "sourceUrl": "https://yenimahalle.meb.gov.tr/meb_iys_dosyalar/2025_11/19151058_2025ykskitapcikkonuvesorudagilimi.pdf"
  },
  "duzgun-elektrik-alan-ve-siga": {
    "exam": "AYT",
    "title": "Düzgün Elektrik Alan, Paralel Levhalar ve Sığa",
    "priority": "orta",
    "summary": "Paralel levhalar arasında yaklaşık düzgün elektrik alan oluşur. Sığa, iletkenin yük depolama kapasitesini ifade eder ve geometri ile ortamın dielektrik özelliklerine bağlıdır.",
    "priorityReason": "Geçmiş YKS dağılımlarında bu başlıktan veya ilişkili kazanımlardan soru örnekleri vardır; ancak tekrar sıklığı en düzenli gruplar kadar yüksek değildir. Yüzde veya garanti anlamına gelmez.",
    "detail": "## 1. Paralel levhalar arasında elektrik alan\n- Zıt yüklü ve geniş paralel levhalar arasında, kenar etkileri ihmal edildiğinde yaklaşık düzgün elektrik alan oluşur. Alan yönü pozitif levhadan negatif levhaya doğrudur.\n- Levhalar arasında E=|ΔV|/d; bir q yüküne etki eden kuvvet F=qE olur. Negatif yükte kuvvet alanın ters yönündedir.\n- Düzgün alan içinde yük hareketi, sabit büyüklükte elektriksel kuvvet etkisinde gerçekleşebilir.\n\n## 2. Sığa ve kondansatör\n- Sığa C=Q/V olarak tanımlanır; birimi faraddır. Kondansatör iki iletken arasında yalıtkan (dielektrik) bulunan yük depolama elemanıdır.\n- İdeal paralel levhalı kondansatörde C=εA/d olur. Levha alanı artarsa sığa artar; levhalar arası uzaklık artarsa azalır.\n- Dielektrik madde yerleştirilmesi, koşullara göre sığayı artırır. Kaynağa bağlı ve yalıtılmış kondansatör durumları birbirinden ayrılmalıdır.\n\n## 3. Bağlanma ve enerji\n- Paralel kondansatörlerde eşdeğer sığa toplanır: Ceş=C₁+C₂+… Seri bağlamada 1/Ceş=1/C₁+1/C₂+… olur.\n- Kondansatörde depolanan enerji U=½CV²=½QV=Q²/(2C) biçimlerinde yazılabilir.\n- Kondansatör enerji depolar; ideal durumda doğru akımın sürekli geçmesine izin vermez, dolma sürecinde geçici akım görülür.\n\n## 4. Sınavda dikkat edilecek ayrımlar\n- Sığa yalnızca depolanan Q yüküne bağlı değildir; Q/V oranı ve sistem geometrisiyle belirlenir.\n- Kaynağa bağlı kondansatörde gerilim sabit; yalıtılmış kondansatörde yük sabit kalır. Dielektrik eklenince diğer büyüklükler bu koşula göre değişir.\n- Elektrik alan ile elektriksel kuvveti, sığa ile yük miktarını karıştırma.",
    "exam_note": "Öncelik: Orta\nGeçmiş YKS dağılımlarında bu başlıktan veya ilişkili kazanımlardan soru örnekleri vardır; ancak tekrar sıklığı en düzenli gruplar kadar yüksek değildir. Yüzde veya garanti anlamına gelmez.\n- C=Q/V; paralel levhada C=εA/d.\n- Paralel bağlama sığaları toplar; seri bağlamada tersler toplanır.\n- Yalıtılmış kondansatörde Q, kaynağa bağlı ideal kondansatörde V sabittir.",
    "objectives": [
      "Paralel levha alanı ve potansiyel farkı ilişkisini kullanmak.",
      "Kondansatör sığasını geometri ve dielektrikle ilişkilendirmek.",
      "Seri-paralel sığa ve depolanan enerji hesaplarını yapmak."
    ],
    "sourceUrl": "https://yenimahalle.meb.gov.tr/meb_iys_dosyalar/2025_11/19151058_2025ykskitapcikkonuvesorudagilimi.pdf"
  },
  "alternatif-akim": {
    "exam": "AYT",
    "title": "Alternatif Akım",
    "priority": "yüksek",
    "summary": "Alternatif akımın yönü ve büyüklüğü zamanla periyodik olarak değişir. Sinüzoidal alternatif akım devrelerinde etkin değer, tepe değer, frekans ve transformatör ilişkileri önemlidir.",
    "priorityReason": "Geçmiş YKS konu dağılımlarında bu konu veya bağlı olduğu ana grup birden çok yılda tekrar etmiştir. Bu, çalışma önceliğidir; ÖSYM'nin resmî çıkma olasılığı veya gelecek sınav garantisi değildir.",
    "detail": "## 1. Alternatif akımın özellikleri\n- Alternatif akımda akım ve gerilim zamanla yön ve büyüklük değiştirir. Sinüzoidal kaynak için v=Vmax sin(ωt), i=Imax sin(ωt−φ) biçiminde gösterilebilir.\n- Periyot T bir tam çevrim süresi, frekans f=1/T ve açısal frekans ω=2πf'dir.\n- Dirençten oluşan saf AC devresinde akım ve gerilim aynı fazdadır. Bobin ve kondansatör bulunan devrelerde faz farkı oluşabilir.\n\n## 2. Etkin değer\n- Sinüzoidal gerilim ve akımda etkin değerler Vrms=Vmax/√2 ve Irms=Imax/√2 olur.\n- Etkin değer, aynı dirençte aynı ısı etkisini oluşturan eşdeğer doğru akım değeridir. Bu bağıntı sinüzoidal dalga biçimi için geçerlidir.\n- Ortalama değer, etkin değer ve maksimum değer aynı kavramlar değildir.\n\n## 3. Güç ve transformatör bağlantısı\n- Saf dirençte ortalama güç P=Vrms·Irms olur. Genel AC devrelerinde faz farkı varsa güç faktörü cosφ dikkate alınır.\n- Transformatörler değişen manyetik akı ile AC enerjiyi bir bobinden diğerine aktarır. İdeal durumda gerilim sarım sayısıyla, akım ise ters orantılı değişir.\n- Şebeke elektriğinin yüksek gerilimle taşınması akımın azaltılmasını ve iletim hatlarındaki I²R kayıplarının düşürülmesini sağlar.\n\n## 4. Sınavda dikkat edilecek ayrımlar\n- Etkin değer sinüzoidal dalga için tepe değerinin √2'ye bölünmesidir; her dalga biçiminde aynı oran kullanılmaz.\n- AC akımda yön periyodik değişir; frekans ve periyot ters orantılıdır.\n- İdeal transformatör frekansı değiştirmez; gerilimi artırırken akımı azaltır.",
    "exam_note": "Öncelik: Yüksek\nGeçmiş YKS konu dağılımlarında bu konu veya bağlı olduğu ana grup birden çok yılda tekrar etmiştir. Bu, çalışma önceliğidir; ÖSYM'nin resmî çıkma olasılığı veya gelecek sınav garantisi değildir.\n- f=1/T; ω=2πf.\n- Sinüzoidal AC'de Vrms=Vmax/√2.\n- İdeal transformatörde Vs/Vp=Ns/Np; güç yaklaşık korunur, akım gerilimle ters değişir.",
    "objectives": [
      "Alternatif akımın zamana bağlı değişimini açıklamak.",
      "Sinüzoidal AC'de etkin değer ve frekansı hesaplamak.",
      "AC ile transformatör ilişkisini enerji kayıplarıyla açıklamak."
    ],
    "sourceUrl": "https://yenimahalle.meb.gov.tr/meb_iys_dosyalar/2025_11/19151058_2025ykskitapcikkonuvesorudagilimi.pdf"
  },
  "doppler-olayi": {
    "exam": "AYT",
    "title": "Doppler Olayı",
    "priority": "yüksek",
    "summary": "Doppler olayı, dalga kaynağı ile gözlemci arasındaki bağıl hareket nedeniyle algılanan frekansın değişmesidir. Yaklaşma durumunda gözlenen frekans artar, uzaklaşmada azalır.",
    "priorityReason": "Geçmiş YKS konu dağılımlarında bu konu veya bağlı olduğu ana grup birden çok yılda tekrar etmiştir. Bu, çalışma önceliğidir; ÖSYM'nin resmî çıkma olasılığı veya gelecek sınav garantisi değildir.",
    "detail": "## 1. Ses dalgalarında Doppler\n- Kaynak ve gözlemci arasındaki uzaklık azalıyorsa gözlenen frekans kaynak frekansından yüksek, uzaklık artıyorsa düşüktür.\n- Ses için, ortamda kaynak ve gözlemci hızları dalganın yayılma doğrultusunda ise f'=f·(v±vₒ)/(v∓vₛ) biçiminde yazılabilir. v ortamda ses hızı, vₒ gözlemci, vₛ kaynak hızıdır.\n- İşaretler yaklaşma/uzaklaşma durumuna göre seçilir; gözlemci kaynağa yaklaşırken pay artar, kaynak gözlemciye yaklaşırken payda küçülür.\n\n## 2. Hareketli kaynak ve dalga boyu\n- Kaynak ilerlediği yönde ardışık dalga tepelerini birbirine yaklaştırır; arka yönde dalga boyu büyür.\n- Kaynak hızı artarsa önde sıkışma ve arkada genişleme belirginleşir. Kaynak hızı ortamın dalga hızına yaklaşırsa şok dalgası ve ses patlaması gibi durumlar oluşabilir.\n\n## 3. Işıkta Doppler\n- Işıkta göreli hareket, gözlenen frekans ve dalga boyunu değiştirir. Kaynağın uzaklaşması astronomide kırmızıya kayma, yaklaşması maviye kayma olarak gözlenebilir.\n- Kozmolojik kırmızıya kayma, uzayın genişlemesiyle ilişkilidir; sıradan ses Doppler formülü doğrudan kozmolojik ölçekte uygulanmaz.\n\n## 4. Sınavda dikkat edilecek ayrımlar\n- Yaklaşma frekansı artırır, uzaklaşma azaltır; hız ve yön işaretleri bu kurala göre kontrol edilir.\n- Ses dalgasında kaynak ve gözlemci hızları ortam referansına göre alınır.\n- Doppler olayı sesin yalnızca yüksekliğini değiştiren bir etki değildir; algılanan frekans ve dalga boyu ilişkisini açıklar.",
    "exam_note": "Öncelik: Yüksek\nGeçmiş YKS konu dağılımlarında bu konu veya bağlı olduğu ana grup birden çok yılda tekrar etmiştir. Bu, çalışma önceliğidir; ÖSYM'nin resmî çıkma olasılığı veya gelecek sınav garantisi değildir.\n- Yaklaşmada f' artar, uzaklaşmada azalır.\n- Ses Doppler formülünde kaynak ve gözlemci hızlarının işaretlerini ayrı seç.\n- 2021–2025 MEB dağılım çizelgesindeki dalga mekaniği/kırınım/girişim/Doppler grubu her yıl yer alır.",
    "objectives": [
      "Doppler olayını bağıl hareketle açıklamak.",
      "Ses kaynağı ve gözlemci yaklaşma-uzaklaşma durumlarını ayırt etmek.",
      "Işıkta kırmızıya ve maviye kaymayı yorumlamak."
    ],
    "sourceUrl": "https://yenimahalle.meb.gov.tr/meb_iys_dosyalar/2025_11/19151058_2025ykskitapcikkonuvesorudagilimi.pdf"
  },
  "atom-modelleri-ve-tarihsel-gelisim": {
    "exam": "AYT",
    "title": "Atom Modelleri ve Tarihsel Gelişim",
    "priority": "temel",
    "summary": "Atom modeli, deneysel kanıtlar geliştikçe değişmiştir. Dalton, Thomson, Rutherford ve Bohr modelleri atomun yapısına ilişkin farklı gözlem ve açıklamaları temsil eder; modern model orbitalleri kullanır.",
    "priorityReason": "Bu tamamlayıcı başlık, geçmiş YKS konu listelerinde yer alan kapsamı tamamlamak ve temel kavrayışı güçlendirmek için sunulur. Yüksek soru sıklığı iddiası taşımaz.",
    "detail": "## 1. Dalton ve Thomson\n- Dalton atomu, elementin kimliğini taşıyan bölünemez tanecik olarak modellemiştir. Daha sonra elektronun bulunması atomun daha küçük parçacıklar içerdiğini göstermiştir.\n- Thomson, negatif elektronların pozitif yük dağılımı içine gömülü olduğu “üzümlü kek” benzeri modeli önermiştir. Atomun çekirdekli yapısını açıklayamamıştır.\n\n## 2. Rutherford ve çekirdek\n- Altın levha deneyinde alfa parçacıklarının çoğu sapmadan geçerken az bir bölümü büyük açılarla sapmış veya geri dönmüştür.\n- Bu gözlem atomun büyük bölümünün boşluk olduğunu, pozitif yük ve kütlenin büyük kısmının küçük hacimli çekirdekte toplandığını gösterir.\n- Rutherford modeli elektronların kararlı enerji düzeylerini ve atomun çizgi spektrumunu tek başına açıklayamaz.\n\n## 3. Bohr ve modern atom modeli\n- Bohr, hidrojen atomundaki elektronların belirli enerji düzeylerinde bulunabileceğini ve düzeyler arasında geçişte foton soğurup yayımlayacağını öne sürmüştür.\n- Modern kuantum modeli elektronları kesin dairesel yörüngelerde değil, bulunma olasılığının yüksek olduğu orbitallerle tanımlar.\n- Bohr modeli hidrojen benzeri tek elektronlu sistemlerde yararlı bir yaklaşımdır; çok elektronlu atomlar için tam açıklama değildir.\n\n## 4. Sınavda dikkat edilecek ayrımlar\n- Dalton'un modeli elektron, proton ve nötron bilgilerini içermez; Thomson elektronu tanımlar; Rutherford çekirdeği; Bohr enerji düzeylerini açıklar.\n- Atom modelleri deneysel kanıtlara yanıt olarak gelişmiştir; modern model klasik gezegen yörüngesi değildir.\n- Model ile gerçek atomu aynı şey gibi değerlendirme; her model belirli olguları açıklamak üzere geliştirilmiştir.",
    "exam_note": "Öncelik: Temel destek\nBu tamamlayıcı başlık, geçmiş YKS konu listelerinde yer alan kapsamı tamamlamak ve temel kavrayışı güçlendirmek için sunulur. Yüksek soru sıklığı iddiası taşımaz.\n- Thomson: elektron; Rutherford: çekirdek; Bohr: kuantalanmış enerji düzeyleri.\n- Modern model: olasılık bulutu/orbitaller.\n- Modelleri hangi deneysel kanıtın değiştirdiğini bil.",
    "objectives": [
      "Atom modellerini deneysel bulgularla ilişkilendirmek.",
      "Rutherford ve Bohr modellerinin katkı ve sınırlılıklarını açıklamak.",
      "Modern orbital modelini klasik yörünge modelinden ayırmak."
    ],
    "sourceUrl": "https://yenimahalle.meb.gov.tr/meb_iys_dosyalar/2025_11/19151058_2025ykskitapcikkonuvesorudagilimi.pdf"
  },
  "buyuk-patlama-ve-evrenin-olusumu": {
    "exam": "AYT",
    "title": "Büyük Patlama ve Evrenin Oluşumu",
    "priority": "orta",
    "summary": "Büyük Patlama modeli, evrenin geçmişte çok sıcak ve yoğun bir durumdan genişleyerek bugünkü hâline geldiğini açıklar. Kozmik mikrodalga arka plan ışıması ve galaksilerin kırmızıya kayması modeli destekler.",
    "priorityReason": "Geçmiş YKS dağılımlarında bu başlıktan veya ilişkili kazanımlardan soru örnekleri vardır; ancak tekrar sıklığı en düzenli gruplar kadar yüksek değildir. Yüzde veya garanti anlamına gelmez.",
    "detail": "## 1. Evrenin genişlemesi\n- Uzak galaksilerden gelen ışığın tayfında kırmızıya kayma gözlenmesi, büyük ölçekte galaksiler arası uzaklıkların arttığını gösterir.\n- Hubble-Lemaître ilişkisi, yeterince büyük ölçeklerde uzak galaksilerin uzaklaşma hızının uzaklıkla orantılı olduğunu ifade eder.\n- Büyük Patlama, uzayın içinde tek noktadan gerçekleşen sıradan bir patlama değil; uzayın kendisinin genişlemesiyle ilgili kozmolojik modeldir.\n\n## 2. Modelin gözlemsel dayanakları\n- Kozmik mikrodalga arka plan ışıması, erken evrenden kalan ve bugün yaklaşık 2,7 K sıcaklıkta gözlenen ışınımdır.\n- Hafif elementlerin (özellikle hidrojen ve helyumun) evrendeki bollukları, erken evrendeki nükleosentez modeliyle uyumludur.\n- Galaksilerin geniş ölçekte uzaklaşma eğilimi evrenin genişlediğini gösterir.\n\n## 3. Evrenin erken dönemleri\n- Evren genişledikçe sıcaklığı düşmüş; temel parçacıklar, atom çekirdekleri ve daha sonra nötr atomlar oluşabilmiştir.\n- İlk yıldızlar ve galaksiler daha sonra kütle çekim etkisiyle gazın yoğunlaşması sonucunda oluşmuştur.\n- Güneş Sistemi, evrenin başlangıcıyla aynı anda oluşmamış; çok daha sonra yıldızlararası maddeden meydana gelmiştir.\n\n## 4. Sınavda dikkat edilecek ayrımlar\n- Büyük Patlama modeli evrenin genişlemesini açıklar; tek tek yıldızların veya Güneş Sistemi'nin oluşumuyla aynı süreç değildir.\n- Kırmızıya kayma, kozmik genişlemenin gözlemsel göstergelerinden biridir; her durumda ses Doppler formülüyle açıklanmaz.\n- Kozmik mikrodalga arka plan ışıması, erken evrenden kalan elektromanyetik ışıma olarak değerlendirilir.",
    "exam_note": "Öncelik: Orta\nGeçmiş YKS dağılımlarında bu başlıktan veya ilişkili kazanımlardan soru örnekleri vardır; ancak tekrar sıklığı en düzenli gruplar kadar yüksek değildir. Yüzde veya garanti anlamına gelmez.\n- Evren genişlemektedir; uzak galaksilerde kırmızıya kayma gözlenir.\n- Kozmik mikrodalga arka plan ışıması ve hafif element bollukları önemli kanıtlardır.\n- Büyük Patlama, uzayın içinde bir noktadan dışarı patlama değildir.",
    "objectives": [
      "Büyük Patlama modelinin temel önermesini açıklamak.",
      "Evrenin genişlemesi ve kırmızıya kayma ilişkisini yorumlamak.",
      "Kozmik mikrodalga arka plan ışımasının önemini belirtmek."
    ],
    "sourceUrl": "https://yenimahalle.meb.gov.tr/meb_iys_dosyalar/2025_11/19151058_2025ykskitapcikkonuvesorudagilimi.pdf"
  },
  "donerek-otele-me-hareket": {
    "exam": "AYT",
    "title": "Dönerek Öteleme Hareketi",
    "priority": "temel",
    "summary": "Yuvarlanan cisim hem kütle merkezinin öteleme hareketini hem de kütle merkezi çevresinde dönme hareketini birlikte yapar. Kaymadan yuvarlanma koşulu çizgisel ve açısal hızı bağlar.",
    "priorityReason": "Bu tamamlayıcı başlık, geçmiş YKS konu listelerinde yer alan kapsamı tamamlamak ve temel kavrayışı güçlendirmek için sunulur. Yüksek soru sıklığı iddiası taşımaz.",
    "detail": "## 1. Kaymadan yuvarlanma\n- Yarıçapı R olan tekerlek kaymadan yuvarlanıyorsa kütle merkezinin hızı vₘ=ωR, ivmesi uygun doğrultuda aₘ=αR olur.\n- Bir tam dönüşte kütle merkezi 2πR kadar yol alır. Kaymadan yuvarlanma koşulu bozulursa temas noktasında kayma oluşur ve v=ωR eşitliği geçerli olmaz.\n- Yere temas eden nokta, anlık olarak yere göre durgun olabilir; tekerleğin diğer noktalarının hızları farklıdır.\n\n## 2. Enerji\n- Yuvarlanan rijit cismin toplam kinetik enerjisi E=½Mvₘ²+½Icmω² olarak yazılır.\n- İlk terim kütle merkezinin öteleme kinetik, ikinci terim kütle merkezi çevresindeki dönme kinetik enerjisidir.\n- Aynı eğimde yuvarlanan farklı cisimlerin ivmesi, eylemsizlik momentlerinin kütleye ve yarıçapa oranına bağlıdır.\n\n## 3. Tork ve hareket\n- Yuvarlanmada sürtünme kuvveti dönme için tork oluşturabilir. Statik sürtünme temas noktasında kayma olmadığı durumda enerji kaybı anlamına gelmek zorunda değildir.\n- Cismin öteleme ve dönme denklemleri birlikte kurulmalıdır: ΣF=Maₘ ve Στ=Iα.\n\n## 4. Sınavda dikkat edilecek ayrımlar\n- Kaymadan yuvarlanma ile kayarak dönmeyi ayır; v=ωR yalnızca kaymadan yuvarlanma koşulunda geçerlidir.\n- Toplam kinetik enerjiye hem öteleme hem dönme terimi eklenir.\n- Sürtünmenin yaptığı işin işareti, temas noktası ve hareket koşullarına göre değerlendirilir.",
    "exam_note": "Öncelik: Temel destek\nBu tamamlayıcı başlık, geçmiş YKS konu listelerinde yer alan kapsamı tamamlamak ve temel kavrayışı güçlendirmek için sunulur. Yüksek soru sıklığı iddiası taşımaz.\n- Kaymadan yuvarlanma: vcm=ωR.\n- Kinetik enerji: ½Mvcm²+½Icmω².\n- Öteleme ve dönme denklemlerini birlikte kur.",
    "objectives": [
      "Kaymadan yuvarlanma koşulunu açıklamak.",
      "Yuvarlanan cismin toplam kinetik enerjisini hesaplamak.",
      "Öteleme ve dönme dinamiğini birlikte incelemek."
    ],
    "sourceUrl": "https://yenimahalle.meb.gov.tr/meb_iys_dosyalar/2025_11/19151058_2025ykskitapcikkonuvesorudagilimi.pdf"
  }
};

export const physicsYksComplementaryLessons: PhysicsYksComplement[] = Object.entries(COMPLEMENTS).map(([slug,lesson])=>({slug,...lesson}));
export const physicsYksComplementaryCount = physicsYksComplementaryLessons.length;

export function getPhysicsYksComplement(slug: string): PhysicsYksComplement | null {
  return COMPLEMENTS[slug] ? { slug, ...COMPLEMENTS[slug] } : null;
}

export function getPhysicsYksComplementsByExam(exam: PhysicsYksExam): PhysicsYksComplement[] {
  return physicsYksComplementaryLessons.filter((lesson)=>lesson.exam===exam);
}

export const physicsYksSourceLinks = {
  mebDistribution: "https://yenimahalle.meb.gov.tr/meb_iys_dosyalar/2025_11/19151058_2025ykskitapcikkonuvesorudagilimi.pdf",
  independentAytDistribution: "https://sorula.app/ayt/konu-dagilimi/fizik/",
  officialOgmAytBook: "https://ogmmateryal.eba.gov.tr/panel/upload/etkilesimli/kitap/3adim/ayt/fizik/fizik.pdf",
  officialOsym2026: "https://www.osym.gov.tr/2026yks-tyt-ayt-ve-ydt-temel-soru-kitapciklari-ve-cevap-anahtarlari"
};
