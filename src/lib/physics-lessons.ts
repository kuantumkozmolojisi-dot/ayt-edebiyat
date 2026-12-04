import type { PhysicsTopic } from "@/lib/subjects/physics";

export type PhysicsLesson = {
  slug: string;
  summary: string;
  detail: string;
  exam_note: string;
  objectives: string[];
  priority: "yüksek" | "orta" | "temel";
  priorityReason: string;
};

/**
 * Özgün fizik ders notları; konu taksonomisiyle slug üzerinden eşleştirilir.
 * YKS öncelikleri kesin tahmin değildir: AYT için geçmiş konu sınıflandırmaları,
 * MEB kazanımları ve konu ön koşulları birlikte dikkate alınır.
 * İçerik statiktir; mevcut kullanıcı/test veritabanına yazılmaz.
 */
const LESSONS: Record<string, Omit<PhysicsLesson, "slug">> = {
  "fizik-bilimi": {
    "priority": "temel",
    "summary": "Fizik; maddeyi, enerjiyi, hareketi ve bunlar arasındaki etkileşimleri deney ve matematikle açıklamaya çalışan temel bilimdir. Gündelik olayları ölçülebilir modellerle açıklar.",
    "priorityReason": "Temel destek başlığıdır. Soru sıklığına ilişkin güçlü bir tahmin iddiası taşımaz; MEB öğrenme çıktıları ve diğer fizik konularına hazırlık için çalışılmalıdır.",
    "objectives": [
      "Konuya ait temel kavramları ve fiziksel büyüklükleri tanımlamak.",
      "İlgili ilke, grafik veya bağıntıyı uygun koşullarda kullanmak.",
      "Verilen fiziksel durumu modelleyerek sık yapılan kavram hatalarından kaçınmak."
    ],
    "detail": "## 1. Temel fikir\nFiziksel açıklama gözlem, ölçüm, hipotez, deney ve model kurma adımlarını kullanır. Model, doğanın kendisi değil, belirli koşullarda işe yarayan açıklama aracıdır.\n\n## 2. Nasıl yorumlanır?\nBir iddia ölçülebilir sonuç vermeli; aynı koşullarda tekrarlanabilen deneylerle sınanabilmelidir. Ölçüm sonucu belirsizlik ve hata payı içerir.\n\n## 3. Sınavda dikkat edilmesi gereken ayrım\nFizik yasaları doğadaki düzenlilikleri ifade eder; teori, çok sayıda kanıtla desteklenen kapsamlı açıklama çerçevesidir. Hipotez ise sınanabilir öneridir.\n\n## 4. Kısa bağıntı / anahtar bilgi\nBirim, ölçüm ve değişkenleri karıştırma. Korelasyon tek başına neden-sonuç kanıtı değildir.",
    "exam_note": "Öncelik: Temel destek\nTemel destek başlığıdır. Soru sıklığına ilişkin güçlü bir tahmin iddiası taşımaz; MEB öğrenme çıktıları ve diğer fizik konularına hazırlık için çalışılmalıdır.\n- Fizik yasaları doğadaki düzenlilikleri ifade eder; teori, çok sayıda kanıtla desteklenen kapsamlı açıklama çerçevesidir. Hipotez ise sınanabilir öneridir.\n- Birim, ölçüm ve değişkenleri karıştırma. Korelasyon tek başına neden-sonuç kanıtı değildir."
  },
  "fizigin-alt-dallari": {
    "priority": "temel",
    "summary": "Fiziğin alt dalları, doğadaki farklı olayları incelemek için uzmanlaşmıştır. Mekanik hareket ve kuvveti; elektromanyetizma elektrik ve manyetizmayı; optik ışığı; termodinamik ısı ve enerji dönüşümlerini inceler.",
    "priorityReason": "Temel destek başlığıdır. Soru sıklığına ilişkin güçlü bir tahmin iddiası taşımaz; MEB öğrenme çıktıları ve diğer fizik konularına hazırlık için çalışılmalıdır.",
    "objectives": [
      "Konuya ait temel kavramları ve fiziksel büyüklükleri tanımlamak.",
      "İlgili ilke, grafik veya bağıntıyı uygun koşullarda kullanmak.",
      "Verilen fiziksel durumu modelleyerek sık yapılan kavram hatalarından kaçınmak."
    ],
    "detail": "## 1. Temel fikir\nAtom fiziği atomun yapısını ve enerji düzeylerini, nükleer fizik çekirdeği, katı hâl fiziği katı maddelerin özelliklerini, yüksek enerji fiziği temel parçacıkları araştırır.\n\n## 2. Nasıl yorumlanır?\nBir olay birden fazla alt dalın kapsamına girebilir: güneş paneli optik, katı hâl ve elektromanyetizma ile ilişkilidir.\n\n## 3. Sınavda dikkat edilmesi gereken ayrım\nMekanik: hareket/kuvvet; optik: ışık; termodinamik: ısı-sıcaklık; elektromanyetizma: yük-akım-alan; atom/nükleer: atom ve çekirdek ayrımı.\n\n## 4. Kısa bağıntı / anahtar bilgi\nAlt dallar arasında tek bir katı sınır yoktur; örnek olayda temel fiziksel olayı belirle.\n\n## 5. Plazma fiziği\n- Plazma, serbest elektronlar ve iyonlar içeren; elektriksel ve manyetik alanlarla güçlü biçimde etkileşebilen iyonlaşmış gaz hâlidir. Güneş ve yıldızlar, şimşek ve plazma teknolojileri bu alanla ilişkilidir.",
    "exam_note": "Öncelik: Temel destek\nTemel destek başlığıdır. Soru sıklığına ilişkin güçlü bir tahmin iddiası taşımaz; MEB öğrenme çıktıları ve diğer fizik konularına hazırlık için çalışılmalıdır.\n- Mekanik: hareket/kuvvet; optik: ışık; termodinamik: ısı-sıcaklık; elektromanyetizma: yük-akım-alan; atom/nükleer: atom ve çekirdek ayrımı.\n- Alt dallar arasında tek bir katı sınır yoktur; örnek olayda temel fiziksel olayı belirle."
  },
  "fizige-yon-verenler": {
    "priority": "temel",
    "summary": "Fiziğin gelişimi, farklı dönemlerde gözlem, deney ve matematiksel modellemeyi geliştiren bilim insanlarının katkılarıyla ilerlemiştir. İbnü'l-Heysem ve El-Hâzinî gibi bilim insanları da optik, ölçüm ve denge çalışmalarında önemli izler bırakmıştır.",
    "priorityReason": "Temel destek başlığıdır. Soru sıklığına ilişkin güçlü bir tahmin iddiası taşımaz; MEB öğrenme çıktıları ve diğer fizik konularına hazırlık için çalışılmalıdır.",
    "objectives": [
      "Konuya ait temel kavramları ve fiziksel büyüklükleri tanımlamak.",
      "İlgili ilke, grafik veya bağıntıyı uygun koşullarda kullanmak.",
      "Verilen fiziksel durumu modelleyerek sık yapılan kavram hatalarından kaçınmak."
    ],
    "detail": "## 1. İbnü'l-Heysem ve optik\n- İbnü'l-Heysem, ışığın yayılması, görme ve yansıma üzerine çalışmalarıyla optik tarihinin önemli isimlerindendir. Görme olayını gözden çıkan ışınlarla değil, cisimlerden göze gelen ışıkla açıklaması ve deneysel incelemeleri önemlidir.\n- Çalışmalarında iddiaları gözlem ve deneyle sınama yaklaşımı öne çıkar. Bu katkı, optik bilgisinin deneysel temelde gelişmesine yardımcı olmuştur.\n\n## 2. El-Hâzinî ve ölçme bilimi\n- El-Hâzinî, yoğunluk, özgül ağırlık ve hidrostatik dengeyle ilişkili ölçümler üzerine çalışmıştır. Hassas terazi ve denge ilkeleri konusundaki çalışmaları, fiziksel niceliklerin ölçülmesine katkı sağlamıştır.\n- Ona atfedilen *Mîzânü'l-Hikme* adlı eser, ölçme ve hidrostatik konularını ele alan tarihî kaynaklardandır.\n\n## 3. Newton ve klasik mekanik\n- Isaac Newton, hareket yasalarını ve evrensel kütle çekim yasasını matematiksel bir çerçevede birleştirerek klasik mekaniğin gelişmesinde belirleyici olmuştur.\n- Newton'ın çalışmaları, kuvvet-hareket ilişkisini nicel olarak incelemeyi mümkün kılmıştır.\n\n## 4. Faraday ve Maxwell\n- Michael Faraday elektromanyetik indüksiyonun deneysel temellerini ortaya koymuştur. Elektrik motoru ve jeneratörlerin çalışma ilkeleri bu alanla ilişkilidir.\n- James Clerk Maxwell, elektrik ve manyetizmayı matematiksel denklemlerle birleştirerek elektromanyetik kuramı geliştirmiştir.\n\n## 5. Einstein ve modern fizik\n- Albert Einstein, özel ve genel görelilik kuramlarıyla uzay, zaman ve kütle çekim anlayışını dönüştürmüş; fotoelektrik olayın foton yaklaşımıyla açıklanmasına katkı vermiştir.\n- Marie Curie'nin radyoaktivite üzerine çalışmaları atom çekirdeği ve ışınım araştırmalarının gelişmesinde önemlidir.\n\n## 6. Bilimsel katkıyı değerlendirirken\n- Bilimsel bilgi tek bir kişinin çalışmasıyla oluşmaz. Önceki sonuçlar yeni deneylerle sınanır, genişletilir veya düzeltilir.\n- Bir bilim insanının katkısını değerlendirirken döneminin koşullarını, kullandığı yöntemi ve sonraki bilimsel gelişmelere etkisini birlikte düşün.",
    "exam_note": "Öncelik: Temel destek\nTemel destek başlığıdır. Soru sıklığına ilişkin güçlü bir tahmin iddiası taşımaz; MEB öğrenme çıktıları ve diğer fizik konularına hazırlık için çalışılmalıdır.\n- Newton-hareket ve kütle çekimi; Faraday-indüksiyon; Maxwell-elektromanyetik alan; Einstein-görelilik ve fotoelektrik açıklaması; Marie Curie-radyoaktivite çalışmaları.\n- Bilim insanı eşleştirmesinde katkının alanını bil; isimleri yalnızca ezberlemek yerine fiziksel fikri ilişkilendir."
  },
  "fizik-ile-ilgili-kariyer-kesfi": {
    "priority": "temel",
    "summary": "Fizik bilgisi mühendislikten tıbba, enerjiden uzay araştırmalarına kadar birçok alanda kullanılır. Fizikçi doğayı araştırırken mühendis fizik ilkelerini tasarım ve uygulamaya dönüştürür.",
    "priorityReason": "Temel destek başlığıdır. Soru sıklığına ilişkin güçlü bir tahmin iddiası taşımaz; MEB öğrenme çıktıları ve diğer fizik konularına hazırlık için çalışılmalıdır.",
    "objectives": [
      "Konuya ait temel kavramları ve fiziksel büyüklükleri tanımlamak.",
      "İlgili ilke, grafik veya bağıntıyı uygun koşullarda kullanmak.",
      "Verilen fiziksel durumu modelleyerek sık yapılan kavram hatalarından kaçınmak."
    ],
    "detail": "## 1. Temel fikir\nOptik uzmanlığı görüntüleme ve lazer teknolojilerine; nükleer fizik radyasyon ve enerjiye; katı hâl fiziği yarı iletkenlere; akışkanlar mekaniği havacılık ve makine tasarımına katkı sağlar.\n\n## 2. Nasıl yorumlanır?\nBir mesleğin fizik ile ilişkisini kullanılan ölçüm, model, enerji dönüşümü veya malzeme bilgisi üzerinden kur.\n\n## 3. Sınavda dikkat edilmesi gereken ayrım\nFiziksel modelleme, deney tasarımı, veri analizi ve ölçüm becerileri farklı mesleklerde ortaktır.\n\n## 4. Kısa bağıntı / anahtar bilgi\nFizikçi, fizik öğretmeni ve fizik ilkelerini kullanan mühendislik mesleklerini aynı görev olarak değerlendirme.",
    "exam_note": "Öncelik: Temel destek\nTemel destek başlığıdır. Soru sıklığına ilişkin güçlü bir tahmin iddiası taşımaz; MEB öğrenme çıktıları ve diğer fizik konularına hazırlık için çalışılmalıdır.\n- Fiziksel modelleme, deney tasarımı, veri analizi ve ölçüm becerileri farklı mesleklerde ortaktır.\n- Fizikçi, fizik öğretmeni ve fizik ilkelerini kullanan mühendislik mesleklerini aynı görev olarak değerlendirme."
  },
  "temel-ve-turetilmis-nicelikler": {
    "priority": "orta",
    "summary": "Temel nicelikler başka niceliklerden türetilmeden tanımlanır; uzunluk, kütle, zaman, elektrik akımı, sıcaklık, madde miktarı ve ışık şiddeti SI temel nicelikleridir.",
    "priorityReason": "Geçmiş YKS dağılımlarında bu başlıkta veya ilişkili kazanımlarda soru örnekleri görülmüştür; tekrar sıklığı yüksek gruplar kadar düzenli değildir. Etiket garanti veya yüzde tahmin değildir.",
    "objectives": [
      "Konuya ait temel kavramları ve fiziksel büyüklükleri tanımlamak.",
      "İlgili ilke, grafik veya bağıntıyı uygun koşullarda kullanmak.",
      "Verilen fiziksel durumu modelleyerek sık yapılan kavram hatalarından kaçınmak."
    ],
    "detail": "## 1. Temel fikir\nTüretilmiş nicelikler temel niceliklerin matematiksel birleşimidir. Sürat m/s, ivme m/s², kuvvet kg·m/s² yani newton, enerji kg·m²/s² yani joule birimiyle ifade edilir.\n\n## 2. Nasıl yorumlanır?\nBoyut analizi, bir eşitliğin birim bakımından tutarlı olup olmadığını denetler; ancak tek başına formülün fiziksel olarak doğru olduğunu kanıtlamaz.\n\n## 3. Sınavda dikkat edilmesi gereken ayrım\nKuvvet = kütle × ivme; basınç = kuvvet/alan; yoğunluk = kütle/hacim; güç = enerji/zaman.\n\n## 4. Kısa bağıntı / anahtar bilgi\nTemel nicelik ile türetilmiş nicelik ve birim ile nicelik adını ayırt et.",
    "exam_note": "Öncelik: Orta\nGeçmiş YKS dağılımlarında bu başlıkta veya ilişkili kazanımlarda soru örnekleri görülmüştür; tekrar sıklığı yüksek gruplar kadar düzenli değildir. Etiket garanti veya yüzde tahmin değildir.\n- Kuvvet = kütle × ivme; basınç = kuvvet/alan; yoğunluk = kütle/hacim; güç = enerji/zaman.\n- Temel nicelik ile türetilmiş nicelik ve birim ile nicelik adını ayırt et."
  },
  "skaler-ve-vektorel-nicelikler": {
    "priority": "orta",
    "summary": "Skaler nicelik yalnızca büyüklükle; vektörel nicelik büyüklük ve yönle tanımlanır. Kütle, zaman, sıcaklık ve enerji skalerdir; konum değişimi, hız, ivme ve kuvvet vektöreldir.",
    "priorityReason": "Geçmiş YKS dağılımlarında bu başlıkta veya ilişkili kazanımlarda soru örnekleri görülmüştür; tekrar sıklığı yüksek gruplar kadar düzenli değildir. Etiket garanti veya yüzde tahmin değildir.",
    "objectives": [
      "Konuya ait temel kavramları ve fiziksel büyüklükleri tanımlamak.",
      "İlgili ilke, grafik veya bağıntıyı uygun koşullarda kullanmak.",
      "Verilen fiziksel durumu modelleyerek sık yapılan kavram hatalarından kaçınmak."
    ],
    "detail": "## 1. Temel fikir\nAynı doğrultudaki vektörlerde yönler aynıysa büyüklükler toplanır, zıtsa çıkarılır. Dik vektörlerin bileşkesi Pisagor bağıntısıyla bulunabilir.\n\n## 2. Nasıl yorumlanır?\nSürat skaler, hız vektöreldir. Alınan yol skaler; yer değiştirme vektöreldir. İş ve enerji skalerdir.\n\n## 3. Sınavda dikkat edilmesi gereken ayrım\nVektörün yönü seçilen eksene göre artı veya eksi işaretle gösterilebilir; işaret yön bilgisidir, büyüklüğün negatif olması anlamına gelmez.\n\n## 4. Kısa bağıntı / anahtar bilgi\nSürat-hız ve yol-yer değiştirme ikililerini birbirine karıştırma.",
    "exam_note": "Öncelik: Orta\nGeçmiş YKS dağılımlarında bu başlıkta veya ilişkili kazanımlarda soru örnekleri görülmüştür; tekrar sıklığı yüksek gruplar kadar düzenli değildir. Etiket garanti veya yüzde tahmin değildir.\n- Vektörün yönü seçilen eksene göre artı veya eksi işaretle gösterilebilir; işaret yön bilgisidir, büyüklüğün negatif olması anlamına gelmez.\n- Sürat-hız ve yol-yer değiştirme ikililerini birbirine karıştırma."
  },
  "vektorler": {
    "priority": "orta",
    "summary": "Vektör, büyüklüğü ve yönü bulunan niceliği temsil eder. Birden çok kuvvet veya hareket vektörünü tek bir bileşke vektörle ifade etmek problemleri kolaylaştırır.",
    "priorityReason": "Geçmiş YKS dağılımlarında bu başlıkta veya ilişkili kazanımlarda soru örnekleri görülmüştür; tekrar sıklığı yüksek gruplar kadar düzenli değildir. Etiket garanti veya yüzde tahmin değildir.",
    "objectives": [
      "Konuya ait temel kavramları ve fiziksel büyüklükleri tanımlamak.",
      "İlgili ilke, grafik veya bağıntıyı uygun koşullarda kullanmak.",
      "Verilen fiziksel durumu modelleyerek sık yapılan kavram hatalarından kaçınmak."
    ],
    "detail": "## 1. Temel fikir\nVektörler uç uca eklenebilir veya paralelkenar yöntemiyle toplanabilir. Dik bileşenlere ayırmada Ax=A cosθ ve Ay=A sinθ kullanılır; açı hangi eksenden ölçüldüyse buna dikkat edilir.\n\n## 2. Nasıl yorumlanır?\nBileşke vektörün yatay ve düşey bileşenleri ayrı bulunur; bileşkenin büyüklüğü kareler toplamının kareköküdür. Yön, tanjant oranı ve bölge bilgisiyle belirlenir.\n\n## 3. Sınavda dikkat edilmesi gereken ayrım\nAynı doğrultudaki zıt vektörler çıkarılır. Bir vektörün negatif işaretli bileşeni, seçilen eksenin ters yönünü belirtir.\n\n## 4. Kısa bağıntı / anahtar bilgi\nAYT mekanik ve elektrik sorularında vektör bileşenleri sık kullanılan altyapıdır; yön ve açı referansını çizimde göster.",
    "exam_note": "Öncelik: Orta\nGeçmiş YKS dağılımlarında bu başlıkta veya ilişkili kazanımlarda soru örnekleri görülmüştür; tekrar sıklığı yüksek gruplar kadar düzenli değildir. Etiket garanti veya yüzde tahmin değildir.\n- Aynı doğrultudaki zıt vektörler çıkarılır. Bir vektörün negatif işaretli bileşeni, seçilen eksenin ters yönünü belirtir.\n- AYT mekanik ve elektrik sorularında vektör bileşenleri sık kullanılan altyapıdır; yön ve açı referansını çizimde göster."
  },
  "dogadaki-temel-kuvvetler": {
    "priority": "temel",
    "summary": "Doğada dört temel etkileşim tanımlanır: kütle çekim, elektromanyetik, güçlü nükleer ve zayıf nükleer kuvvet.",
    "priorityReason": "Temel destek başlığıdır. Soru sıklığına ilişkin güçlü bir tahmin iddiası taşımaz; MEB öğrenme çıktıları ve diğer fizik konularına hazırlık için çalışılmalıdır.",
    "objectives": [
      "Konuya ait temel kavramları ve fiziksel büyüklükleri tanımlamak.",
      "İlgili ilke, grafik veya bağıntıyı uygun koşullarda kullanmak.",
      "Verilen fiziksel durumu modelleyerek sık yapılan kavram hatalarından kaçınmak."
    ],
    "detail": "## 1. Temel fikir\nKütle çekim kütleler arasında etkilidir ve büyük ölçekli gök hareketlerinde belirleyicidir. Elektromanyetik etkileşim yüklü parçacıkları etkiler. Güçlü etkileşim çekirdeği bir arada tutar; zayıf etkileşim bazı radyoaktif bozunmalarda rol alır.\n\n## 2. Nasıl yorumlanır?\nEtki menzili, göreli şiddet ve etkilediği parçacık türü kuvvetleri ayırt etmede kullanılır.\n\n## 3. Sınavda dikkat edilmesi gereken ayrım\nKütle çekim yalnızca çekicidir; elektromanyetik etkileşim çekme veya itme olabilir. Güçlü ve zayıf etkileşimler çekirdek ölçeğinde önemlidir.\n\n## 4. Kısa bağıntı / anahtar bilgi\nGüçlü nükleer kuvvet ile zayıf nükleer kuvvetin görevlerini karıştırma.",
    "exam_note": "Öncelik: Temel destek\nTemel destek başlığıdır. Soru sıklığına ilişkin güçlü bir tahmin iddiası taşımaz; MEB öğrenme çıktıları ve diğer fizik konularına hazırlık için çalışılmalıdır.\n- Kütle çekim yalnızca çekicidir; elektromanyetik etkileşim çekme veya itme olabilir. Güçlü ve zayıf etkileşimler çekirdek ölçeğinde önemlidir.\n- Güçlü nükleer kuvvet ile zayıf nükleer kuvvetin görevlerini karıştırma."
  },
  "hareket-ve-hareket-turleri": {
    "priority": "orta",
    "summary": "Hareket, bir cismin konumunun seçilen referans noktasına göre zamanla değişmesidir. Referans sistemi belirtilmeden hareket hakkında tam bir yargı kurulamaz.",
    "priorityReason": "Geçmiş YKS dağılımlarında bu başlıkta veya ilişkili kazanımlarda soru örnekleri görülmüştür; tekrar sıklığı yüksek gruplar kadar düzenli değildir. Etiket garanti veya yüzde tahmin değildir.",
    "objectives": [
      "Konuya ait temel kavramları ve fiziksel büyüklükleri tanımlamak.",
      "İlgili ilke, grafik veya bağıntıyı uygun koşullarda kullanmak.",
      "Verilen fiziksel durumu modelleyerek sık yapılan kavram hatalarından kaçınmak."
    ],
    "detail": "## 1. Temel fikir\nKonum, yer değiştirme, alınan yol, sürat, hız ve ivme farklı kavramlardır. Ortalama hız yer değiştirme/zaman; ortalama sürat toplam yol/toplam zamandır.\n\n## 2. Nasıl yorumlanır?\nHareket doğrusal, eğrisel, dönme veya titreşim hareketi olarak sınıflandırılabilir. Aynı cisim farklı referans sistemlerine göre farklı hareket durumlarında görülebilir.\n\n## 3. Sınavda dikkat edilmesi gereken ayrım\nKonum-zaman grafiğinin eğimi hız, hız-zaman grafiğinin eğimi ivmedir. Hız-zaman grafiğinin altında kalan işaretli alan yer değiştirmeyi verir.\n\n## 4. Kısa bağıntı / anahtar bilgi\nGrafiklerde eğim ile alanın fiziksel anlamını birbirine karıştırma.",
    "exam_note": "Öncelik: Orta\nGeçmiş YKS dağılımlarında bu başlıkta veya ilişkili kazanımlarda soru örnekleri görülmüştür; tekrar sıklığı yüksek gruplar kadar düzenli değildir. Etiket garanti veya yüzde tahmin değildir.\n- Konum-zaman grafiğinin eğimi hız, hız-zaman grafiğinin eğimi ivmedir. Hız-zaman grafiğinin altında kalan işaretli alan yer değiştirmeyi verir.\n- Grafiklerde eğim ile alanın fiziksel anlamını birbirine karıştırma."
  },
  "basinc": {
    "priority": "orta",
    "summary": "Basınç, yüzeye dik etki eden kuvvetin temas alanına oranıdır. Aynı kuvvet daha küçük alana uygulandığında basınç artar.",
    "priorityReason": "Geçmiş YKS dağılımlarında bu başlıkta veya ilişkili kazanımlarda soru örnekleri görülmüştür; tekrar sıklığı yüksek gruplar kadar düzenli değildir. Etiket garanti veya yüzde tahmin değildir.",
    "objectives": [
      "Konuya ait temel kavramları ve fiziksel büyüklükleri tanımlamak.",
      "İlgili ilke, grafik veya bağıntıyı uygun koşullarda kullanmak.",
      "Verilen fiziksel durumu modelleyerek sık yapılan kavram hatalarından kaçınmak."
    ],
    "detail": "## 1. Temel fikir\nKatılarda P=F/A bağıntısı kullanılır. Kuvvetin yüzeye dik bileşeni alınır; temas alanının değişmesi basıncı ters orantılı etkiler.\n\n## 2. Nasıl yorumlanır?\nKeskin bıçak, kar ayakkabısı ve geniş tabanlı paletler alan-basınç ilişkisini gösterir.\n\n## 3. Sınavda dikkat edilmesi gereken ayrım\nBasınç skaler bir büyüklüktür; birimi pascal (Pa) = N/m²'dir.\n\n## 4. Kısa bağıntı / anahtar bilgi\nBasıncı kuvvetle aynı şey sanma; alan etkisini mutlaka değerlendir.",
    "exam_note": "Öncelik: Orta\nGeçmiş YKS dağılımlarında bu başlıkta veya ilişkili kazanımlarda soru örnekleri görülmüştür; tekrar sıklığı yüksek gruplar kadar düzenli değildir. Etiket garanti veya yüzde tahmin değildir.\n- Basınç skaler bir büyüklüktür; birimi pascal (Pa) = N/m²'dir.\n- Basıncı kuvvetle aynı şey sanma; alan etkisini mutlaka değerlendir."
  },
  "sivilarda-basinc": {
    "priority": "orta",
    "summary": "Durgun sıvıda bir noktadaki basınç, sıvının yoğunluğuna, serbest yüzeyden derinliğe ve yer çekimi ivmesine bağlıdır. Aynı sıvıda aynı derinlikte basınç eşittir.",
    "priorityReason": "Geçmiş YKS dağılımlarında bu başlıkta veya ilişkili kazanımlarda soru örnekleri görülmüştür; tekrar sıklığı yüksek gruplar kadar düzenli değildir. Etiket garanti veya yüzde tahmin değildir.",
    "objectives": [
      "Konuya ait temel kavramları ve fiziksel büyüklükleri tanımlamak.",
      "İlgili ilke, grafik veya bağıntıyı uygun koşullarda kullanmak.",
      "Verilen fiziksel durumu modelleyerek sık yapılan kavram hatalarından kaçınmak."
    ],
    "detail": "## 1. Temel fikir\nAçık yüzey basıncı ihmal edilirse sıvı basıncı P=hρg olur. Kabın şekli basıncı belirlemez; derinlik ve yoğunluk belirler.\n\n## 2. Nasıl yorumlanır?\nBirbirine bağlı kaplarda aynı sıvının serbest yüzeyleri aynı seviyeye gelir. Farklı yoğunluklu sıvı sütunlarında basınç eşitliği derinliklerle değerlendirilir.\n\n## 3. Sınavda dikkat edilmesi gereken ayrım\nSıvı basıncı kabın taban alanına veya sıvı miktarının tek başına değerine bağlı değildir.\n\n## 4. Kısa bağıntı / anahtar bilgi\nDerinlik, yoğunluk ve g artarsa sıvı basıncı artar; kap şekline aldanma.",
    "exam_note": "Öncelik: Orta\nGeçmiş YKS dağılımlarında bu başlıkta veya ilişkili kazanımlarda soru örnekleri görülmüştür; tekrar sıklığı yüksek gruplar kadar düzenli değildir. Etiket garanti veya yüzde tahmin değildir.\n- Sıvı basıncı kabın taban alanına veya sıvı miktarının tek başına değerine bağlı değildir.\n- Derinlik, yoğunluk ve g artarsa sıvı basıncı artar; kap şekline aldanma."
  },
  "acik-hava-basinci": {
    "priority": "orta",
    "summary": "Atmosferin ağırlığı yeryüzüne ve cisimlere açık hava basıncı uygular. Yükseklik arttıkça üzerimizdeki hava sütunu azaldığından atmosfer basıncı genellikle azalır.",
    "priorityReason": "Geçmiş YKS dağılımlarında bu başlıkta veya ilişkili kazanımlarda soru örnekleri görülmüştür; tekrar sıklığı yüksek gruplar kadar düzenli değildir. Etiket garanti veya yüzde tahmin değildir.",
    "objectives": [
      "Konuya ait temel kavramları ve fiziksel büyüklükleri tanımlamak.",
      "İlgili ilke, grafik veya bağıntıyı uygun koşullarda kullanmak.",
      "Verilen fiziksel durumu modelleyerek sık yapılan kavram hatalarından kaçınmak."
    ],
    "detail": "## 1. Temel fikir\nBarometre atmosfer basıncını ölçer. Sıvı barometresinde denge, açık hava basıncının sıvı sütununun basıncıyla dengelenmesine dayanır.\n\n## 2. Nasıl yorumlanır?\nPipetle içme ve vantuz örneklerinde basınç farkı etkilidir; sıvıyı pipette yukarı iten şey emme değil, dış basıncın etkisidir.\n\n## 3. Sınavda dikkat edilmesi gereken ayrım\nKapalı kaptaki gaz basıncı ile atmosfer basıncı aynı kavram değildir; kapalı gazın basıncı sıcaklık ve hacim gibi değişkenlere de bağlıdır.\n\n## 4. Kısa bağıntı / anahtar bilgi\nYükseklik-basınç ilişkisini ve basınç farkının oluşturduğu net etkiyi açıkla.",
    "exam_note": "Öncelik: Orta\nGeçmiş YKS dağılımlarında bu başlıkta veya ilişkili kazanımlarda soru örnekleri görülmüştür; tekrar sıklığı yüksek gruplar kadar düzenli değildir. Etiket garanti veya yüzde tahmin değildir.\n- Kapalı kaptaki gaz basıncı ile atmosfer basıncı aynı kavram değildir; kapalı gazın basıncı sıcaklık ve hacim gibi değişkenlere de bağlıdır.\n- Yükseklik-basınç ilişkisini ve basınç farkının oluşturduğu net etkiyi açıkla."
  },
  "kaldirma-kuvveti": {
    "priority": "orta",
    "summary": "Sıvı veya gaz içindeki cisme akışkan tarafından yukarı yönlü kaldırma kuvveti uygulanır. Kaldırma kuvveti, yer değiştiren akışkanın ağırlığına eşittir.",
    "priorityReason": "Geçmiş YKS dağılımlarında bu başlıkta veya ilişkili kazanımlarda soru örnekleri görülmüştür; tekrar sıklığı yüksek gruplar kadar düzenli değildir. Etiket garanti veya yüzde tahmin değildir.",
    "objectives": [
      "Konuya ait temel kavramları ve fiziksel büyüklükleri tanımlamak.",
      "İlgili ilke, grafik veya bağıntıyı uygun koşullarda kullanmak.",
      "Verilen fiziksel durumu modelleyerek sık yapılan kavram hatalarından kaçınmak."
    ],
    "detail": "## 1. Temel fikir\nFk=ρakışkan·g·Vbatan bağıntısında batan hacim ve akışkan yoğunluğu önemlidir. Cismin ağırlığı ile kaldırma kuvveti karşılaştırılarak batma, askıda kalma veya yüzme durumu bulunur.\n\n## 2. Nasıl yorumlanır?\nYüzen cisim dengedeyken kaldırma kuvveti ağırlığına eşittir. Tam batmış cisimde kaldırma kuvveti hacim ve akışkan yoğunluğuna bağlıdır.\n\n## 3. Sınavda dikkat edilmesi gereken ayrım\nCismin kütlesi artınca kaldırma kuvveti her durumda aynı oranda artmaz; batan hacim değişimini hesaba kat.\n\n## 4. Kısa bağıntı / anahtar bilgi\nYoğunluk karşılaştırması, batan hacim ve görünür ağırlık sorularını birlikte çalış.",
    "exam_note": "Öncelik: Orta\nGeçmiş YKS dağılımlarında bu başlıkta veya ilişkili kazanımlarda soru örnekleri görülmüştür; tekrar sıklığı yüksek gruplar kadar düzenli değildir. Etiket garanti veya yüzde tahmin değildir.\n- Cismin kütlesi artınca kaldırma kuvveti her durumda aynı oranda artmaz; batan hacim değişimini hesaba kat.\n- Yoğunluk karşılaştırması, batan hacim ve görünür ağırlık sorularını birlikte çalış."
  },
  "bernoulli-ilkesi": {
    "priority": "orta",
    "summary": "İdeal akışta akışkanın süratinin arttığı bölgede statik basınç azalabilir. Bernoulli ilkesi enerji korunumu yaklaşımının akışkanlara uygulanmasıdır.",
    "priorityReason": "Geçmiş YKS dağılımlarında bu başlıkta veya ilişkili kazanımlarda soru örnekleri görülmüştür; tekrar sıklığı yüksek gruplar kadar düzenli değildir. Etiket garanti veya yüzde tahmin değildir.",
    "objectives": [
      "Konuya ait temel kavramları ve fiziksel büyüklükleri tanımlamak.",
      "İlgili ilke, grafik veya bağıntıyı uygun koşullarda kullanmak.",
      "Verilen fiziksel durumu modelleyerek sık yapılan kavram hatalarından kaçınmak."
    ],
    "detail": "## 1. Temel fikir\nYatay akış için P + 1/2 ρv² sabit kabul edilebilir. Bu model, sürekli ve ideal kabul edilen akışta aynı akım çizgisi boyunca kullanılır.\n\n## 2. Nasıl yorumlanır?\nKesit daralınca süreklilik ilkesine göre akış hızı artabilir; basınç farkı sprey, atomizer ve kanat çevresindeki akış gibi olayları açıklamaya yardımcı olur.\n\n## 3. Sınavda dikkat edilmesi gereken ayrım\nBernoulli bağıntısı her gerçek akışta kayıpsız ve her noktada geçerli değildir; viskozite ve türbülans etkileri ihmal varsayımını bozar.\n\n## 4. Kısa bağıntı / anahtar bilgi\nHız artışı-basınç azalması ilişkisini yalnızca uygun ideal akış varsayımlarında uygula.",
    "exam_note": "Öncelik: Orta\nGeçmiş YKS dağılımlarında bu başlıkta veya ilişkili kazanımlarda soru örnekleri görülmüştür; tekrar sıklığı yüksek gruplar kadar düzenli değildir. Etiket garanti veya yüzde tahmin değildir.\n- Bernoulli bağıntısı her gerçek akışta kayıpsız ve her noktada geçerli değildir; viskozite ve türbülans etkileri ihmal varsayımını bozar.\n- Hız artışı-basınç azalması ilişkisini yalnızca uygun ideal akış varsayımlarında uygula."
  },
  "ic-enerji-isi-ve-sicaklik-arasindaki-iliski": {
    "priority": "orta",
    "summary": "İç enerji, maddenin taneciklerinin mikroskobik kinetik ve potansiyel enerjilerinin toplamıdır. Sıcaklık taneciklerin ortalama kinetik enerjisiyle ilişkilidir; ısı ise sıcaklık farkı nedeniyle aktarılan enerjidir.",
    "priorityReason": "Geçmiş YKS dağılımlarında bu başlıkta veya ilişkili kazanımlarda soru örnekleri görülmüştür; tekrar sıklığı yüksek gruplar kadar düzenli değildir. Etiket garanti veya yüzde tahmin değildir.",
    "objectives": [
      "Konuya ait temel kavramları ve fiziksel büyüklükleri tanımlamak.",
      "İlgili ilke, grafik veya bağıntıyı uygun koşullarda kullanmak.",
      "Verilen fiziksel durumu modelleyerek sık yapılan kavram hatalarından kaçınmak."
    ],
    "detail": "## 1. Temel fikir\nBir sisteme enerji aktarılması iç enerjiyi değiştirebilir. Isı alışverişi sıcak olandan soğuk olana doğru gerçekleşir; termal dengeye ulaşıldığında net ısı akışı durur.\n\n## 2. Nasıl yorumlanır?\nAynı sıcaklıktaki farklı maddelerin iç enerjileri, kütleleri ve tanecik yapıları farklı olduğundan aynı olmak zorunda değildir.\n\n## 3. Sınavda dikkat edilmesi gereken ayrım\nIsı enerji aktarımıdır, sıcaklık ölçüsüdür. Isının birimi joule veya kalori; sıcaklığın SI birimi kelvindir.\n\n## 4. Kısa bağıntı / anahtar bilgi\nIsı-sıcaklık-iç enerji ayrımı, kavramsal soruların temelidir.",
    "exam_note": "Öncelik: Orta\nGeçmiş YKS dağılımlarında bu başlıkta veya ilişkili kazanımlarda soru örnekleri görülmüştür; tekrar sıklığı yüksek gruplar kadar düzenli değildir. Etiket garanti veya yüzde tahmin değildir.\n- Isı enerji aktarımıdır, sıcaklık ölçüsüdür. Isının birimi joule veya kalori; sıcaklığın SI birimi kelvindir.\n- Isı-sıcaklık-iç enerji ayrımı, kavramsal soruların temelidir."
  },
  "isi-oz-isi-isi-sigasi-ve-sicaklik-farki": {
    "priority": "orta",
    "summary": "Bir maddenin sıcaklığını değiştirmek için gereken ısı; kütlesine, öz ısısına ve sıcaklık değişimine bağlıdır. Öz ısı maddenin ayırt edici özelliklerinden biridir.",
    "priorityReason": "Geçmiş YKS dağılımlarında bu başlıkta veya ilişkili kazanımlarda soru örnekleri görülmüştür; tekrar sıklığı yüksek gruplar kadar düzenli değildir. Etiket garanti veya yüzde tahmin değildir.",
    "objectives": [
      "Konuya ait temel kavramları ve fiziksel büyüklükleri tanımlamak.",
      "İlgili ilke, grafik veya bağıntıyı uygun koşullarda kullanmak.",
      "Verilen fiziksel durumu modelleyerek sık yapılan kavram hatalarından kaçınmak."
    ],
    "detail": "## 1. Temel fikir\nQ=m·c·ΔT bağıntısı hâl değişimi olmayan süreçlerde kullanılır. Isı sığası C=m·c olarak yazılır; aynı Q için m veya c arttığında sıcaklık değişimi küçülür.\n\n## 2. Nasıl yorumlanır?\nKarışım problemlerinde çevreye ısı kaybı yoksa alınan ısı verilen ısıya eşitlenir. Birim dönüşümleri ve son sıcaklık aralığı kontrol edilmelidir.\n\n## 3. Sınavda dikkat edilmesi gereken ayrım\nÖz ısı madde miktarına bağlı değildir; ısı sığası cismin kütlesine de bağlıdır.\n\n## 4. Kısa bağıntı / anahtar bilgi\nQ=m c ΔT bağıntısının hangi koşullarda kullanılacağını bil.",
    "exam_note": "Öncelik: Orta\nGeçmiş YKS dağılımlarında bu başlıkta veya ilişkili kazanımlarda soru örnekleri görülmüştür; tekrar sıklığı yüksek gruplar kadar düzenli değildir. Etiket garanti veya yüzde tahmin değildir.\n- Öz ısı madde miktarına bağlı değildir; ısı sığası cismin kütlesine de bağlıdır.\n- Q=m c ΔT bağıntısının hangi koşullarda kullanılacağını bil."
  },
  "hal-degisimi": {
    "priority": "orta",
    "summary": "Saf maddelerde hâl değişimi sırasında alınan veya verilen enerji tanecikler arası bağların düzenini değiştirir; sabit basınçta sıcaklık, hâl değişimi tamamlanana kadar sabit kalabilir.",
    "priorityReason": "Geçmiş YKS dağılımlarında bu başlıkta veya ilişkili kazanımlarda soru örnekleri görülmüştür; tekrar sıklığı yüksek gruplar kadar düzenli değildir. Etiket garanti veya yüzde tahmin değildir.",
    "objectives": [
      "Konuya ait temel kavramları ve fiziksel büyüklükleri tanımlamak.",
      "İlgili ilke, grafik veya bağıntıyı uygun koşullarda kullanmak.",
      "Verilen fiziksel durumu modelleyerek sık yapılan kavram hatalarından kaçınmak."
    ],
    "detail": "## 1. Temel fikir\nQ=m·L bağıntısında L hâl değiştirme ısısıdır. Erime ve donma; buharlaşma ve yoğuşma birbirinin tersidir. Buharlaşma her sıcaklıkta, kaynama belirli koşullardaki kaynama sıcaklığında gerçekleşir.\n\n## 2. Nasıl yorumlanır?\nIsıtma eğrisinde yatay bölümler hâl değişimini, eğimli bölümler sıcaklık artışını gösterir. Isı kaynağı sürse de enerji bağların düzenlenmesine harcanabilir.\n\n## 3. Sınavda dikkat edilmesi gereken ayrım\nHâl değişimi sırasında sıcaklığın sabit olması, iç enerjinin değişmediği anlamına gelmez.\n\n## 4. Kısa bağıntı / anahtar bilgi\nQ=mL ve Q=mcΔT formüllerini süreç aşamalarına göre ayır.",
    "exam_note": "Öncelik: Orta\nGeçmiş YKS dağılımlarında bu başlıkta veya ilişkili kazanımlarda soru örnekleri görülmüştür; tekrar sıklığı yüksek gruplar kadar düzenli değildir. Etiket garanti veya yüzde tahmin değildir.\n- Hâl değişimi sırasında sıcaklığın sabit olması, iç enerjinin değişmediği anlamına gelmez.\n- Q=mL ve Q=mcΔT formüllerini süreç aşamalarına göre ayır."
  },
  "isil-denge": {
    "priority": "temel",
    "summary": "Isıl denge, temas hâlindeki sistemler arasında net ısı alışverişinin durduğu durumdur. Dengeye gelen cisimlerin sıcaklıkları eşit olur.",
    "priorityReason": "Temel destek başlığıdır. Soru sıklığına ilişkin güçlü bir tahmin iddiası taşımaz; MEB öğrenme çıktıları ve diğer fizik konularına hazırlık için çalışılmalıdır.",
    "objectives": [
      "Konuya ait temel kavramları ve fiziksel büyüklükleri tanımlamak.",
      "İlgili ilke, grafik veya bağıntıyı uygun koşullarda kullanmak.",
      "Verilen fiziksel durumu modelleyerek sık yapılan kavram hatalarından kaçınmak."
    ],
    "detail": "## 1. Temel fikir\nIsı alışverişi problemlerinde yalıtılmış sistem için toplam enerji korunur. Bir cisim ısı verirken diğeri ısı alır; işaret seçimi tutarlı yapılmalıdır.\n\n## 2. Nasıl yorumlanır?\nBirden fazla madde karıştırıldığında son sıcaklık başlangıç sıcaklıkları arasında kalır (hâl değişimi veya dışarıdan enerji girişi yoksa).\n\n## 3. Sınavda dikkat edilmesi gereken ayrım\nIsıl denge sıcaklık eşitliğini ifade eder; cisimlerin iç enerjilerinin eşit olduğunu göstermez.\n\n## 4. Kısa bağıntı / anahtar bilgi\nAlınan ısı = verilen ısı yaklaşımında çevreyle alışveriş olmadığını varsay.",
    "exam_note": "Öncelik: Temel destek\nTemel destek başlığıdır. Soru sıklığına ilişkin güçlü bir tahmin iddiası taşımaz; MEB öğrenme çıktıları ve diğer fizik konularına hazırlık için çalışılmalıdır.\n- Isıl denge sıcaklık eşitliğini ifade eder; cisimlerin iç enerjilerinin eşit olduğunu göstermez.\n- Alınan ısı = verilen ısı yaklaşımında çevreyle alışveriş olmadığını varsay."
  },
  "isi-aktarim-yollari": {
    "priority": "temel",
    "summary": "Isı; iletim, taşınım ve ışınım yollarıyla aktarılır. İletim temasla, taşınım akışkanın hareketiyle, ışınım elektromanyetik dalgalarla gerçekleşir.",
    "priorityReason": "Temel destek başlığıdır. Soru sıklığına ilişkin güçlü bir tahmin iddiası taşımaz; MEB öğrenme çıktıları ve diğer fizik konularına hazırlık için çalışılmalıdır.",
    "objectives": [
      "Konuya ait temel kavramları ve fiziksel büyüklükleri tanımlamak.",
      "İlgili ilke, grafik veya bağıntıyı uygun koşullarda kullanmak.",
      "Verilen fiziksel durumu modelleyerek sık yapılan kavram hatalarından kaçınmak."
    ],
    "detail": "## 1. Temel fikir\nKatılarda iletim önemlidir; sıvı ve gazlarda taşınım görülebilir. Güneş enerjisinin uzay boşluğundan Dünya'ya gelmesi ışınım örneğidir.\n\n## 2. Nasıl yorumlanır?\nTencerede metal sapın ısınması iletim, kalorifer çevresindeki hava dolaşımı taşınım, Güneş'ten gelen enerji ışınımdır.\n\n## 3. Sınavda dikkat edilmesi gereken ayrım\nIşınım için maddesel ortam gerekmez; taşınım akışkanlarda kütlesel hareket içerir.\n\n## 4. Kısa bağıntı / anahtar bilgi\nHer örnekte ısının hangi mekanizmayla taşındığını ayırt et.",
    "exam_note": "Öncelik: Temel destek\nTemel destek başlığıdır. Soru sıklığına ilişkin güçlü bir tahmin iddiası taşımaz; MEB öğrenme çıktıları ve diğer fizik konularına hazırlık için çalışılmalıdır.\n- Işınım için maddesel ortam gerekmez; taşınım akışkanlarda kütlesel hareket içerir.\n- Her örnekte ısının hangi mekanizmayla taşındığını ayırt et."
  },
  "isi-iletim-hizi": {
    "priority": "temel",
    "summary": "Bir malzemeden iletimle aktarılan ısı hızı; sıcaklık farkı, kesit alanı, kalınlık ve malzemenin ısı iletkenliğine bağlıdır.",
    "priorityReason": "Temel destek başlığıdır. Soru sıklığına ilişkin güçlü bir tahmin iddiası taşımaz; MEB öğrenme çıktıları ve diğer fizik konularına hazırlık için çalışılmalıdır.",
    "objectives": [
      "Konuya ait temel kavramları ve fiziksel büyüklükleri tanımlamak.",
      "İlgili ilke, grafik veya bağıntıyı uygun koşullarda kullanmak.",
      "Verilen fiziksel durumu modelleyerek sık yapılan kavram hatalarından kaçınmak."
    ],
    "detail": "## 1. Temel fikir\nBasit düzlem duvarda ısı iletim hızı yaklaşık k·A·ΔT/L ile ifade edilir. İletkenliği yüksek, alanı büyük ve sıcaklık farkı yüksekse aktarım artar; kalınlık artarsa azalır.\n\n## 2. Nasıl yorumlanır?\nYalıtım malzemeleri düşük ısı iletkenliğiyle enerji kaybını yavaşlatır. Çok katmanlı yapıların toplam ısıl direnci birlikte değerlendirilir.\n\n## 3. Sınavda dikkat edilmesi gereken ayrım\nIsı iletim hızı birim zamanda aktarılan enerjidir; toplam ısı miktarı ile aynı değildir.\n\n## 4. Kısa bağıntı / anahtar bilgi\nAlan-kalınlık-sıcaklık farkı-iletkenlik etkilerini orantı üzerinden yorumla.",
    "exam_note": "Öncelik: Temel destek\nTemel destek başlığıdır. Soru sıklığına ilişkin güçlü bir tahmin iddiası taşımaz; MEB öğrenme çıktıları ve diğer fizik konularına hazırlık için çalışılmalıdır.\n- Isı iletim hızı birim zamanda aktarılan enerjidir; toplam ısı miktarı ile aynı değildir.\n- Alan-kalınlık-sıcaklık farkı-iletkenlik etkilerini orantı üzerinden yorumla."
  },
  "sabit-hizli-hareket": {
    "priority": "orta",
    "summary": "Sabit hızlı doğrusal harekette eşit zaman aralıklarında eşit yer değiştirmeler gerçekleşir; ivme sıfırdır. Hızın büyüklüğü ve yönü değişmez.",
    "priorityReason": "Geçmiş YKS dağılımlarında bu başlıkta veya ilişkili kazanımlarda soru örnekleri görülmüştür; tekrar sıklığı yüksek gruplar kadar düzenli değildir. Etiket garanti veya yüzde tahmin değildir.",
    "objectives": [
      "Konuya ait temel kavramları ve fiziksel büyüklükleri tanımlamak.",
      "İlgili ilke, grafik veya bağıntıyı uygun koşullarda kullanmak.",
      "Verilen fiziksel durumu modelleyerek sık yapılan kavram hatalarından kaçınmak."
    ],
    "detail": "## 1. Temel fikir\nx=x₀+vt konum bağıntısı kullanılır. Konum-zaman grafiği eğimi hızı verir; hız-zaman grafiği yatay çizgidir ve altındaki alan yer değiştirmeyi verir.\n\n## 2. Nasıl yorumlanır?\nKarşılaşma ve yetişme sorularında aynı referans noktası ve zaman başlangıcı seçilmelidir. Zıt yönlerde bağıl hız büyüklüğü hızların toplamı olabilir.\n\n## 3. Sınavda dikkat edilmesi gereken ayrım\nSabit süratli ama yön değiştiren hareketin hızı sabit değildir; sabit hızlı hareket doğrusal doğrultuda yön değiştirmeden olmalıdır.\n\n## 4. Kısa bağıntı / anahtar bilgi\nGrafik eğimi ve alanı, pozitif-negatif hız ve başlangıç konumunu birlikte değerlendir.",
    "exam_note": "Öncelik: Orta\nGeçmiş YKS dağılımlarında bu başlıkta veya ilişkili kazanımlarda soru örnekleri görülmüştür; tekrar sıklığı yüksek gruplar kadar düzenli değildir. Etiket garanti veya yüzde tahmin değildir.\n- Sabit süratli ama yön değiştiren hareketin hızı sabit değildir; sabit hızlı hareket doğrusal doğrultuda yön değiştirmeden olmalıdır.\n- Grafik eğimi ve alanı, pozitif-negatif hız ve başlangıç konumunu birlikte değerlendir."
  },
  "bir-boyutta-sabit-ivmeli-hareket": {
    "priority": "orta",
    "summary": "Sabit ivmeli doğrusal harekette hız eşit zaman aralıklarında eşit miktarda değişir. İvme, hız değişiminin zamana oranıdır.",
    "priorityReason": "Geçmiş YKS dağılımlarında bu başlıkta veya ilişkili kazanımlarda soru örnekleri görülmüştür; tekrar sıklığı yüksek gruplar kadar düzenli değildir. Etiket garanti veya yüzde tahmin değildir.",
    "objectives": [
      "Konuya ait temel kavramları ve fiziksel büyüklükleri tanımlamak.",
      "İlgili ilke, grafik veya bağıntıyı uygun koşullarda kullanmak.",
      "Verilen fiziksel durumu modelleyerek sık yapılan kavram hatalarından kaçınmak."
    ],
    "detail": "## 1. Temel fikir\nv=v₀+at, x=x₀+v₀t+1/2 at² ve v²=v₀²+2aΔx bağıntıları kullanılabilir. Hız-zaman grafiğinin eğimi ivme, alanı yer değiştirmedir.\n\n## 2. Nasıl yorumlanır?\nİvme ve hız aynı yönde ise sürat artar; zıt yönde ise sürat azalabilir. Hareket yönü değiştiğinde işaretler yeniden yorumlanır.\n\n## 3. Sınavda dikkat edilmesi gereken ayrım\nNegatif ivme her zaman yavaşlama demek değildir; hızın işaretiyle birlikte değerlendirilir.\n\n## 4. Kısa bağıntı / anahtar bilgi\nİşaretli eksen seç, sonra hız ve ivmenin yönlerini bu eksene göre yaz.",
    "exam_note": "Öncelik: Orta\nGeçmiş YKS dağılımlarında bu başlıkta veya ilişkili kazanımlarda soru örnekleri görülmüştür; tekrar sıklığı yüksek gruplar kadar düzenli değildir. Etiket garanti veya yüzde tahmin değildir.\n- Negatif ivme her zaman yavaşlama demek değildir; hızın işaretiyle birlikte değerlendirilir.\n- İşaretli eksen seç, sonra hız ve ivmenin yönlerini bu eksene göre yaz."
  },
  "is-enerji-ve-guc": {
    "priority": "orta",
    "summary": "Mekanik iş, kuvvetin yer değiştirme doğrultusundaki bileşeninin yaptığı enerji aktarımıdır. Güç, işin veya enerji aktarımının zamana oranıdır.",
    "priorityReason": "Geçmiş YKS dağılımlarında bu başlıkta veya ilişkili kazanımlarda soru örnekleri görülmüştür; tekrar sıklığı yüksek gruplar kadar düzenli değildir. Etiket garanti veya yüzde tahmin değildir.",
    "objectives": [
      "Konuya ait temel kavramları ve fiziksel büyüklükleri tanımlamak.",
      "İlgili ilke, grafik veya bağıntıyı uygun koşullarda kullanmak.",
      "Verilen fiziksel durumu modelleyerek sık yapılan kavram hatalarından kaçınmak."
    ],
    "detail": "## 1. Temel fikir\nW=F·x·cosθ ve P=W/t bağıntıları kullanılır. Sabit hızda kuvvetin yaptığı net iş sıfır olabilir; tek tek kuvvetlerin işleri sıfır olmak zorunda değildir.\n\n## 2. Nasıl yorumlanır?\nKuvvet yer değiştirmeye dikse iş sıfırdır. Sürtünme kuvveti çoğu mekanik durumda mekanik enerjiyi iç enerjiye dönüştürür.\n\n## 3. Sınavda dikkat edilmesi gereken ayrım\nİş skaler büyüklüktür; kuvvetin yalnızca yer değiştirme doğrultusundaki bileşeni işe katkı verir.\n\n## 4. Kısa bağıntı / anahtar bilgi\nKuvvet-yol açısı ve net işin kinetik enerji değişimine eşitliği kritik önemdedir.",
    "exam_note": "Öncelik: Orta\nGeçmiş YKS dağılımlarında bu başlıkta veya ilişkili kazanımlarda soru örnekleri görülmüştür; tekrar sıklığı yüksek gruplar kadar düzenli değildir. Etiket garanti veya yüzde tahmin değildir.\n- İş skaler büyüklüktür; kuvvetin yalnızca yer değiştirme doğrultusundaki bileşeni işe katkı verir.\n- Kuvvet-yol açısı ve net işin kinetik enerji değişimine eşitliği kritik önemdedir."
  },
  "enerji-bicimleri": {
    "priority": "temel",
    "summary": "Enerji; iş yapabilme veya değişim oluşturabilme kapasitesidir. Kinetik, potansiyel, ısıl, kimyasal, elektriksel, ışınım ve nükleer enerji biçimleri birbirine dönüşebilir.",
    "priorityReason": "Temel destek başlığıdır. Soru sıklığına ilişkin güçlü bir tahmin iddiası taşımaz; MEB öğrenme çıktıları ve diğer fizik konularına hazırlık için çalışılmalıdır.",
    "objectives": [
      "Konuya ait temel kavramları ve fiziksel büyüklükleri tanımlamak.",
      "İlgili ilke, grafik veya bağıntıyı uygun koşullarda kullanmak.",
      "Verilen fiziksel durumu modelleyerek sık yapılan kavram hatalarından kaçınmak."
    ],
    "detail": "## 1. Temel fikir\nEnerji dönüşümlerinde toplam enerji korunur; ancak enerjinin bir bölümü çevreye dağılmış ısıya dönüşerek yararlı iş için daha az kullanılabilir hâle gelebilir.\n\n## 2. Nasıl yorumlanır?\nEnerji kaynaklarını değerlendirirken yenilenebilirlik, dönüşüm verimi, çevresel etki ve süreklilik birlikte ele alınır.\n\n## 3. Sınavda dikkat edilmesi gereken ayrım\nEnerji yoktan var olmaz veya yok olmaz; sistem ve çevre birlikte düşünülmelidir.\n\n## 4. Kısa bağıntı / anahtar bilgi\nEnerji biçimi, enerji kaynağı ve enerji dönüşümünü farklı kavramlar olarak kullan.",
    "exam_note": "Öncelik: Temel destek\nTemel destek başlığıdır. Soru sıklığına ilişkin güçlü bir tahmin iddiası taşımaz; MEB öğrenme çıktıları ve diğer fizik konularına hazırlık için çalışılmalıdır.\n- Enerji yoktan var olmaz veya yok olmaz; sistem ve çevre birlikte düşünülmelidir.\n- Enerji biçimi, enerji kaynağı ve enerji dönüşümünü farklı kavramlar olarak kullan."
  },
  "mekanik-enerji": {
    "priority": "orta",
    "summary": "Mekanik enerji, kinetik enerji ile seçilen referans düzeyine göre potansiyel enerjinin toplamıdır. Sürtünmesiz sistemde toplam mekanik enerji korunur.",
    "priorityReason": "Geçmiş YKS dağılımlarında bu başlıkta veya ilişkili kazanımlarda soru örnekleri görülmüştür; tekrar sıklığı yüksek gruplar kadar düzenli değildir. Etiket garanti veya yüzde tahmin değildir.",
    "objectives": [
      "Konuya ait temel kavramları ve fiziksel büyüklükleri tanımlamak.",
      "İlgili ilke, grafik veya bağıntıyı uygun koşullarda kullanmak.",
      "Verilen fiziksel durumu modelleyerek sık yapılan kavram hatalarından kaçınmak."
    ],
    "detail": "## 1. Temel fikir\nEk=1/2 mv², yer çekimi potansiyel enerjisi Ep=mgh ve yay potansiyeli Ep=1/2 kx² olarak yazılır. Enerji dönüşümü hız, yükseklik ve sıkışma bilgisiyle incelenir.\n\n## 2. Nasıl yorumlanır?\nSürtünme veya dış kuvvet varsa mekanik enerji değişebilir; toplam enerji yine korunur. Referans seviyesinin seçimi potansiyel enerjinin sayısal değerini değiştirir, fiziksel sonucu değiştirmez.\n\n## 3. Sınavda dikkat edilmesi gereken ayrım\nPotansiyel enerji sıfır seviyesi keyfî seçilebilir; enerji farkı fiziksel olarak önemlidir.\n\n## 4. Kısa bağıntı / anahtar bilgi\nEnerji korunumu ile mekanik enerji korunumu koşullarını ayır.",
    "exam_note": "Öncelik: Orta\nGeçmiş YKS dağılımlarında bu başlıkta veya ilişkili kazanımlarda soru örnekleri görülmüştür; tekrar sıklığı yüksek gruplar kadar düzenli değildir. Etiket garanti veya yüzde tahmin değildir.\n- Potansiyel enerji sıfır seviyesi keyfî seçilebilir; enerji farkı fiziksel olarak önemlidir.\n- Enerji korunumu ile mekanik enerji korunumu koşullarını ayır."
  },
  "enerji-kaynaklari": {
    "priority": "temel",
    "summary": "Enerji kaynakları yenilenebilir ve yenilenemez olarak sınıflandırılabilir. Güneş, rüzgâr, hidroelektrik, jeotermal ve biyokütle yenilenebilir örneklerdir; fosil yakıtlar ve nükleer yakıtlar sınırlı kaynaklardır.",
    "priorityReason": "Temel destek başlığıdır. Soru sıklığına ilişkin güçlü bir tahmin iddiası taşımaz; MEB öğrenme çıktıları ve diğer fizik konularına hazırlık için çalışılmalıdır.",
    "objectives": [
      "Konuya ait temel kavramları ve fiziksel büyüklükleri tanımlamak.",
      "İlgili ilke, grafik veya bağıntıyı uygun koşullarda kullanmak.",
      "Verilen fiziksel durumu modelleyerek sık yapılan kavram hatalarından kaçınmak."
    ],
    "detail": "## 1. Temel fikir\nKaynak seçimi yalnızca enerji miktarına göre yapılmaz; dönüşüm verimi, depolama, süreklilik, maliyet ve çevresel etki de değerlendirilir.\n\n## 2. Nasıl yorumlanır?\nGüneş ve rüzgârın üretimi hava ve zamana bağlıdır; hidroelektrik su döngüsü ve ekosistemden etkilenir. Nükleer santraller düşük doğrudan karbon salımıyla yüksek enerji yoğunluğu sağlar, ancak atık ve güvenlik yönetimi gerektirir.\n\n## 3. Sınavda dikkat edilmesi gereken ayrım\nYenilenebilir olmak çevresel etkisinin sıfır olması demek değildir; yaşam döngüsü etkileri de hesaba katılır.\n\n## 4. Kısa bağıntı / anahtar bilgi\nKaynakları avantaj-dezavantaj ve enerji dönüşümü üzerinden karşılaştır.",
    "exam_note": "Öncelik: Temel destek\nTemel destek başlığıdır. Soru sıklığına ilişkin güçlü bir tahmin iddiası taşımaz; MEB öğrenme çıktıları ve diğer fizik konularına hazırlık için çalışılmalıdır.\n- Yenilenebilir olmak çevresel etkisinin sıfır olması demek değildir; yaşam döngüsü etkileri de hesaba katılır.\n- Kaynakları avantaj-dezavantaj ve enerji dönüşümü üzerinden karşılaştır."
  },
  "basit-elektrik-devreleri": {
    "priority": "orta",
    "summary": "Basit elektrik devresi; üreteç, iletken bağlantılar, anahtar ve alıcı gibi elemanlardan oluşur. Devrenin kapalı olması akımın sürekli dolaşabilmesi için gereklidir.",
    "priorityReason": "Geçmiş YKS dağılımlarında bu başlıkta veya ilişkili kazanımlarda soru örnekleri görülmüştür; tekrar sıklığı yüksek gruplar kadar düzenli değildir. Etiket garanti veya yüzde tahmin değildir.",
    "objectives": [
      "Konuya ait temel kavramları ve fiziksel büyüklükleri tanımlamak.",
      "İlgili ilke, grafik veya bağıntıyı uygun koşullarda kullanmak.",
      "Verilen fiziksel durumu modelleyerek sık yapılan kavram hatalarından kaçınmak."
    ],
    "detail": "## 1. Temel fikir\nDevre şemasındaki semboller gerçek elemanları temsil eder. Üretecin gerilimi yükleri hareket ettiren elektriksel enerji aktarımını sağlar; anahtar devreyi açar veya kapatır.\n\n## 2. Nasıl yorumlanır?\nSeri devrede elemanlardan aynı akım geçer; paralel kollarda uçlar arasındaki gerilim aynıdır. Ölçü aletinin bağlanma biçimi ölçülen büyüklüğe göre değişir.\n\n## 3. Sınavda dikkat edilmesi gereken ayrım\nAmpermetre seri, voltmetre paralel bağlanır; ideal ampermetrenin direnci çok küçük, ideal voltmetreninki çok büyüktür.\n\n## 4. Kısa bağıntı / anahtar bilgi\nDevre şemasını okumadan önce seri-paralel bağlantı ve ölçü aleti konumunu belirle.",
    "exam_note": "Öncelik: Orta\nGeçmiş YKS dağılımlarında bu başlıkta veya ilişkili kazanımlarda soru örnekleri görülmüştür; tekrar sıklığı yüksek gruplar kadar düzenli değildir. Etiket garanti veya yüzde tahmin değildir.\n- Ampermetre seri, voltmetre paralel bağlanır; ideal ampermetrenin direnci çok küçük, ideal voltmetreninki çok büyüktür.\n- Devre şemasını okumadan önce seri-paralel bağlantı ve ölçü aleti konumunu belirle."
  },
  "elektrik-akimi": {
    "priority": "orta",
    "summary": "Elektrik akımı, bir kesitten birim zamanda geçen net elektrik yüküdür. Metal iletkenlerde hareketli yük taşıyıcıları elektronlardır; akım yönü geleneksel olarak pozitif yüklerin hareket yönü kabul edilir.",
    "priorityReason": "Geçmiş YKS dağılımlarında bu başlıkta veya ilişkili kazanımlarda soru örnekleri görülmüştür; tekrar sıklığı yüksek gruplar kadar düzenli değildir. Etiket garanti veya yüzde tahmin değildir.",
    "objectives": [
      "Konuya ait temel kavramları ve fiziksel büyüklükleri tanımlamak.",
      "İlgili ilke, grafik veya bağıntıyı uygun koşullarda kullanmak.",
      "Verilen fiziksel durumu modelleyerek sık yapılan kavram hatalarından kaçınmak."
    ],
    "detail": "## 1. Temel fikir\nI=Δq/Δt bağıntısı kullanılır. Akımın birimi amperdir; devrede kararlı durumda seri elemanlardan aynı akım geçer.\n\n## 2. Nasıl yorumlanır?\nAkım, yük miktarı ve süreyle ilişkilidir; bir elektronun tek başına sahip olduğu yükle karıştırılmaz.\n\n## 3. Sınavda dikkat edilmesi gereken ayrım\nElektronların sürüklenme yönü geleneksel akım yönüne zıttır.\n\n## 4. Kısa bağıntı / anahtar bilgi\nAkım yönü, yük işareti ve devre bağlantı tipini dikkatle ayırt et.",
    "exam_note": "Öncelik: Orta\nGeçmiş YKS dağılımlarında bu başlıkta veya ilişkili kazanımlarda soru örnekleri görülmüştür; tekrar sıklığı yüksek gruplar kadar düzenli değildir. Etiket garanti veya yüzde tahmin değildir.\n- Elektronların sürüklenme yönü geleneksel akım yönüne zıttır.\n- Akım yönü, yük işareti ve devre bağlantı tipini dikkatle ayırt et."
  },
  "ohm-yasasi": {
    "priority": "orta",
    "summary": "Ohm yasası, sıcaklık ve fiziksel koşulları sabit tutulan ohmik iletkende gerilim ile akımın doğru orantılı olduğunu belirtir. Direnç bu orantı katsayısıdır.",
    "priorityReason": "Geçmiş YKS dağılımlarında bu başlıkta veya ilişkili kazanımlarda soru örnekleri görülmüştür; tekrar sıklığı yüksek gruplar kadar düzenli değildir. Etiket garanti veya yüzde tahmin değildir.",
    "objectives": [
      "Konuya ait temel kavramları ve fiziksel büyüklükleri tanımlamak.",
      "İlgili ilke, grafik veya bağıntıyı uygun koşullarda kullanmak.",
      "Verilen fiziksel durumu modelleyerek sık yapılan kavram hatalarından kaçınmak."
    ],
    "detail": "## 1. Temel fikir\nV=I·R bağıntısı kullanılır. I-V grafiğinin eğimi eksen seçimine bağlıdır; V dikey ve I yatay ise eğim dirençtir.\n\n## 2. Nasıl yorumlanır?\nDirenç; malzeme özdirenci, uzunluk ve kesit alanına bağlıdır. R=ρL/A bağıntısında tel uzarsa direnç artar, kesit büyürse azalır.\n\n## 3. Sınavda dikkat edilmesi gereken ayrım\nOhm yasası tüm devre elemanları için her koşulda geçerli değildir; diyot gibi elemanlar doğrusal davranmayabilir.\n\n## 4. Kısa bağıntı / anahtar bilgi\nGrafik eksenlerini kontrol ederek eğimin R mi 1/R mi olduğunu belirle.",
    "exam_note": "Öncelik: Orta\nGeçmiş YKS dağılımlarında bu başlıkta veya ilişkili kazanımlarda soru örnekleri görülmüştür; tekrar sıklığı yüksek gruplar kadar düzenli değildir. Etiket garanti veya yüzde tahmin değildir.\n- Ohm yasası tüm devre elemanları için her koşulda geçerli değildir; diyot gibi elemanlar doğrusal davranmayabilir.\n- Grafik eksenlerini kontrol ederek eğimin R mi 1/R mi olduğunu belirle."
  },
  "direnclerin-baglanmasi": {
    "priority": "orta",
    "summary": "Seri bağlı dirençlerde eşdeğer direnç toplanır; paralel bağlı dirençlerde eşdeğer direnç, ters dirençlerin toplamının tersidir.",
    "priorityReason": "Geçmiş YKS dağılımlarında bu başlıkta veya ilişkili kazanımlarda soru örnekleri görülmüştür; tekrar sıklığı yüksek gruplar kadar düzenli değildir. Etiket garanti veya yüzde tahmin değildir.",
    "objectives": [
      "Konuya ait temel kavramları ve fiziksel büyüklükleri tanımlamak.",
      "İlgili ilke, grafik veya bağıntıyı uygun koşullarda kullanmak.",
      "Verilen fiziksel durumu modelleyerek sık yapılan kavram hatalarından kaçınmak."
    ],
    "detail": "## 1. Temel fikir\nSeride akım aynıdır ve gerilim paylaşılır. Paralelde uçlar arasındaki gerilim aynıdır ve akım kollara bölünür. İki direnç paralelse Req=R1R2/(R1+R2).\n\n## 2. Nasıl yorumlanır?\nParalel kol eklemek eşdeğer direnci azaltır; seri direnç eklemek artırır. Karma devrelerde sadeleştirme içten dışa yapılır.\n\n## 3. Sınavda dikkat edilmesi gereken ayrım\nBir elemanın sökülmesi veya kısa devre edilmesi diğer kollardaki akım-gerilim değerlerini değiştirebilir.\n\n## 4. Kısa bağıntı / anahtar bilgi\nSeri-paralel özelliğini yalnızca devre çiziminde yan yana durmaya göre değil, düğüm bağlantılarına göre belirle.",
    "exam_note": "Öncelik: Orta\nGeçmiş YKS dağılımlarında bu başlıkta veya ilişkili kazanımlarda soru örnekleri görülmüştür; tekrar sıklığı yüksek gruplar kadar düzenli değildir. Etiket garanti veya yüzde tahmin değildir.\n- Bir elemanın sökülmesi veya kısa devre edilmesi diğer kollardaki akım-gerilim değerlerini değiştirebilir.\n- Seri-paralel özelliğini yalnızca devre çiziminde yan yana durmaya göre değil, düğüm bağlantılarına göre belirle."
  },
  "ureteclerin-baglanmasi": {
    "priority": "orta",
    "summary": "Üreteçler seri veya paralel bağlanarak devrenin elektromotor kuvveti, iç direnci ve çalışma süresi etkilenebilir. Bağlantı yönleri toplam gerilimi belirler.",
    "priorityReason": "Geçmiş YKS dağılımlarında bu başlıkta veya ilişkili kazanımlarda soru örnekleri görülmüştür; tekrar sıklığı yüksek gruplar kadar düzenli değildir. Etiket garanti veya yüzde tahmin değildir.",
    "objectives": [
      "Konuya ait temel kavramları ve fiziksel büyüklükleri tanımlamak.",
      "İlgili ilke, grafik veya bağıntıyı uygun koşullarda kullanmak.",
      "Verilen fiziksel durumu modelleyerek sık yapılan kavram hatalarından kaçınmak."
    ],
    "detail": "## 1. Temel fikir\nÖzdeş üreteçler aynı yönde seri bağlanırsa elektromotor kuvvetleri toplanır; zıt yönlü bağlanırsa cebirsel fark alınır. Özdeş üreteçlerin paralel bağlanması ideal koşulda gerilimi değiştirmez, eşdeğer iç direnci azaltır.\n\n## 2. Nasıl yorumlanır?\nÜreteçlerin kutupları ve iç dirençleri dikkate alınmadan yalnızca sayıları toplanmaz.\n\n## 3. Sınavda dikkat edilmesi gereken ayrım\nÜreteçlerin paralel bağlantısı gerilimi iki katına çıkarmaz; seri ve paralel bağlantının etkilerini ayır.\n\n## 4. Kısa bağıntı / anahtar bilgi\nBağlantı yönü, iç direnç ve özdeş üreteç koşulunu soruda kontrol et.",
    "exam_note": "Öncelik: Orta\nGeçmiş YKS dağılımlarında bu başlıkta veya ilişkili kazanımlarda soru örnekleri görülmüştür; tekrar sıklığı yüksek gruplar kadar düzenli değildir. Etiket garanti veya yüzde tahmin değildir.\n- Üreteçlerin paralel bağlantısı gerilimi iki katına çıkarmaz; seri ve paralel bağlantının etkilerini ayır.\n- Bağlantı yönü, iç direnç ve özdeş üreteç koşulunu soruda kontrol et."
  },
  "elektrik-akimi-tehlikelerine-karsi-onlemler": {
    "priority": "temel",
    "summary": "Elektrik akımının tehlikesi; vücuttan geçen akımın büyüklüğü, süresi, izlediği yol ve temas koşullarına bağlıdır. Yalıtım ve koruma sistemleri elektrik çarpması riskini azaltır.",
    "priorityReason": "Temel destek başlığıdır. Soru sıklığına ilişkin güçlü bir tahmin iddiası taşımaz; MEB öğrenme çıktıları ve diğer fizik konularına hazırlık için çalışılmalıdır.",
    "objectives": [
      "Konuya ait temel kavramları ve fiziksel büyüklükleri tanımlamak.",
      "İlgili ilke, grafik veya bağıntıyı uygun koşullarda kullanmak.",
      "Verilen fiziksel durumu modelleyerek sık yapılan kavram hatalarından kaçınmak."
    ],
    "detail": "## 1. Temel fikir\nSigorta ve devre kesici aşırı akımda devreyi açar; kaçak akım koruma düzeneği kaçak akımı algılayarak enerjiyi kesebilir. Islak ortamda vücut direnci azalabileceğinden risk artar.\n\n## 2. Nasıl yorumlanır?\nHasarlı kabloya dokunmamak, enerjiyi güvenli biçimde kesmek ve yetkili kişiden destek almak gerekir. Elektrik yangınlarında su kullanmak tehlikeli olabilir.\n\n## 3. Sınavda dikkat edilmesi gereken ayrım\nSigorta ile kaçak akım koruma düzeneğinin görevleri aynı değildir.\n\n## 4. Kısa bağıntı / anahtar bilgi\nÖnlem sorularında yalıtım, topraklama, uygun koruma elemanı ve güvenli çalışma ilkelerini eşleştir.",
    "exam_note": "Öncelik: Temel destek\nTemel destek başlığıdır. Soru sıklığına ilişkin güçlü bir tahmin iddiası taşımaz; MEB öğrenme çıktıları ve diğer fizik konularına hazırlık için çalışılmalıdır.\n- Sigorta ile kaçak akım koruma düzeneğinin görevleri aynı değildir.\n- Önlem sorularında yalıtım, topraklama, uygun koruma elemanı ve güvenli çalışma ilkelerini eşleştir."
  },
  "topraklamanin-onemi": {
    "priority": "temel",
    "summary": "Topraklama, elektrikli cihazın iletken gövdesini düşük dirençli bir yolla toprağa bağlayarak arıza akımının güvenli biçimde akmasına yardımcı olur.",
    "priorityReason": "Temel destek başlığıdır. Soru sıklığına ilişkin güçlü bir tahmin iddiası taşımaz; MEB öğrenme çıktıları ve diğer fizik konularına hazırlık için çalışılmalıdır.",
    "objectives": [
      "Konuya ait temel kavramları ve fiziksel büyüklükleri tanımlamak.",
      "İlgili ilke, grafik veya bağıntıyı uygun koşullarda kullanmak.",
      "Verilen fiziksel durumu modelleyerek sık yapılan kavram hatalarından kaçınmak."
    ],
    "detail": "## 1. Temel fikir\nYalıtım hatasında gövdeye gerilim gelebilir. Koruma topraklaması, uygun sigorta veya kaçak akım korumasının devreyi kesmesini kolaylaştırır.\n\n## 2. Nasıl yorumlanır?\nTopraklama normal çalışma akımının cihaz gövdesinden geçmesi için yapılmaz; koruma amacı taşır.\n\n## 3. Sınavda dikkat edilmesi gereken ayrım\nNötr iletkeni ve koruma topraklama iletkeni aynı işlevde değildir.\n\n## 4. Kısa bağıntı / anahtar bilgi\nTopraklamanın temel amacı dokunma gerilimi riskini azaltmaktır.",
    "exam_note": "Öncelik: Temel destek\nTemel destek başlığıdır. Soru sıklığına ilişkin güçlü bir tahmin iddiası taşımaz; MEB öğrenme çıktıları ve diğer fizik konularına hazırlık için çalışılmalıdır.\n- Nötr iletkeni ve koruma topraklama iletkeni aynı işlevde değildir.\n- Topraklamanın temel amacı dokunma gerilimi riskini azaltmaktır."
  },
  "periyodik-hareketler": {
    "priority": "orta",
    "summary": "Periyodik hareket, eşit zaman aralıklarında kendini tekrarlayan harekettir. Periyot bir tam çevrim süresi, frekans bir saniyedeki çevrim sayısıdır.",
    "priorityReason": "Geçmiş YKS dağılımlarında bu başlıkta veya ilişkili kazanımlarda soru örnekleri görülmüştür; tekrar sıklığı yüksek gruplar kadar düzenli değildir. Etiket garanti veya yüzde tahmin değildir.",
    "objectives": [
      "Konuya ait temel kavramları ve fiziksel büyüklükleri tanımlamak.",
      "İlgili ilke, grafik veya bağıntıyı uygun koşullarda kullanmak.",
      "Verilen fiziksel durumu modelleyerek sık yapılan kavram hatalarından kaçınmak."
    ],
    "detail": "## 1. Temel fikir\nT=1/f bağıntısı kullanılır. Dairesel hareket, sarkaç ve yay-kütle sistemi periyodik harekete örnektir; hareketin periyodik olması her zaman basit harmonik olduğu anlamına gelmez.\n\n## 2. Nasıl yorumlanır?\nAçısal frekans ω=2πf olup birimi rad/s'tir. Periyot ve frekans birbirine ters orantılıdır.\n\n## 3. Sınavda dikkat edilmesi gereken ayrım\nBir tam salınımın hangi noktadan başlayıp nerede bittiğini doğru belirle.\n\n## 4. Kısa bağıntı / anahtar bilgi\nPeriyot-frekans dönüşümü ve periyodik hareket ile basit harmonik hareket ayrımı önemlidir.",
    "exam_note": "Öncelik: Orta\nGeçmiş YKS dağılımlarında bu başlıkta veya ilişkili kazanımlarda soru örnekleri görülmüştür; tekrar sıklığı yüksek gruplar kadar düzenli değildir. Etiket garanti veya yüzde tahmin değildir.\n- Bir tam salınımın hangi noktadan başlayıp nerede bittiğini doğru belirle.\n- Periyot-frekans dönüşümü ve periyodik hareket ile basit harmonik hareket ayrımı önemlidir."
  },
  "dalgalarin-temel-kavramlari": {
    "priority": "orta",
    "summary": "Dalga, enerji ve momentum aktarabilen; ortam taneciklerini denge konumları çevresinde titreştiren veya elektromanyetik alanlarda yayılan bozunumdur. Mekanik dalgalar ortam gerektirir, elektromanyetik dalgalar boşlukta da yayılır.",
    "priorityReason": "Geçmiş YKS dağılımlarında bu başlıkta veya ilişkili kazanımlarda soru örnekleri görülmüştür; tekrar sıklığı yüksek gruplar kadar düzenli değildir. Etiket garanti veya yüzde tahmin değildir.",
    "objectives": [
      "Konuya ait temel kavramları ve fiziksel büyüklükleri tanımlamak.",
      "İlgili ilke, grafik veya bağıntıyı uygun koşullarda kullanmak.",
      "Verilen fiziksel durumu modelleyerek sık yapılan kavram hatalarından kaçınmak."
    ],
    "detail": "## 1. Temel fikir\nDalga boyu λ, periyot T, frekans f ve yayılma hızı v arasında v=λf ilişkisi vardır. Bir ortamda mekanik dalganın hızı ortam özelliklerine bağlıdır.\n\n## 2. Nasıl yorumlanır?\nDalga kaynağının frekansı değişirse dalga boyu ortam hızı sabitse değişir; kaynağın genliği dalga enerjisini etkiler.\n\n## 3. Sınavda dikkat edilmesi gereken ayrım\nDalga ilerlerken ortam tanecikleri genellikle dalgayla birlikte taşınmaz; enerji aktarılır.\n\n## 4. Kısa bağıntı / anahtar bilgi\nDalga hızı, frekans ve dalga boyu ilişkisini formülle ve grafikle yorumla.",
    "exam_note": "Öncelik: Orta\nGeçmiş YKS dağılımlarında bu başlıkta veya ilişkili kazanımlarda soru örnekleri görülmüştür; tekrar sıklığı yüksek gruplar kadar düzenli değildir. Etiket garanti veya yüzde tahmin değildir.\n- Dalga ilerlerken ortam tanecikleri genellikle dalgayla birlikte taşınmaz; enerji aktarılır.\n- Dalga hızı, frekans ve dalga boyu ilişkisini formülle ve grafikle yorumla."
  },
  "dalgalarin-siniflandirilmasi": {
    "priority": "temel",
    "summary": "Dalgalar mekanik-elektromanyetik, enine-boyuna ve tek boyutlu-iki boyutlu-üç boyutlu olarak sınıflandırılabilir. Sınıflandırma dalganın taşıyıcısına ve titreşim yönüne dayanır.",
    "priorityReason": "Temel destek başlığıdır. Soru sıklığına ilişkin güçlü bir tahmin iddiası taşımaz; MEB öğrenme çıktıları ve diğer fizik konularına hazırlık için çalışılmalıdır.",
    "objectives": [
      "Konuya ait temel kavramları ve fiziksel büyüklükleri tanımlamak.",
      "İlgili ilke, grafik veya bağıntıyı uygun koşullarda kullanmak.",
      "Verilen fiziksel durumu modelleyerek sık yapılan kavram hatalarından kaçınmak."
    ],
    "detail": "## 1. Temel fikir\nEnine dalgada titreşim, yayılma yönüne diktir; boyuna dalgada paraleldir. Ses, gazlarda boyuna mekanik dalgadır; elektromanyetik dalgalar enine karakterlidir.\n\n## 2. Nasıl yorumlanır?\nSu yüzey dalgaları karmaşık hareket içerir; basit sınıflandırmada modelin hangi yönü esas aldığına dikkat edilir.\n\n## 3. Sınavda dikkat edilmesi gereken ayrım\nEnine-boyuna ayrımı dalganın ilerleme yönü ile tanecik/alan titreşim yönü arasındaki ilişkiye dayanır.\n\n## 4. Kısa bağıntı / anahtar bilgi\nÖrnek dalgayı hem ortam gereksinimi hem titreşim yönü açısından sınıflandır.",
    "exam_note": "Öncelik: Temel destek\nTemel destek başlığıdır. Soru sıklığına ilişkin güçlü bir tahmin iddiası taşımaz; MEB öğrenme çıktıları ve diğer fizik konularına hazırlık için çalışılmalıdır.\n- Enine-boyuna ayrımı dalganın ilerleme yönü ile tanecik/alan titreşim yönü arasındaki ilişkiye dayanır.\n- Örnek dalgayı hem ortam gereksinimi hem titreşim yönü açısından sınıflandır."
  },
  "dalga-yayilma-suratini-etkileyen-etmenler": {
    "priority": "orta",
    "summary": "Dalga yayılma hızı, dalganın yayıldığı ortamın fiziksel özelliklerine bağlıdır. Aynı ortamda kaynak frekansı değişse bile ideal koşullarda hız sabit kalabilir.",
    "priorityReason": "Geçmiş YKS dağılımlarında bu başlıkta veya ilişkili kazanımlarda soru örnekleri görülmüştür; tekrar sıklığı yüksek gruplar kadar düzenli değildir. Etiket garanti veya yüzde tahmin değildir.",
    "objectives": [
      "Konuya ait temel kavramları ve fiziksel büyüklükleri tanımlamak.",
      "İlgili ilke, grafik veya bağıntıyı uygun koşullarda kullanmak.",
      "Verilen fiziksel durumu modelleyerek sık yapılan kavram hatalarından kaçınmak."
    ],
    "detail": "## 1. Temel fikir\nİp dalgalarında gerilme ve birim uzunluk başına kütle; ses dalgalarında ortamın elastik özellikleri ve yoğunluğu; ışıkta ortamın kırılma indisi yayılma hızını etkiler.\n\n## 2. Nasıl yorumlanır?\nDalga bir ortamdan diğerine geçince frekans kaynağa bağlı kaldığı için değişmez; hız ve dalga boyu değişebilir.\n\n## 3. Sınavda dikkat edilmesi gereken ayrım\nFrekansın değişmesi, dalga ortam değiştirirken değil kaynak değiştiğinde veya hareketli kaynak gözlemci etkisinde beklenir.\n\n## 4. Kısa bağıntı / anahtar bilgi\nOrtam değişiminde f sabit, v ve λ birlikte değişir kuralını kullan.",
    "exam_note": "Öncelik: Orta\nGeçmiş YKS dağılımlarında bu başlıkta veya ilişkili kazanımlarda soru örnekleri görülmüştür; tekrar sıklığı yüksek gruplar kadar düzenli değildir. Etiket garanti veya yüzde tahmin değildir.\n- Frekansın değişmesi, dalga ortam değiştirirken değil kaynak değiştiğinde veya hareketli kaynak gözlemci etkisinde beklenir.\n- Ortam değişiminde f sabit, v ve λ birlikte değişir kuralını kullan."
  },
  "su-dalgalarinda-yansima-ve-kirilma": {
    "priority": "orta",
    "summary": "Su dalgaları engelden veya farklı derinlikteki bölge sınırından geçerken yön ve yayılma özellikleri değişebilir. Yansıma, dalganın geri dönmesi; kırılma, hız değişimiyle yön değiştirmesidir.",
    "priorityReason": "Geçmiş YKS dağılımlarında bu başlıkta veya ilişkili kazanımlarda soru örnekleri görülmüştür; tekrar sıklığı yüksek gruplar kadar düzenli değildir. Etiket garanti veya yüzde tahmin değildir.",
    "objectives": [
      "Konuya ait temel kavramları ve fiziksel büyüklükleri tanımlamak.",
      "İlgili ilke, grafik veya bağıntıyı uygun koşullarda kullanmak.",
      "Verilen fiziksel durumu modelleyerek sık yapılan kavram hatalarından kaçınmak."
    ],
    "detail": "## 1. Temel fikir\nYansıma açısı gelme açısına eşittir. Derinlik değişimi dalga hızını ve dalga boyunu etkileyebilir; sınırı dik geçen dalga yön değiştirmeden hız değiştirebilir.\n\n## 2. Nasıl yorumlanır?\nDalga doğrultusu sınırla açı yaparak geçtiğinde hız farkı yön değişimine neden olabilir. Frekans, kaynakla belirlendiğinden sınırda aynı kalır.\n\n## 3. Sınavda dikkat edilmesi gereken ayrım\nYansıma ile kırılmayı ve hız değişimi ile yön değişimini ayrı ayrı incele.\n\n## 4. Kısa bağıntı / anahtar bilgi\nDerinlik değişimi, hız, dalga boyu ve doğrultu etkilerini birlikte düşün.",
    "exam_note": "Öncelik: Orta\nGeçmiş YKS dağılımlarında bu başlıkta veya ilişkili kazanımlarda soru örnekleri görülmüştür; tekrar sıklığı yüksek gruplar kadar düzenli değildir. Etiket garanti veya yüzde tahmin değildir.\n- Yansıma ile kırılmayı ve hız değişimi ile yön değişimini ayrı ayrı incele.\n- Derinlik değişimi, hız, dalga boyu ve doğrultu etkilerini birlikte düşün."
  },
  "rezonans-ve-deprem": {
    "priority": "orta",
    "summary": "Rezonans, bir sistemin zorlayıcı etkinin frekansı doğal frekansına yaklaştığında salınım genliğinin büyümesidir. Deprem titreşimleri yapıların doğal frekanslarıyla örtüşürse hasar riski artabilir.",
    "priorityReason": "Geçmiş YKS dağılımlarında bu başlıkta veya ilişkili kazanımlarda soru örnekleri görülmüştür; tekrar sıklığı yüksek gruplar kadar düzenli değildir. Etiket garanti veya yüzde tahmin değildir.",
    "objectives": [
      "Konuya ait temel kavramları ve fiziksel büyüklükleri tanımlamak.",
      "İlgili ilke, grafik veya bağıntıyı uygun koşullarda kullanmak.",
      "Verilen fiziksel durumu modelleyerek sık yapılan kavram hatalarından kaçınmak."
    ],
    "detail": "## 1. Temel fikir\nSönüm, salınım enerjisini azaltarak genliği sınırlar. Tasarımda doğal frekans, zemin özellikleri, yapı rijitliği ve sönüm birlikte ele alınır.\n\n## 2. Nasıl yorumlanır?\nDeprem büyüklüğü ile bir noktadaki şiddet aynı kavram değildir. Rezonans tek başına depremi oluşturmaz; mevcut titreşim enerjisinin yapıda büyümesine yol açabilir.\n\n## 3. Sınavda dikkat edilmesi gereken ayrım\nDoğal frekans ile zorlayıcı frekans eşleşmesi rezonans koşuludur; sönüm artarsa tepe genlik düşer.\n\n## 4. Kısa bağıntı / anahtar bilgi\nRezonansı enerji üretimi değil, zorlanan sistemin verdiği güçlü yanıt olarak açıkla.",
    "exam_note": "Öncelik: Orta\nGeçmiş YKS dağılımlarında bu başlıkta veya ilişkili kazanımlarda soru örnekleri görülmüştür; tekrar sıklığı yüksek gruplar kadar düzenli değildir. Etiket garanti veya yüzde tahmin değildir.\n- Doğal frekans ile zorlayıcı frekans eşleşmesi rezonans koşuludur; sönüm artarsa tepe genlik düşer.\n- Rezonansı enerji üretimi değil, zorlanan sistemin verdiği güçlü yanıt olarak açıkla."
  },
  "serbest-dusme": {
    "priority": "orta",
    "summary": "Serbest düşme, yalnızca yer çekimi etkisindeki hareket modelidir. Hava direnci ihmal edilirse aynı konumda cisimlerin kütlesinden bağımsız olarak aynı yer çekimi ivmesiyle hareket ederler.",
    "priorityReason": "Geçmiş YKS dağılımlarında bu başlıkta veya ilişkili kazanımlarda soru örnekleri görülmüştür; tekrar sıklığı yüksek gruplar kadar düzenli değildir. Etiket garanti veya yüzde tahmin değildir.",
    "objectives": [
      "Konuya ait temel kavramları ve fiziksel büyüklükleri tanımlamak.",
      "İlgili ilke, grafik veya bağıntıyı uygun koşullarda kullanmak.",
      "Verilen fiziksel durumu modelleyerek sık yapılan kavram hatalarından kaçınmak."
    ],
    "detail": "## 1. Temel fikir\nYukarı yönü pozitif seçersen ivme -g olur; aşağı yönü pozitif seçersen +g. Düşey atışta yatay hareket yoktur ve hız zamanla değişir.\n\n## 2. Nasıl yorumlanır?\nEn yüksek noktada hız anlık olarak sıfır olsa da ivme sıfır değildir; cisim hâlâ g ivmesiyle hareket eder.\n\n## 3. Sınavda dikkat edilmesi gereken ayrım\nHava direnci varsa farklı şekil ve alanlı cisimlerin düşüşü değişebilir; ideal serbest düşme modeli kullanıldığını kontrol et.\n\n## 4. Kısa bağıntı / anahtar bilgi\nEn yüksek noktada v=0, a=g yönü aşağıdır; hız ile ivmeyi ayır.",
    "exam_note": "Öncelik: Orta\nGeçmiş YKS dağılımlarında bu başlıkta veya ilişkili kazanımlarda soru örnekleri görülmüştür; tekrar sıklığı yüksek gruplar kadar düzenli değildir. Etiket garanti veya yüzde tahmin değildir.\n- Hava direnci varsa farklı şekil ve alanlı cisimlerin düşüşü değişebilir; ideal serbest düşme modeli kullanıldığını kontrol et.\n- En yüksek noktada v=0, a=g yönü aşağıdır; hız ile ivmeyi ayır."
  },
  "iki-boyutta-sabit-ivmeli-hareket": {
    "priority": "yüksek",
    "summary": "İki boyutta sabit ivmeli hareket, yatay ve düşey bileşenlerin ortak zaman kullanılarak ayrı incelenmesidir. Hava direnci ihmal edildiğinde eğik ve yatay atışlar bu modelle çözülür.",
    "priorityReason": "Geçmiş YKS konu dağılımlarında bu başlık, tekrar eden AYT soru gruplarından biri içinde yer alır. Etiket geçmiş sınav verisine dayalı çalışma önceliğidir; ÖSYM'nin yayımladığı resmî bir çıkma olasılığı veya gelecek sınava ilişkin garanti değildir.",
    "objectives": [
      "Konuya ait temel kavramları ve fiziksel büyüklükleri tanımlamak.",
      "İlgili ilke, grafik veya bağıntıyı uygun koşullarda kullanmak.",
      "Verilen fiziksel durumu modelleyerek sık yapılan kavram hatalarından kaçınmak."
    ],
    "detail": "## 1. Temel fikir ve bileşenler\n- Hava direnci ihmal edildiğinde yatay doğrultuda ivme sıfır, düşey doğrultuda ivme yer çekimi ivmesidir. İki hareket aynı zaman aralığında gerçekleşir ancak bileşen denklemleri ayrı kurulur.\n- Başlangıç hızı yatay ve düşey bileşenlere ayrılır: v₀x=v₀cosθ, v₀y=v₀sinθ. Yatay hız sabit, düşey hız ise vᵧ=v₀sinθ−gt olur (yukarı yön pozitif seçilirse).\n\n## 2. Eğik atış bağıntıları\n- Başlangıç ve bitiş yükseklikleri aynıysa uçuş süresi T=2v₀sinθ/g, maksimum yükseklik H=v₀²sin²θ/(2g), yatay menzil R=v₀²sin(2θ)/g bağıntılarıyla bulunur.\n- Bu özel bağıntılar yalnızca aynı seviyeden atılıp aynı seviyeye düşülen ve hava direncinin ihmal edildiği durumda kullanılır. Farklı yüksekliklerde düşey konum denklemi çözülür.\n\n## 3. Yatay atış\n- Yatay hız v₀ ile h yüksekliğinden bırakılan cisim için düşey ilk hız sıfırdır. Düşme süresi t=√(2h/g), menzil x=v₀√(2h/g) olur.\n- Yatay atışta düşme süresi cismin yatay hızına değil, düşey yüksekliğine bağlıdır; yatay hız menzili belirler.\n\n## 4. Grafik ve sınav ayrımları\n- Yatay ve düşey hareket için ayrı hız-zaman ve konum-zaman bağıntısı yaz; iki eksende de aynı t kullanılır.\n- En yüksek noktada düşey hız sıfırdır, fakat düşey ivme hâlâ aşağı yönlü g'dir. Cismin toplam hızı bu noktada genellikle sıfır değildir.\n- Atış sorularında hava direnci, başlangıç yüksekliği ve bitiş seviyesinin aynı olup olmadığını ilk adımda kontrol et.",
    "exam_note": "Öncelik: Yüksek\nGeçmiş YKS konu dağılımlarında bu başlık, tekrar eden AYT soru gruplarından biri içinde yer alır. Etiket geçmiş sınav verisine dayalı çalışma önceliğidir; ÖSYM'nin yayımladığı resmî bir çıkma olasılığı veya gelecek sınava ilişkin garanti değildir.\n- Yatay ve düşey hareketi tek bir denklemde birleştirme; ortak zaman dışında bileşenleri ayrı kur.\n- Atışlarda x-y bileşenlerini, uçuş süresini ve en yüksek noktada düşey hızı sıfır alma koşulunu kullan."
  },
  "newton-hareket-yasalari": {
    "priority": "yüksek",
    "summary": "Newton'un birinci yasası net kuvvet sıfırken hızın sabit kaldığını; ikinci yasa net kuvvetin kütle ile ivmenin çarpımı olduğunu; üçüncü yasa etkileşen cisimlerin eşit büyüklükte zıt yönlü kuvvet uyguladığını belirtir.",
    "priorityReason": "Geçmiş YKS konu dağılımlarında bu başlık, tekrar eden AYT soru gruplarından biri içinde yer alır. Etiket geçmiş sınav verisine dayalı çalışma önceliğidir; ÖSYM'nin yayımladığı resmî bir çıkma olasılığı veya gelecek sınava ilişkin garanti değildir.",
    "objectives": [
      "Konuya ait temel kavramları ve fiziksel büyüklükleri tanımlamak.",
      "İlgili ilke, grafik veya bağıntıyı uygun koşullarda kullanmak.",
      "Verilen fiziksel durumu modelleyerek sık yapılan kavram hatalarından kaçınmak."
    ],
    "detail": "## 1. Temel fikir\nΣF=ma bağıntısı her cisim için ayrı uygulanır. Serbest cisim diyagramında yalnızca cisme etki eden kuvvetler çizilir; etki-tepki kuvvetleri farklı cisimlere etki eder.\n\n## 2. Nasıl yorumlanır?\nDenge, cismin durması veya sabit hızlı hareket etmesidir. Normal kuvvet her zaman ağırlığa eşit değildir; yüzey ve ivme yönüne göre belirlenir.\n\n## 3. Sınavda dikkat edilmesi gereken ayrım\nEtki-tepki kuvvetleri aynı cisim üzerinde olmadığı için birbirini dengelemez.\n\n## 4. Kısa bağıntı / anahtar bilgi\nAYT'nin temel mekanik bağıntısıdır; cisimleri ayırıp kuvvet diyagramı çizmeden işlem yapma.",
    "exam_note": "Öncelik: Yüksek\nGeçmiş YKS konu dağılımlarında bu başlık, tekrar eden AYT soru gruplarından biri içinde yer alır. Etiket geçmiş sınav verisine dayalı çalışma önceliğidir; ÖSYM'nin yayımladığı resmî bir çıkma olasılığı veya gelecek sınava ilişkin garanti değildir.\n- Etki-tepki kuvvetleri aynı cisim üzerinde olmadığı için birbirini dengelemez.\n- AYT'nin temel mekanik bağıntısıdır; cisimleri ayırıp kuvvet diyagramı çizmeden işlem yapma."
  },
  "surtunme-kuvveti": {
    "priority": "orta",
    "summary": "Sürtünme kuvveti temas yüzeyleri arasındaki göreli kayma veya kayma eğilimine karşı koyar. Statik sürtünme gereken değeri alır, maksimumu μsN; kinetik sürtünme yaklaşık μkN'dir.",
    "priorityReason": "Geçmiş YKS dağılımlarında bu başlıkta veya ilişkili kazanımlarda soru örnekleri görülmüştür; tekrar sıklığı yüksek gruplar kadar düzenli değildir. Etiket garanti veya yüzde tahmin değildir.",
    "objectives": [
      "Konuya ait temel kavramları ve fiziksel büyüklükleri tanımlamak.",
      "İlgili ilke, grafik veya bağıntıyı uygun koşullarda kullanmak.",
      "Verilen fiziksel durumu modelleyerek sık yapılan kavram hatalarından kaçınmak."
    ],
    "detail": "## 1. Temel fikir\nSürtünmenin yönü cismin hareketine değil, temas noktalarındaki göreli kayma eğilimine göre belirlenir. Eğik düzlemde ağırlık bileşenleri ve normal kuvvet ayrı hesaplanır.\n\n## 2. Nasıl yorumlanır?\nSürtünme bazı durumlarda hareketi sağlar (yürümek, tekerlek yuvarlanması); her zaman harekete zıt yönde değildir.\n\n## 3. Sınavda dikkat edilmesi gereken ayrım\nStatik sürtünme her zaman μsN değildir; bu yalnızca sınır durumunda geçerlidir.\n\n## 4. Kısa bağıntı / anahtar bilgi\nStatik ve kinetik sürtünmeyi, sürtünmenin yönünü ve maksimum değerini ayırt et.",
    "exam_note": "Öncelik: Orta\nGeçmiş YKS dağılımlarında bu başlıkta veya ilişkili kazanımlarda soru örnekleri görülmüştür; tekrar sıklığı yüksek gruplar kadar düzenli değildir. Etiket garanti veya yüzde tahmin değildir.\n- Statik sürtünme her zaman μsN değildir; bu yalnızca sınır durumunda geçerlidir.\n- Statik ve kinetik sürtünmeyi, sürtünmenin yönünü ve maksimum değerini ayırt et."
  },
  "limit-hiz": {
    "priority": "temel",
    "summary": "Akışkan direnci hızla arttığında bir süre sonra net kuvvet sıfıra yaklaşır ve cisim sabit hızla düşebilir. Bu sabit değere limit hız denir.",
    "priorityReason": "Temel destek başlığıdır. Soru sıklığına ilişkin güçlü bir tahmin iddiası taşımaz; MEB öğrenme çıktıları ve diğer fizik konularına hazırlık için çalışılmalıdır.",
    "objectives": [
      "Konuya ait temel kavramları ve fiziksel büyüklükleri tanımlamak.",
      "İlgili ilke, grafik veya bağıntıyı uygun koşullarda kullanmak.",
      "Verilen fiziksel durumu modelleyerek sık yapılan kavram hatalarından kaçınmak."
    ],
    "detail": "## 1. Temel fikir\nCisim hızlanırken ağırlık aşağı, direnç kuvveti yukarı yönlüdür. Limit hızda direnç ağırlığı dengeler; ivme sıfır ve hız sabittir.\n\n## 2. Nasıl yorumlanır?\nCisim limit hıza ulaştığında durmaz; sabit hızla hareket etmeyi sürdürür.\n\n## 3. Sınavda dikkat edilmesi gereken ayrım\nLimit hızın oluşması hava/akışkan direnci gibi hız bağımlı kuvvetlerin bulunmasına bağlıdır.\n\n## 4. Kısa bağıntı / anahtar bilgi\nNet kuvvet sıfır olduğunda hızın sıfır değil sabit olabileceğini unutma.",
    "exam_note": "Öncelik: Temel destek\nTemel destek başlığıdır. Soru sıklığına ilişkin güçlü bir tahmin iddiası taşımaz; MEB öğrenme çıktıları ve diğer fizik konularına hazırlık için çalışılmalıdır.\n- Limit hızın oluşması hava/akışkan direnci gibi hız bağımlı kuvvetlerin bulunmasına bağlıdır.\n- Net kuvvet sıfır olduğunda hızın sıfır değil sabit olabileceğini unutma."
  },
  "cembersel-hareket": {
    "priority": "yüksek",
    "summary": "Düzgün çembersel harekette süratin büyüklüğü sabit olsa da hız vektörünün yönü değiştiği için merkezcil ivme vardır. Merkezcil kuvvet, bu ivmeyi sağlayan net radyal kuvvettir.",
    "priorityReason": "Geçmiş YKS konu dağılımlarında bu başlık, tekrar eden AYT soru gruplarından biri içinde yer alır. Etiket geçmiş sınav verisine dayalı çalışma önceliğidir; ÖSYM'nin yayımladığı resmî bir çıkma olasılığı veya gelecek sınava ilişkin garanti değildir.",
    "objectives": [
      "Konuya ait temel kavramları ve fiziksel büyüklükleri tanımlamak.",
      "İlgili ilke, grafik veya bağıntıyı uygun koşullarda kullanmak.",
      "Verilen fiziksel durumu modelleyerek sık yapılan kavram hatalarından kaçınmak."
    ],
    "detail": "## 1. Temel fikir\naₘ=v²/r=ω²r ve Fₘ=mv²/r bağıntıları kullanılır. Periyot, frekans ve açısal hız arasında ω=2π/T=2πf ilişkisi vardır.\n\n## 2. Nasıl yorumlanır?\nMerkezcil kuvvet ayrı bir etkileşim türü değildir; ip gerilmesi, sürtünme, normal veya kütle çekim gibi kuvvetlerin merkez doğrultusundaki bileşkesidir.\n\n## 3. Sınavda dikkat edilmesi gereken ayrım\nSürat sabitken ivme sıfır değildir; merkezcil ivmenin yönü merkezedir.\n\n## 4. Kısa bağıntı / anahtar bilgi\nDairesel hareket yüksek önceliklidir; kuvvet diyagramında merkeze doğru net bileşkeyi belirle.\n\n## 5. Periyot, frekans ve teğetsel büyüklükler\n- Açısal hız ω=2π/T=2πf, çizgisel hız v=ωr bağıntılarıyla ilişkilidir. Merkezcil ivme aₘ=v²/r=ω²r ve net merkezcil kuvvet Fₘ=mv²/r olur.\n- Düzgün çembersel harekette teğetsel ivme sıfırdır; düzgün olmayan çembersel harekette hızın büyüklüğü değişebildiği için teğetsel ivme de bulunabilir.\n- Merkezcil kuvvet ayrı bir kuvvet türü değildir; gerçek kuvvetlerin merkeze doğru bileşkesidir.",
    "exam_note": "Öncelik: Yüksek\nGeçmiş YKS konu dağılımlarında bu başlık, tekrar eden AYT soru gruplarından biri içinde yer alır. Etiket geçmiş sınav verisine dayalı çalışma önceliğidir; ÖSYM'nin yayımladığı resmî bir çıkma olasılığı veya gelecek sınava ilişkin garanti değildir.\n- Sürat sabitken ivme sıfır değildir; merkezcil ivmenin yönü merkezedir.\n- Dairesel hareket yüksek önceliklidir; kuvvet diyagramında merkeze doğru net bileşkeyi belirle."
  },
  "elektriksel-kuvvet-ve-elektriksel-alan": {
    "priority": "orta",
    "summary": "Elektriksel kuvvet yükler arasındaki etkileşimdir; elektrik alan, bir noktadaki birim pozitif test yüküne etki edecek kuvvet olarak tanımlanır.",
    "priorityReason": "Geçmiş YKS dağılımlarında bu başlıkta veya ilişkili kazanımlarda soru örnekleri görülmüştür; tekrar sıklığı yüksek gruplar kadar düzenli değildir. Etiket garanti veya yüzde tahmin değildir.",
    "objectives": [
      "Konuya ait temel kavramları ve fiziksel büyüklükleri tanımlamak.",
      "İlgili ilke, grafik veya bağıntıyı uygun koşullarda kullanmak.",
      "Verilen fiziksel durumu modelleyerek sık yapılan kavram hatalarından kaçınmak."
    ],
    "detail": "## 1. Temel fikir\nCoulomb yasası F=k|q₁q₂|/r²; noktasal yük alanı E=k|q|/r²'dir. Alan yönü pozitif test yüküne etki edecek yöndür; pozitif yükten dışarı, negatif yüke doğrudur.\n\n## 2. Nasıl yorumlanır?\nBirden çok yükün elektrik alanı vektörel toplanır. Elektriksel kuvvet F=qE olduğundan negatif yükte kuvvet alanın ters yönündedir.\n\n## 3. Sınavda dikkat edilmesi gereken ayrım\nAlan ile kuvvet aynı kavram değildir; alan kaynak yüklerden, kuvvet test yükünün işaretinden de etkilenir.\n\n## 4. Kısa bağıntı / anahtar bilgi\nElektrik alan ve potansiyel, AYT'de çoklu yük ve yön yorumları için yüksek önceliklidir.",
    "exam_note": "Öncelik: Orta\nGeçmiş YKS dağılımlarında bu başlıkta veya ilişkili kazanımlarda soru örnekleri görülmüştür; tekrar sıklığı yüksek gruplar kadar düzenli değildir. Etiket garanti veya yüzde tahmin değildir.\n- Alan ile kuvvet aynı kavram değildir; alan kaynak yüklerden, kuvvet test yükünün işaretinden de etkilenir.\n- Elektrik alan ve potansiyel, AYT'de çoklu yük ve yön yorumları için yüksek önceliklidir."
  },
  "manyetik-alan-ve-manyetik-kuvvet": {
    "priority": "orta",
    "summary": "Manyetik alan hareketli yükler ve akımlar tarafından oluşturulur; manyetik kuvvet hareketli yüklere veya akım taşıyan iletkenlere etki edebilir.",
    "priorityReason": "Geçmiş YKS dağılımlarında bu başlıkta veya ilişkili kazanımlarda soru örnekleri görülmüştür; tekrar sıklığı yüksek gruplar kadar düzenli değildir. Etiket garanti veya yüzde tahmin değildir.",
    "objectives": [
      "Konuya ait temel kavramları ve fiziksel büyüklükleri tanımlamak.",
      "İlgili ilke, grafik veya bağıntıyı uygun koşullarda kullanmak.",
      "Verilen fiziksel durumu modelleyerek sık yapılan kavram hatalarından kaçınmak."
    ],
    "detail": "## 1. Temel fikir\nHareketli yüke F=|q|vB sinθ; tel parçasına F=BIL sinθ uygulanır. Sağ el kuralı pozitif yük veya geleneksel akım yönüne göre kullanılır.\n\n## 2. Nasıl yorumlanır?\nHız manyetik alanla paralelse manyetik kuvvet sıfır; dikse maksimumdur. Manyetik kuvvet hızın yönüne dik olduğundan tek başına iş yapmaz ve süratin büyüklüğünü değiştirmez.\n\n## 3. Sınavda dikkat edilmesi gereken ayrım\nNegatif yükte kuvvet yönü pozitif yük için bulunan yönün tersidir.\n\n## 4. Kısa bağıntı / anahtar bilgi\nAçı, yükün işareti ve sağ el kuralını birlikte kontrol et.",
    "exam_note": "Öncelik: Orta\nGeçmiş YKS dağılımlarında bu başlıkta veya ilişkili kazanımlarda soru örnekleri görülmüştür; tekrar sıklığı yüksek gruplar kadar düzenli değildir. Etiket garanti veya yüzde tahmin değildir.\n- Negatif yükte kuvvet yönü pozitif yük için bulunan yönün tersidir.\n- Açı, yükün işareti ve sağ el kuralını birlikte kontrol et."
  },
  "induksiyon-akimi": {
    "priority": "yüksek",
    "summary": "Elektromanyetik indüksiyon, bir devreden geçen manyetik akının değişmesiyle indüksiyon elektromotor kuvveti oluşmasıdır. Akı; alan, yüzey yönelimi ve manyetik alanla ilişkilidir.",
    "priorityReason": "Geçmiş YKS konu dağılımlarında bu başlık, tekrar eden AYT soru gruplarından biri içinde yer alır. Etiket geçmiş sınav verisine dayalı çalışma önceliğidir; ÖSYM'nin yayımladığı resmî bir çıkma olasılığı veya gelecek sınava ilişkin garanti değildir.",
    "objectives": [
      "Konuya ait temel kavramları ve fiziksel büyüklükleri tanımlamak.",
      "İlgili ilke, grafik veya bağıntıyı uygun koşullarda kullanmak.",
      "Verilen fiziksel durumu modelleyerek sık yapılan kavram hatalarından kaçınmak."
    ],
    "detail": "## 1. Temel fikir\nFaraday yasası indüklenen emk büyüklüğünü akı değişim hızına bağlar. Lenz yasası oluşan akımın, kendisini doğuran akı değişimine karşı koyacak yönde olduğunu belirtir.\n\n## 2. Nasıl yorumlanır?\nMıknatısı bobine yaklaştırma-uzaklaştırma veya bobini alan içinde döndürme akıyı değiştirebilir. Akı değişmiyorsa indüksiyon emk'si oluşmaz.\n\n## 3. Sınavda dikkat edilmesi gereken ayrım\nLenz yasası manyetik alanın kendisine değil, akıdaki değişime karşı koyar.\n\n## 4. Kısa bağıntı / anahtar bilgi\nİndüksiyon yön sorularında önce akı artıyor mu azalıyor mu belirle, sonra Lenz kuralını uygula.\n\n## 5. Manyetik akı ve Faraday yasası\n- Düzgün manyetik alanda düz bir yüzey için manyetik akı Φ=B·A·cosθ biçiminde yazılır. θ, manyetik alan ile yüzeyin alan vektörü arasındaki açıdır.\n- N sarımlı bobinde indüklenen emk ε=−N·ΔΦ/Δt bağıntısıyla ifade edilir. Eksi işareti Lenz yasasının yön bilgisini temsil eder.\n- Akı; B alanı, yüzey alanı veya yüzeyin yönelimi değiştirilerek değiştirilebilir. Yalnızca mıknatısın var olması indüksiyon için yeterli değildir; akı değişmelidir.",
    "exam_note": "Öncelik: Yüksek\nGeçmiş YKS konu dağılımlarında bu başlık, tekrar eden AYT soru gruplarından biri içinde yer alır. Etiket geçmiş sınav verisine dayalı çalışma önceliğidir; ÖSYM'nin yayımladığı resmî bir çıkma olasılığı veya gelecek sınava ilişkin garanti değildir.\n- Lenz yasası manyetik alanın kendisine değil, akıdaki değişime karşı koyar.\n- İndüksiyon yön sorularında önce akı artıyor mu azalıyor mu belirle, sonra Lenz kuralını uygula."
  },
  "transformatorler": {
    "priority": "yüksek",
    "summary": "Transformatör, alternatif akımda değişen manyetik akı aracılığıyla bir bobinden diğerine enerji aktararak gerilimi yükselten veya düşüren aygıttır.",
    "priorityReason": "Geçmiş YKS konu dağılımlarında bu başlık, tekrar eden AYT soru gruplarından biri içinde yer alır. Etiket geçmiş sınav verisine dayalı çalışma önceliğidir; ÖSYM'nin yayımladığı resmî bir çıkma olasılığı veya gelecek sınava ilişkin garanti değildir.",
    "objectives": [
      "Konuya ait temel kavramları ve fiziksel büyüklükleri tanımlamak.",
      "İlgili ilke, grafik veya bağıntıyı uygun koşullarda kullanmak.",
      "Verilen fiziksel durumu modelleyerek sık yapılan kavram hatalarından kaçınmak."
    ],
    "detail": "## 1. Temel fikir\nİdeal transformatörde Vs/Vp=Ns/Np ve güç korunumu nedeniyle VsIs≈VpIp'dir. Sarım sayısı fazla olan bobinde gerilim büyük, akım küçüktür.\n\n## 2. Nasıl yorumlanır?\nTransformatörler frekansı değiştirmez; doğru akımda sürekli değişen manyetik akı oluşmadığı için normal çalışma gerçekleşmez.\n\n## 3. Sınavda dikkat edilmesi gereken ayrım\nGerilimi yükselten transformatörde akımın ideal koşulda azaldığını unutma.\n\n## 4. Kısa bağıntı / anahtar bilgi\nSarım-gerilim ve akım-güç ilişkilerini birlikte yorumla.",
    "exam_note": "Öncelik: Yüksek\nGeçmiş YKS konu dağılımlarında bu başlık, tekrar eden AYT soru gruplarından biri içinde yer alır. Etiket geçmiş sınav verisine dayalı çalışma önceliğidir; ÖSYM'nin yayımladığı resmî bir çıkma olasılığı veya gelecek sınava ilişkin garanti değildir.\n- Gerilimi yükselten transformatörde akımın ideal koşulda azaldığını unutma.\n- Sarım-gerilim ve akım-güç ilişkilerini birlikte yorumla."
  },
  "isik-siddeti-isik-akisi-ve-aydinlanma": {
    "priority": "orta",
    "summary": "Işık şiddeti belirli yöndeki ışık akısının katı açıya oranı; ışık akısı kaynaktan yayılan görünür ışık miktarı; aydınlanma ise birim yüzeye düşen ışık akısıdır.",
    "priorityReason": "Geçmiş YKS dağılımlarında bu başlıkta veya ilişkili kazanımlarda soru örnekleri görülmüştür; tekrar sıklığı yüksek gruplar kadar düzenli değildir. Etiket garanti veya yüzde tahmin değildir.",
    "objectives": [
      "Konuya ait temel kavramları ve fiziksel büyüklükleri tanımlamak.",
      "İlgili ilke, grafik veya bağıntıyı uygun koşullarda kullanmak.",
      "Verilen fiziksel durumu modelleyerek sık yapılan kavram hatalarından kaçınmak."
    ],
    "detail": "## 1. Temel fikir\nNoktasal kaynakta yüzeye dik aydınlanma yaklaşık E=I/r²; ışın yüzey normaliyle θ açısı yaparsa kosinüs etkisi eklenir. Uzaklık iki katına çıkarsa aydınlanma dörtte bire düşer.\n\n## 2. Nasıl yorumlanır?\nIşık şiddeti kaynak ve yönle, aydınlanma yüzeye gelen ışıkla ilgilidir. Yüzeyin eğimi aydınlanmayı etkiler.\n\n## 3. Sınavda dikkat edilmesi gereken ayrım\nIşık şiddeti ile aydınlanmayı aynı birim ve kavram gibi kullanma.\n\n## 4. Kısa bağıntı / anahtar bilgi\nTers kare ve kosinüs bağıntılarında uzaklık ile açı koşullarını belirle.",
    "exam_note": "Öncelik: Orta\nGeçmiş YKS dağılımlarında bu başlıkta veya ilişkili kazanımlarda soru örnekleri görülmüştür; tekrar sıklığı yüksek gruplar kadar düzenli değildir. Etiket garanti veya yüzde tahmin değildir.\n- Işık şiddeti ile aydınlanmayı aynı birim ve kavram gibi kullanma.\n- Ters kare ve kosinüs bağıntılarında uzaklık ile açı koşullarını belirle."
  },
  "duzlem-aynalar": {
    "priority": "orta",
    "summary": "Düzlem aynada görüntü sanal, düz ve cisimle aynı boydadır; aynaya uzaklığı cismin aynaya uzaklığına eşittir.",
    "priorityReason": "Geçmiş YKS dağılımlarında bu başlıkta veya ilişkili kazanımlarda soru örnekleri görülmüştür; tekrar sıklığı yüksek gruplar kadar düzenli değildir. Etiket garanti veya yüzde tahmin değildir.",
    "objectives": [
      "Konuya ait temel kavramları ve fiziksel büyüklükleri tanımlamak.",
      "İlgili ilke, grafik veya bağıntıyı uygun koşullarda kullanmak.",
      "Verilen fiziksel durumu modelleyerek sık yapılan kavram hatalarından kaçınmak."
    ],
    "detail": "## 1. Temel fikir\nGörüntü aynanın arkasında, cisimle simetrik konumdadır. Görüş alanı, ışının yansıma yasasına göre aynadan göze ulaşmasıyla incelenir.\n\n## 2. Nasıl yorumlanır?\nSağ-sol tersliği fiziksel bir dönme değildir; aynaya göre derinlik doğrultusunda simetri söz konusudur.\n\n## 3. Sınavda dikkat edilmesi gereken ayrım\nGörüntü sanal olduğu için ekrana düşürülemez; görüntü uzaklığı ayna arkasında ölçülür.\n\n## 4. Kısa bağıntı / anahtar bilgi\nIşın çizimi ve görüş alanı problemlerinde yansıma normalini kullan.",
    "exam_note": "Öncelik: Orta\nGeçmiş YKS dağılımlarında bu başlıkta veya ilişkili kazanımlarda soru örnekleri görülmüştür; tekrar sıklığı yüksek gruplar kadar düzenli değildir. Etiket garanti veya yüzde tahmin değildir.\n- Görüntü sanal olduğu için ekrana düşürülemez; görüntü uzaklığı ayna arkasında ölçülür.\n- Işın çizimi ve görüş alanı problemlerinde yansıma normalini kullan."
  },
  "kuresel-aynalar": {
    "priority": "orta",
    "summary": "Küresel aynalar çukur ve tümsek olarak ikiye ayrılır. Çukur ayna yakın konumda gerçek veya sanal görüntü oluşturabilir; tümsek ayna her zaman sanal, düz ve küçültülmüş görüntü verir.",
    "priorityReason": "Geçmiş YKS dağılımlarında bu başlıkta veya ilişkili kazanımlarda soru örnekleri görülmüştür; tekrar sıklığı yüksek gruplar kadar düzenli değildir. Etiket garanti veya yüzde tahmin değildir.",
    "objectives": [
      "Konuya ait temel kavramları ve fiziksel büyüklükleri tanımlamak.",
      "İlgili ilke, grafik veya bağıntıyı uygun koşullarda kullanmak.",
      "Verilen fiziksel durumu modelleyerek sık yapılan kavram hatalarından kaçınmak."
    ],
    "detail": "## 1. Temel fikir\nAyna bağıntısı 1/f=1/do+1/di; büyütme M=−di/do olarak kullanılır. Odak uzaklığı eğrilik yarıçapının yarısıdır: f=R/2.\n\n## 2. Nasıl yorumlanır?\nGörüntü türü ve yönü cismin odak ve merkez konumuna göre değişir. İşaret kuralı kullanılan kaynakla tutarlı uygulanmalıdır.\n\n## 3. Sınavda dikkat edilmesi gereken ayrım\nÇukur aynada cisim odakla ayna arasındaysa görüntü sanaldır ve büyüktür; tümsek aynada görüntü daima küçüktür.\n\n## 4. Kısa bağıntı / anahtar bilgi\nIşın çizimleri ile ayna bağıntısını birlikte öğren; işaret kuralını soruda sabitle.",
    "exam_note": "Öncelik: Orta\nGeçmiş YKS dağılımlarında bu başlıkta veya ilişkili kazanımlarda soru örnekleri görülmüştür; tekrar sıklığı yüksek gruplar kadar düzenli değildir. Etiket garanti veya yüzde tahmin değildir.\n- Çukur aynada cisim odakla ayna arasındaysa görüntü sanaldır ve büyüktür; tümsek aynada görüntü daima küçüktür.\n- Işın çizimleri ile ayna bağıntısını birlikte öğren; işaret kuralını soruda sabitle."
  },
  "kirilma": {
    "priority": "orta",
    "summary": "Işık bir ortamdan başka ortama geçerken hızı değiştiği için doğrultusu değişebilir; bu olaya kırılma denir. Frekans kaynak tarafından belirlendiği için sınırda değişmez.",
    "priorityReason": "Geçmiş YKS dağılımlarında bu başlıkta veya ilişkili kazanımlarda soru örnekleri görülmüştür; tekrar sıklığı yüksek gruplar kadar düzenli değildir. Etiket garanti veya yüzde tahmin değildir.",
    "objectives": [
      "Konuya ait temel kavramları ve fiziksel büyüklükleri tanımlamak.",
      "İlgili ilke, grafik veya bağıntıyı uygun koşullarda kullanmak.",
      "Verilen fiziksel durumu modelleyerek sık yapılan kavram hatalarından kaçınmak."
    ],
    "detail": "## 1. Temel fikir\nSnell yasası n₁sinθ₁=n₂sinθ₂. Kırılma indisi n=c/v'dir. Işık optikçe yoğun ortama geçerken normale yaklaşır; az yoğun ortama geçerken normalden uzaklaşır.\n\n## 2. Nasıl yorumlanır?\nNormal doğrultusunda gelen ışığın doğrultusu değişmez ama hızı ve dalga boyu değişebilir. Tam yansıma için ışık optikçe yoğun ortamdan az yoğun ortama gitmeli ve kritik açı aşılmalıdır.\n\n## 3. Sınavda dikkat edilmesi gereken ayrım\nAçıları yüzeyden değil normale göre ölç; hız ve dalga boyunun aynı anda nasıl değiştiğini unutma.\n\n## 4. Kısa bağıntı / anahtar bilgi\nSnell yasası, kritik açı ve tam yansıma kavramlarını ilişkilendir.",
    "exam_note": "Öncelik: Orta\nGeçmiş YKS dağılımlarında bu başlıkta veya ilişkili kazanımlarda soru örnekleri görülmüştür; tekrar sıklığı yüksek gruplar kadar düzenli değildir. Etiket garanti veya yüzde tahmin değildir.\n- Açıları yüzeyden değil normale göre ölç; hız ve dalga boyunun aynı anda nasıl değiştiğini unutma.\n- Snell yasası, kritik açı ve tam yansıma kavramlarını ilişkilendir."
  },
  "gorunur-derinlik": {
    "priority": "orta",
    "summary": "Kırılma nedeniyle su içindeki cisimler gerçek konumlarından daha yüzeydeymiş gibi görünür. Göz, ışığın doğrusal geldiğini varsayarak görüntü konumunu uzantı üzerinden algılar.",
    "priorityReason": "Geçmiş YKS dağılımlarında bu başlıkta veya ilişkili kazanımlarda soru örnekleri görülmüştür; tekrar sıklığı yüksek gruplar kadar düzenli değildir. Etiket garanti veya yüzde tahmin değildir.",
    "objectives": [
      "Konuya ait temel kavramları ve fiziksel büyüklükleri tanımlamak.",
      "İlgili ilke, grafik veya bağıntıyı uygun koşullarda kullanmak.",
      "Verilen fiziksel durumu modelleyerek sık yapılan kavram hatalarından kaçınmak."
    ],
    "detail": "## 1. Temel fikir\nYaklaşık dik bakışta görünür derinlik = gerçek derinlik/n (cisim daha yoğun ortamdaysa ve göz havadaysa). Görünür uzaklık, geliş açısı ve ortamların kırılma indisinden etkilenir.\n\n## 2. Nasıl yorumlanır?\nBalık su yüzeyine daha yakın görünür; gözlemci havadaysa ışık sudan havaya geçerken normalden uzaklaşır.\n\n## 3. Sınavda dikkat edilmesi gereken ayrım\nBağıntı küçük açılı/dik bakış yaklaşımıdır; her geliş açısı için aynı basit oran kullanılmaz.\n\n## 4. Kısa bağıntı / anahtar bilgi\nGerçek ve görünür derinlik kavramlarını kırılma yönüyle eşleştir.",
    "exam_note": "Öncelik: Orta\nGeçmiş YKS dağılımlarında bu başlıkta veya ilişkili kazanımlarda soru örnekleri görülmüştür; tekrar sıklığı yüksek gruplar kadar düzenli değildir. Etiket garanti veya yüzde tahmin değildir.\n- Bağıntı küçük açılı/dik bakış yaklaşımıdır; her geliş açısı için aynı basit oran kullanılmaz.\n- Gerçek ve görünür derinlik kavramlarını kırılma yönüyle eşleştir."
  },
  "fiber-optik": {
    "priority": "temel",
    "summary": "Fiber optik kablolar ışığı çekirdek içinde tam yansıma ile yönlendirerek bilgi taşır. Çekirdeğin kırılma indisi kılıfınkinden büyük olmalıdır.",
    "priorityReason": "Temel destek başlığıdır. Soru sıklığına ilişkin güçlü bir tahmin iddiası taşımaz; MEB öğrenme çıktıları ve diğer fizik konularına hazırlık için çalışılmalıdır.",
    "objectives": [
      "Konuya ait temel kavramları ve fiziksel büyüklükleri tanımlamak.",
      "İlgili ilke, grafik veya bağıntıyı uygun koşullarda kullanmak.",
      "Verilen fiziksel durumu modelleyerek sık yapılan kavram hatalarından kaçınmak."
    ],
    "detail": "## 1. Temel fikir\nIşık yeterli açıyla çekirdek-kılıf sınırına geldiğinde tam yansıma gerçekleşir ve ışık kablo boyunca ilerler. Veri, ışık darbeleriyle kodlanabilir.\n\n## 2. Nasıl yorumlanır?\nFiber optik; haberleşme, endoskopi ve hassas algılayıcılarda kullanılır. Bükülme ve kayıplar iletim kalitesini etkiler.\n\n## 3. Sınavda dikkat edilmesi gereken ayrım\nTam yansıma için yoğun ortamdan az yoğun ortama geçiş eğilimi ve kritik açı koşulu gerekir.\n\n## 4. Kısa bağıntı / anahtar bilgi\nFiber optik sorularında kırılma indisi sıralaması ve kritik açı temelidir.",
    "exam_note": "Öncelik: Temel destek\nTemel destek başlığıdır. Soru sıklığına ilişkin güçlü bir tahmin iddiası taşımaz; MEB öğrenme çıktıları ve diğer fizik konularına hazırlık için çalışılmalıdır.\n- Tam yansıma için yoğun ortamdan az yoğun ortama geçiş eğilimi ve kritik açı koşulu gerekir.\n- Fiber optik sorularında kırılma indisi sıralaması ve kritik açı temelidir."
  },
  "prizmalar": {
    "priority": "orta",
    "summary": "Prizma, ışığın kırılarak yön değiştirmesine ve beyaz ışığın dalga boylarına göre ayrışmasına neden olabilir. Dispersiyon, kırılma indisinin dalga boyuna bağlı olmasıdır.",
    "priorityReason": "Geçmiş YKS dağılımlarında bu başlıkta veya ilişkili kazanımlarda soru örnekleri görülmüştür; tekrar sıklığı yüksek gruplar kadar düzenli değildir. Etiket garanti veya yüzde tahmin değildir.",
    "objectives": [
      "Konuya ait temel kavramları ve fiziksel büyüklükleri tanımlamak.",
      "İlgili ilke, grafik veya bağıntıyı uygun koşullarda kullanmak.",
      "Verilen fiziksel durumu modelleyerek sık yapılan kavram hatalarından kaçınmak."
    ],
    "detail": "## 1. Temel fikir\nNormal dispersiyonda mor ışık camda kırmızıdan daha fazla sapar; beyaz ışık farklı renk bileşenlerine ayrılır. Prizmanın geometrisi ve geliş açısı toplam sapmayı etkiler.\n\n## 2. Nasıl yorumlanır?\nRenklerin farklı sapması ışığın hızının ortam içinde farklı dalga boylarında farklı olmasından kaynaklanır.\n\n## 3. Sınavda dikkat edilmesi gereken ayrım\nPrizma ışığı yalnızca renklere ayırmaz; tek renk ışığın da doğrultusunu değiştirir.\n\n## 4. Kısa bağıntı / anahtar bilgi\nKırmızı-mor kırılma ve sapma karşılaştırmasında normal dispersiyon koşulunu belirt.",
    "exam_note": "Öncelik: Orta\nGeçmiş YKS dağılımlarında bu başlıkta veya ilişkili kazanımlarda soru örnekleri görülmüştür; tekrar sıklığı yüksek gruplar kadar düzenli değildir. Etiket garanti veya yüzde tahmin değildir.\n- Prizma ışığı yalnızca renklere ayırmaz; tek renk ışığın da doğrultusunu değiştirir.\n- Kırmızı-mor kırılma ve sapma karşılaştırmasında normal dispersiyon koşulunu belirt."
  },
  "mercekler": {
    "priority": "orta",
    "summary": "İnce kenarlı mercek ışınları toplar, kalın kenarlı mercek dağıtır. Merceğin görüntü türü cismin odak uzaklığına göre konumuna bağlıdır.",
    "priorityReason": "Geçmiş YKS dağılımlarında bu başlıkta veya ilişkili kazanımlarda soru örnekleri görülmüştür; tekrar sıklığı yüksek gruplar kadar düzenli değildir. Etiket garanti veya yüzde tahmin değildir.",
    "objectives": [
      "Konuya ait temel kavramları ve fiziksel büyüklükleri tanımlamak.",
      "İlgili ilke, grafik veya bağıntıyı uygun koşullarda kullanmak.",
      "Verilen fiziksel durumu modelleyerek sık yapılan kavram hatalarından kaçınmak."
    ],
    "detail": "## 1. Temel fikir\nMercek bağıntısı 1/f=1/do+1/di; büyütme M=−di/do. İnce kenarlı mercekte cisim odak dışında gerçek görüntü verebilir; odak içinde sanal ve büyütülmüş görüntü oluşur.\n\n## 2. Nasıl yorumlanır?\nKalın kenarlı mercek gerçek cisim için daima sanal, düz ve küçültülmüş görüntü oluşturur. İşaret kuralları aynalarla benzer biçimde tutarlı kullanılmalıdır.\n\n## 3. Sınavda dikkat edilmesi gereken ayrım\nGörüntü konumu, büyüklüğü ve yönü birlikte bulunmalıdır; yalnızca gerçek/sanal demek yeterli değildir.\n\n## 4. Kısa bağıntı / anahtar bilgi\nMercek ışınları ve bağıntı soruları yüksek önceliklidir; odak noktası durumlarını çizerek öğren.",
    "exam_note": "Öncelik: Orta\nGeçmiş YKS dağılımlarında bu başlıkta veya ilişkili kazanımlarda soru örnekleri görülmüştür; tekrar sıklığı yüksek gruplar kadar düzenli değildir. Etiket garanti veya yüzde tahmin değildir.\n- Görüntü konumu, büyüklüğü ve yönü birlikte bulunmalıdır; yalnızca gerçek/sanal demek yeterli değildir.\n- Mercek ışınları ve bağıntı soruları yüksek önceliklidir; odak noktası durumlarını çizerek öğren."
  },
  "tork": {
    "priority": "orta",
    "summary": "Tork, kuvvetin bir eksen çevresinde döndürme etkisidir. Kuvvetin büyüklüğü kadar dönme eksenine olan dik uzaklığı ve kuvvet doğrultusu da önemlidir.",
    "priorityReason": "Geçmiş YKS dağılımlarında bu başlıkta veya ilişkili kazanımlarda soru örnekleri görülmüştür; tekrar sıklığı yüksek gruplar kadar düzenli değildir. Etiket garanti veya yüzde tahmin değildir.",
    "objectives": [
      "Konuya ait temel kavramları ve fiziksel büyüklükleri tanımlamak.",
      "İlgili ilke, grafik veya bağıntıyı uygun koşullarda kullanmak.",
      "Verilen fiziksel durumu modelleyerek sık yapılan kavram hatalarından kaçınmak."
    ],
    "detail": "## 1. Temel fikir\nτ=rFsinθ veya kuvvet kolu × dik kuvvet bileşeni kullanılır. Denge için net tork sıfır olmalıdır; saat yönü ve tersi için işaret seçilir.\n\n## 2. Nasıl yorumlanır?\nAynı kuvvet daha uzun moment koluyla daha büyük tork oluşturur. Kuvvetin doğrultusu eksenden geçiyorsa tork sıfırdır.\n\n## 3. Sınavda dikkat edilmesi gereken ayrım\nTorku kuvvet ile uzaklığın her durumda düz çarpımı olarak alma; dik bileşen gerekir.\n\n## 4. Kısa bağıntı / anahtar bilgi\nTork, denge ve kaldıraç problemlerinin temelidir; ekseni seçip moment kollarını çiz.",
    "exam_note": "Öncelik: Orta\nGeçmiş YKS dağılımlarında bu başlıkta veya ilişkili kazanımlarda soru örnekleri görülmüştür; tekrar sıklığı yüksek gruplar kadar düzenli değildir. Etiket garanti veya yüzde tahmin değildir.\n- Torku kuvvet ile uzaklığın her durumda düz çarpımı olarak alma; dik bileşen gerekir.\n- Tork, denge ve kaldıraç problemlerinin temelidir; ekseni seçip moment kollarını çiz."
  },
  "denge": {
    "priority": "orta",
    "summary": "Bir cismin öteleme ve dönme dengesi için net kuvvet ve seçilen eksene göre net tork sıfır olmalıdır. Denge hâlinde cisim durabilir veya sabit hızla hareket edebilir.",
    "priorityReason": "Geçmiş YKS dağılımlarında bu başlıkta veya ilişkili kazanımlarda soru örnekleri görülmüştür; tekrar sıklığı yüksek gruplar kadar düzenli değildir. Etiket garanti veya yüzde tahmin değildir.",
    "objectives": [
      "Konuya ait temel kavramları ve fiziksel büyüklükleri tanımlamak.",
      "İlgili ilke, grafik veya bağıntıyı uygun koşullarda kullanmak.",
      "Verilen fiziksel durumu modelleyerek sık yapılan kavram hatalarından kaçınmak."
    ],
    "detail": "## 1. Temel fikir\nΣF=0 ve Στ=0 koşulları kullanılır. Bir eksen etrafındaki torkları yazmak, bilinmeyen kuvvetleri azaltabilir; ağırlığın uygulama noktası kütle merkezidir.\n\n## 2. Nasıl yorumlanır?\nDestek kuvvetleri cismin temas ettiği yüzeye diktir; ip gerilmesi ip doğrultusundadır. Devrilme sınırında destek alanının kenarı dönme ekseni olur.\n\n## 3. Sınavda dikkat edilmesi gereken ayrım\nYalnızca ΣF=0 yazmak dönme dengesini garanti etmez; iki denge koşulu birlikte sağlanmalıdır.\n\n## 4. Kısa bağıntı / anahtar bilgi\nDenge sorularında kuvvet diyagramı, kütle merkezi ve tork işaretleri yüksek önceliktedir.",
    "exam_note": "Öncelik: Orta\nGeçmiş YKS dağılımlarında bu başlıkta veya ilişkili kazanımlarda soru örnekleri görülmüştür; tekrar sıklığı yüksek gruplar kadar düzenli değildir. Etiket garanti veya yüzde tahmin değildir.\n- Yalnızca ΣF=0 yazmak dönme dengesini garanti etmez; iki denge koşulu birlikte sağlanmalıdır.\n- Denge sorularında kuvvet diyagramı, kütle merkezi ve tork işaretleri yüksek önceliktedir."
  },
  "itme-ve-momentum": {
    "priority": "orta",
    "summary": "Momentum, kütle ile hızın çarpımı olan vektörel büyüklüktür. İtme, net kuvvetin zaman boyunca etkisinin momentum değişimine eşit ölçüsüdür.",
    "priorityReason": "Geçmiş YKS dağılımlarında bu başlıkta veya ilişkili kazanımlarda soru örnekleri görülmüştür; tekrar sıklığı yüksek gruplar kadar düzenli değildir. Etiket garanti veya yüzde tahmin değildir.",
    "objectives": [
      "Konuya ait temel kavramları ve fiziksel büyüklükleri tanımlamak.",
      "İlgili ilke, grafik veya bağıntıyı uygun koşullarda kullanmak.",
      "Verilen fiziksel durumu modelleyerek sık yapılan kavram hatalarından kaçınmak."
    ],
    "detail": "## 1. Temel fikir\np=mv ve J=FnetΔt=Δp bağıntısı sabit kuvvette kullanılır. Kuvvet-zaman grafiğinin altında kalan işaretli alan itmedir.\n\n## 2. Nasıl yorumlanır?\nÇarpışma ve patlama olaylarında dış kuvvetin etkisi kısa sürede küçükse sistem momentumu yaklaşık korunur.\n\n## 3. Sınavda dikkat edilmesi gereken ayrım\nMomentum vektördür; hızın yönü değişirse momentumun yönü de değişir.\n\n## 4. Kısa bağıntı / anahtar bilgi\nİtme-momentum grafikleri ve vektörel işaretler AYT'de sık kullanılan yorumlardır.",
    "exam_note": "Öncelik: Orta\nGeçmiş YKS dağılımlarında bu başlıkta veya ilişkili kazanımlarda soru örnekleri görülmüştür; tekrar sıklığı yüksek gruplar kadar düzenli değildir. Etiket garanti veya yüzde tahmin değildir.\n- Momentum vektördür; hızın yönü değişirse momentumun yönü de değişir.\n- İtme-momentum grafikleri ve vektörel işaretler AYT'de sık kullanılan yorumlardır."
  },
  "momentumun-korunumu": {
    "priority": "orta",
    "summary": "Bir sisteme etki eden net dış kuvvet sıfırsa sistemin toplam momentumu korunur. Çarpışma ve patlamalarda iç kuvvetler sistem toplam momentumunu değiştirmez.",
    "priorityReason": "Geçmiş YKS dağılımlarında bu başlıkta veya ilişkili kazanımlarda soru örnekleri görülmüştür; tekrar sıklığı yüksek gruplar kadar düzenli değildir. Etiket garanti veya yüzde tahmin değildir.",
    "objectives": [
      "Konuya ait temel kavramları ve fiziksel büyüklükleri tanımlamak.",
      "İlgili ilke, grafik veya bağıntıyı uygun koşullarda kullanmak.",
      "Verilen fiziksel durumu modelleyerek sık yapılan kavram hatalarından kaçınmak."
    ],
    "detail": "## 1. Temel fikir\nÖnce sistemi belirle, sonra seçilen eksende başlangıç ve son momentum toplamlarını eşitle. Esnek çarpışmada momentum ve kinetik enerji korunur; esnek olmayan çarpışmada kinetik enerji korunmayabilir.\n\n## 2. Nasıl yorumlanır?\nBirlikte hareket eden cisimlerde ortak son hız bulunur. Patlamada başlangıçta durgun sistemin toplam son momentumu sıfır kalır.\n\n## 3. Sınavda dikkat edilmesi gereken ayrım\nMomentum korunumu için dış kuvvetin sıfır olması veya olay süresince itmesinin ihmal edilebilir olması gerekir.\n\n## 4. Kısa bağıntı / anahtar bilgi\nSistem sınırı ve dış itme kontrolü yap; momentum ve kinetik enerji korunumu aynı koşul değildir.",
    "exam_note": "Öncelik: Orta\nGeçmiş YKS dağılımlarında bu başlıkta veya ilişkili kazanımlarda soru örnekleri görülmüştür; tekrar sıklığı yüksek gruplar kadar düzenli değildir. Etiket garanti veya yüzde tahmin değildir.\n- Momentum korunumu için dış kuvvetin sıfır olması veya olay süresince itmesinin ihmal edilebilir olması gerekir.\n- Sistem sınırı ve dış itme kontrolü yap; momentum ve kinetik enerji korunumu aynı koşul değildir."
  },
  "eylemsizlik-momenti": {
    "priority": "orta",
    "summary": "Eylemsizlik momenti, cismin dönme hareketindeki değişime karşı koyma ölçüsüdür. Kütlenin dönme eksenine dağılımına bağlıdır.",
    "priorityReason": "Geçmiş YKS dağılımlarında bu başlıkta veya ilişkili kazanımlarda soru örnekleri görülmüştür; tekrar sıklığı yüksek gruplar kadar düzenli değildir. Etiket garanti veya yüzde tahmin değildir.",
    "objectives": [
      "Konuya ait temel kavramları ve fiziksel büyüklükleri tanımlamak.",
      "İlgili ilke, grafik veya bağıntıyı uygun koşullarda kullanmak.",
      "Verilen fiziksel durumu modelleyerek sık yapılan kavram hatalarından kaçınmak."
    ],
    "detail": "## 1. Temel fikir\nNoktasal kütle için I=mr²; sistemde değerler toplanır. Paralel eksen teoremi uygun koşullarda I=Icm+Md² biçimindedir.\n\n## 2. Nasıl yorumlanır?\nKütle eksenden uzaklaştıkça eylemsizlik momenti artar. Aynı kütle ve şekil farklı eksenlerde farklı I değerlerine sahip olabilir.\n\n## 3. Sınavda dikkat edilmesi gereken ayrım\nEylemsizlik momenti yalnızca toplam kütleye bağlı değildir; eksen ve dağılım belirleyicidir.\n\n## 4. Kısa bağıntı / anahtar bilgi\nDönme dinamiğinde tork=Iα ilişkisini, eksen ve kütle dağılımıyla beraber kullan.",
    "exam_note": "Öncelik: Orta\nGeçmiş YKS dağılımlarında bu başlıkta veya ilişkili kazanımlarda soru örnekleri görülmüştür; tekrar sıklığı yüksek gruplar kadar düzenli değildir. Etiket garanti veya yüzde tahmin değildir.\n- Eylemsizlik momenti yalnızca toplam kütleye bağlı değildir; eksen ve dağılım belirleyicidir.\n- Dönme dinamiğinde tork=Iα ilişkisini, eksen ve kütle dağılımıyla beraber kullan."
  },
  "acisal-momentum": {
    "priority": "orta",
    "summary": "Açısal momentum, dönme hareketinin momentum benzeri büyüklüğüdür. Sabit eksen etrafında L=Iω ile ifade edilir; net dış tork yoksa korunur.",
    "priorityReason": "Geçmiş YKS dağılımlarında bu başlıkta veya ilişkili kazanımlarda soru örnekleri görülmüştür; tekrar sıklığı yüksek gruplar kadar düzenli değildir. Etiket garanti veya yüzde tahmin değildir.",
    "objectives": [
      "Konuya ait temel kavramları ve fiziksel büyüklükleri tanımlamak.",
      "İlgili ilke, grafik veya bağıntıyı uygun koşullarda kullanmak.",
      "Verilen fiziksel durumu modelleyerek sık yapılan kavram hatalarından kaçınmak."
    ],
    "detail": "## 1. Temel fikir\nDış tork açısal momentumu değiştirir. Buz patencisinin kollarını topladığında açısal hızının artması, I azalırken L'nin korunmasıyla açıklanır.\n\n## 2. Nasıl yorumlanır?\nEylemsizlik momenti ve açısal hız ters yönde değişebilir; sistemin dış tork alıp almadığı sorgulanmalıdır.\n\n## 3. Sınavda dikkat edilmesi gereken ayrım\nAçısal momentumun korunması, enerjinin her zaman korunduğu anlamına gelmez.\n\n## 4. Kısa bağıntı / anahtar bilgi\nDış tork, eylemsizlik momenti ve açısal hız arasındaki ilişkiyi yorumla.\n\n## 5. Açısal momentumun korunumu\n- Sabit bir eksen çevresinde dönen rijit cisim için L=Iω bağıntısı kullanılır. Sisteme etki eden net dış tork sıfırsa açısal momentum korunur.\n- Eylemsizlik momenti azalırken açısal momentum sabit kalıyorsa açısal hız artar. Bu nedenle kollarını gövdesine yaklaştıran buz patencisi daha hızlı döner.\n- Açısal momentumun korunması, mekanik enerjinin her koşulda sabit kaldığı anlamına gelmez.",
    "exam_note": "Öncelik: Orta\nGeçmiş YKS dağılımlarında bu başlıkta veya ilişkili kazanımlarda soru örnekleri görülmüştür; tekrar sıklığı yüksek gruplar kadar düzenli değildir. Etiket garanti veya yüzde tahmin değildir.\n- Açısal momentumun korunması, enerjinin her zaman korunduğu anlamına gelmez.\n- Dış tork, eylemsizlik momenti ve açısal hız arasındaki ilişkiyi yorumla."
  },
  "yay-sabiti": {
    "priority": "temel",
    "summary": "Yay sabiti, yayın uzama veya sıkışmaya karşı gösterdiği sertliği ifade eder. Aynı kuvvette yay sabiti büyük olan yayın uzama miktarı daha küçüktür.",
    "priorityReason": "Temel destek başlığıdır. Soru sıklığına ilişkin güçlü bir tahmin iddiası taşımaz; MEB öğrenme çıktıları ve diğer fizik konularına hazırlık için çalışılmalıdır.",
    "objectives": [
      "Konuya ait temel kavramları ve fiziksel büyüklükleri tanımlamak.",
      "İlgili ilke, grafik veya bağıntıyı uygun koşullarda kullanmak.",
      "Verilen fiziksel durumu modelleyerek sık yapılan kavram hatalarından kaçınmak."
    ],
    "detail": "## 1. Temel fikir\nHooke yasasının geçerli olduğu elastik sınırda F=kx kullanılır. Seri yayların eşdeğer sabiti azalır; paralel yayların eşdeğer sabiti artar.\n\n## 2. Nasıl yorumlanır?\nYay sabiti yayın malzeme ve geometrisine bağlıdır; tek başına yaya uygulanan kuvvetten bağımsız kabul edilir.\n\n## 3. Sınavda dikkat edilmesi gereken ayrım\nHooke yasası elastik sınırlar içinde geçerlidir; kalıcı şekil değişiminde doğrusal model geçerli olmayabilir.\n\n## 4. Kısa bağıntı / anahtar bilgi\nF-k-x ilişkisini ve seri-paralel yay eşdeğerliğini ayırt et.",
    "exam_note": "Öncelik: Temel destek\nTemel destek başlığıdır. Soru sıklığına ilişkin güçlü bir tahmin iddiası taşımaz; MEB öğrenme çıktıları ve diğer fizik konularına hazırlık için çalışılmalıdır.\n- Hooke yasası elastik sınırlar içinde geçerlidir; kalıcı şekil değişiminde doğrusal model geçerli olmayabilir.\n- F-k-x ilişkisini ve seri-paralel yay eşdeğerliğini ayırt et."
  },
  "yayin-esneklik-potansiyel-enerjisi": {
    "priority": "orta",
    "summary": "Yayda depolanan esneklik potansiyel enerjisi, yayın doğal boyundan uzama veya sıkışma miktarına bağlıdır.",
    "priorityReason": "Geçmiş YKS dağılımlarında bu başlıkta veya ilişkili kazanımlarda soru örnekleri görülmüştür; tekrar sıklığı yüksek gruplar kadar düzenli değildir. Etiket garanti veya yüzde tahmin değildir.",
    "objectives": [
      "Konuya ait temel kavramları ve fiziksel büyüklükleri tanımlamak.",
      "İlgili ilke, grafik veya bağıntıyı uygun koşullarda kullanmak.",
      "Verilen fiziksel durumu modelleyerek sık yapılan kavram hatalarından kaçınmak."
    ],
    "detail": "## 1. Temel fikir\nElastik sınırda E=1/2 kx² bağıntısı kullanılır. Uzama miktarı iki katına çıkarsa enerji dört katına çıkar; işaret değil uzama büyüklüğü önemlidir.\n\n## 2. Nasıl yorumlanır?\nYay enerjisi serbest bırakıldığında kinetik veya başka potansiyel enerjiye dönüşebilir.\n\n## 3. Sınavda dikkat edilmesi gereken ayrım\nYayın kuvveti x ile doğrusal artsa da depolanan enerji x² ile değişir.\n\n## 4. Kısa bağıntı / anahtar bilgi\nEnerji dönüşümü ve maksimum sıkışma problemlerinde 1/2 kx² kullan.",
    "exam_note": "Öncelik: Orta\nGeçmiş YKS dağılımlarında bu başlıkta veya ilişkili kazanımlarda soru örnekleri görülmüştür; tekrar sıklığı yüksek gruplar kadar düzenli değildir. Etiket garanti veya yüzde tahmin değildir.\n- Yayın kuvveti x ile doğrusal artsa da depolanan enerji x² ile değişir.\n- Enerji dönüşümü ve maksimum sıkışma problemlerinde 1/2 kx² kullan."
  },
  "surtunme-kuvvetinin-yaptigi-is": {
    "priority": "orta",
    "summary": "Sürtünme kuvveti temas noktalarında mekanik enerjinin bir bölümünü iç enerjiye dönüştürebilir. Sürtünmenin yaptığı iş, kuvvet ve yer değiştirme arasındaki açıya bağlıdır.",
    "priorityReason": "Geçmiş YKS dağılımlarında bu başlıkta veya ilişkili kazanımlarda soru örnekleri görülmüştür; tekrar sıklığı yüksek gruplar kadar düzenli değildir. Etiket garanti veya yüzde tahmin değildir.",
    "objectives": [
      "Konuya ait temel kavramları ve fiziksel büyüklükleri tanımlamak.",
      "İlgili ilke, grafik veya bağıntıyı uygun koşullarda kullanmak.",
      "Verilen fiziksel durumu modelleyerek sık yapılan kavram hatalarından kaçınmak."
    ],
    "detail": "## 1. Temel fikir\nSabit kinetik sürtünmede Wf=−fk·x, hareket yönüne zıt kuvvet için negatif iş verir. Enerji hesabında kaybolan mekanik enerji ısıya dönüşebilir.\n\n## 2. Nasıl yorumlanır?\nYuvarlanma veya statik sürtünmede sürtünme işi her zaman negatif olmak zorunda değildir; temas noktasının hareketi önemlidir.\n\n## 3. Sınavda dikkat edilmesi gereken ayrım\nSürtünme, toplam enerjiyi yok etmez; mekanik enerjiyi farklı enerji biçimlerine dönüştürür.\n\n## 4. Kısa bağıntı / anahtar bilgi\nMekanik enerji korunumu uygulanırken sürtünme işini ayrı terim olarak ekle.",
    "exam_note": "Öncelik: Orta\nGeçmiş YKS dağılımlarında bu başlıkta veya ilişkili kazanımlarda soru örnekleri görülmüştür; tekrar sıklığı yüksek gruplar kadar düzenli değildir. Etiket garanti veya yüzde tahmin değildir.\n- Sürtünme, toplam enerjiyi yok etmez; mekanik enerjiyi farklı enerji biçimlerine dönüştürür.\n- Mekanik enerji korunumu uygulanırken sürtünme işini ayrı terim olarak ekle."
  },
  "enerjinin-korunumu": {
    "priority": "orta",
    "summary": "Enerji korunumu, kapalı bir sistemde toplam enerjinin sabit kaldığını ifade eder. Kinetik, potansiyel, iç ve diğer enerji türleri birbirine dönüşebilir.",
    "priorityReason": "Geçmiş YKS dağılımlarında bu başlıkta veya ilişkili kazanımlarda soru örnekleri görülmüştür; tekrar sıklığı yüksek gruplar kadar düzenli değildir. Etiket garanti veya yüzde tahmin değildir.",
    "objectives": [
      "Konuya ait temel kavramları ve fiziksel büyüklükleri tanımlamak.",
      "İlgili ilke, grafik veya bağıntıyı uygun koşullarda kullanmak.",
      "Verilen fiziksel durumu modelleyerek sık yapılan kavram hatalarından kaçınmak."
    ],
    "detail": "## 1. Temel fikir\nWnet=ΔEk ve sistem enerji bilançosu birlikte kullanılabilir. Sürtünme varsa mekanik enerji azalırken iç enerji artabilir; dışarıdan iş veya ısı aktarımı hesaba katılır.\n\n## 2. Nasıl yorumlanır?\nSistem sınırını çizmek, hangi enerjilerin içeride ve hangi aktarımın sınırdan geçtiğini belirlemeyi sağlar.\n\n## 3. Sınavda dikkat edilmesi gereken ayrım\nMekanik enerjinin korunması için ek koşullar gerekir; toplam enerji korunumu daha genel ilkedir.\n\n## 4. Kısa bağıntı / anahtar bilgi\nEnerji hesabında sistemi ve başlangıç-son durumları açıkça tanımla.",
    "exam_note": "Öncelik: Orta\nGeçmiş YKS dağılımlarında bu başlıkta veya ilişkili kazanımlarda soru örnekleri görülmüştür; tekrar sıklığı yüksek gruplar kadar düzenli değildir. Etiket garanti veya yüzde tahmin değildir.\n- Mekanik enerjinin korunması için ek koşullar gerekir; toplam enerji korunumu daha genel ilkedir.\n- Enerji hesabında sistemi ve başlangıç-son durumları açıkça tanımla."
  },
  "verim": {
    "priority": "temel",
    "summary": "Verim, yararlı enerji veya iş çıktısının sisteme verilen toplam enerji veya işe oranıdır. Gerçek sistemlerde kayıplar nedeniyle verim genellikle yüzde yüzün altındadır.",
    "priorityReason": "Temel destek başlığıdır. Soru sıklığına ilişkin güçlü bir tahmin iddiası taşımaz; MEB öğrenme çıktıları ve diğer fizik konularına hazırlık için çalışılmalıdır.",
    "objectives": [
      "Konuya ait temel kavramları ve fiziksel büyüklükleri tanımlamak.",
      "İlgili ilke, grafik veya bağıntıyı uygun koşullarda kullanmak.",
      "Verilen fiziksel durumu modelleyerek sık yapılan kavram hatalarından kaçınmak."
    ],
    "detail": "## 1. Temel fikir\nη=(yararlı çıktı/girdi)×100% bağıntısı kullanılır. Aynı birim ve aynı fiziksel büyüklükler karşılaştırılmalıdır.\n\n## 2. Nasıl yorumlanır?\nGüç verimi de yararlı çıkış gücünün giriş gücüne oranıdır. Enerji kaybı çoğunlukla ısı, ses veya titreşim olarak çevreye aktarılır.\n\n## 3. Sınavda dikkat edilmesi gereken ayrım\nVerim yüzde olarak ifade edilebilir; 100%'ü aşan sonuç, sistem sınırı veya birimlerin yanlış kurulduğunu gösterir.\n\n## 4. Kısa bağıntı / anahtar bilgi\nGirdi-çıktı ve kayıp enerjiyi ayır; verimi enerji korunumu ile ilişkilendir.",
    "exam_note": "Öncelik: Temel destek\nTemel destek başlığıdır. Soru sıklığına ilişkin güçlü bir tahmin iddiası taşımaz; MEB öğrenme çıktıları ve diğer fizik konularına hazırlık için çalışılmalıdır.\n- Verim yüzde olarak ifade edilebilir; 100%'ü aşan sonuç, sistem sınırı veya birimlerin yanlış kurulduğunu gösterir.\n- Girdi-çıktı ve kayıp enerjiyi ayır; verimi enerji korunumu ile ilişkilendir."
  },
  "su-dalgalarinda-kirinim": {
    "priority": "yüksek",
    "summary": "Kırınım, dalganın dar bir aralıktan geçerken veya engel kenarından dolaşırken yayılma doğrultusunun genişlemesidir. Aralık genişliği dalga boyuna yaklaştıkça belirginleşir.",
    "priorityReason": "Geçmiş YKS konu dağılımlarında bu başlık, tekrar eden AYT soru gruplarından biri içinde yer alır. Etiket geçmiş sınav verisine dayalı çalışma önceliğidir; ÖSYM'nin yayımladığı resmî bir çıkma olasılığı veya gelecek sınava ilişkin garanti değildir.",
    "objectives": [
      "Konuya ait temel kavramları ve fiziksel büyüklükleri tanımlamak.",
      "İlgili ilke, grafik veya bağıntıyı uygun koşullarda kullanmak.",
      "Verilen fiziksel durumu modelleyerek sık yapılan kavram hatalarından kaçınmak."
    ],
    "detail": "## 1. Temel fikir\nKırınımın belirginliği λ/a oranı büyüdükçe artar. Dalga boyu aralık genişliğinden çok küçükse yayılma daha doğrusal görünür.\n\n## 2. Nasıl yorumlanır?\nKırınım bir ortam değişimi olmadan da gerçekleşebilir; yansıma ve kırılmadan farklıdır.\n\n## 3. Sınavda dikkat edilmesi gereken ayrım\nKırınımda dalga yeni bir dalga kaynağı gibi açıklık boyunca yayılır; frekans değişmez.\n\n## 4. Kısa bağıntı / anahtar bilgi\nAralık genişliği ile dalga boyunu karşılaştır; λ/a oranını yorumla.",
    "exam_note": "Öncelik: Yüksek\nGeçmiş YKS konu dağılımlarında bu başlık, tekrar eden AYT soru gruplarından biri içinde yer alır. Etiket geçmiş sınav verisine dayalı çalışma önceliğidir; ÖSYM'nin yayımladığı resmî bir çıkma olasılığı veya gelecek sınava ilişkin garanti değildir.\n- Kırınımda dalga yeni bir dalga kaynağı gibi açıklık boyunca yayılır; frekans değişmez.\n- Aralık genişliği ile dalga boyunu karşılaştır; λ/a oranını yorumla."
  },
  "isikta-kirinim": {
    "priority": "yüksek",
    "summary": "Işık da dalga karakteri nedeniyle dar açıklıklarda veya engel kenarlarında kırınım gösterir. Kırınım, geometrik optiğin ışın yaklaşımının sınırlarını açıklar.",
    "priorityReason": "Geçmiş YKS konu dağılımlarında bu başlık, tekrar eden AYT soru gruplarından biri içinde yer alır. Etiket geçmiş sınav verisine dayalı çalışma önceliğidir; ÖSYM'nin yayımladığı resmî bir çıkma olasılığı veya gelecek sınava ilişkin garanti değildir.",
    "objectives": [
      "Konuya ait temel kavramları ve fiziksel büyüklükleri tanımlamak.",
      "İlgili ilke, grafik veya bağıntıyı uygun koşullarda kullanmak.",
      "Verilen fiziksel durumu modelleyerek sık yapılan kavram hatalarından kaçınmak."
    ],
    "detail": "## 1. Temel fikir\nTek yarıkta açıklık daraldıkça desenin merkez maksimumu genişler. Işığın dalga boyu ve yarık genişliği desenin açısal yayılımını belirler.\n\n## 2. Nasıl yorumlanır?\nKırınımın gözlenmesi ışığın dalga doğasına kanıt oluşturur; desen dalga boyuna bağlıdır.\n\n## 3. Sınavda dikkat edilmesi gereken ayrım\nKırınımı kırılma ile karıştırma; ortam değişmeden de gerçekleşebilir.\n\n## 4. Kısa bağıntı / anahtar bilgi\nAçıklık boyutu ve dalga boyu kıyasını, desen genişliğiyle ilişkilendir.",
    "exam_note": "Öncelik: Yüksek\nGeçmiş YKS konu dağılımlarında bu başlık, tekrar eden AYT soru gruplarından biri içinde yer alır. Etiket geçmiş sınav verisine dayalı çalışma önceliğidir; ÖSYM'nin yayımladığı resmî bir çıkma olasılığı veya gelecek sınava ilişkin garanti değildir.\n- Kırınımı kırılma ile karıştırma; ortam değişmeden de gerçekleşebilir.\n- Açıklık boyutu ve dalga boyu kıyasını, desen genişliğiyle ilişkilendir."
  },
  "su-dalgalarinda-girisim": {
    "priority": "yüksek",
    "summary": "Girişim, aynı ortamda karşılaşan dalgaların üst üste binmesiyle yapıcı veya yıkıcı sonuçlar oluşturmasıdır. Faz farkı ve yol farkı desenin türünü belirler.",
    "priorityReason": "Geçmiş YKS konu dağılımlarında bu başlık, tekrar eden AYT soru gruplarından biri içinde yer alır. Etiket geçmiş sınav verisine dayalı çalışma önceliğidir; ÖSYM'nin yayımladığı resmî bir çıkma olasılığı veya gelecek sınava ilişkin garanti değildir.",
    "objectives": [
      "Konuya ait temel kavramları ve fiziksel büyüklükleri tanımlamak.",
      "İlgili ilke, grafik veya bağıntıyı uygun koşullarda kullanmak.",
      "Verilen fiziksel durumu modelleyerek sık yapılan kavram hatalarından kaçınmak."
    ],
    "detail": "## 1. Temel fikir\nAynı fazlı kaynaklarda yol farkı tam dalga boylarının katıysa yapıcı; yarım dalga boylarının tek katıysa yıkıcı girişim oluşabilir.\n\n## 2. Nasıl yorumlanır?\nDüğüm çizgilerinde genlik minimum, karın çizgilerinde maksimumdur. Kaynakların aynı frekansta ve koherent olması kararlı desen için önemlidir.\n\n## 3. Sınavda dikkat edilmesi gereken ayrım\nGirişim dalgaların birbirini kalıcı olarak yok etmesi değildir; süperpozisyon ilkesiyle anlık bileşke oluşur.\n\n## 4. Kısa bağıntı / anahtar bilgi\nYol farkı koşullarını ve kaynak fazını beraber değerlendir.",
    "exam_note": "Öncelik: Yüksek\nGeçmiş YKS konu dağılımlarında bu başlık, tekrar eden AYT soru gruplarından biri içinde yer alır. Etiket geçmiş sınav verisine dayalı çalışma önceliğidir; ÖSYM'nin yayımladığı resmî bir çıkma olasılığı veya gelecek sınava ilişkin garanti değildir.\n- Girişim dalgaların birbirini kalıcı olarak yok etmesi değildir; süperpozisyon ilkesiyle anlık bileşke oluşur.\n- Yol farkı koşullarını ve kaynak fazını beraber değerlendir."
  },
  "isikta-girisim": {
    "priority": "yüksek",
    "summary": "Işık girişimi, aynı frekanslı ve koherent ışık dalgalarının üst üste binmesiyle aydınlık ve karanlık saçakların oluşmasıdır. Young çift yarık deneyi ışığın dalga doğasını gösterir.",
    "priorityReason": "Geçmiş YKS konu dağılımlarında bu başlık, tekrar eden AYT soru gruplarından biri içinde yer alır. Etiket geçmiş sınav verisine dayalı çalışma önceliğidir; ÖSYM'nin yayımladığı resmî bir çıkma olasılığı veya gelecek sınava ilişkin garanti değildir.",
    "objectives": [
      "Konuya ait temel kavramları ve fiziksel büyüklükleri tanımlamak.",
      "İlgili ilke, grafik veya bağıntıyı uygun koşullarda kullanmak.",
      "Verilen fiziksel durumu modelleyerek sık yapılan kavram hatalarından kaçınmak."
    ],
    "detail": "## 1. Temel fikir\nYapıcı girişimde yol farkı mλ; yıkıcı girişimde (m+1/2)λ'dir. Küçük açıda saçak aralığı Δy≈λL/d bağıntısıyla bulunur.\n\n## 2. Nasıl yorumlanır?\nDalga boyu veya ekran uzaklığı artarsa saçak aralığı artar; yarıklar arası uzaklık artarsa azalır.\n\n## 3. Sınavda dikkat edilmesi gereken ayrım\nKararlı girişim için koherent kaynaklar gerekir; bağımsız lambalarla aynı desen beklenmez.\n\n## 4. Kısa bağıntı / anahtar bilgi\nÇift yarık sorularında λ, L ve d arasındaki oranı doğru kur.",
    "exam_note": "Öncelik: Yüksek\nGeçmiş YKS konu dağılımlarında bu başlık, tekrar eden AYT soru gruplarından biri içinde yer alır. Etiket geçmiş sınav verisine dayalı çalışma önceliğidir; ÖSYM'nin yayımladığı resmî bir çıkma olasılığı veya gelecek sınava ilişkin garanti değildir.\n- Kararlı girişim için koherent kaynaklar gerekir; bağımsız lambalarla aynı desen beklenmez.\n- Çift yarık sorularında λ, L ve d arasındaki oranı doğru kur."
  },
  "elektromanyetik-dalgalar": {
    "priority": "yüksek",
    "summary": "Elektromanyetik dalgalar, değişen elektrik ve manyetik alanların birbirini destekleyerek uzayda yayılmasıdır. Boşlukta ışık hızıyla ilerler ve yayılmak için maddesel ortama ihtiyaç duymaz.",
    "priorityReason": "Geçmiş YKS konu dağılımlarında bu başlık, tekrar eden AYT soru gruplarından biri içinde yer alır. Etiket geçmiş sınav verisine dayalı çalışma önceliğidir; ÖSYM'nin yayımladığı resmî bir çıkma olasılığı veya gelecek sınava ilişkin garanti değildir.",
    "objectives": [
      "Konuya ait temel kavramları ve fiziksel büyüklükleri tanımlamak.",
      "İlgili ilke, grafik veya bağıntıyı uygun koşullarda kullanmak.",
      "Verilen fiziksel durumu modelleyerek sık yapılan kavram hatalarından kaçınmak."
    ],
    "detail": "## 1. Temel fikir\nRadyo, mikrodalga, kızılötesi, görünür, morötesi, X ve gama ışınları elektromanyetik tayfın farklı frekans aralıklarıdır. Frekans arttıkça foton enerjisi artar, dalga boyu azalır.\n\n## 2. Nasıl yorumlanır?\nElektromanyetik tayfta kullanım alanları dalga boyu ve maddeyle etkileşim biçimine göre değişir; iyonlaştırıcı ışınımın biyolojik etkileri ayrıca değerlendirilmelidir.\n\n## 3. Sınavda dikkat edilmesi gereken ayrım\nTüm elektromanyetik dalgalar boşlukta aynı hızla yayılır; frekans ve dalga boyları farklıdır.\n\n## 4. Kısa bağıntı / anahtar bilgi\nTayf sıralaması, enerji-frekans ve dalga boyu ilişkisi yüksek önceliklidir.",
    "exam_note": "Öncelik: Yüksek\nGeçmiş YKS konu dağılımlarında bu başlık, tekrar eden AYT soru gruplarından biri içinde yer alır. Etiket geçmiş sınav verisine dayalı çalışma önceliğidir; ÖSYM'nin yayımladığı resmî bir çıkma olasılığı veya gelecek sınava ilişkin garanti değildir.\n- Tüm elektromanyetik dalgalar boşlukta aynı hızla yayılır; frekans ve dalga boyları farklıdır.\n- Tayf sıralaması, enerji-frekans ve dalga boyu ilişkisi yüksek önceliklidir."
  },
  "isik-renkleri": {
    "priority": "temel",
    "summary": "Işık rengi, görünür ışığın dalga boyu/frekans aralığıyla ilişkilidir. Işıkların toplamsal karışımında kırmızı, yeşil ve mavi ana renklerdir; boya pigmentlerinde çıkarımsal karışım farklıdır.",
    "priorityReason": "Temel destek başlığıdır. Soru sıklığına ilişkin güçlü bir tahmin iddiası taşımaz; MEB öğrenme çıktıları ve diğer fizik konularına hazırlık için çalışılmalıdır.",
    "objectives": [
      "Konuya ait temel kavramları ve fiziksel büyüklükleri tanımlamak.",
      "İlgili ilke, grafik veya bağıntıyı uygun koşullarda kullanmak.",
      "Verilen fiziksel durumu modelleyerek sık yapılan kavram hatalarından kaçınmak."
    ],
    "detail": "## 1. Temel fikir\nBeyaz ışık görünür tayftaki renklerin bileşimi olarak düşünülebilir. Bir cisim, üzerine düşen ışığın bazı dalga boylarını yansıtıp diğerlerini soğurarak görünür.\n\n## 2. Nasıl yorumlanır?\nKırmızı cisim yalnızca kırmızı ışık altında aydınlatılırsa kırmızı görünür; mavi ışık altında yansıtacak kırmızı bileşen yoksa koyu görünebilir.\n\n## 3. Sınavda dikkat edilmesi gereken ayrım\nIşık rengi karışımı ile boya karışımını aynı kuralla açıklama.\n\n## 4. Kısa bağıntı / anahtar bilgi\nIşıkta RGB toplamsal, pigmentlerde CMY çıkarımsal karışım modelidir.",
    "exam_note": "Öncelik: Temel destek\nTemel destek başlığıdır. Soru sıklığına ilişkin güçlü bir tahmin iddiası taşımaz; MEB öğrenme çıktıları ve diğer fizik konularına hazırlık için çalışılmalıdır.\n- Işık rengi karışımı ile boya karışımını aynı kuralla açıklama.\n- Işıkta RGB toplamsal, pigmentlerde CMY çıkarımsal karışım modelidir."
  },
  "dalga-kullanilan-cihazlar": {
    "priority": "temel",
    "summary": "Mekanik ve elektromanyetik dalgalar; görüntüleme, haberleşme, ölçüm, tıp ve uzaktan algılama cihazlarında kullanılır. Cihazın çalışma prensibi kullanılan dalganın maddeyle etkileşimine dayanır.",
    "priorityReason": "Temel destek başlığıdır. Soru sıklığına ilişkin güçlü bir tahmin iddiası taşımaz; MEB öğrenme çıktıları ve diğer fizik konularına hazırlık için çalışılmalıdır.",
    "objectives": [
      "Konuya ait temel kavramları ve fiziksel büyüklükleri tanımlamak.",
      "İlgili ilke, grafik veya bağıntıyı uygun koşullarda kullanmak.",
      "Verilen fiziksel durumu modelleyerek sık yapılan kavram hatalarından kaçınmak."
    ],
    "detail": "## 1. Temel fikir\nUltrason ses dalgalarının yansımasını; radar radyo/mikrodalga yansımalarını; röntgen yüksek enerjili elektromanyetik ışınımın soğurulmasını; fiber optik ışığın tam yansımasını kullanır.\n\n## 2. Nasıl yorumlanır?\nFarklı dalgaların frekans, dalga boyu, enerji ve nüfuz özellikleri uygulamayı belirler.\n\n## 3. Sınavda dikkat edilmesi gereken ayrım\nUltrason iyonlaştırıcı elektromanyetik ışınım değildir; ses dalgasıdır.\n\n## 4. Kısa bağıntı / anahtar bilgi\nCihaz- dalga türü- fiziksel olay eşleştirmesini gerekçesiyle yap.",
    "exam_note": "Öncelik: Temel destek\nTemel destek başlığıdır. Soru sıklığına ilişkin güçlü bir tahmin iddiası taşımaz; MEB öğrenme çıktıları ve diğer fizik konularına hazırlık için çalışılmalıdır.\n- Ultrason iyonlaştırıcı elektromanyetik ışınım değildir; ses dalgasıdır.\n- Cihaz- dalga türü- fiziksel olay eşleştirmesini gerekçesiyle yap."
  },
  "siyah-cisim-isimasi": {
    "priority": "orta",
    "summary": "Siyah cisim, üzerine düşen tüm elektromanyetik ışınımı soğuran ideal modeldir; ısıl ışınım spektrumu sıcaklığına bağlıdır. Klasik fizik yüksek frekans davranışını açıklamakta yetersiz kalmıştır.",
    "priorityReason": "Geçmiş YKS dağılımlarında bu başlıkta veya ilişkili kazanımlarda soru örnekleri görülmüştür; tekrar sıklığı yüksek gruplar kadar düzenli değildir. Etiket garanti veya yüzde tahmin değildir.",
    "objectives": [
      "Konuya ait temel kavramları ve fiziksel büyüklükleri tanımlamak.",
      "İlgili ilke, grafik veya bağıntıyı uygun koşullarda kullanmak.",
      "Verilen fiziksel durumu modelleyerek sık yapılan kavram hatalarından kaçınmak."
    ],
    "detail": "## 1. Temel fikir\nPlanck enerji alışverişinin kuantalanmış olmasını önererek siyah cisim ışımasını açıkladı. Sıcaklık arttıkça toplam yayılan güç artar ve tepe dalga boyu kısalır.\n\n## 2. Nasıl yorumlanır?\nModel ideal bir yüzeyi anlatır; gerçek cisimler yaklaşık siyah cisim davranışı gösterebilir.\n\n## 3. Sınavda dikkat edilmesi gereken ayrım\nWien yasasına göre sıcaklık arttıkça maksimum şiddetin dalga boyu azalır; Stefan-Boltzmann yasasında güç T⁴ ile değişir.\n\n## 4. Kısa bağıntı / anahtar bilgi\nKlasik fizik- kuantum fiziği geçişini ve sıcaklık-spektrum ilişkisini bil.",
    "exam_note": "Öncelik: Orta\nGeçmiş YKS dağılımlarında bu başlıkta veya ilişkili kazanımlarda soru örnekleri görülmüştür; tekrar sıklığı yüksek gruplar kadar düzenli değildir. Etiket garanti veya yüzde tahmin değildir.\n- Wien yasasına göre sıcaklık arttıkça maksimum şiddetin dalga boyu azalır; Stefan-Boltzmann yasasında güç T⁴ ile değişir.\n- Klasik fizik- kuantum fiziği geçişini ve sıcaklık-spektrum ilişkisini bil."
  },
  "fotoelektrik-etki": {
    "priority": "orta",
    "summary": "Fotoelektrik olay, yeterli frekanslı ışık metal yüzeye düştüğünde elektronların yüzeyden kopmasıdır. Işık enerjisinin foton paketleri hâlinde aktarıldığını gösterir.",
    "priorityReason": "Geçmiş YKS dağılımlarında bu başlıkta veya ilişkili kazanımlarda soru örnekleri görülmüştür; tekrar sıklığı yüksek gruplar kadar düzenli değildir. Etiket garanti veya yüzde tahmin değildir.",
    "objectives": [
      "Konuya ait temel kavramları ve fiziksel büyüklükleri tanımlamak.",
      "İlgili ilke, grafik veya bağıntıyı uygun koşullarda kullanmak.",
      "Verilen fiziksel durumu modelleyerek sık yapılan kavram hatalarından kaçınmak."
    ],
    "detail": "## 1. Temel fikir\nFoton enerjisi E=hf; elektronun maksimum kinetik enerjisi Ek,max=hf−W; eşik frekansı f₀=W/h'dir. Frekans eşik değerin altındaysa ışık şiddetini artırmak elektron koparmaz.\n\n## 2. Nasıl yorumlanır?\nFrekans elektronların maksimum kinetik enerjisini, ışık şiddeti ise uygun frekansın üzerinde koparılan elektron sayısını etkiler.\n\n## 3. Sınavda dikkat edilmesi gereken ayrım\nFotoelektrik olayda enerji tek tek fotonlarla aktarılır; klasik dalga modeli eşik frekansı ve anlık emisyonu açıklayamaz.\n\n## 4. Kısa bağıntı / anahtar bilgi\nAYT modern fizikte yüksek önceliklidir; eşik frekansı, iş fonksiyonu ve şiddet etkisini karıştırma.\n\n## 5. Compton saçılmasıyla bağlantı\n- Yüksek enerjili bir foton elektronla etkileşip saçıldığında fotonun dalga boyu artabilir. Compton saçılması, fotonun enerji ve momentum taşıyan parçacık yönünü destekleyen deneysel kanıtlardandır.\n- Saçılma açısı büyüdükçe dalga boyu değişimi artar. Fotoelektrik olayda elektronun metalden kopması, Compton olayında ise fotonun elektrondan enerji ve momentum aktarıp saçılması incelenir; iki olayı aynı mekanizma gibi değerlendirme.",
    "exam_note": "Öncelik: Orta\nGeçmiş YKS dağılımlarında bu başlıkta veya ilişkili kazanımlarda soru örnekleri görülmüştür; tekrar sıklığı yüksek gruplar kadar düzenli değildir. Etiket garanti veya yüzde tahmin değildir.\n- Fotoelektrik olayda enerji tek tek fotonlarla aktarılır; klasik dalga modeli eşik frekansı ve anlık emisyonu açıklayamaz.\n- AYT modern fizikte yüksek önceliklidir; eşik frekansı, iş fonksiyonu ve şiddet etkisini karıştırma."
  },
  "yari-iletkenlik": {
    "priority": "orta",
    "summary": "Yarı iletkenlerin elektriksel iletkenliği iletken ve yalıtkanlar arasında yer alır; sıcaklık, ışık ve katkılama ile değiştirilebilir. Silisyum ve germanyum temel örneklerdir.",
    "priorityReason": "Geçmiş YKS dağılımlarında bu başlıkta veya ilişkili kazanımlarda soru örnekleri görülmüştür; tekrar sıklığı yüksek gruplar kadar düzenli değildir. Etiket garanti veya yüzde tahmin değildir.",
    "objectives": [
      "Konuya ait temel kavramları ve fiziksel büyüklükleri tanımlamak.",
      "İlgili ilke, grafik veya bağıntıyı uygun koşullarda kullanmak.",
      "Verilen fiziksel durumu modelleyerek sık yapılan kavram hatalarından kaçınmak."
    ],
    "detail": "## 1. Temel fikir\nSaf yarı iletkende sıcaklık arttıkça serbest taşıyıcı sayısı genellikle artar. Katkılama n-tipi veya p-tipi taşıyıcı yoğunluğunu değiştirir; p-n birleşimi diyot ve transistörlerin temelidir.\n\n## 2. Nasıl yorumlanır?\nLED elektrik enerjisini ışığa, fotovoltaik hücre ışığı elektrik enerjisine dönüştürebilir.\n\n## 3. Sınavda dikkat edilmesi gereken ayrım\nYarı iletkenin davranışı yalnızca dış şekline değil, enerji bantlarına ve katkı atomlarına bağlıdır.\n\n## 4. Kısa bağıntı / anahtar bilgi\nn-tipi elektron, p-tipi boşluk çoğunluk taşıyıcısı kavramlarını ayırt et.",
    "exam_note": "Öncelik: Orta\nGeçmiş YKS dağılımlarında bu başlıkta veya ilişkili kazanımlarda soru örnekleri görülmüştür; tekrar sıklığı yüksek gruplar kadar düzenli değildir. Etiket garanti veya yüzde tahmin değildir.\n- Yarı iletkenin davranışı yalnızca dış şekline değil, enerji bantlarına ve katkı atomlarına bağlıdır.\n- n-tipi elektron, p-tipi boşluk çoğunluk taşıyıcısı kavramlarını ayırt et."
  },
  "super-iletkenlik": {
    "priority": "temel",
    "summary": "Süper iletkenlik, bazı maddelerin kritik sıcaklığın altına soğutulduğunda elektriksel dirençlerinin sıfıra düşmesi ve manyetik alanı dışlama davranışı gösterebilmesidir.",
    "priorityReason": "Temel destek başlığıdır. Soru sıklığına ilişkin güçlü bir tahmin iddiası taşımaz; MEB öğrenme çıktıları ve diğer fizik konularına hazırlık için çalışılmalıdır.",
    "objectives": [
      "Konuya ait temel kavramları ve fiziksel büyüklükleri tanımlamak.",
      "İlgili ilke, grafik veya bağıntıyı uygun koşullarda kullanmak.",
      "Verilen fiziksel durumu modelleyerek sık yapılan kavram hatalarından kaçınmak."
    ],
    "detail": "## 1. Temel fikir\nSüper iletkenlikte enerji kayıpsız akım ve güçlü mıknatıs uygulamaları mümkündür. Kritik sıcaklık, kritik manyetik alan ve kritik akım yoğunluğu koşulları önemlidir.\n\n## 2. Nasıl yorumlanır?\nManyetik alanın dışlanması Meissner etkisi olarak bilinir; süper iletkenlik yalnızca iyi iletkenlik değildir.\n\n## 3. Sınavda dikkat edilmesi gereken ayrım\nSüper iletkenlik için her madde ve her sıcaklık uygun değildir; kritik koşullar aşılırsa özellik kaybolur.\n\n## 4. Kısa bağıntı / anahtar bilgi\nSıfır direnç ile Meissner etkisini süper iletkenliğin farklı yönleri olarak tanımla.",
    "exam_note": "Öncelik: Temel destek\nTemel destek başlığıdır. Soru sıklığına ilişkin güçlü bir tahmin iddiası taşımaz; MEB öğrenme çıktıları ve diğer fizik konularına hazırlık için çalışılmalıdır.\n- Süper iletkenlik için her madde ve her sıcaklık uygun değildir; kritik koşullar aşılırsa özellik kaybolur.\n- Sıfır direnç ile Meissner etkisini süper iletkenliğin farklı yönleri olarak tanımla."
  },
  "standart-model": {
    "priority": "temel",
    "summary": "Standart Model, temel parçacıkları ve elektromanyetik, zayıf ve güçlü etkileşimleri açıklayan kuramsal çerçevedir. Kuarklar ve leptonlar madde parçacıkları; bozonlar etkileşim taşıyıcılarıdır.",
    "priorityReason": "Temel destek başlığıdır. Soru sıklığına ilişkin güçlü bir tahmin iddiası taşımaz; MEB öğrenme çıktıları ve diğer fizik konularına hazırlık için çalışılmalıdır.",
    "objectives": [
      "Konuya ait temel kavramları ve fiziksel büyüklükleri tanımlamak.",
      "İlgili ilke, grafik veya bağıntıyı uygun koşullarda kullanmak.",
      "Verilen fiziksel durumu modelleyerek sık yapılan kavram hatalarından kaçınmak."
    ],
    "detail": "## 1. Temel fikir\nKuarklar proton ve nötron gibi hadronları oluşturur. Elektron lepton grubundadır; foton elektromanyetik, gluon güçlü etkileşim taşıyıcısıdır. Higgs bozonu Higgs alanıyla ilişkilidir.\n\n## 2. Nasıl yorumlanır?\nStandart Model kütle çekimini kuantum etkileşimi olarak kapsamaz; bu nedenle doğanın tüm etkileşimlerini birleştiren tamamlanmış teori değildir.\n\n## 3. Sınavda dikkat edilmesi gereken ayrım\nProton ve nötron temel parçacık değil, kuarklardan oluşan hadronlardır.\n\n## 4. Kısa bağıntı / anahtar bilgi\nParçacık grubu ve etkileşim eşleştirmelerini temel düzeyde bil.",
    "exam_note": "Öncelik: Temel destek\nTemel destek başlığıdır. Soru sıklığına ilişkin güçlü bir tahmin iddiası taşımaz; MEB öğrenme çıktıları ve diğer fizik konularına hazırlık için çalışılmalıdır.\n- Proton ve nötron temel parçacık değil, kuarklardan oluşan hadronlardır.\n- Parçacık grubu ve etkileşim eşleştirmelerini temel düzeyde bil."
  },
  "modern-atom-teorisi": {
    "priority": "orta",
    "summary": "Modern atom teorisi, elektronların belirli yörüngelerde gezegen gibi dolaşmadığını; olasılık dağılımları ve orbitallerle tanımlandığını kabul eder.",
    "priorityReason": "Geçmiş YKS dağılımlarında bu başlıkta veya ilişkili kazanımlarda soru örnekleri görülmüştür; tekrar sıklığı yüksek gruplar kadar düzenli değildir. Etiket garanti veya yüzde tahmin değildir.",
    "objectives": [
      "Konuya ait temel kavramları ve fiziksel büyüklükleri tanımlamak.",
      "İlgili ilke, grafik veya bağıntıyı uygun koşullarda kullanmak.",
      "Verilen fiziksel durumu modelleyerek sık yapılan kavram hatalarından kaçınmak."
    ],
    "detail": "## 1. Temel fikir\nKuantum sayıları elektronun enerji düzeyi, orbital türü, uzaysal yönelimi ve spin durumunu belirtir. Enerji düzeyleri kuantalanmıştır; elektron geçişinde foton soğurulabilir veya yayımlanabilir.\n\n## 2. Nasıl yorumlanır?\nBelirsizlik ilkesi, elektronun konum ve momentumunun aynı anda sınırsız kesinlikle belirlenemeyeceğini ifade eder.\n\n## 3. Sınavda dikkat edilmesi gereken ayrım\nBohr modeli hidrojen için yararlı bir basitleştirmedir; modern modelin tam karşılığı değildir.\n\n## 4. Kısa bağıntı / anahtar bilgi\nOrbital, yörünge ve enerji düzeyi kavramlarını ayır.\n\n## 5. Kuantum sayıları\n- Baş kuantum sayısı n enerji düzeyi ve orbitalin boyutuyla; açısal momentum kuantum sayısı l orbital türüyle; manyetik kuantum sayısı mₗ orbitalin uzaydaki yönelimiyle; spin kuantum sayısı mₛ elektronun spin durumuyla ilişkilidir.\n- Bir orbital en fazla zıt spinli iki elektron bulundurur. Elektronların atom içindeki durumu tek bir klasik yörünge çizgisiyle gösterilemez.",
    "exam_note": "Öncelik: Orta\nGeçmiş YKS dağılımlarında bu başlıkta veya ilişkili kazanımlarda soru örnekleri görülmüştür; tekrar sıklığı yüksek gruplar kadar düzenli değildir. Etiket garanti veya yüzde tahmin değildir.\n- Bohr modeli hidrojen için yararlı bir basitleştirmedir; modern modelin tam karşılığı değildir.\n- Orbital, yörünge ve enerji düzeyi kavramlarını ayır."
  },
  "nukleer-enerji": {
    "priority": "orta",
    "summary": "Nükleer enerji, atom çekirdeğinin bağlanma enerjisi ve dönüşümleriyle ilişkilidir. Fisyon ağır çekirdeğin bölünmesi; füzyon hafif çekirdeklerin birleşmesidir.",
    "priorityReason": "Geçmiş YKS dağılımlarında bu başlıkta veya ilişkili kazanımlarda soru örnekleri görülmüştür; tekrar sıklığı yüksek gruplar kadar düzenli değildir. Etiket garanti veya yüzde tahmin değildir.",
    "objectives": [
      "Konuya ait temel kavramları ve fiziksel büyüklükleri tanımlamak.",
      "İlgili ilke, grafik veya bağıntıyı uygun koşullarda kullanmak.",
      "Verilen fiziksel durumu modelleyerek sık yapılan kavram hatalarından kaçınmak."
    ],
    "detail": "## 1. Temel fikir\nKütle-enerji eşdeğerliği E=mc², kütle farkının enerjiye karşılık geldiğini açıklar. Radyoaktif bozunmada alfa, beta ve gama ışımaları farklı özellik taşır.\n\n## 2. Nasıl yorumlanır?\nNükleer santrallerde kontrollü fisyon enerjisi ısıya, ardından elektrik enerjisine dönüştürülür. Füzyon yıldızlarda enerji üretiminin temel mekanizmasıdır.\n\n## 3. Sınavda dikkat edilmesi gereken ayrım\nFisyon ve füzyon ters süreçler olarak düşünülmemeli; her ikisinde de bağlanma enerjisi değişir.\n\n## 4. Kısa bağıntı / anahtar bilgi\nKütle kusuru, bağlanma enerjisi, fisyon-füzyon ve radyasyon türlerini karşılaştır.\n\n## 5. Radyoaktif bozunma ve yarı ömür\n- Kararsız çekirdekler alfa, beta veya gama ışıması yaparak daha kararlı hâle geçebilir. Alfa ışıması helyum çekirdeği, beta ışıması elektron/pozitron türü parçacık dönüşümleri, gama ışıması ise yüksek enerjili foton yayımıdır.\n- Yarı ömür, başlangıçtaki radyoaktif çekirdek sayısının yarıya düşmesi için geçen süredir. Her yarı ömürde kalan miktar bir öncekinin yarısı olur; örnek sayısı kesiklidir ve yarı ömür sabittir.\n- Fisyon, ağır çekirdeklerin bölünmesi; füzyon, hafif çekirdeklerin birleşmesidir. Her ikisinde de bağlanma enerjisi farkı enerji açığa çıkmasına yol açabilir.",
    "exam_note": "Öncelik: Orta\nGeçmiş YKS dağılımlarında bu başlıkta veya ilişkili kazanımlarda soru örnekleri görülmüştür; tekrar sıklığı yüksek gruplar kadar düzenli değildir. Etiket garanti veya yüzde tahmin değildir.\n- Fisyon ve füzyon ters süreçler olarak düşünülmemeli; her ikisinde de bağlanma enerjisi değişir.\n- Kütle kusuru, bağlanma enerjisi, fisyon-füzyon ve radyasyon türlerini karşılaştır."
  }
};

export function getPhysicsLesson(slug: string): PhysicsLesson | null {
  const lesson = LESSONS[slug];
  return lesson ? { slug, ...lesson } : null;
}

export const physicsLessonCount = Object.keys(LESSONS).length;
export const physicsLessonSlugs = Object.keys(LESSONS) as PhysicsTopic["slug"][];
