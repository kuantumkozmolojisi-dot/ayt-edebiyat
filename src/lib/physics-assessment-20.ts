import { buildAssessmentQuestionBank, type AssessmentQuestionDraft } from "@/lib/assessment-question";

const textbook = "MEB OGM Materyal — Dört Dörtlük AYT Fizik";
const source = "https://ogmmateryal.eba.gov.tr/panel/upload/etkilesimli/kitap/konu-pekistirme/ayt/fizik/files/basic-html/page";

const drafts: AssessmentQuestionDraft[] = [
  {
    id: "physics-ayt-20-01",
    body: "Bir cisme aynı anda doğu yönünde 6 N ve kuzey yönünde 8 N büyüklüğünde iki kuvvet uygulanıyor. Bileşke kuvvetin büyüklüğü ve yönü aşağıdakilerden hangisidir?",
    options: ["10 N, doğunun yaklaşık 53° kuzeyinde", "2 N, doğu yönünde", "14 N, kuzey yönünde", "48 N, kuzeydoğu yönünde", "10 N, batının yaklaşık 53° kuzeyinde"],
    correctOption: "A",
    explanation: "Dik kuvvetlerin bileşkesi √(6²+8²)=10 N olur. Tanθ=8/6 olduğundan açı doğu yönünden kuzeye doğru yaklaşık 53°'dir.",
    distractorExplanations: {
      B: "Dik kuvvetlerin farkı alınmaz; bileşke Pisagor bağıntısıyla bulunur.",
      C: "Kuvvetler aynı doğrultuda olmadığından büyüklükleri doğrudan toplanamaz.",
      D: "48 sayısı kuvvetlerin çarpımıdır; bileşke kuvvet değildir.",
      E: "Bileşkenin doğu-batı bileşeni doğuya doğrudur; batıya yönelmez."
    },
    difficulty: "easy",
    questionType: "cikarim",
    learningObjective: "Dik doğrultulu vektörleri bileşen yöntemiyle toplar.",
    sourceTitle: textbook + " — Vektörler",
    sourceUrl: source + "17.html"
  },
  {
    id: "physics-ayt-20-02",
    body: "Doğu yönünde 20 m/s sabit hızla giden bir otomobilin önünde, aynı yönde 12 m/s hızla ilerleyen bir kamyon vardır. Otomobil sürücüsüne göre kamyonun hızı hangi yönde ve kaç m/s'dir?",
    options: ["8 m/s doğu", "32 m/s doğu", "12 m/s doğu", "20 m/s batı", "8 m/s batı"],
    correctOption: "E",
    explanation: "Aynı yönde hareket eden cisimlerde bağıl hız, hızların farkıdır. Kamyon otomobile göre 8 m/s daha yavaş olduğundan otomobile göre batı yönünde 8 m/s hareket eder.",
    distractorExplanations: {
      A: "8 m/s büyüklüğü doğru olsa da yön, otomobile göre geriye yani batıya doğrudur.",
      C: "12 m/s kamyonun yere göre hızıdır; bağıl hız değildir.",
      D: "20 m/s otomobilin yere göre hızıdır; iki cismin bağıl hızı değildir.",
      B: "Aynı yönde hareket eden cisimlerin hızları toplanmaz, çıkarılır."
    },
    difficulty: "medium",
    questionType: "karsilastirma",
    learningObjective: "Aynı doğrultuda ve aynı yönde hareket eden cisimlerin bağıl hızını hesaplar.",
    sourceTitle: textbook + " — Bağıl Hareket",
    sourceUrl: source + "25.html"
  },
  {
    id: "physics-ayt-20-03",
    body: "Bileşke kuvveti 24 N olan yatay düzlemdeki 6 kg kütleli bir cisim, sürtünme ihmal edildiğinde kaç m/s² ivme kazanır?",
    options: ["4", "2", "3", "6", "12"],
    correctOption: "A",
    explanation: "Newton'un ikinci yasasına göre a=F_net/m=24/6=4 m/s² bulunur.",
    distractorExplanations: {
      B: "2 m/s², net kuvvetin 12 N alınmasıyla bulunabilecek hatalı sonuçtur.",
      C: "3 m/s², verilen net kuvvetin kütleye yanlış bölünmesinden kaynaklanır.",
      D: "6 m/s², kuvvet ve kütle oranını ters kurma hatasıdır.",
      E: "12 m/s², 24 sayısının 2'ye bölünmesiyle elde edilen ancak sorudaki kütleyle uyuşmayan değerdir."
    },
    difficulty: "medium",
    questionType: "cikarim",
    learningObjective: "Newton'un ikinci yasasını kullanarak net kuvvet ve kütleden ivmeyi hesaplar.",
    sourceTitle: textbook + " — Newton'ın Hareket Yasaları",
    sourceUrl: source + "51.html"
  },
  {
    id: "physics-ayt-20-04",
    body: "Durgun hâlden harekete başlayan bir cisim 3 m/s² sabit ivmeyle 4 saniye hareket ediyor. Bu sürede aldığı yol kaç metredir?",
    options: ["12", "18", "48", "36", "24"],
    correctOption: "E",
    explanation: "Başlangıç hızı sıfır olduğundan x=½at²=½·3·4²=24 m bulunur.",
    distractorExplanations: {
      A: "12 m, ivme ile zamanı çarpmakla bulunur; bu hız değişimidir, yol değildir.",
      B: "18 m, verilen sabit ivme ve süre için doğru hareket bağıntısından elde edilmez.",
      D: "36 m, ½at² bağıntısında hesap hatası yapılmasıyla bulunabilir.",
      C: "48 m, ½ çarpanı atlandığında ortaya çıkan değerdir."
    },
    difficulty: "medium",
    questionType: "cikarim",
    learningObjective: "Durgun hâlden sabit ivmeyle hareket eden cismin aldığı yolu hesaplar.",
    sourceTitle: textbook + " — Bir Boyutta Sabit İvmeli Hareket",
    sourceUrl: source + "65.html"
  },
  {
    id: "physics-ayt-20-05",
    body: "Yerden 45 m yükseklikteki yatay bir platformdan 20 m/s yatay hızla fırlatılan cisim, hava direnci ihmal edildiğinde yatayda kaç metre ilerleyerek yere düşer? g=10 m/s² alınız.",
    options: ["20", "30", "45", "60", "90"],
    correctOption: "D",
    explanation: "Düşey harekette 45=½·10·t² olduğundan düşme süresi 3 s olur. Yatay hareket düzgün olduğundan menzil 20·3=60 m'dir.",
    distractorExplanations: {
      A: "20 m, cismin yatay hızının sayısal değeridir; menzil değildir.",
      B: "30 m, düşey hareket süresi veya yatay hızla yanlış çarpım yapılmasından kaynaklanır.",
      C: "45 m platformun yüksekliğidir; yatay yer değiştirme değildir.",
      E: "90 m, düşey düşme süresi 4,5 s alınarak yapılan hatalı hesaplamadır."
    },
    difficulty: "medium",
    questionType: "cikarim",
    learningObjective: "Yatay atışta düşey hareketten uçuş süresini, yatay hareketten menzili bulur.",
    sourceTitle: textbook + " — İki Boyutta Hareket",
    sourceUrl: source + "81.html"
  },
  {
    id: "physics-ayt-20-06",
    body: "Kütlesi 2 kg olan bir cisim durgun hâlden başlayıp 6 m/s hıza ulaşıyor. Cisme etki eden net kuvvetin yaptığı toplam iş kaç joule'dür?",
    options: ["12", "18", "24", "36", "72"],
    correctOption: "D",
    explanation: "İş-enerji teoremine göre net iş kinetik enerji değişimine eşittir: W=½·2·6²=36 J.",
    distractorExplanations: {
      A: "12, kütle ile hızın çarpımına eşittir; iş değildir.",
      B: "18, kinetik enerji hesabında hızın karesini eksik kullanır.",
      C: "24, verilen değerlerle iş-enerji teoreminden elde edilmez.",
      E: "72 J, kinetik enerji bağıntısındaki ½ katsayısının unutulmasıyla bulunur."
    },
    difficulty: "medium",
    questionType: "cikarim",
    learningObjective: "Net işi kinetik enerji değişimiyle ilişkilendirerek hesaplar.",
    sourceTitle: textbook + " — İş ve Enerji",
    sourceUrl: source + "105.html"
  },
  {
    id: "physics-ayt-20-07",
    body: "0,5 kg kütleli bir top doğu yönünde 8 m/s hızla ilerlerken durduruluyor. Topa uygulanan net itmenin büyüklüğü ve yönü nedir?",
    options: ["2 N·s doğu", "4 N·s batı", "4 N·s doğu", "8 N·s batı", "16 N·s kuzey"],
    correctOption: "B",
    explanation: "İtme momentum değişimidir. Topun doğu yönündeki başlangıç momentumu 0,5·8=4 kg·m/s, son momentumu sıfırdır; itme 4 N·s batı yönündedir.",
    distractorExplanations: {
      A: "İtme 2 N·s değil 4 N·s büyüklüğündedir.",
      C: "Momentum azaldığı için itmenin yönü doğu değil batıdır.",
      D: "Kütle ve hız çarpımı 4'tür; 8 N·s sonucu iki kat sayım hatasıdır.",
      E: "Hareket doğrultusu doğu-batı olduğundan kuzey yönünde itme oluşmaz."
    },
    difficulty: "medium",
    questionType: "cikarim",
    learningObjective: "İtme-momentum teoremiyle kuvvetin yönünü ve itmenin büyüklüğünü belirler.",
    sourceTitle: textbook + " — İtme ve Çizgisel Momentum",
    sourceUrl: source + "121.html"
  },
  {
    id: "physics-ayt-20-08",
    body: "2 kg kütleli bir cisim doğu yönünde 6 m/s hızla ilerlerken durgun durumdaki 4 kg kütleli cisimle çarpışıp birlikte hareket ediyor. Çarpışma sonrasındaki ortak hız kaç m/s ve hangi yöndedir?",
    options: ["2 m/s doğu", "1 m/s batı", "3 m/s doğu", "4 m/s batı", "6 m/s doğu"],
    correctOption: "A",
    explanation: "Tam esnek olmayan çarpışmada momentum korunur: (2·6+4·0)/(2+4)=2 m/s doğu.",
    distractorExplanations: {
      B: "Momentum başlangıçta doğuya olduğundan ortak hareket batı yönünde olamaz.",
      C: "3 m/s, toplam kütle hesaba katılmadan yapılan bir bölme hatasıdır.",
      D: "4 m/s hem yön hem büyüklük bakımından momentum korunumu ile uyuşmaz.",
      E: "6 m/s, çarpışma öncesi ilk cismin hızıdır; birlikte hareket hızları azalır."
    },
    difficulty: "hard",
    questionType: "cikarim",
    learningObjective: "Birlikte hareketle sonuçlanan çarpışmada momentumun korunumu ilkesini uygular.",
    sourceTitle: textbook + " — İtme ve Çizgisel Momentum",
    sourceUrl: source + "129.html"
  },
  {
    id: "physics-ayt-20-09",
    body: "Bir kaldıraçta dönme eksenine 1,5 m uzaklıkta 40 N büyüklüğünde kuvvet uygulanıyor. Denge için karşı tarafta 2 m uzaklığa uygulanması gereken dik kuvvet kaç N'dir?",
    options: ["20", "25", "60", "40", "30"],
    correctOption: "E",
    explanation: "Denge için zıt yönlü torkların büyüklükleri eşit olmalıdır: 40·1,5=F·2, buradan F=30 N.",
    distractorExplanations: {
      A: "20 N, kuvvet kolu oranı yanlış kurulduğunda elde edilir.",
      B: "25 N, verilen torku dengelemeye yetmez.",
      D: "40 N uygulandığında karşı tork daha büyük olur.",
      C: "60 N, kuvvet kolu oranının ters çevrilmesiyle elde edilir."
    },
    difficulty: "easy",
    questionType: "cikarim",
    learningObjective: "Kaldıraçta tork dengesi koşulunu sayısal olarak uygular.",
    sourceTitle: textbook + " — Tork, Denge ve Denge Şartları",
    sourceUrl: source + "135.html"
  },
  {
    id: "physics-ayt-20-10",
    body: "Bir makineye 200 J enerji verildiğinde 150 J yararlı iş elde ediliyor. Makinenin verimi yüzde kaçtır?",
    options: ["25", "50", "60", "75", "80"],
    correctOption: "D",
    explanation: "Verim = yararlı enerji / alınan enerji × 100 olduğundan 150/200×100=%75 bulunur.",
    distractorExplanations: {
      A: "25, yararlı enerji ile kaybolan enerji farkının yüzdesi değildir.",
      B: "50, verilen enerji ve yararlı iş oranına karşılık gelmez.",
      C: "60, 150/200 oranının yüzdeye çevrilmesinde yapılan hatalı bir sonuçtur.",
      E: "80, verilen enerji ve yararlı iş değerlerinden elde edilmez."
    },
    difficulty: "easy",
    questionType: "kavram",
    learningObjective: "Basit makinelerde verimi yararlı iş ve alınan enerji oranıyla hesaplar.",
    sourceTitle: textbook + " — Basit Makineler",
    sourceUrl: source + "149.html"
  },
  {
    id: "physics-ayt-20-11",
    body: "Coulomb kuvvetiyle etkileşen iki noktasal yükten birinin büyüklüğü iki katına çıkarılırken yükler arasındaki uzaklık da iki katına çıkarılıyor. Diğer koşullar sabitken elektriksel kuvvetin büyüklüğü nasıl değişir?",
    options: ["İki katına çıkar", "Yarıya iner", "Dört katına çıkar", "Dörtte birine iner", "Değişmez"],
    correctOption: "B",
    explanation: "Coulomb yasasında kuvvet yüklerin çarpımıyla doğru, uzaklığın karesiyle ters orantılıdır. Yük çarpanı 2, uzaklık karesi çarpanı 4 olduğundan kuvvet yarıya iner.",
    distractorExplanations: {
      A: "Uzaklığın karesinin etkisi hesaba katılmadığında bu sonuç çıkar.",
      C: "Uzaklığın artışı kuvveti azaltır; dört kat artırmaz.",
      D: "Yükün iki katına çıkması da hesaba katıldığında kuvvet dörtte bire değil yarıya iner.",
      E: "Yük ve uzaklık değişimleri birbirini tam olarak dengelemez."
    },
    difficulty: "medium",
    questionType: "karsilastirma",
    learningObjective: "Coulomb kuvvetinin yük ve uzaklıkla değişimini orantı kullanarak yorumlar.",
    sourceTitle: textbook + " — Elektriksel Kuvvet ve Elektrik Alan",
    sourceUrl: source + "177.html"
  },
  {
    id: "physics-ayt-20-12",
    body: "Vakumda bulunan +2 μC büyüklüğündeki noktasal yükün 0,30 m uzaklığında oluşan elektrik alanın büyüklüğü kaç N/C'dir? k=9×10⁹ N·m²/C² alınız.",
    options: ["2×10³", "2×10⁴", "1,8×10⁶", "6×10⁵", "2×10⁵"],
    correctOption: "E",
    explanation: "E=k|q|/r²=9×10⁹·2×10⁻⁶/(0,30)²=1,8×10⁴/0,09=2×10⁵ N/C.",
    distractorExplanations: {
      A: "Bu değer, uzaklık karesinin veya yük dönüşümünün hatalı alınmasıyla bulunabilir.",
      B: "2×10⁴ N/C, alan bağıntısında 0,30² yerine 0,90 kullanılması gibi bir hesap hatasına karşılık gelir.",
      D: "6×10⁵ N/C, verilen uzaklığın karesini doğru kullanmadan elde edilir.",
      C: "1,8×10⁶ N/C, uzaklık karesi etkisinin eksik değerlendirilmesiyle ortaya çıkar."
    },
    difficulty: "hard",
    questionType: "cikarim",
    learningObjective: "Noktasal yükün elektrik alanını Coulomb sabitini kullanarak hesaplar.",
    sourceTitle: textbook + " — Elektriksel Kuvvet ve Elektrik Alan",
    sourceUrl: source + "177.html"
  },
  {
    id: "physics-ayt-20-13",
    body: "Elektrik potansiyeli 150 V olan bir noktaya +2 μC yük yavaşça getiriliyor. Yükün bu noktadaki elektriksel potansiyel enerjisi kaç joule olur?",
    options: ["3×10⁻⁴", "3×10⁻⁵", "3×10⁻⁶", "3×10⁻³", "3×10⁻²"],
    correctOption: "A",
    explanation: "Elektriksel potansiyel enerji U=qV bağıntısıyla bulunur: 2×10⁻⁶·150=3×10⁻⁴ J.",
    distractorExplanations: {
      C: "Bu sonuç, mikro coulomb dönüşümünde 150 çarpanının yanlış uygulanmasından kaynaklanır.",
      B: "10⁻⁵ J, verilen yük ve potansiyelin çarpımından elde edilmez.",
      D: "3×10⁻³ J, yükün veya potansiyelin bir basamak fazla alınmasıyla bulunur.",
      E: "3×10⁻² J, mikro önekinin dönüşümünde büyük bir basamak hatası içerir."
    },
    difficulty: "medium",
    questionType: "cikarim",
    learningObjective: "Elektriksel potansiyel enerji ile yük ve potansiyel arasındaki bağıntıyı uygular.",
    sourceTitle: textbook + " — Elektriksel Potansiyel",
    sourceUrl: source + "185.html"
  },
  {
    id: "physics-ayt-20-14",
    body: "Düz levhalı bir sığaçta levhaların alanı ve aradaki yalıtkan aynı kalırken levhalar arasındaki uzaklık iki katına çıkarılıyor. Sığa nasıl değişir?",
    options: ["İki katına çıkar", "Dört katına çıkar", "Yarıya iner", "Değişmez", "Dörtte birine iner"],
    correctOption: "C",
    explanation: "Paralel levhalı sığaçta C=εA/d olduğundan levhalar arası uzaklık iki katına çıkarsa sığa yarıya iner.",
    distractorExplanations: {
      A: "Sığa, levha aralığıyla doğru değil ters orantılıdır.",
      B: "Uzaklığın iki katına çıkması sığayı dört kat artırmaz.",
      D: "Levha alanı ve ortam aynı kalsa da aralık değişimi sığayı etkiler.",
      E: "Aralık iki katına çıktığında sığa dörtte bire değil yarıya iner."
    },
    difficulty: "medium",
    questionType: "kavram",
    learningObjective: "Paralel levhalı sığacın kapasitesini geometri ve dielektrik özellikleriyle ilişkilendirir.",
    sourceTitle: textbook + " — Düzgün Elektrik Alan ve Sığa",
    sourceUrl: source + "199.html"
  },
  {
    id: "physics-ayt-20-15",
    body: "Manyetik alanı 0,5 T olan bir bölgede, 0,4 m uzunluğundaki düz telden 2 A akım geçiyor. Tel manyetik alana dik olduğuna göre tele etki eden manyetik kuvvet kaç N'dir?",
    options: ["0,1", "0,2", "0,4", "0,8", "1,0"],
    correctOption: "C",
    explanation: "Düz akım taşıyan tele etki eden kuvvet F=BIL sinθ bağıntısıyla bulunur. θ=90° olduğundan F=0,5·2·0,4=0,4 N.",
    distractorExplanations: {
      A: "0,1 N, verilen üç büyüklüğün çarpımını eksik yapmaktan kaynaklanır.",
      B: "0,2 N, akım veya uzunluk değerinin yarım alınmasıyla bulunur.",
      D: "0,8 N, verilen alan, akım ve uzunluk çarpımının iki katıdır.",
      E: "1,0 N, birim ve çarpım hatası içerir."
    },
    difficulty: "medium",
    questionType: "cikarim",
    learningObjective: "Manyetik alandaki akım taşıyan tele etki eden kuvveti hesaplar.",
    sourceTitle: "MEB OGM Materyal — Fizik 11, Akım Taşıyan Düz Tele Etki Eden Manyetik Kuvvet",
    sourceUrl: "https://ogmmateryal.eba.gov.tr/panel/upload/etkilesimli/kitap/fizik/11/unite2/bolum2/files/basic-html/page19.html"
  },
  {
    id: "physics-ayt-20-16",
    body: "Bir bobinden geçen manyetik akı 0,20 saniyede 0,60 Wb'den 0 Wb'ye düşüyor. Bobin tek sarımlı olduğuna göre indüksiyon elektromotor kuvvetinin büyüklüğü kaç V olur?",
    options: ["0,3", "1,2", "2,0", "3,0", "6,0"],
    correctOption: "D",
    explanation: "Faraday yasasına göre indüksiyon emk'si akı değişim hızının büyüklüğüdür: |ΔΦ|/Δt=0,60/0,20=3 V.",
    distractorExplanations: {
      A: "0,3 V, akı değişimini süreye bölmek yerine çarpmaya yakın bir işlem yapmaktan kaynaklanır.",
      B: "1,2 V, verilen akı değişimi ve süre oranını doğru vermez.",
      C: "2,0 V, akı değişimi/süre hesabı değildir.",
      E: "6,0 V, zaman aralığının 0,10 s alınmasıyla elde edilebilecek hatalı bir sonuçtur."
    },
    difficulty: "hard",
    questionType: "cikarim",
    learningObjective: "Faraday indüksiyon yasasını ortalama akı değişim hızıyla uygular.",
    sourceTitle: textbook + " — Elektromanyetik İndüklenme",
    sourceUrl: source + "219.html"
  },
  {
    id: "physics-ayt-20-17",
    body: "İdeal bir transformatörün primer sargısı 500, sekonder sargısı 50 turdur. Primer gerilimi 220 V olduğuna göre sekonder gerilimi kaç V olur?",
    options: ["11", "22", "44", "110", "440"],
    correctOption: "B",
    explanation: "İdeal transformatörde gerilimler sarım sayılarıyla orantılıdır: Vs/Vp=Ns/Np=50/500. Vs=22 V bulunur.",
    distractorExplanations: {
      A: "11 V, sarım oranının iki kat küçük alınmasıyla bulunur.",
      C: "44 V, sarım oranı 1/5 olarak yanlış kullanıldığında elde edilir.",
      D: "110 V, primer ve sekonder sarım oranını yarı olarak almakla oluşur.",
      E: "440 V, transformatörün yükseltici olduğu varsayımıyla oran ters çevrilerek bulunur."
    },
    difficulty: "medium",
    questionType: "cikarim",
    learningObjective: "İdeal transformatörde gerilim ve sarım sayısı oranını kullanır.",
    sourceTitle: textbook + " — Alternatif Akım ve Transformatörler",
    sourceUrl: source + "241.html"
  },
  {
    id: "physics-ayt-20-18",
    body: "Yatay düzlemde 6 m/s sabit süratle ve 3 m yarıçaplı çembersel yörüngede hareket eden bir aracın merkezcil ivmesi kaç m/s²'dir?",
    options: ["6", "9", "12", "18", "36"],
    correctOption: "C",
    explanation: "Merkezcil ivme a=v²/r bağıntısıyla hesaplanır: 6²/3=12 m/s².",
    distractorExplanations: {
      A: "6, hız değeridir; merkezcil ivme değildir.",
      B: "9, hızın karesini ve yarıçapı doğru kullanmadan elde edilir.",
      D: "18, verilen büyüklüklerin oranından çıkmaz.",
      E: "36, hızın karesidir; yarıçapa bölünmesi gerekir."
    },
    difficulty: "easy",
    questionType: "cikarim",
    learningObjective: "Düzgün çembersel harekette merkezcil ivmeyi hız ve yarıçapla hesaplar.",
    sourceTitle: textbook + " — Çembersel Hareket",
    sourceUrl: source + "249.html"
  },
  {
    id: "physics-ayt-20-19",
    body: "Yay ucuna bağlı bir cisim basit harmonik hareket yaparken cismin denge konumundan en uzak olduğu anda aşağıdaki niceliklerden hangisinin büyüklüğü en fazladır?",
    options: ["Hız", "İvme", "Kinetik enerji", "Momentum", "Açısal frekans"],
    correctOption: "B",
    explanation: "Basit harmonik harekette ivme büyüklüğü denge konumundan uzaklıkla doğru orantılıdır; uç konumlarda maksimum, denge konumunda sıfırdır.",
    distractorExplanations: {
      A: "Hız uç konumlarda sıfır, denge konumunda maksimumdur.",
      C: "Kinetik enerji hızın karesiyle değişir ve uç konumlarda sıfır olur.",
      D: "Uç konumlarda hız sıfır olduğundan momentum da sıfırdır.",
      E: "İdeal yay-sarkaç sisteminde açısal frekans sabittir; konuma bağlı olarak artıp azalmaz."
    },
    difficulty: "medium",
    questionType: "kavram",
    learningObjective: "Basit harmonik harekette hız ve ivmenin konuma bağlı değişimini karşılaştırır.",
    sourceTitle: textbook + " — Basit Harmonik Hareket",
    sourceUrl: source + "281.html"
  },
  {
    id: "physics-ayt-20-20",
    body: "Fotoelektrik olayda, metalin eşik frekansını aşan ışığın frekansı artırılırken ışık şiddeti sabit tutuluyor. Buna göre koparılan elektronların maksimum kinetik enerjisi nasıl değişir?",
    options: ["Azalır; çünkü foton başına enerji düşer.", "Değişmez; yalnızca elektron sayısı artar.", "Artar; çünkü foton enerjisi frekansla artar.", "Sıfıra iner; çünkü eşik frekans aşılmıştır.", "Yalnızca metalin kütlesine bağlıdır."],
    correctOption: "C",
    explanation: "Einstein bağıntısına göre maksimum kinetik enerji Kmax=hf−W'dir. Eşik frekansın üzerindeki frekans arttıkça foton enerjisi ve elektronların maksimum kinetik enerjisi artar.",
    distractorExplanations: {
      A: "Foton enerjisi frekansla azalmaz; E=hf bağıntısına göre artar.",
      B: "Elektron sayısı ışık şiddetiyle ilişkilidir; frekans artışı maksimum kinetik enerjiyi de artırır.",
      D: "Eşik frekansın aşılması elektron kopmasını mümkün kılar; enerjiyi sıfırlamaz.",
      E: "Maksimum kinetik enerji metalin kütlesine değil foton enerjisi ve iş fonksiyonuna bağlıdır."
    },
    difficulty: "hard",
    questionType: "karsilastirma",
    learningObjective: "Fotoelektrik olayda ışık frekansının elektronların maksimum kinetik enerjisine etkisini yorumlar.",
    sourceTitle: textbook + " — Fotoelektrik Olayı",
    sourceUrl: source + "377.html"
  }
];

export const PHYSICS_EXAM_PREVIEW_20 = buildAssessmentQuestionBank(drafts);
