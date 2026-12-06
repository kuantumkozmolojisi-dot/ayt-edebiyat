export const ADVANCED_EXPERIMENTS = [
  {
    id: "coaster", title: "Enerji Parkuru", group: "Mekanik", subtitle: "Potansiyel enerjiden kinetik enerjiye",
    description: "Araç bir ray boyunca alçalırken potansiyel enerjinin kinetik enerjiye dönüşümünü ve sürtünmenin mekanik enerjiden götürdüğü payı incele.",
    formula: "m g Δh = ½ m v² + E_kayıp", graphTitle: "Hıza karşı zaman", graphX: "Zaman (s)", graphY: "Hız (m/s)",
    duration: 12, mission: "Başlangıç yüksekliğini 18 m veya üzerine çıkar ve aracın hızını gözlemle.",
    defaults: { height: 16, mass: 420, loss: 8 },
    parameters: [
      { key: "height", label: "Başlangıç yüksekliği", unit: "m", min: 4, max: 30, step: 1 },
      { key: "mass", label: "Araç kütlesi", unit: "kg", min: 100, max: 900, step: 10 },
      { key: "loss", label: "Enerji kaybı oranı", unit: "%", min: 0, max: 40, step: 1, scale: 100 }
    ]
  },
  {
    id: "orbit", title: "Kütleçekim ve Yörünge", group: "Mekanik", subtitle: "Uydu hareketi ve kaçış hızı",
    description: "Merkezî kütle ve yörünge yarıçapını değiştir. Dairesel yörünge hızını, dolanma süresini ve kaçış hızını karşılaştır.",
    formula: "F = GMm/r² · v_yörünge = √(GM/r)", graphTitle: "Yörünge açısı", graphX: "Zaman (s)", graphY: "Açı (°)",
    duration: 12, mission: "Yörünge yarıçapını artır; dolanma süresinin uzadığını doğrula.",
    defaults: { planetMass: 1, radius: 7000, satelliteMass: 850, altitude: 0 },
    parameters: [
      { key: "planetMass", label: "Merkez kütle", unit: "Dünya kütlesi", min: 0.2, max: 3, step: 0.1 },
      { key: "radius", label: "Yörünge yarıçapı", unit: "km", min: 6500, max: 30000, step: 100 },
      { key: "satelliteMass", label: "Uydu kütlesi", unit: "kg", min: 100, max: 5000, step: 50 }
    ]
  },
  {
    id: "torque", title: "Tork ve Dönme Dinamiği", group: "Mekanik", subtitle: "Kuvvet kolu ve açısal ivme",
    description: "Döner diske uygulanan kuvvetin büyüklüğünü, kuvvet kolunu ve açısını değiştir. Torkun açısal ivmeyi nasıl belirlediğini gözlemle.",
    formula: "τ = r F sinθ · α = τ/I", graphTitle: "Açısal hız", graphX: "Zaman (s)", graphY: "Açısal hız (rad/s)",
    duration: 12, mission: "Kuvvet kolunu ve kuvveti artır; açısal hızın daha hızlı yükseldiğini gör.",
    defaults: { mass: 4, radius: 0.55, force: 12, angle: 90, body: "disk" },
    parameters: [
      { key: "mass", label: "Cisim kütlesi", unit: "kg", min: 1, max: 20, step: 0.5 },
      { key: "radius", label: "Kuvvet kolu / yarıçap", unit: "m", min: 0.15, max: 1.2, step: 0.05 },
      { key: "force", label: "Uygulanan kuvvet", unit: "N", min: 0, max: 60, step: 1 },
      { key: "angle", label: "Kuvvet açısı", unit: "°", min: 0, max: 180, step: 5 },
      { key: "body", label: "Cisim modeli", unit: "", type: "select", options: [{value:"disk",label:"Dolu disk"},{value:"hoop",label:"İnce halka"}] }
    ]
  },
  {
    id: "buoyancy", title: "Kaldırma Kuvveti", group: "Akışkanlar", subtitle: "Yüzen, askıda kalan ve batan cisim",
    description: "Cisim ve sıvı yoğunluğunu değiştir. Yer değiştiren sıvı hacmi, kaldırma kuvveti ve cismin suya batmış oranı birlikte hesaplanır.",
    formula: "F_k = ρ_sıvı g V_batan", graphTitle: "Batma oranı", graphX: "Sıvı yoğunluğu (kg/m³)", graphY: "Batma oranı (%)",
    duration: 12, mission: "Cisim yoğunluğunu sıvı yoğunluğundan küçük yap ve cismin yüzmesini sağla.",
    defaults: { objectDensity: 650, fluidDensity: 1000, volume: 0.012 },
    parameters: [
      { key: "objectDensity", label: "Cisim yoğunluğu", unit: "kg/m³", min: 100, max: 1800, step: 25 },
      { key: "fluidDensity", label: "Sıvı yoğunluğu", unit: "kg/m³", min: 650, max: 1400, step: 25 },
      { key: "volume", label: "Cisim hacmi", unit: "m³", min: 0.002, max: 0.04, step: 0.001 }
    ]
  },
  {
    id: "hydraulic", title: "Pascal İlkesi ve Hidrolik Pres", group: "Akışkanlar", subtitle: "Kuvvet kazancı ve iş",
    description: "Küçük pistona uygulanan kuvvetin basınç yoluyla büyük pistona aktarılmasını gözle. Kuvvet kazancı ile yol kaybı birlikte gösterilir.",
    formula: "F₁/A₁ = F₂/A₂ · A₁ d₁ = A₂ d₂", graphTitle: "Çıkış kuvveti", graphX: "Giriş kuvveti (N)", graphY: "Çıkış kuvveti (N)",
    duration: 12, mission: "Büyük pistonun alanını artır ve kuvvet kazancını ölç.",
    defaults: { inputForce: 120, smallArea: 0.006, largeArea: 0.09, inputDistance: 0.25 },
    parameters: [
      { key: "inputForce", label: "Giriş kuvveti", unit: "N", min: 10, max: 500, step: 5 },
      { key: "smallArea", label: "Küçük piston alanı", unit: "m²", min: 0.002, max: 0.03, step: 0.001 },
      { key: "largeArea", label: "Büyük piston alanı", unit: "m²", min: 0.02, max: 0.2, step: 0.005 },
      { key: "inputDistance", label: "Giriş hareketi", unit: "m", min: 0.05, max: 0.6, step: 0.01 }
    ]
  },
  {
    id: "gas", title: "Gazların Kinetik Teorisi", group: "Isı ve Termodinamik", subtitle: "Parçacık hareketi ve basınç",
    description: "Sıcaklığı, hacmi ve mol sayısını değiştir. Moleküllerin ortalama kinetik enerjisi, karekök ortalama hız ve ideal gaz basıncı birlikte değişir.",
    formula: "P V = n R T · Ēₖ = 3/2 k_B T", graphTitle: "Sıcaklığa göre basınç", graphX: "Sıcaklık (K)", graphY: "Basınç (kPa)",
    duration: 12, mission: "Sıcaklığı yükselt ve parçacıkların ortalama kinetik enerjisinin arttığını incele.",
    defaults: { temperature: 320, volume: 0.025, moles: 0.8 },
    parameters: [
      { key: "temperature", label: "Mutlak sıcaklık", unit: "K", min: 180, max: 700, step: 5 },
      { key: "volume", label: "Kap hacmi", unit: "m³", min: 0.008, max: 0.08, step: 0.002 },
      { key: "moles", label: "Gaz miktarı", unit: "mol", min: 0.1, max: 2.5, step: 0.05 }
    ]
  },
  {
    id: "thermo", title: "Termodinamik Süreçler", group: "Isı ve Termodinamik", subtitle: "P–V diyagramı ve gaz işi",
    description: "İdeal gazı izotermal veya adyabatik olarak genişlet. Basınç-hacim eğrisini, gazın yaptığı işi, iç enerji değişimini ve ısı alışverişini karşılaştır.",
    formula: "ΔU = Q − W · İzotermal: P V = sabit", graphTitle: "Basınç–hacim diyagramı", graphX: "Hacim (m³)", graphY: "Basınç (kPa)",
    duration: 12, mission: "İşlem türünü adyabatik yap; sıcaklık değişimini gözlemle.",
    defaults: { temperature: 350, startVolume: 0.02, endVolume: 0.05, process: "isothermal" },
    parameters: [
      { key: "temperature", label: "Başlangıç sıcaklığı", unit: "K", min: 220, max: 650, step: 5 },
      { key: "startVolume", label: "Başlangıç hacmi", unit: "m³", min: 0.01, max: 0.06, step: 0.002 },
      { key: "endVolume", label: "Son hacim", unit: "m³", min: 0.015, max: 0.12, step: 0.002 },
      { key: "process", label: "Süreç", unit: "", type: "select", options: [{value:"isothermal",label:"İzotermal"},{value:"adiabatic",label:"Adyabatik"}] }
    ]
  },
  {
    id: "interference", title: "Çift Yarıkta Girişim", group: "Dalgalar ve Optik", subtitle: "Aydınlık ve karanlık saçaklar",
    description: "Işığın dalga boyunu, yarıklar arası uzaklığı ve ekran mesafesini ayarla. Ekrandaki girişim desenini ve saçak aralığını canlı izle.",
    formula: "Δy = λ L / d · I ∝ cos²(π d y / λ L)", graphTitle: "Ekran şiddet deseni", graphX: "Ekran konumu (mm)", graphY: "Bağıl şiddet",
    duration: 12, mission: "Yarıklar arası uzaklığı küçült ve saçak aralığının büyüdüğünü doğrula.",
    defaults: { wavelength: 550, separation: 0.35, screenDistance: 2, screenPosition: 0 },
    parameters: [
      { key: "wavelength", label: "Dalga boyu", unit: "nm", min: 380, max: 700, step: 5 },
      { key: "separation", label: "Yarıklar arası uzaklık", unit: "mm", min: 0.1, max: 1.2, step: 0.05 },
      { key: "screenDistance", label: "Ekran uzaklığı", unit: "m", min: 0.5, max: 5, step: 0.1 },
      { key: "screenPosition", label: "Ekranda konum", unit: "mm", min: -12, max: 12, step: 0.1 }
    ]
  },
  {
    id: "doppler", title: "Doppler Etkisi", group: "Dalgalar ve Optik", subtitle: "Yaklaşan ve uzaklaşan kaynak",
    description: "Ses kaynağının ve gözlemcinin hızını değiştir. Kaynak yaklaşırken frekansın yükselmesini, uzaklaşırken düşmesini ve dalga cephelerinin sıkışmasını gözle.",
    formula: "f′ = f (v + v_gözlemci) / (v − v_kaynak)", graphTitle: "Kaynak hızına göre algılanan frekans", graphX: "Kaynak hızı (m/s)", graphY: "Frekans (Hz)",
    duration: 12, mission: "Kaynağı gözlemciye doğru hızlandır; algılanan frekansın arttığını gör.",
    defaults: { frequency: 440, sourceSpeed: 35, observerSpeed: 0, soundSpeed: 343 },
    parameters: [
      { key: "frequency", label: "Kaynak frekansı", unit: "Hz", min: 100, max: 1200, step: 10 },
      { key: "sourceSpeed", label: "Kaynak hızı (yaklaşma +)", unit: "m/s", min: -120, max: 120, step: 2 },
      { key: "observerSpeed", label: "Gözlemci hızı (yaklaşma +)", unit: "m/s", min: -80, max: 80, step: 2 },
      { key: "soundSpeed", label: "Sesin yayılma hızı", unit: "m/s", min: 300, max: 370, step: 1 }
    ]
  },
  {
    id: "optics", title: "İnce Kenarlı Mercek", group: "Dalgalar ve Optik", subtitle: "Görüntü uzaklığı ve büyütme",
    description: "Cismi merceğe yaklaştırıp uzaklaştır. Işınların kesiştiği yeri, görüntünün gerçek veya sanal oluşunu, yönünü ve büyüklüğünü incele.",
    formula: "1/f = 1/d_o + 1/d_i · M = −d_i/d_o", graphTitle: "Cisim uzaklığına göre görüntü", graphX: "Cisim uzaklığı (cm)", graphY: "Görüntü uzaklığı (cm)",
    duration: 12, mission: "Cismi odak uzaklığının içine taşı ve sanal görüntü oluştuğunu kontrol et.",
    defaults: { focalLength: 12, objectDistance: 30, objectHeight: 3 },
    parameters: [
      { key: "focalLength", label: "Odak uzaklığı", unit: "cm", min: 5, max: 30, step: 1 },
      { key: "objectDistance", label: "Cisim uzaklığı", unit: "cm", min: 3, max: 100, step: 1 },
      { key: "objectHeight", label: "Cisim boyu", unit: "cm", min: 1, max: 8, step: 0.5 }
    ]
  },
  {
    id: "electrostatics", title: "Elektriksel Kuvvet ve Alan", group: "Elektrik", subtitle: "İki yük arasındaki etkileşim",
    description: "Yüklerin işaretini, büyüklüğünü ve aralarındaki uzaklığı değiştir. Coulomb kuvvetini, elektrik alanını ve potansiyeli karşılaştır.",
    formula: "F = k |q₁ q₂| / r² · E = k |q| / r²", graphTitle: "Uzaklığa göre Coulomb kuvveti", graphX: "Uzaklık (cm)", graphY: "Kuvvet (N)",
    duration: 12, mission: "Yükler arasındaki uzaklığı yarıya indir; kuvvetin yaklaşık dört katına çıktığını doğrula.",
    defaults: { charge1: 4, charge2: -3, distance: 18 },
    parameters: [
      { key: "charge1", label: "Birinci yük", unit: "µC", min: -10, max: 10, step: 0.5 },
      { key: "charge2", label: "İkinci yük", unit: "µC", min: -10, max: 10, step: 0.5 },
      { key: "distance", label: "Yükler arası uzaklık", unit: "cm", min: 4, max: 60, step: 1 }
    ]
  },
  {
    id: "circuit", title: "Doğru Akım Devreleri", group: "Elektrik", subtitle: "Seri ve paralel direnç",
    description: "Dirençleri ve üreteç gerilimini değiştir. Seri ve paralel bağlamada eşdeğer direnci, toplam akımı, kol akımlarını ve güçleri incele.",
    formula: "Seri: R_eq = ΣR · Paralel: 1/R_eq = Σ(1/R)", graphTitle: "Gerilime göre toplam akım", graphX: "Gerilim (V)", graphY: "Akım (A)",
    duration: 12, mission: "Bağlantıyı paralel seç ve toplam akımın nasıl değiştiğine bak.",
    defaults: { voltage: 12, resistance1: 100, resistance2: 220, connection: "series" },
    parameters: [
      { key: "voltage", label: "Kaynak gerilimi", unit: "V", min: 1, max: 24, step: 0.5 },
      { key: "resistance1", label: "Birinci direnç", unit: "Ω", min: 10, max: 1000, step: 10 },
      { key: "resistance2", label: "İkinci direnç", unit: "Ω", min: 10, max: 1000, step: 10 },
      { key: "connection", label: "Bağlantı", unit: "", type: "select", options: [{value:"series",label:"Seri"},{value:"parallel",label:"Paralel"}] }
    ]
  },
  {
    id: "capacitor", title: "Kondansatörün Dolması", group: "Elektrik", subtitle: "RC zaman sabiti",
    description: "Direnç, kapasite ve gerilimi ayarla. Kondansatörün dolma veya boşalma eğrisini; yük, akım ve depolanan enerjiyi zamanla takip et.",
    formula: "τ = R C · q(t) = C V (1 − e^(−t/RC))", graphTitle: "Kondansatör yükü", graphX: "Zaman (s)", graphY: "Yük (µC)",
    duration: 12, mission: "Zamanı beş zaman sabitine yaklaştır; kondansatörün neredeyse tamamen dolduğunu gör.",
    defaults: { resistance: 10, capacitance: 100, voltage: 9, mode: "charge" },
    parameters: [
      { key: "resistance", label: "Direnç", unit: "kΩ", min: 1, max: 100, step: 1 },
      { key: "capacitance", label: "Kapasite", unit: "µF", min: 10, max: 1000, step: 10 },
      { key: "voltage", label: "Kaynak gerilimi", unit: "V", min: 1, max: 24, step: 0.5 },
      { key: "mode", label: "Çalışma", unit: "", type: "select", options: [{value:"charge",label:"Dolma"},{value:"discharge",label:"Boşalma"}] }
    ]
  },
  {
    id: "magnetism", title: "Manyetik Kuvvet", group: "Manyetizma", subtitle: "Hareketli yüke Lorentz kuvveti",
    description: "Yükün hızını, manyetik alanı ve giriş açısını değiştir. Parçacığın dairesel/helisel yolunu, yörünge yarıçapını ve manyetik kuvveti hesapla.",
    formula: "F = |q| v B sinθ · r = m v⊥ / (|q| B)", graphTitle: "Manyetik kuvvet", graphX: "Zaman (s)", graphY: "Kuvvet (N)",
    duration: 12, mission: "Hız ile manyetik alan arasındaki açıyı 90° yap; kuvvetin en büyük değerine ulaştığını gör.",
    defaults: { charge: 2, mass: 5, speed: 12, magneticField: 0.4, angle: 90 },
    parameters: [
      { key: "charge", label: "Yük büyüklüğü", unit: "µC", min: 0.2, max: 8, step: 0.2 },
      { key: "mass", label: "Parçacık kütlesi", unit: "µg", min: 1, max: 20, step: 0.5 },
      { key: "speed", label: "Hız", unit: "km/s", min: 1, max: 40, step: 1 },
      { key: "magneticField", label: "Manyetik alan", unit: "T", min: 0.05, max: 1.5, step: 0.05 },
      { key: "angle", label: "Hız–alan açısı", unit: "°", min: 0, max: 180, step: 5 }
    ]
  },
  {
    id: "induction", title: "Elektromanyetik İndüksiyon", group: "Manyetizma", subtitle: "Manyetik akı ve indüksiyon emk'si",
    description: "Bobin sarım sayısını, alanını, manyetik alanı ve değişim frekansını ayarla. Faraday yasasına göre indüksiyon geriliminin yönünü ve büyüklüğünü izle.",
    formula: "ε = −N dΦ_B/dt · Φ_B = B A cosθ", graphTitle: "İndüksiyon gerilimi", graphX: "Zaman (s)", graphY: "Gerilim (V)",
    duration: 12, mission: "Bobin sarım sayısını artır; tepe indüksiyon geriliminin yükseldiğini gözlemle.",
    defaults: { turns: 240, area: 0.012, magneticField: 18, frequency: 4, angle: 0 },
    parameters: [
      { key: "turns", label: "Sarim sayısı", unit: "tur", min: 20, max: 800, step: 10 },
      { key: "area", label: "Bobin alanı", unit: "m²", min: 0.002, max: 0.05, step: 0.001 },
      { key: "magneticField", label: "Tepe manyetik alan", unit: "mT", min: 1, max: 100, step: 1 },
      { key: "frequency", label: "Alan değişim frekansı", unit: "Hz", min: 0.5, max: 12, step: 0.5 },
      { key: "angle", label: "Bobin normali–alan açısı", unit: "°", min: 0, max: 90, step: 5 }
    ]
  }
];

export function getAdvancedExperiment(id) {
  return ADVANCED_EXPERIMENTS.find((experiment) => experiment.id === id) ?? ADVANCED_EXPERIMENTS[0];
}

const clamp = (value, min, max) => Math.min(max, Math.max(min, Number.isFinite(value) ? value : min));
const finite = (value, fallback = 0) => Number.isFinite(value) ? value : fallback;
const G = 9.80665;
const K = 8.9875517923e9;
const R = 8.314462618;
const KB = 1.380649e-23;
const EARTH_MASS = 5.9722e24;
const EARTH_RADIUS = 6.371e6;

function metric(label, value, unit, note = "") {
  return { label, value: finite(value), unit, note };
}

function evaluate(id, p, time) {
  const t = clamp(time, 0, 12);
  const u = t / 12;

  switch (id) {
    case "coaster": {
      const mass = Math.max(1, p.mass);
      const height = Math.max(0, p.height);
      const loss = clamp(p.loss / 100, 0, 0.8);
      const currentHeight = height * (1 - u) ** 2;
      const drop = height - currentHeight;
      const potential = mass * G * height;
      const released = mass * G * drop;
      const dissipated = released * loss;
      const kinetic = Math.max(0, released - dissipated);
      const speed = Math.sqrt(2 * kinetic / mass);
      const acceleration = G * (height > 0 ? (2 * height * (1 - u) / 12) / Math.max(0.1, speed) : 0);
      return {
        metrics: [
          metric("Anlık hız", speed, "m/s"),
          metric("Yükseklik", currentHeight, "m"),
          metric("Kinetik enerji", kinetic, "J"),
          metric("Isıya dönüşen enerji", dissipated, "J")
        ],
        primary: speed,
        status: loss > 0.25 ? "Belirgin enerji kaybı" : "Mekanik enerji dönüşümü",
        note: "Enerji kaybı parametresi, parkur boyunca açığa çıkan çekim enerjisinin sabit bir payı olarak modellenir; ayrıntılı tekerlek-yol sürtünmesi çözümü değildir.",
        scene: { progress: u, height: currentHeight, speed }
      };
    }
    case "orbit": {
      const mass = Math.max(0.01, p.planetMass) * EARTH_MASS;
      const radius = Math.max(EARTH_RADIUS, p.radius * 1000);
      const satelliteMass = Math.max(1, p.satelliteMass);
      const mu = 6.6743e-11 * mass;
      const speed = Math.sqrt(mu / radius);
      const period = 2 * Math.PI * Math.sqrt(radius ** 3 / mu);
      const force = satelliteMass * mu / radius ** 2;
      const escape = Math.sqrt(2 * mu / radius);
      const angle = 2 * Math.PI * t / 12;
      return {
        metrics: [metric("Yörünge hızı", speed, "m/s"), metric("Dolanma süresi", period, "s"), metric("Kütleçekim kuvveti", force, "N"), metric("Kaçış hızı", escape, "m/s")],
        primary: (angle * 180) / Math.PI,
        status: "Kararlı dairesel yörünge",
        note: "Uydu hızı dairesel yörünge hızına eşit kabul edilir; atmosfer sürüklemesi ve üçüncü cisim etkileri ihmal edilir.",
        scene: { angle }
      };
    }
    case "torque": {
      const mass = Math.max(0.1, p.mass);
      const radius = Math.max(0.05, p.radius);
      const inertia = (p.body === "hoop" ? 1 : 0.5) * mass * radius ** 2;
      const theta = (p.angle * Math.PI) / 180;
      const torque = p.force * radius * Math.sin(theta);
      const alpha = torque / inertia;
      const omega = alpha * t;
      const rotation = 0.5 * alpha * t ** 2;
      const energy = 0.5 * inertia * omega ** 2;
      return {
        metrics: [metric("Tork", torque, "N·m"), metric("Atalet momenti", inertia, "kg·m²"), metric("Açısal ivme", alpha, "rad/s²"), metric("Açısal hız", omega, "rad/s")],
        primary: omega,
        status: Math.abs(torque) < 1e-8 ? "Net tork yok" : "Sabit tork altında dönme",
        note: "Disk için I=½mR², ince halka için I=mR² kullanılır. Yatak sürtünmesi ve cismin esnemesi ihmal edilir.",
        scene: { rotation, omega, energy }
      };
    }
    case "buoyancy": {
      const rhoObject = Math.max(1, p.objectDensity);
      const rhoFluid = Math.max(1, p.fluidDensity);
      const volume = Math.max(1e-5, p.volume);
      const mass = rhoObject * volume;
      const displaced = Math.min(volume, mass / rhoFluid);
      const buoyant = rhoFluid * G * displaced;
      const weight = mass * G;
      const fraction = clamp(displaced / volume, 0, 1);
      return {
        metrics: [metric("Kaldırma kuvveti", buoyant, "N"), metric("Cisim ağırlığı", weight, "N"), metric("Batan hacim oranı", fraction * 100, "%"), metric("Yer değiştiren sıvı", displaced * 1000, "L")],
        primary: fraction * 100,
        status: rhoObject < rhoFluid ? "Yüzüyor" : rhoObject === rhoFluid ? "Askıda kalıyor" : "Tam batmış durumda",
        note: "Durgun sıvı, sabit yoğunluk ve tamamen sıvı içinde kalan cisim varsayılmıştır. Yüzme dengesi F_k=G koşuluyla hesaplanır.",
        scene: { fraction, densityRatio: rhoObject / rhoFluid }
      };
    }
    case "hydraulic": {
      const a1 = Math.max(1e-4, p.smallArea);
      const a2 = Math.max(1e-4, p.largeArea);
      const f1 = Math.max(0, p.inputForce);
      const pressure = f1 / a1;
      const f2 = pressure * a2;
      const d1 = Math.max(0, p.inputDistance);
      const d2 = d1 * a1 / a2;
      const workIn = f1 * d1;
      const workOut = f2 * d2;
      return {
        metrics: [metric("Sıvı basıncı", pressure, "Pa"), metric("Çıkış kuvveti", f2, "N"), metric("Çıkış hareketi", d2, "m"), metric("Mekanik iş", workOut, "J")],
        primary: f2,
        status: a2 >= a1 ? "Kuvvet kazancı" : "Kuvvet kaybı",
        note: "İdeal, sıkıştırılamaz sıvı ve kayıpsız pistonlar varsayılmıştır; çıkış kuvveti artarken çıkış yolu aynı oranda azalır.",
        scene: { ratio: a2 / a1, inputDistance: d1, outputDistance: d2, workIn, workOut }
      };
    }
    case "gas": {
      const temperature = Math.max(1, p.temperature);
      const volume = Math.max(1e-4, p.volume);
      const moles = Math.max(0.01, p.moles);
      const pressure = moles * R * temperature / volume;
      const molarMass = 0.02897;
      const rms = Math.sqrt(3 * R * temperature / molarMass);
      const meanEnergy = 1.5 * KB * temperature;
      return {
        metrics: [metric("Gaz basıncı", pressure / 1000, "kPa"), metric("Karekök ortalama hız", rms, "m/s"), metric("Molekül başına ort. enerji", meanEnergy, "J"), metric("Mol sayısı", moles, "mol")],
        primary: pressure / 1000,
        status: "İdeal gaz modeli",
        note: "Hava için 0,02897 kg/mol molar kütle kullanılır. Moleküller arası etkileşim ve kap duvarlarının ayrıntılı mikroskobik modeli ihmal edilir.",
        scene: { thermalSpeed: Math.sqrt(temperature / 320), pressure: pressure / 1000 }
      };
    }
    case "thermo": {
      const temperature0 = Math.max(1, p.temperature);
      const v0 = Math.max(1e-4, p.startVolume);
      const v1 = Math.max(1e-4, p.endVolume);
      const volume = v0 + (v1 - v0) * u;
      const gamma = 1.4;
      const p0 = R * temperature0 / v0;
      let temperature;
      let pressure;
      let work;
      let deltaU;
      let heat;
      if (p.process === "adiabatic") {
        pressure = p0 * (v0 / volume) ** gamma;
        temperature = temperature0 * (v0 / volume) ** (gamma - 1);
        work = (p0 * v0 - pressure * volume) / (gamma - 1);
        deltaU = (pressure * volume - p0 * v0) / (gamma - 1);
        heat = 0;
      } else {
        temperature = temperature0;
        pressure = R * temperature / volume;
        work = R * temperature * Math.log(volume / v0);
        deltaU = 0;
        heat = work;
      }
      return {
        metrics: [metric("Anlık basınç", pressure / 1000, "kPa"), metric("Gaz sıcaklığı", temperature, "K"), metric("Gazın yaptığı iş", work, "J"), metric("İç enerji değişimi", deltaU, "J")],
        primary: pressure / 1000,
        status: p.process === "adiabatic" ? "Adyabatik süreç · Q = 0" : "İzotermal süreç · ΔU = 0",
        note: "Bir mol ideal gaz kullanılır. Adyabatik süreçte hava için γ=1,4 kabul edilir; sürtünme ve faz değişimleri yoktur.",
        scene: { volume, volumeRatio: volume / v0, temperature, heat, work, progress: u }
      };
    }
    case "interference": {
      const wavelength = p.wavelength * 1e-9;
      const separation = Math.max(1e-6, p.separation * 1e-3);
      const distance = Math.max(0.1, p.screenDistance);
      const y = p.screenPosition * 1e-3;
      const phase = Math.PI * separation * y / (wavelength * distance);
      const intensity = Math.cos(phase) ** 2;
      const fringe = wavelength * distance / separation * 1000;
      return {
        metrics: [metric("Saçak aralığı", fringe, "mm"), metric("Göreli şiddet", intensity * 100, "%"), metric("Dalga boyu", p.wavelength, "nm"), metric("Ekran konumu", p.screenPosition, "mm")],
        primary: intensity,
        status: intensity > 0.95 ? "Aydınlık saçak" : intensity < 0.05 ? "Karanlık saçak" : "Ara girişim şiddeti",
        note: "Young çift yarık yaklaşımı ve küçük açı yaklaşımı kullanılır. Yarıkların eşit şiddette ve eş fazlı olduğu kabul edilir.",
        scene: { intensity, fringe, phase }
      };
    }
    case "doppler": {
      const c = Math.max(1, p.soundSpeed);
      const vs = clamp(p.sourceSpeed, -0.8 * c, 0.8 * c);
      const vo = clamp(p.observerSpeed, -0.8 * c, 0.8 * c);
      const frequency = p.frequency * (c + vo) / (c - vs);
      const wavelength = c / frequency;
      return {
        metrics: [metric("Algılanan frekans", frequency, "Hz"), metric("Kaynak frekansı", p.frequency, "Hz"), metric("Dalga boyu", wavelength, "m"), metric("Frekans değişimi", frequency - p.frequency, "Hz")],
        primary: frequency,
        status: frequency > p.frequency ? "Perde yükselir" : frequency < p.frequency ? "Perde düşer" : "Frekans değişmez",
        note: "Sesin yayılma hızı sabit ve ortam durgun kabul edilir. Pozitif hızlar yaklaşma yönünü gösterir; ses üstü hızlar engellenir.",
        scene: { wavelength, sourceSpeed: vs, frequency }
      };
    }
    case "optics": {
      const f = Math.max(0.01, p.focalLength);
      const doValue = Math.max(0.01, p.objectDistance);
      const denominator = 1 / f - 1 / doValue;
      const di = Math.abs(denominator) < 1e-5 ? Math.sign(denominator || 1) * 10000 : 1 / denominator;
      const magnification = -di / doValue;
      const imageHeight = magnification * p.objectHeight;
      return {
        metrics: [metric("Görüntü uzaklığı", di, "cm"), metric("Büyütme", magnification, "×"), metric("Görüntü boyu", imageHeight, "cm"), metric("Odak uzaklığı", f, "cm")],
        primary: di,
        status: di > 0 ? "Gerçek görüntü" : "Sanal görüntü",
        note: "İnce, yakınsak ve ideal mercek kabul edilir. d_o=f konumunda görüntü sonsuzdadır; sayısal görünüm ±100 m ile sınırlandırılır.",
        scene: { di: clamp(di, -100, 100), magnification, imageHeight, focalLength: f, objectDistance: doValue, virtual: di < 0 }
      };
    }
    case "electrostatics": {
      const q1 = p.charge1 * 1e-6;
      const q2 = p.charge2 * 1e-6;
      const r = Math.max(0.001, p.distance * 0.01);
      const force = K * Math.abs(q1 * q2) / r ** 2;
      const field = K * Math.abs(q1) / r ** 2;
      const potential = K * q1 / r;
      return {
        metrics: [metric("Coulomb kuvveti", force, "N"), metric("Birinci yük alanı", field, "N/C"), metric("Birinci yük potansiyeli", potential / 1000, "kV"), metric("Yükler arası uzaklık", p.distance, "cm")],
        primary: force,
        status: q1 * q2 < 0 ? "Zıt yükler · Çekim" : q1 * q2 > 0 ? "Aynı işaret · İtme" : "Yüklerden biri sıfır",
        note: "Noktasal yükler ve vakum dielektrik sabiti kullanılır. Gerçek iletken yüzeylerde yük dağılımı farklı olabilir.",
        scene: { q1, q2, separation: r, force }
      };
    }
    case "circuit": {
      const r1 = Math.max(0.1, p.resistance1);
      const r2 = Math.max(0.1, p.resistance2);
      const voltage = Math.max(0, p.voltage);
      const parallel = p.connection === "parallel";
      const req = parallel ? 1 / (1 / r1 + 1 / r2) : r1 + r2;
      const totalCurrent = voltage / req;
      const i1 = parallel ? voltage / r1 : totalCurrent;
      const i2 = parallel ? voltage / r2 : totalCurrent;
      const v1 = i1 * r1;
      const v2 = i2 * r2;
      const power = voltage * totalCurrent;
      return {
        metrics: [metric("Eşdeğer direnç", req, "Ω"), metric("Toplam akım", totalCurrent, "A"), metric("R₁ üzerindeki gerilim", v1, "V"), metric("Toplam güç", power, "W")],
        primary: totalCurrent,
        status: parallel ? "Paralel bağlantı" : "Seri bağlantı",
        note: "İdeal doğru gerilim kaynağı ve ohmik dirençler kullanılır; kablo ve iç direnç kayıpları yok sayılır.",
        scene: { parallel, current1: i1, current2: i2, voltage1: v1, voltage2: v2, current: totalCurrent }
      };
    }
    case "capacitor": {
      const resistance = Math.max(1, p.resistance) * 1000;
      const capacitance = Math.max(1, p.capacitance) * 1e-6;
      const voltage = Math.max(0, p.voltage);
      const tau = resistance * capacitance;
      const exp = Math.exp(-t / tau);
      const charging = p.mode !== "discharge";
      const q = capacitance * voltage * (charging ? 1 - exp : exp);
      const current = (voltage / resistance) * exp * (charging ? 1 : -1);
      const energy = q ** 2 / (2 * capacitance);
      return {
        metrics: [metric("Zaman sabiti", tau, "s"), metric("Kondansatör yükü", q * 1e6, "µC"), metric("Devre akımı", current * 1000, "mA"), metric("Elektriksel enerji", energy * 1000, "mJ")],
        primary: q * 1e6,
        status: charging ? "Kondansatör doluyor" : "Kondansatör boşalıyor",
        note: "İdeal RC devresi ve sıfır başlangıç gerilimli (dolma) veya başlangıçta V ile yüklü (boşalma) kondansatör kabul edilir.",
        scene: { chargeFraction: q / (capacitance * Math.max(voltage, 1e-9)), current, tau }
      };
    }
    case "magnetism": {
      const charge = Math.max(1e-12, Math.abs(p.charge) * 1e-6);
      const mass = Math.max(1e-12, p.mass * 1e-9);
      const speed = p.speed * 1000;
      const field = Math.max(1e-6, p.magneticField);
      const theta = (p.angle * Math.PI) / 180;
      const perpendicular = speed * Math.sin(theta);
      const force = charge * speed * field * Math.sin(theta);
      const radius = mass * perpendicular / (charge * field);
      const period = 2 * Math.PI * mass / (charge * field);
      return {
        metrics: [metric("Manyetik kuvvet", force, "N"), metric("Yörünge yarıçapı", radius, "m"), metric("Dönme periyodu", period, "s"), metric("Paralel hız bileşeni", speed * Math.cos(theta), "m/s")],
        primary: force,
        status: Math.abs(Math.sin(theta)) < 0.01 ? "Alan doğrultusunda · Kuvvet sıfır" : "Helisel / dairesel hareket",
        note: "Uniform manyetik alan, göreli olmayan hız ve tek parçacık varsayılır. Kuvvet hız bileşenine diktir; manyetik alan iş yapmaz.",
        scene: { radius: clamp(radius, 0.2, 4), period, angle: theta, speed }
      };
    }
    case "induction": {
      const turns = Math.max(1, p.turns);
      const area = Math.max(1e-5, p.area);
      const field = p.magneticField * 1e-3;
      const frequency = Math.max(0.01, p.frequency);
      const omega = 2 * Math.PI * frequency;
      const angle = (p.angle * Math.PI) / 180;
      const phase = omega * t;
      const flux = field * area * Math.cos(angle) * Math.sin(phase);
      const emf = -turns * field * area * Math.cos(angle) * omega * Math.cos(phase);
      const peak = turns * field * area * Math.abs(Math.cos(angle)) * omega;
      return {
        metrics: [metric("Anlık indüksiyon emk", emf, "V"), metric("Tepe emk", peak, "V"), metric("Manyetik akı", flux, "Wb"), metric("Etkin gerilim", peak / Math.sqrt(2), "V")],
        primary: emf,
        status: emf >= 0 ? "İndüksiyon gerilimi (+)" : "İndüksiyon gerilimi (−)",
        note: "Bobinden geçen manyetik alan sinüzoidal değişir. Faraday-Lenz yasası gereği eksi işareti değişime karşı koyan yönü belirtir.",
        scene: { phase, emf, peak, flux }
      };
    }
    default:
      return { metrics: [], primary: 0, status: "Deney seçilmedi", note: "", scene: {} };
  }
}

export function calculateAdvancedExperiment(id, params, time = 0) {
  const experiment = getAdvancedExperiment(id);
  const result = evaluate(experiment.id, params, time);
  let graph;
  let graphTitle = experiment.graphTitle;
  let graphX = experiment.graphX;
  if (id === "interference") {
    const wavelength = params.wavelength * 1e-9;
    const separation = Math.max(1e-6, params.separation * 1e-3);
    const distance = Math.max(0.1, params.screenDistance);
    graph = Array.from({ length: 81 }, (_, i) => {
      const x = -12 + (i / 80) * 24;
      const phase = Math.PI * separation * x * 1e-3 / (wavelength * distance);
      return { x, y: Math.cos(phase) ** 2 };
    });
  } else if (id === "gas") {
    graph = Array.from({ length: 61 }, (_, i) => {
      const temperature = 200 + i * 7;
      return { x: temperature, y: params.moles * R * temperature / Math.max(1e-4, params.volume) / 1000 };
    });
  } else if (id === "circuit") {
    graph = Array.from({ length: 49 }, (_, i) => {
      const voltage = (i / 48) * 24;
      const r1 = Math.max(0.1, params.resistance1);
      const r2 = Math.max(0.1, params.resistance2);
      const req = params.connection === "parallel" ? 1 / (1 / r1 + 1 / r2) : r1 + r2;
      return { x: voltage, y: voltage / req };
    });
  } else if (id === "optics") {
    graph = Array.from({ length: 61 }, (_, i) => {
      const doValue = 3 + (i / 60) * 97;
      const f = Math.max(0.01, params.focalLength);
      const denominator = 1 / f - 1 / doValue;
      return { x: doValue, y: Math.abs(denominator) < 1e-6 ? 100 : clamp(1 / denominator, -100, 100) };
    });
  } else {
    graph = Array.from({ length: 61 }, (_, i) => {
      const x = (i / 60) * experiment.duration;
      return { x, y: evaluate(experiment.id, params, x).primary };
    });
  }
  if (id === "orbit") graphTitle = "Yörünge boyunca açısal konum";
  return {
    ...result,
    graph,
    graphTitle,
    graphX,
    graphY: experiment.graphY,
    formula: experiment.formula,
    description: experiment.description,
    mission: experiment.mission,
    duration: experiment.duration,
    experimentTitle: experiment.title
  };
}

export function isAdvancedMissionComplete(id, params, result) {
  switch (id) {
    case "coaster": return params.height >= 18 && result.metrics[0].value > 12;
    case "orbit": return params.radius >= 10000 && result.metrics[1].value > 5000;
    case "torque": return params.force >= 20 && result.metrics[3].value > 2;
    case "buoyancy": return params.objectDensity < params.fluidDensity;
    case "hydraulic": return params.largeArea > params.smallArea * 8 && result.metrics[1].value > params.inputForce * 8;
    case "gas": return params.temperature >= 450 && result.metrics[2].value > 0;
    case "thermo": return params.process === "adiabatic";
    case "interference": return params.separation <= 0.25 && result.metrics[0].value > 2;
    case "doppler": return result.metrics[0].value > params.frequency * 1.1;
    case "optics": return params.objectDistance < params.focalLength && result.status === "Sanal görüntü";
    case "electrostatics": return params.distance <= 10 && result.metrics[0].value > 1;
    case "circuit": return params.connection === "parallel";
    case "capacitor": return params.mode === "charge" && result.metrics[1].value >= params.capacitance * params.voltage * 0.9;
    case "magnetism": return Math.abs(params.angle - 90) <= 5;
    case "induction": return params.turns >= 400 && result.metrics[1].value > 1;
    default: return false;
  }
}
