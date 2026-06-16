"use client";

import { useEffect, useMemo, useState } from "react";

type Difficulty = "Easy" | "Normal" | "Hard" | "Brutal" | "Meryem Zorluğu";
type Mode = "Kısa Run" | "Uzun Hikaye" | "Hardcore" | "Base Builder" | "Nomad" | "Roleplay Heavy";
type Archetype =
  | "medical"
  | "builder"
  | "law"
  | "forest"
  | "stealth"
  | "mechanic"
  | "food"
  | "farm"
  | "combat"
  | "repair"
  | "civilian"
  | "fitness"
  | "electric"
  | "water"
  | "craft"
  | "student"
  | "writer"
  | "delivery"
  | "teacher"
  | "radio";

type Occupation = {
  name: string;
  archetype: Archetype;
};

type First72Hours = {
  day1: string;
  day2: string;
  day3: string;
};

type Scenario = {
  id: string;
  createdAt: string;
  codename: string;
  occupation: string;
  startingArea: string;
  baseType: string;
  theme: string;
  mode: Mode;
  backstory: string;
  mainObjective: string;
  secondaryObjectives: string[];
  first72Hours: First72Hours;
  restrictions: string[];
  lootPriority: string[];
  baseRules: string[];
  vehicleRule: string;
  zombieSettings: string;
  difficulty: Difficulty;
  survivalGoal: string;
  endingCondition: string;
  meryemNote: string;
  radioMessage: string;
  isFavorite: boolean;
  meryemMode: boolean;
};

const MODES: { id: Mode; title: string; description: string }[] = [
  { id: "Kısa Run", title: "Kısa Run", description: "7-14 günlük net hedef" },
  { id: "Uzun Hikaye", title: "Uzun Hikaye", description: "30-90 günlük ağır roleplay" },
  { id: "Hardcore", title: "Hardcore", description: "acımasız kurallar" },
  { id: "Base Builder", title: "Base Builder", description: "base kurma ve savunma" },
  { id: "Nomad", title: "Nomad", description: "kalıcı ev yok" },
  { id: "Roleplay Heavy", title: "Roleplay Heavy", description: "hikaye, günlük, karakter" },
];

const OCCUPATIONS: Occupation[] = [
  { name: "Carpenter", archetype: "builder" },
  { name: "Nurse", archetype: "medical" },
  { name: "Doctor", archetype: "medical" },
  { name: "Police Officer", archetype: "law" },
  { name: "Fire Officer", archetype: "combat" },
  { name: "Park Ranger", archetype: "forest" },
  { name: "Burglar", archetype: "stealth" },
  { name: "Mechanic", archetype: "mechanic" },
  { name: "Chef", archetype: "food" },
  { name: "Farmer", archetype: "farm" },
  { name: "Veteran", archetype: "combat" },
  { name: "Repairman", archetype: "repair" },
  { name: "Unemployed", archetype: "civilian" },
  { name: "Fitness Instructor", archetype: "fitness" },
  { name: "Security Guard", archetype: "law" },
  { name: "Electrician", archetype: "electric" },
  { name: "Fisherman", archetype: "water" },
  { name: "Tailor", archetype: "craft" },
  { name: "Student", archetype: "student" },
  { name: "Journalist", archetype: "writer" },
  { name: "Librarian", archetype: "writer" },
  { name: "Delivery Driver", archetype: "delivery" },
  { name: "Ex-Teacher", archetype: "teacher" },
  { name: "Radio Operator", archetype: "radio" },
  { name: "Runaway Survivor", archetype: "civilian" },
];

const STARTING_AREAS = [
  "Rosewood",
  "Riverside",
  "Muldraugh",
  "West Point",
  "Louisville outskirts",
  "March Ridge",
  "Dixie",
  "Valley Station",
  "Isolated farm",
  "Trailer park",
  "Highway gas station",
  "Random rural house",
];

const BASE_TYPES = [
  "Fire station",
  "School",
  "Gas station",
  "Farmhouse",
  "Warehouse",
  "Riverside house",
  "Police station",
  "Church",
  "Diner",
  "Motel",
  "Bookstore apartment",
  "Storage facility",
  "Auto shop",
  "Cabin in the woods",
  "Abandoned clinic",
  "Radio tower camp",
  "Two-floor suburban house",
  "Gated community house",
  "Train yard",
  "Construction site",
];

const BASE_BY_ARCHETYPE: Record<Archetype, string[]> = {
  medical: ["Abandoned clinic", "School", "Church", "Riverside house", "Fire station"],
  builder: ["Construction site", "Warehouse", "Two-floor suburban house", "Storage facility", "Fire station"],
  law: ["Police station", "Gated community house", "Motel", "Storage facility", "Two-floor suburban house"],
  forest: ["Cabin in the woods", "Farmhouse", "Radio tower camp", "Gas station", "Riverside house"],
  stealth: ["Bookstore apartment", "Motel", "Storage facility", "Diner", "Two-floor suburban house"],
  mechanic: ["Auto shop", "Gas station", "Warehouse", "Train yard", "Storage facility"],
  food: ["Diner", "Farmhouse", "School", "Gas station", "Riverside house"],
  farm: ["Farmhouse", "Cabin in the woods", "Construction site", "Riverside house", "Church"],
  combat: ["Fire station", "Police station", "Warehouse", "Gated community house", "Gas station"],
  repair: ["Construction site", "Warehouse", "Auto shop", "Two-floor suburban house", "Storage facility"],
  civilian: ["Two-floor suburban house", "Trailer park safehouse", "Motel", "Church", "Riverside house"],
  fitness: ["School", "Fire station", "Gated community house", "Warehouse", "Motel"],
  electric: ["Warehouse", "Radio tower camp", "Auto shop", "Storage facility", "Construction site"],
  water: ["Riverside house", "Cabin in the woods", "Farmhouse", "Gas station", "Diner"],
  craft: ["Bookstore apartment", "Two-floor suburban house", "Warehouse", "School", "Storage facility"],
  student: ["School", "Bookstore apartment", "Church", "Motel", "Two-floor suburban house"],
  writer: ["Bookstore apartment", "School", "Radio tower camp", "Motel", "Church"],
  delivery: ["Gas station", "Warehouse", "Auto shop", "Motel", "Train yard"],
  teacher: ["School", "Church", "Bookstore apartment", "Two-floor suburban house", "Riverside house"],
  radio: ["Radio tower camp", "Warehouse", "Cabin in the woods", "Gas station", "School"],
};

const THEMES = [
  "Medic run",
  "Nomad run",
  "One-car-only run",
  "No guns run",
  "Winter prep run",
  "Louisville pilgrimage",
  "Farm life run",
  "Radio silence run",
  "Rescue imaginary survivors run",
  "Collect every book run",
  "Build a fortress run",
  "Stay hidden run",
  "Revenge run",
  "Cure myth run",
  "Last cook in town run",
  "Mechanic convoy run",
  "Librarian archive run",
  "Police evidence run",
  "Firewatch run",
  "Lonely survivor diary run",
];

const THEME_BY_ARCHETYPE: Record<Archetype, string[]> = {
  medical: ["Medic run", "Rescue imaginary survivors run", "Cure myth run", "No guns run"],
  builder: ["Build a fortress run", "Winter prep run", "Stay hidden run", "No guns run"],
  law: ["Police evidence run", "Revenge run", "Build a fortress run", "No guns run"],
  forest: ["Firewatch run", "Farm life run", "Nomad run", "Winter prep run"],
  stealth: ["Stay hidden run", "Nomad run", "One-car-only run", "No guns run"],
  mechanic: ["Mechanic convoy run", "One-car-only run", "Build a fortress run", "Winter prep run"],
  food: ["Last cook in town run", "Farm life run", "Rescue imaginary survivors run", "Winter prep run"],
  farm: ["Farm life run", "Winter prep run", "Build a fortress run", "No guns run"],
  combat: ["Revenge run", "Police evidence run", "Build a fortress run", "Louisville pilgrimage"],
  repair: ["Build a fortress run", "Mechanic convoy run", "Winter prep run", "One-car-only run"],
  civilian: ["Lonely survivor diary run", "Stay hidden run", "Nomad run", "Rescue imaginary survivors run"],
  fitness: ["Nomad run", "Revenge run", "Stay hidden run", "No guns run"],
  electric: ["Radio silence run", "Build a fortress run", "Winter prep run", "Mechanic convoy run"],
  water: ["Farm life run", "Nomad run", "Winter prep run", "Stay hidden run"],
  craft: ["Build a fortress run", "Collect every book run", "Winter prep run", "Lonely survivor diary run"],
  student: ["Collect every book run", "Lonely survivor diary run", "Cure myth run", "Stay hidden run"],
  writer: ["Librarian archive run", "Lonely survivor diary run", "Collect every book run", "Radio silence run"],
  delivery: ["One-car-only run", "Mechanic convoy run", "Nomad run", "Louisville pilgrimage"],
  teacher: ["Rescue imaginary survivors run", "Collect every book run", "Librarian archive run", "No guns run"],
  radio: ["Radio silence run", "Firewatch run", "Louisville pilgrimage", "Lonely survivor diary run"],
};

const RADIO_MESSAGES = [
  "RADIO 93.2: Eğer bunu duyuyorsan, şehir artık güvenli değil.",
  "EMERGENCY LOOP: Camları kapat. Işıkları söndür. Ses yapma.",
  "KNOX ALERT: Hayatta kalanlar için yeni emir yayınlandı.",
  "UNKNOWN SIGNAL: Meryem, bu sefer hikaye senin.",
  "BROADCAST FAILED: Sinyal kesildi. Planı kendin yap.",
  "CIVIL DEFENSE BAND: Yollar açık değil. Yine de bir yol bulunacak.",
  "STATIC REPORT: Haritada işaretli evlerin çoğu artık boş değil.",
  "NIGHT WATCH: Eğer ışık yanıyorsa, biri seni görür.",
  "...if anyone can hear this, send Meryem.",
];

const CODENAME_LEFT = ["Quiet", "Ashen", "Broken", "Last", "Rust", "Hollow", "North", "Black", "Dust", "Dead", "Cold", "Hidden", "Red", "Feral", "Signal"];
const CODENAME_RIGHT = ["Nurse", "Lantern", "Bridge", "Shelter", "Matchbox", "Road", "Bell", "Kitchen", "Archive", "Siren", "Farm", "Engine", "Diary", "Watch", "Dawn"];

const NOTES = [
  "Bu sefer amaç sadece hayatta kalmak değil. Bu sefer birini kurtarmış gibi oyna.",
  "Meryem bunu 400 saatlik tecrübeyle bile hafife almamalı.",
  "Kural basit: panik yok, acele yok, gereksiz kahramanlık yok.",
  "Haritaya her gün bir işaret koy. Bu hikaye iz bırakmalı.",
  "Bu run'da en değerli eşya silah değil, verdiğin karar.",
  "Bir günlüğe kısa notlar yazıyormuş gibi oyna. Sonra geriye dönüp bakınca hikaye kalsın.",
  "Eğer base güvenliyse bile dışarı çıkmak için gerçek bir sebep bul. Rahatlık öldürür.",
];

function randomId() {
  if (typeof crypto !== "undefined" && "randomUUID" in crypto) return crypto.randomUUID();
  return `${Date.now()}-${Math.random().toString(16).slice(2)}`;
}

function pick<T>(items: T[]): T {
  return items[Math.floor(Math.random() * items.length)];
}

function chance(probability: number) {
  return Math.random() < probability;
}

function pickWeighted<T>(options: { item: T; weight: number }[]): T {
  const total = options.reduce((sum, option) => sum + option.weight, 0);
  let roll = Math.random() * total;
  for (const option of options) {
    roll -= option.weight;
    if (roll <= 0) return option.item;
  }
  return options[options.length - 1].item;
}

function uniqueList(items: string[], count: number) {
  const pool = [...items];
  const result: string[] = [];
  while (pool.length && result.length < count) {
    const index = Math.floor(Math.random() * pool.length);
    result.push(pool.splice(index, 1)[0]);
  }
  return result;
}

function occupationForMode(mode: Mode) {
  if (mode === "Base Builder") {
    return pickWeighted([
      { item: OCCUPATIONS.find((o) => o.name === "Carpenter")!, weight: 4 },
      { item: OCCUPATIONS.find((o) => o.name === "Repairman")!, weight: 4 },
      { item: OCCUPATIONS.find((o) => o.name === "Electrician")!, weight: 3 },
      { item: pick(OCCUPATIONS), weight: 2 },
    ]);
  }
  if (mode === "Nomad") {
    return pickWeighted([
      { item: OCCUPATIONS.find((o) => o.name === "Delivery Driver")!, weight: 4 },
      { item: OCCUPATIONS.find((o) => o.name === "Park Ranger")!, weight: 3 },
      { item: OCCUPATIONS.find((o) => o.name === "Burglar")!, weight: 3 },
      { item: pick(OCCUPATIONS), weight: 2 },
    ]);
  }
  if (mode === "Hardcore") {
    return pickWeighted([
      { item: OCCUPATIONS.find((o) => o.name === "Unemployed")!, weight: 4 },
      { item: OCCUPATIONS.find((o) => o.name === "Runaway Survivor")!, weight: 4 },
      { item: OCCUPATIONS.find((o) => o.name === "Student")!, weight: 2 },
      { item: pick(OCCUPATIONS), weight: 2 },
    ]);
  }
  return pick(OCCUPATIONS);
}

function chooseTheme(occupation: Occupation, mode: Mode, forcedTheme?: string) {
  if (forcedTheme) return forcedTheme;
  if (mode === "Nomad") return pickWeighted([{ item: "Nomad run", weight: 6 }, { item: "One-car-only run", weight: 3 }, { item: pick(THEMES), weight: 2 }]);
  if (mode === "Base Builder") return pickWeighted([{ item: "Build a fortress run", weight: 6 }, { item: "Winter prep run", weight: 3 }, { item: pick(THEMES), weight: 2 }]);
  if (mode === "Roleplay Heavy") return pickWeighted([{ item: "Lonely survivor diary run", weight: 4 }, { item: "Librarian archive run", weight: 3 }, { item: "Rescue imaginary survivors run", weight: 3 }, { item: pick(THEMES), weight: 2 }]);
  const preferred = THEME_BY_ARCHETYPE[occupation.archetype];
  return pickWeighted([
    { item: pick(preferred), weight: 6 },
    { item: pick(preferred), weight: 4 },
    { item: pick(THEMES), weight: 2 },
  ]);
}

function chooseDifficulty(mode: Mode, meryemMode: boolean): Difficulty {
  if (meryemMode) return "Meryem Zorluğu";
  if (mode === "Hardcore") return pickWeighted([{ item: "Brutal" as Difficulty, weight: 7 }, { item: "Hard" as Difficulty, weight: 3 }]);
  if (mode === "Kısa Run") return pickWeighted([{ item: "Normal" as Difficulty, weight: 5 }, { item: "Hard" as Difficulty, weight: 3 }, { item: "Easy" as Difficulty, weight: 1 }]);
  if (mode === "Uzun Hikaye") return pickWeighted([{ item: "Hard" as Difficulty, weight: 5 }, { item: "Normal" as Difficulty, weight: 3 }, { item: "Brutal" as Difficulty, weight: 1 }]);
  return pickWeighted([{ item: "Normal" as Difficulty, weight: 4 }, { item: "Hard" as Difficulty, weight: 4 }, { item: "Brutal" as Difficulty, weight: 1 }]);
}

function survivalGoal(mode: Mode, theme: string) {
  if (mode === "Kısa Run") return pick(["7 gün hayatta kal ve ana hedefi tamamla.", "14. güne kadar base planını çalışır hale getir.", "İlk helikopter event'ini atlattıktan sonra final notunu yaz."]);
  if (mode === "Uzun Hikaye") return pick(["60 gün hayatta kal ve haritada üç güvenli nokta oluştur.", "90 gün hayatta kal, kış hazırlığını tamamla ve final günlüğünü yaz.", "30 gün sonunda hikayeyi bitirme, ikinci perdeye geç: yeni şehir, yeni amaç."]);
  if (mode === "Hardcore") return pick(["30 gün hayatta kal, ama sadece roleplay kurallarına uyarak.", "21 gün boyunca tek bir güvenli hata bile yapmadan devam et.", "Ana hedef tamamlanana kadar base değiştirmek yasak."]);
  if (mode === "Nomad") return pick(["21 gün boyunca aynı yerde iki geceden fazla uyuma.", "Haritada 5 farklı kasabadan iz bırakıp geri dönmeden ilerle.", "Tek araçla 30 gün yaşa, araç ölürse run da ölür."]);
  if (mode === "Base Builder") return pick(["30. güne kadar base içinde su, yemek, yatak, depo, güvenlik ve kaçış rotası kur.", "Her oda farklı bir amaca hizmet edene kadar dış görevleri azalt.", "Base çevresini üç katmanlı savunmaya dönüştür."]);
  if (theme === "Winter prep run") return "Kış gelmeden yakıt, kıyafet, konserve ve su stoğunu tamamla.";
  return pick(["30 gün hayatta kal ve final diary entry yaz.", "Ana hedef tamamlanana kadar run bitmiş sayılmaz.", "Hikaye bittiğinde haritada bir mezar, bir not ve bir güvenli oda bırak."]);
}

function backstoryFor(occupation: Occupation, area: string, base: string, theme: string) {
  const common = {
    medical: `Meryem, ${area} çevresindeki son sağlık çalışanlarından biri. ${base} noktasını geçici bir triyaj alanına çevirmeden kasabayı terk etmeye niyeti yok.`,
    builder: `Meryem, salgından önce çürük evleri ayağa kaldıran bir ${occupation.name.toLowerCase()} idi. Şimdi ${area} içinde tek hedefi var: ${base} noktasını düşmeyecek bir sığınağa çevirmek.`,
    law: `Meryem, telsizden gelen son anonsu duyduktan sonra ${area} bölgesine geri döndü. Resmi düzen yok, ama ${base} içinde saklanan kanıtlar hâlâ bir anlam taşıyor olabilir.`,
    forest: `Meryem şehirden uzak durmayı her zaman bilirdi. ${area} artık çürüyor, bu yüzden ${base} etrafında sessiz, küçük ve sürdürülebilir bir hayat kurmalı.`,
    stealth: `Meryem kalabalıkta değil, gölgede hayatta kalır. ${area} içinde büyük kavgalardan kaçıp ${base} noktasını görünmez bir sığınağa çevirmesi gerekiyor.`,
    mechanic: `Meryem motor sesinden aracın yaşayıp yaşamayacağını anlayabiliyor. ${area} içinde kalan son sağlam parçalarla ${base} çevresinde çalışan bir kaçış hattı kurmalı.`,
    food: `Meryem için medeniyet bir tencere sıcak yemekle başlar. ${area} içinde ${base} noktasını son açık mutfağa çevirmek onun tek inadı.`,
    farm: `Meryem yağmurun, toprağın ve sessizliğin değerini biliyor. ${area} çevresinde ${base} noktasını kendi kendine yeten bir hayata dönüştürmeli.`,
    combat: `Meryem çok şey gördü ve artık kaçmak istemiyor. ${area} çökerken ${base}, hem sığınak hem de son savunma hattı olacak.`,
    repair: `Meryem kırık olan her şeyin bir süre daha dayanabileceğine inanıyor. ${area} içinde ${base} noktasını tamir ederek hayatta kalacak.`,
    civilian: `Meryem salgına hazırlıksız yakalandı. Ne özel eğitim, ne büyük plan. Sadece ${area} içinde ${base} noktasına ulaşmalı ve ilk geceyi atlatmalı.`,
    fitness: `Meryem panik yapmamak için hareket etmeye devam ediyor. ${area} içinde hızlı, sessiz ve disiplinli kalarak ${base} çevresinde ritim kurmalı.`,
    electric: `Meryem karanlığın nasıl çalıştığını biliyor. ${area} içinde ${base} noktasını ışık, jeneratör ve telsiz düzeniyle tekrar yaşanabilir hale getirmeli.`,
    water: `Meryem için su, yiyecekten bile önce gelir. ${area} içinde ${base} çevresinde balık, yağmur ve sessizlik üstüne kurulu bir düzen yaratmalı.`,
    craft: `Meryem eski kıyafetlerden çanta, perdelerden bandaj çıkaran biri. ${area} içinde ${base} noktasını yavaş yavaş işe yarar bir atölyeye çevirecek.`,
    student: `Meryem bütün felaketi anlamlandırmaya çalışıyor. ${area} içindeki notları, kitapları ve söylentileri toplayıp ${base} içinde kendi hayatta kalma tezini yazmalı.`,
    writer: `Meryem olanları kaydetmezse kimse hatırlamayacak. ${area} içinde ${base} noktasını küçük bir arşiv ve güvenli oda haline getirmeli.`,
    delivery: `Meryem yolları evlerden daha iyi biliyor. ${area} içindeki rotaları işaretleyip ${base} noktasını dağıtım ve kaçış merkezi yapmalı.`,
    teacher: `Meryem, sınıfta kalan isim listesini hâlâ çantasında taşıyor. ${area} içinde ${base} noktasını hayali öğrenciler için güvenli bir alana çevirecek.`,
    radio: `Meryem, sinyalin kesilmeden önce söylediği son şeyi unutmadı. ${area} içinde ${base} noktasından tekrar yayın yapmaya çalışacak.`,
  } satisfies Record<Archetype, string>;

  if (theme === "Revenge run") return `${common[occupation.archetype]} Bu sefer hedef sadece yaşamak değil: onu buraya getiren yolu takip etmek ve her izde daha tehlikeli kararlar vermek.`;
  if (theme === "Lonely survivor diary run") return `${common[occupation.archetype]} Her günün sonunda tek paragraf not yazılacak. Çünkü Meryem ölürse bile hikaye kaybolmayacak.`;
  return common[occupation.archetype];
}

function themeKit(theme: string, occupation: Occupation, area: string, base: string, mode: Mode) {
  const baseExtras = [
    `${base} çevresindeki tüm girişleri haritada işaretle.`,
    `Ana base içine bir panik odası ve bir sessiz depo kur.`,
    `Base yakınındaki en tehlikeli sokağı temizlemeden büyük loot run yapma.`,
  ];

  const kits: Record<string, Omit<Scenario, "id" | "createdAt" | "codename" | "occupation" | "startingArea" | "baseType" | "theme" | "mode" | "backstory" | "difficulty" | "survivalGoal" | "meryemNote" | "radioMessage" | "isFavorite" | "meryemMode">> = {
    "Medic run": {
      mainObjective: `${base} içinde çalışan bir medikal safehouse kur ve 10 hayali survivor tedavi edecek kadar malzeme topla.`,
      secondaryObjectives: ["20 bandage, disinfectant ve painkiller stoğu yap.", "En yakın clinic veya pharmacy noktasını temizle.", "Bir odayı sadece tedavi ve karantina alanı yap.", "Gereksiz çatışmadan kaç, yaralı roleplay'ini bozma.", ...baseExtras],
      first72Hours: {
        day1: "Su, yiyecek, basit silah ve güvenli uyku noktası bul.",
        day2: "Clinic/pharmacy rotasını keşfet, camları sheet ile kapat.",
        day3: "Medikal kasaları base'e taşı ve ilk yardım odasını kur.",
      },
      restrictions: ["Guns sadece base doğrudan tehdit altındaysa kullanılabilir.", "Yaralıymış gibi oynarken sprint yasak.", "Medikal loot görürsen öncelik her zaman onda.", "Cheese taktik yok."],
      lootPriority: ["Medical supplies", "Sheets", "Food", "Books", "Tools"],
      baseRules: ["Bir oda clinic olacak.", "Bir yatak odası karantina odası gibi ayrılacak.", "Tüm pencereler day 7 öncesi kapanacak."],
      vehicleRule: "Ambulans veya beyaz van bulursan ana araç o olur. Bulamazsan tek araç hakkın var.",
      zombieSettings: "Normal population, infection on, respawn off, helicopter event enabled.",
      endingCondition: "Base içinde clinic, su stoğu, 30 günlük yiyecek ve medikal depo kurulunca tamamlanır.",
    },
    "Nomad run": {
      mainObjective: `${area} bölgesinden başlayıp haritada üç farklı güvenli uyku noktası kur, ama hiçbirini kalıcı ev yapma.`,
      secondaryObjectives: ["Aynı yatakta iki geceden fazla uyuma.", "Her kasabadan sadece bir büyük loot run yap.", "Haritaya rotanı kalemle işaretle.", "Sırt çantanda taşıyamadığın şeyi geçmişte bırak.", ...baseExtras.slice(0, 1)],
      first72Hours: {
        day1: "Çanta, şişe, konserve ve sessiz silah bul.",
        day2: "İlk geçici safehouse'u kur, ama fazla eşya depolama.",
        day3: "Bir sonraki bölgeye geçiş rotasını belirle ve geceyi yolda geçirme.",
      },
      restrictions: ["Kalıcı base yasak.", "Büyük mobilya taşıma yok.", "Aynı kasabada 5 günden fazla kalma.", "Araba bagajı dışında depo yapma."],
      lootPriority: ["Backpack", "Water bottle", "Canned food", "Map", "Light tools"],
      baseRules: ["Sadece temporary stash olabilir.", "Her safehouse tek gece için hazırlanır.", "Kapılar açık bırakılmaz."],
      vehicleRule: "Araç bulursan evin gibi davranabilirsin, ama motor bozulursa 24 saat içinde terk etmelisin.",
      zombieSettings: "High population, respawn off, infection on, random helicopter event.",
      endingCondition: "Üç bölge gezilip her bölgede bir işaretli safehouse bırakılınca tamamlanır.",
    },
    "One-car-only run": {
      mainObjective: `Tek bir araç seç ve bütün hikayeyi o aracın etrafında kur. ${base} sadece garaj ve ikmal noktası olabilir.`,
      secondaryObjectives: ["Ana araca isim ver.", "Araç için yedek lastik, benzin ve basic tools topla.", "Bir auto shop ya da gas station güvenli hale getir.", "Araç %40 condition altına düşerse büyük görev yasak.", ...baseExtras.slice(0, 2)],
      first72Hours: {
        day1: "Anahtarlı veya hotwire edilebilir araç bul.",
        day2: "Benzin, tire pump, wrench ve yedek parça ara.",
        day3: "Garaj noktası kur ve kaçış rotasını test et.",
      },
      restrictions: ["İkinci araç kalıcı kullanılamaz.", "Araçsız şehir dışı yolculuk yasak.", "Gereksiz çarpma yok.", "Motor sesiyle kalabalık çekersen bölgeden çıkmak zorundasın."],
      lootPriority: ["Gas", "Tools", "Car parts", "Food", "Road map"],
      baseRules: ["Base'in bir garaj bölümü olacak.", "Benzin deposu açıkta bırakılmaz.", "Kaçış rotası her zaman temiz tutulur."],
      vehicleRule: "Tek ana araç. Bozulursa tamir et. Tamir edemiyorsan run sürgün moduna geçer.",
      zombieSettings: "Normal population, car condition low, gas station amount normal/low.",
      endingCondition: "Araçla 5 bölgeye gidilip geri dönülürse tamamlanır.",
    },
    "No guns run": {
      mainObjective: `${area} içinde tek mermi bile sıkmadan ${base} noktasını güvenli hale getir.`,
      secondaryObjectives: ["Silah bulursan sadece koleksiyon olarak kilitli kutuda tut.", "Sessiz silah ve kaçış rotası öncelikli olsun.", "En az 3 farklı melee weapon yedekle.", "Kalabalıkla savaşma, onları yönlendir.", ...baseExtras],
      first72Hours: {
        day1: "Sessiz silah, su ve sheet bul.",
        day2: "Gürültüsüz loot rotası planla.",
        day3: "Base girişlerini minimum sesle kapat.",
      },
      restrictions: ["Guns kullanmak tamamen yasak.", "Alarm çalarsa bölge 24 saat terk edilir.", "Ateşli silah loot önceliği yok.", "Gereksiz zombi temizliği yok."],
      lootPriority: ["Melee weapons", "Tools", "Food", "Books", "Medical"],
      baseRules: ["Base sessiz olmalı.", "Tüm camlar sheet ile kapanmalı.", "Giriş sayısı ikiyle sınırlı olmalı."],
      vehicleRule: "Araç kullanılabilir, ama korna ve gereksiz motor gürültüsü yasak.",
      zombieSettings: "Normal/high population, infection on, respawn off, helicopter event enabled.",
      endingCondition: "Ana hedef tamamlanana kadar ateşli silah kullanılmazsa scenario tamamlanır.",
    },
    "Winter prep run": {
      mainObjective: `Kış gelmeden ${base} içinde sıcak, stoklu ve savunulabilir bir yaşam alanı kur.`,
      secondaryObjectives: ["En az 60 konserve veya eşdeğer yiyecek stoğu yap.", "Sıcak kıyafet seti topla.", "Jeneratör, yakıt ve su sistemi hazırla.", "Farming/fishing/foraging planı oluştur.", ...baseExtras],
      first72Hours: {
        day1: "Temel loot, çanta ve geçici güvenli oda bul.",
        day2: "Base lokasyonunu scout et, çevredeki tehditleri işaretle.",
        day3: "Depo odası oluştur ve ilk büyük yiyecek run'ını yap.",
      },
      restrictions: ["Lüks loot, temel stok tamamlanmadan alınmaz.", "Day 14 sonrası plansız şehir merkezi girişi yok.", "Base ısınma planı olmadan uzun hikaye bitmez.", "Her hafta bir envanter sayımı yapılır."],
      lootPriority: ["Canned food", "Warm clothes", "Generator", "Fuel", "Water containers"],
      baseRules: ["Depo kategorilere ayrılmalı.", "Jeneratör dışarıda güvenli alanda olmalı.", "Su stoğu görünür ve sayılabilir olmalı."],
      vehicleRule: "Ana araç sadece büyük loot ve yakıt run'ları için kullanılır.",
      zombieSettings: "Cold weather focus, normal population, respawn off, power/water shutoff 0-30 days.",
      endingCondition: "Kış için yiyecek, su, yakıt ve sıcak kıyafet düzeni tamamlanınca biter.",
    },
    "Louisville pilgrimage": {
      mainObjective: `${area} bölgesinden başlayıp Louisville outskirts yönüne doğru kontrollü bir hac yolculuğu yap. Amaç geri dönmek, ölmek değil.`,
      secondaryObjectives: ["Yola çıkmadan önce 3 günlük erzak hazırla.", "Her durakta haritaya not bırak.", "Louisville'e girersen sadece tek hedef binaya uğra.", "Geri dönüş rotasını önceden planla.", ...baseExtras.slice(0, 1)],
      first72Hours: {
        day1: "Yol haritası, yiyecek ve sessiz silah bul.",
        day2: "Araç veya yürüyüş rotası belirle.",
        day3: "İlk checkpoint safehouse'u kur.",
      },
      restrictions: ["Plansız Louisville girişi yok.", "Gece şehir merkezine girme.", "Loot hırsı yüzünden rota bozulmaz.", "Aynı anda iki çantadan fazla taşıma yok."],
      lootPriority: ["Map", "Gas", "Medical", "Food", "Axe or crowbar"],
      baseRules: ["Ana base yerine checkpoint ağı kur.", "Her checkpoint'te su ve bandaj bırak.", "Geri dönüş rotası işaretli olacak."],
      vehicleRule: "Araç kullanırsan bagajda her zaman boş yer bırak. Dönüş için yakıt sakla.",
      zombieSettings: "High urban population, respawn off, infection on.",
      endingCondition: "Louisville hedef binasına ulaşıp canlı geri dönülünce tamamlanır.",
    },
    "Farm life run": {
      mainObjective: `${base} çevresinde kendi kendine yeten bir yaşam kur. Marketler bittiğinde bile Meryem yaşayabilmeli.`,
      secondaryObjectives: ["Tohum, sulama kabı ve temel bahçe aletleri bul.", "Yağmur suyu sistemi kur.", "Bir yemek/pişirme alanı oluştur.", "Yakındaki orman veya nehir rotasını güvenli hale getir.", ...baseExtras],
      first72Hours: {
        day1: "Geçici yiyecek, su ve temel silah bul.",
        day2: "Base çevresini tarayıp bahçe alanı seç.",
        day3: "İlk depo ve su toplama planını başlat.",
      },
      restrictions: ["Uzun vadede sadece canned food'a güvenmek yasak.", "Toprağı hazırlamadan büyük şehir loot'u yok.", "Bahçe zarar görürse öncelik tamir.", "Base çevresi gereksiz genişletilmez."],
      lootPriority: ["Seeds", "Water containers", "Tools", "Fresh food", "Cooking gear"],
      baseRules: ["Bahçe alanı korunmalı.", "Mutfak ve kiler ayrı olmalı.", "Su deposu base'in kalbi sayılır."],
      vehicleRule: "Araç sadece ağır tarım/loot taşıması için kullanılır.",
      zombieSettings: "Normal population, nature abundance normal, farming focus.",
      endingCondition: "İlk başarılı hasat, su sistemi ve 30 günlük yemek planı tamamlanınca biter.",
    },
    "Radio silence run": {
      mainObjective: `${base} noktasından çalışan bir sinyal merkezi kur ve her büyük görevden önce/sonra radyo notu yaz.`,
      secondaryObjectives: ["Radyo, pil ve elektronik parçalar topla.", "Base içinde yayın masası oluştur.", "Günlük kısa broadcast metni yaz.", "Üç farklı bölgeden sinyal ekipmanı getir.", ...baseExtras],
      first72Hours: {
        day1: "Radyo, pil, su ve güvenli oda bul.",
        day2: "Base adayını seç, camları kapat, girişleri azalt.",
        day3: "İlk broadcast masasını ve ekipman kutusunu kur.",
      },
      restrictions: ["Her yolculuk bir yayın sebebiyle yapılmalı.", "Elektronik loot görmezden gelinmez.", "Gereksiz silah kullanımı yok.", "Base'de ışık disiplini korunur."],
      lootPriority: ["Radio", "Batteries", "Electronics", "Tools", "Food"],
      baseRules: ["Yayın odası en güvenli odada olmalı.", "Pencereler kapalı, ışık minimum.", "Anten/çatı yolu güvenli tutulur."],
      vehicleRule: "Araç varsa radyo ekipmanı taşıma aracı olur, savaş aracı değil.",
      zombieSettings: "Normal population, darkness normal, helicopter event enabled.",
      endingCondition: "Üç yayın notu, bir güvenli sinyal odası ve ana hedef tamamlanınca biter.",
    },
    "Rescue imaginary survivors run": {
      mainObjective: `${area} içinde hayali survivor noktaları belirle ve ${base} içinde onlar için güvenli yaşam alanı hazırla.`,
      secondaryObjectives: ["3 ev veya bina 'survivor arama noktası' olarak işaretle.", "Her kurtarılan hayali kişi için yatak/erzak ayır.", "Base içinde ortak alan kur.", "Bir görevde risk al, ama gereksiz ölme.", ...baseExtras],
      first72Hours: {
        day1: "Güvenli geçici oda, yiyecek ve weapon bul.",
        day2: "İlk survivor arama noktasını temizle.",
        day3: "Base'e yatak, su ve yiyecek taşı.",
      },
      restrictions: ["Hayali survivor alanlarını boş geçmek yasak.", "Base sadece Meryem için kurulamaz.", "Panikte survivor supplies terk edilemez.", "Araçta her zaman bir boş koltuk varmış gibi davran."],
      lootPriority: ["Food", "Medical", "Bedding", "Water", "Tools"],
      baseRules: ["En az iki ekstra yatak hazırlanmalı.", "Ortak mutfak ve depo olmalı.", "Girişler kurtarma dönüşüne uygun açık planlanmalı."],
      vehicleRule: "Araç varsa kurtarma aracı olur. Bagajda medikal ve yiyecek bulunur.",
      zombieSettings: "Normal population, infection on, respawn off.",
      endingCondition: "3 hayali survivor için base içinde alan, erzak ve güvenlik tamamlanınca biter.",
    },
    "Collect every book run": {
      mainObjective: `${area} içinde kitap, dergi ve skill kaynaklarını toplayıp ${base} içinde küçük bir arşiv kur.`,
      secondaryObjectives: ["Her skill için en az bir kaynak bul.", "Bookstore/school/library rotası planla.", "Arşiv odasını kategorilere ayır.", "Her kitap run'ından sonra bir not yaz.", ...baseExtras.slice(0, 2)],
      first72Hours: {
        day1: "Çanta, su, yiyecek ve ilk skill kitabını bul.",
        day2: "Kitap lokasyonlarını haritada işaretle.",
        day3: "Arşiv odasını kur ve ilk raf düzenini yap.",
      },
      restrictions: ["Kitap görüldüğünde mümkünse alınır.", "Arşiv odası olmadan kitaplar yere atılmaz.", "Guns öncelik değildir.", "Kitap run'ı amaçsız loot'a dönüşemez."],
      lootPriority: ["Books", "Magazines", "Bag", "Food", "Tools"],
      baseRules: ["Arşiv odası kuru ve güvenli olmalı.", "Kitaplar skill'e göre ayrılmalı.", "Okuma köşesi kurulmalı."],
      vehicleRule: "Araç sadece kitap ve ağır loot taşımak için kullanılır.",
      zombieSettings: "Normal population, respawn off, loot rarity normal/rare.",
      endingCondition: "Arşiv odası kurulup en az 12 önemli kitap/dergi toplanınca biter.",
    },
    "Build a fortress run": {
      mainObjective: `${base} noktasını düşmeyecek bir kaleye çevir. Bu run'da base karakterin kendisi kadar önemli.`,
      secondaryObjectives: ["Tüm pencereleri kapat veya güçlendir.", "İkinci kaçış rotası oluştur.", "Depo, yatak, mutfak, medikal ve silah alanlarını ayır.", "Base çevresinde alarm/tehlike noktalarını işaretle.", ...baseExtras],
      first72Hours: {
        day1: "Toolbox, weapon, food ve sheet bul.",
        day2: "Base lokasyonunu seçip giriş-çıkışları planla.",
        day3: "İlk barricade ve depo düzenini kur.",
      },
      restrictions: ["Base güvenli değilse uzak loot run yasak.", "Her gün en az bir base geliştirmesi yapılır.", "Mobilyalar rastgele değil, savunma için taşınır.", "Kaçış rotası her zaman açık kalır."],
      lootPriority: ["Tools", "Planks", "Nails", "Food", "Medical"],
      baseRules: ["Her oda görev sahibi olacak.", "Ana giriş tuzak gibi değil, kontrollü olacak.", "İkinci kat güvenli uyku alanı sayılır."],
      vehicleRule: "Araç base inşası için kamyon gibi kullanılır. Gereksiz şehir turu yok.",
      zombieSettings: "High population, respawn off, helicopter event enabled.",
      endingCondition: "Base içinde tüm ana fonksiyonlar ve iki katmanlı savunma tamamlanınca biter.",
    },
    "Stay hidden run": {
      mainObjective: `${area} içinde iz bırakmadan yaşa. Meryem'in hayatta olduğunu zombiler bile anlamamalı.`,
      secondaryObjectives: ["Pencereleri kapat, ışık kullanımını azalt.", "Gündüz scout, gece sessiz düzen kuralı oluştur.", "Alarm çalarsa bölgeyi terk et.", "Kalabalığı öldürmek yerine yönlendir.", ...baseExtras.slice(0, 2)],
      first72Hours: {
        day1: "Sessiz silah, perde ve hafif yiyecek bul.",
        day2: "Gizli base rotasını seç, açık sokaklardan kaç.",
        day3: "Gereksiz eşyaları bırak, sessiz depo yap.",
      },
      restrictions: ["Guns yasak veya sadece son çare.", "Korna yasak.", "Base çevresinde ceset yığını bırakma.", "Gündüz kalabalık sokakta koşma."],
      lootPriority: ["Sheets", "Light food", "Melee weapon", "Map", "Medical"],
      baseRules: ["Base dışarıdan terk edilmiş görünmeli.", "Işıklar minimum kullanılmalı.", "Gizli giriş rotası olmalı."],
      vehicleRule: "Araç varsa sadece acil durumda kullanılır. Motor sesi risk sayılır.",
      zombieSettings: "High population, good hearing, respawn off, infection on.",
      endingCondition: "14 gün boyunca büyük horde çekmeden ana hedef tamamlanırsa biter.",
    },
    "Revenge run": {
      mainObjective: `${area} içinde seni bu felakete bağlayan üç noktayı bul, temizle ve haritada kırmızıyla işaretle.`,
      secondaryObjectives: ["Bir hedef bina seç ve hazırlıksız girme.", "Her temizlikten sonra base'e dönüp toparlan.", "Bir trophy item sakla.", "Risk al, ama plansız savaşma.", ...baseExtras.slice(0, 2)],
      first72Hours: {
        day1: "Silah, su ve güvenli yatak bul.",
        day2: "İlk hedef binayı scout et, girişleri işaretle.",
        day3: "Hazırlık yap ve sadece küçük bir alan temizle.",
      },
      restrictions: ["Hedef dışı büyük savaş yok.", "Her hedef için hazırlık şart.", "Guns kullanılabilir ama mermi sayısı yazılmalı.", "Base'e dönmeden yeni hedefe geçilmez."],
      lootPriority: ["Weapons", "Medical", "Tools", "Food", "Ammo"],
      baseRules: ["Trophy köşesi kur.", "Silahlar ayrı saklanır.", "Hedef haritası duvara asılmış gibi düşünülür."],
      vehicleRule: "Araç hedefe ulaşmak içindir. Hedef sonrası doğrudan geri dönülür.",
      zombieSettings: "High population, infection on, respawn off.",
      endingCondition: "Üç hedef nokta temizlenip trophy item'lar base'e dönünce biter.",
    },
    "Cure myth run": {
      mainObjective: `${area} içinde yayılan sahte tedavi söylentisini araştır. ${base} içinde küçük bir araştırma masası kur.`,
      secondaryObjectives: ["Medikal, bilimsel veya not gibi görünen 8 item topla.", "Clinic, school veya pharmacy keşfet.", "Her bulgu için kısa not yaz.", "Enfekte olursan final broadcast yaz.", ...baseExtras.slice(0, 2)],
      first72Hours: {
        day1: "Medikal item, kalem ve su bul.",
        day2: "İlk araştırma lokasyonunu scout et.",
        day3: "Araştırma masasını kur, bulguları ayır.",
      },
      restrictions: ["Araştırma item'ları atılamaz.", "Gereksiz savaş yok.", "Bulgular base'e dönmeden tamamlanmış sayılmaz.", "Her büyük risk bir notla gerekçelendirilir."],
      lootPriority: ["Medical", "Books", "Notes", "Electronics", "Food"],
      baseRules: ["Araştırma masası ve medikal köşe olmalı.", "Bulgular ayrı kutuda tutulmalı.", "Final notu için güvenli oda ayrılmalı."],
      vehicleRule: "Araç sadece araştırma rotaları için kullanılır.",
      zombieSettings: "Normal population, infection on, mortality normal.",
      endingCondition: "8 bulgu toplanıp final cure report yazılınca tamamlanır.",
    },
    "Last cook in town run": {
      mainObjective: `${base} noktasını Knox'un son mutfağına çevir. Meryem her hafta farklı bir menü yapıyormuş gibi oynamalı.`,
      secondaryObjectives: ["Tencere, tava, bıçak ve temel mutfak eşyaları bul.", "Bozulacak yiyecekleri önce kullan.", "Kiler ve mutfak alanını ayır.", "Bir diner, market veya ev mutfağı loot'la.", ...baseExtras.slice(0, 2)],
      first72Hours: {
        day1: "Yiyecek, su, bıçak ve güvenli uyku alanı bul.",
        day2: "Mutfak eşyaları ve taze yiyecekleri topla.",
        day3: "Kiler kur ve ilk menüyü belirle.",
      },
      restrictions: ["Yiyecek israfı yasak.", "Her hafta en az bir sıcak yemek roleplay'i yapılır.", "Mutfak alanı kirli depo olamaz.", "Açlık varken lüks loot yok."],
      lootPriority: ["Fresh food", "Cooking gear", "Canned food", "Water", "Tools"],
      baseRules: ["Mutfak, kiler ve yemek alanı ayrı olmalı.", "Bozulan yiyecekler öncelikli tüketilir.", "Kiler düzenli sayılır."],
      vehicleRule: "Araç market ve restoran loot run'ları için kullanılabilir.",
      zombieSettings: "Normal population, food rarity rare, respawn off.",
      endingCondition: "Kiler, mutfak, 3 farklı menü ve 21 gün hayatta kalma tamamlanınca biter.",
    },
    "Mechanic convoy run": {
      mainObjective: `${base} çevresinde çalışan bir araç ağı kur. Amaç tek bir base değil, yolda kalmayan bir sistem.`,
      secondaryObjectives: ["Bir ana araç ve bir yedek parça deposu oluştur.", "Gas station veya auto shop temizle.", "Her aracın durumunu not al.", "Benzin stoğunu güvenli tut.", ...baseExtras.slice(0, 2)],
      first72Hours: {
        day1: "Araç anahtarı/hotwire imkanı, su ve basit silah bul.",
        day2: "Auto shop/gas station rotasını scout et.",
        day3: "Garaj alanını kur, ilk parça deposunu oluştur.",
      },
      restrictions: ["Araçlar rastgele bırakılmaz.", "Benzinsiz uzun rota yasak.", "Motor condition düşükse ana görev yok.", "Gereksiz çarpma run hatası sayılır."],
      lootPriority: ["Gas", "Wrench", "Tire pump", "Car parts", "Food"],
      baseRules: ["Garaj, parça deposu ve yakıt alanı ayrılır.", "Kaçış aracı her zaman önü açık park edilir.", "Araç bakım günü belirlenir."],
      vehicleRule: "Ana araç kutsal. Yedek araç sadece parça veya acil kaçış için.",
      zombieSettings: "Normal population, car condition low/normal, gas rare.",
      endingCondition: "Ana araç, yakıt stoğu, garaj ve iki güvenli rota tamamlanınca biter.",
    },
    "Librarian archive run": {
      mainObjective: `${base} içinde çöküş arşivi kur. Her önemli bina, kitap ve not Meryem'in kayıt sistemine girmeli.`,
      secondaryObjectives: ["Bir arşiv odası oluştur.", "5 farklı binadan 'kanıt' item topla.", "Haritada her keşfi işaretle.", "Gün sonunda bir cümle rapor yaz.", ...baseExtras.slice(0, 2)],
      first72Hours: {
        day1: "Kalem, kağıt, çanta ve güvenli oda bul.",
        day2: "Arşiv odası için raf/depo oluştur.",
        day3: "İlk keşif rotasını yap ve notları düzenle.",
      },
      restrictions: ["Harita işaretlemeden yeni bölgeye geçme.", "Kitap ve notlar yerde bırakılmaz.", "Gereksiz combat yok.", "Her büyük loot bir arşiv sebebine bağlanır."],
      lootPriority: ["Books", "Maps", "Pens", "Bags", "Food"],
      baseRules: ["Arşiv odası en güvenli bölgede olur.", "Raflar kategoriye göre ayrılır.", "Okuma alanı kurulmalı."],
      vehicleRule: "Araç sadece arşiv loot'u taşıma veya keşif rotası için.",
      zombieSettings: "Normal population, respawn off, loot normal.",
      endingCondition: "5 kanıt, 12 kitap/not ve işaretli harita tamamlanınca biter.",
    },
    "Police evidence run": {
      mainObjective: `${area} içinde üç kanıt noktası belirle ve ${base} içinde güvenli bir evidence room kur.`,
      secondaryObjectives: ["Police station, motel veya terk edilmiş evlerden kanıt item'ları topla.", "Her hedefe girmeden önce çıkış rotası belirle.", "Silah kullanırsan mermi sayısını sınırlı tut.", "Evidence room kilitli ve ayrı tutulmalı.", ...baseExtras.slice(0, 2)],
      first72Hours: {
        day1: "Güvenli yatak, weapon ve su bul.",
        day2: "İlk kanıt noktasını scout et.",
        day3: "Evidence room oluştur ve ilk item'ı getir.",
      },
      restrictions: ["Kanıt item'ları satılamaz/atılamaz.", "Guns sadece planlı operasyonlarda.", "Her operasyon sonrası base'e dönüş zorunlu.", "Bilinmeyen binaya panikle girme."],
      lootPriority: ["Weapons", "Maps", "Medical", "Evidence items", "Food"],
      baseRules: ["Evidence room ayrı ve güvenli olacak.", "Operasyon haritası tutulacak.", "Silah deposu yatak odasında olmayacak."],
      vehicleRule: "Araç operasyon aracıdır. Yakıt dönüşe yetecek kadar yoksa çıkma.",
      zombieSettings: "High population, infection on, respawn off.",
      endingCondition: "Üç kanıt noktası temizlenip evidence room tamamlanınca biter.",
    },
    "Firewatch run": {
      mainObjective: `${base} çevresinde yangın gözcüsü gibi yaşa. Amaç orman hattı, sessizlik ve uzak tehditleri kontrol etmek.`,
      secondaryObjectives: ["Yüksek görüş noktası belirle.", "Orman/nehir rotası çıkar.", "Her gün çevre kontrolü yap.", "Base çevresinde alarm oluşturacak objeleri temizle.", ...baseExtras.slice(0, 2)],
      first72Hours: {
        day1: "Balta veya sağlam melee, su ve yiyecek bul.",
        day2: "Orman kenarı base rotasını scout et.",
        day3: "Gözcü noktası ve kaçış yönünü belirle.",
      },
      restrictions: ["Şehir merkezine sadece gerçek ihtiyaçla girilir.", "Ormanda gece koşmak yasak.", "Ateş/gürültü disiplini korunur.", "Her sabah çevre kontrolü yapılır."],
      lootPriority: ["Axe", "Water", "Foraging tools", "Warm clothes", "Food"],
      baseRules: ["Gözcü noktası olmalı.", "Kaçış rotası ormana açılmalı.", "Depo küçük ve taşınabilir kalmalı."],
      vehicleRule: "Araç orman dışı loot için kullanılır, base'in dibine park edilmez.",
      zombieSettings: "Normal population, nature focus, respawn off.",
      endingCondition: "14 gün boyunca bölge gözlemi, güvenli rota ve ana stok tamamlanınca biter.",
    },
    "Lonely survivor diary run": {
      mainObjective: `${area} içinde hayatta kalırken her gün kısa bir günlük kaydı yaz. ${base} sadece sığınak değil, hikayenin defteri olacak.`,
      secondaryObjectives: ["Her gün sonunda bir cümle yaz.", "Bir kişisel item seç ve asla bırakma.", "Base içinde küçük bir masa/oda hazırla.", "Her büyük kayıptan sonra davranış değiştir.", ...baseExtras.slice(0, 2)],
      first72Hours: {
        day1: "Kalem, su, yiyecek ve kişisel item bul.",
        day2: "Base adayını seç ve ilk günlük köşesini kur.",
        day3: "İlk riskli loot run'ı yap, dönüşte not yaz.",
      },
      restrictions: ["Günlük yazılmadan uyumak yok.", "Kişisel item kaybolursa 24 saat yas tutulur: büyük loot yok.", "Gereksiz min-max yok.", "Karakter korkuyorsa sen de daha güvenli oyna."],
      lootPriority: ["Pen", "Notebook", "Food", "Medical", "Comfort item"],
      baseRules: ["Günlük köşesi olmalı.", "Kişisel item görünür yerde saklanır.", "Uyku alanı güvenli ve sade kalır."],
      vehicleRule: "Araç varsa günlükte adı geçmeli. Sadece mekanik obje değil, hikaye objesi.",
      zombieSettings: "Normal population, infection on, respawn off, helicopter event enabled.",
      endingCondition: "En az 14 günlük kayıt, ana hedef ve final entry tamamlanınca biter.",
    },
  };

  const kit = kits[theme] ?? kits["Lonely survivor diary run"];

  if (mode === "Hardcore") {
    return {
      ...kit,
      restrictions: [...kit.restrictions, "Bite = hikaye biter. Scratch bile roleplay paniği yaratır.", "Helikopter event sonrası 48 saat base dışı büyük görev yok."],
      zombieSettings: "High population, infection on, respawn off, low loot, helicopter event enabled.",
    };
  }

  if (mode === "Roleplay Heavy") {
    return {
      ...kit,
      restrictions: [...kit.restrictions, "Her gün sonunda tek cümlelik diary entry yaz.", "Karakterin korkusu kararlara yansıtılmalı."],
    };
  }

  return kit;
}

function generateScenario(mode: Mode, forcedTheme?: string): Scenario {
  const occupation = occupationForMode(mode);
  const theme = chooseTheme(occupation, mode, forcedTheme);
  const area = theme === "Louisville pilgrimage" ? pick(["Rosewood", "Riverside", "Muldraugh", "West Point", "Valley Station"]) : pick(STARTING_AREAS);
  const basePool = mode === "Nomad" ? ["Highway gas station", "Motel", "Cabin in the woods", "Train yard", "Storage facility"] : BASE_BY_ARCHETYPE[occupation.archetype] ?? BASE_TYPES;
  const base = pick(basePool);
  const meryemMode = chance(0.07);
  const codename = chance(0.05) ? "Operation Meryem" : `The ${pick(CODENAME_LEFT)} ${pick(CODENAME_RIGHT)}`;
  const kit = themeKit(theme, occupation, area, base, mode);

  return {
    id: randomId(),
    createdAt: new Date().toISOString(),
    codename,
    occupation: occupation.name,
    startingArea: area,
    baseType: base,
    theme,
    mode,
    backstory: backstoryFor(occupation, area, base, theme),
    mainObjective: kit.mainObjective,
    secondaryObjectives: uniqueList(kit.secondaryObjectives, Math.min(6, kit.secondaryObjectives.length)),
    first72Hours: kit.first72Hours,
    restrictions: uniqueList(kit.restrictions, Math.min(5, kit.restrictions.length)),
    lootPriority: kit.lootPriority,
    baseRules: kit.baseRules,
    vehicleRule: kit.vehicleRule,
    zombieSettings: kit.zombieSettings,
    difficulty: chooseDifficulty(mode, meryemMode),
    survivalGoal: survivalGoal(mode, theme),
    endingCondition: kit.endingCondition,
    meryemNote: meryemMode ? "Meryem Mode aktif. Bu emir normal bir run değil. 400 saatlik tecrübe burada avantaj değil, sorumluluk." : pick(NOTES),
    radioMessage: meryemMode ? "UNKNOWN SIGNAL: Meryem, bu sefer hikaye senin." : pick(RADIO_MESSAGES),
    isFavorite: false,
    meryemMode,
  };
}

function scenarioToText(scenario: Scenario) {
  return `[CLASSIFIED SURVIVAL ORDER]\nCodename: ${scenario.codename}\nOccupation: ${scenario.occupation}\nMode: ${scenario.mode}\nTheme: ${scenario.theme}\nStarting Area: ${scenario.startingArea}\nBase Plan: ${scenario.baseType}\nDifficulty: ${scenario.difficulty}\n\nRadio:\n${scenario.radioMessage}\n\nBackstory:\n${scenario.backstory}\n\nMain Objective:\n${scenario.mainObjective}\n\nSecondary Objectives:\n${scenario.secondaryObjectives.map((item) => `- ${item}`).join("\n")}\n\nFirst 72 Hours:\nDay 1: ${scenario.first72Hours.day1}\nDay 2: ${scenario.first72Hours.day2}\nDay 3: ${scenario.first72Hours.day3}\n\nRestrictions:\n${scenario.restrictions.map((item) => `- ${item}`).join("\n")}\n\nLoot Priority:\n${scenario.lootPriority.join(" > ")}\n\nBase Rules:\n${scenario.baseRules.map((item) => `- ${item}`).join("\n")}\n\nVehicle Rule:\n${scenario.vehicleRule}\n\nZombie Settings:\n${scenario.zombieSettings}\n\nSurvival Goal:\n${scenario.survivalGoal}\n\nEnding Condition:\n${scenario.endingCondition}\n\nMeryem'e Özel Not:\n${scenario.meryemNote}`;
}

function DifficultyBadge({ difficulty }: { difficulty: Difficulty }) {
  const label = difficulty === "Meryem Zorluğu" ? "MERYEM MODE" : difficulty.toUpperCase();
  return (
    <span className="inline-flex items-center gap-2 border border-blood bg-blood/10 px-3 py-2 text-[11px] font-black uppercase tracking-[.18em] text-blood">
      <span className="h-2 w-2 animate-pulseWarn rounded-full bg-blood" />
      {label}
    </span>
  );
}

function NoiseOverlay() {
  return <div className="noise-overlay" />;
}

function ZombieMark() {
  return (
    <svg viewBox="0 0 120 120" className="h-20 w-20 opacity-20" aria-hidden="true">
      <path d="M57 10c17 0 32 14 32 32 0 8-3 15-7 21 9 3 18 10 22 21 2 6-3 12-9 10-23-7-47-7-70 0-6 2-11-4-9-10 4-11 13-18 22-21-4-6-7-13-7-21 0-18 9-32 26-32Z" fill="currentColor" />
      <path d="M43 44h12M66 44h12M49 65c8 6 18 6 26 0" stroke="#0d0f0b" strokeWidth="6" strokeLinecap="round" />
    </svg>
  );
}

function RadioBroadcastBar({ message }: { message: string }) {
  return (
    <div className="relative overflow-hidden border border-[#eadfbd]/15 bg-black/45 px-4 py-3 text-xs uppercase tracking-[.18em] text-[#f3d28b] shadow-glow">
      <div className="absolute inset-0 animate-radioFlicker bg-gradient-to-r from-transparent via-white/10 to-transparent" />
      <div className="relative flex items-center gap-3">
        <span className="h-2 w-2 animate-pulseWarn rounded-full bg-blood" />
        <span className="truncate">{message}</span>
      </div>
    </div>
  );
}

function Header() {
  return (
    <header className="no-print sticky top-0 z-40 border-b border-[#eadfbd]/10 bg-bunker/80 backdrop-blur">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-5 py-4">
        <a href="#top" className="text-sm font-black uppercase tracking-[.25em] text-[#eadfbd]">
          MLS / 1993
        </a>
        <nav className="hidden items-center gap-6 text-xs uppercase tracking-[.18em] text-[#eadfbd]/60 md:flex">
          <a href="#generator" className="hover:text-[#eadfbd]">Generator</a>
          <a href="#saved" className="hover:text-[#eadfbd]">Saved Orders</a>
          <a href="#rules" className="hover:text-[#eadfbd]">Rules</a>
        </nav>
      </div>
    </header>
  );
}

function Hero({ onGenerate, onSaved }: { onGenerate: () => void; onSaved: () => void }) {
  return (
    <section id="top" className="relative overflow-hidden px-5 pb-16 pt-16 md:pb-24 md:pt-24">
      <div className="map-grid-bg absolute inset-0 map-grid opacity-40" />
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_0%,rgba(155,28,28,.25),transparent_34%),linear-gradient(180deg,rgba(13,15,11,.1),#0d0f0b_82%)]" />
      <div className="relative mx-auto grid max-w-7xl gap-10 lg:grid-cols-[1.1fr_.9fr] lg:items-center">
        <div>
          <div className="mb-6 inline-flex border border-[#eadfbd]/15 bg-[#eadfbd]/5 px-4 py-2 text-xs uppercase tracking-[.2em] text-[#eadfbd]/70">
            classified survival generator
          </div>
          <h1 className="max-w-4xl text-5xl font-black uppercase leading-[.92] tracking-[-.08em] text-[#f1e4be] md:text-7xl lg:text-8xl">
            Meryem&apos;s Last Stand
          </h1>
          <p className="mt-6 max-w-2xl text-lg leading-8 text-[#eadfbd]/78 md:text-xl">
            Her yeni oyun için rastgele bir hayatta kalma emri.
          </p>
          <p className="mt-4 max-w-2xl text-sm leading-7 text-[#eadfbd]/52">
            Knox County çöktü. Radyo sustu. Geriye sadece Meryem&apos;in bir sonraki hikayesi kaldı.
          </p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <button onClick={onGenerate} className="btn-primary">Senaryoyu Oluştur</button>
            <button onClick={onSaved} className="btn-secondary">Kayıtlı Senaryolar</button>
          </div>
        </div>
        <div className="relative mx-auto w-full max-w-md">
          <div className="absolute -left-8 top-10 h-44 w-44 rounded-full bg-blood/20 blur-3xl" />
          <div className="relative rotate-[-2deg] border border-[#eadfbd]/15 bg-[#14170f] p-4 shadow-2xl">
            <div className="paper-card p-6">
              <div className="flex items-start justify-between gap-6">
                <div>
                  <p className="field-label">emergency memo</p>
                  <h2 className="mt-3 text-3xl font-black uppercase tracking-[-.06em]">Do not start without orders</h2>
                </div>
                <ZombieMark />
              </div>
              <div className="mt-8 space-y-3 text-sm leading-6 text-black/75">
                <p>1. Meslek seçilecek.</p>
                <p>2. Başlangıç bölgesi belirlenecek.</p>
                <p>3. Base planı yazılacak.</p>
                <p>4. Meryem görevi tamamlamadan kaçmayacak.</p>
              </div>
              <div className="mt-8 inline-flex stamp px-4 py-2 text-xs font-black">Emergency Order</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function GeneratorCard({ mode, setMode, onGenerate }: { mode: Mode; setMode: (mode: Mode) => void; onGenerate: () => void }) {
  return (
    <section id="generator" className="no-print px-5 py-8">
      <div className="mx-auto max-w-7xl rounded-none border border-[#eadfbd]/12 bg-[#11140d]/90 p-5 shadow-2xl md:p-8">
        <div className="flex flex-col gap-5 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="text-xs font-black uppercase tracking-[.24em] text-blood">scenario generator</p>
            <h2 className="mt-3 text-3xl font-black uppercase tracking-[-.06em] text-[#eadfbd] md:text-5xl">Run tipini seç</h2>
            <p className="mt-3 max-w-2xl text-sm leading-6 text-[#eadfbd]/55">Her mod farklı meslek, hedef ve kısıt ağırlığı kullanır. Yani senaryo sadece random değil, oynanabilir şekilde kurulur.</p>
          </div>
          <button onClick={onGenerate} className="btn-primary">Yeni Emir Bas</button>
        </div>
        <div className="mt-7 grid gap-3 md:grid-cols-3 lg:grid-cols-6">
          {MODES.map((item) => (
            <button
              key={item.id}
              onClick={() => setMode(item.id)}
              className={`border p-4 text-left transition active:translate-y-[2px] ${mode === item.id ? "border-blood bg-blood/15 text-[#fff2d1]" : "border-[#eadfbd]/12 bg-[#eadfbd]/5 text-[#eadfbd]/70 hover:border-[#eadfbd]/30 hover:bg-[#eadfbd]/10"}`}
            >
              <span className="block text-sm font-black uppercase tracking-[-.03em]">{item.title}</span>
              <span className="mt-2 block text-xs leading-5 opacity-70">{item.description}</span>
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}

function InfoRow({ label, value }: { label: string; value: string }) {
  return (
    <div className="border border-black/15 bg-black/5 p-3">
      <p className="field-label">{label}</p>
      <p className="mt-2 text-sm font-black uppercase tracking-[-.03em] text-black/80">{value}</p>
    </div>
  );
}

function ScenarioDossier({ scenario, onGenerate, onSave, onCopy, onPrint, onFavorite }: {
  scenario: Scenario;
  onGenerate: () => void;
  onSave: () => void;
  onCopy: () => void;
  onPrint: () => void;
  onFavorite: () => void;
}) {
  return (
    <section className="px-5 py-8 md:py-12">
      <div className="mx-auto max-w-5xl">
        <div className="no-print mb-4 flex flex-wrap gap-3">
          <button onClick={onGenerate} className="btn-secondary">Yeni Senaryo</button>
          <button onClick={onSave} className="btn-secondary">Bu Senaryoyu Kaydet</button>
          <button onClick={onCopy} className="btn-secondary">Kopyala</button>
          <button onClick={onPrint} className="btn-secondary">Yazdır / PDF</button>
          <button onClick={onFavorite} className="btn-secondary">{scenario.isFavorite ? "Favoriden Çıkar" : "Favorilere Ekle"}</button>
        </div>

        <article className="paper-card animate-printIn p-5 md:p-9">
          <div className="flex flex-col gap-5 border-b border-black/20 pb-6 md:flex-row md:items-start md:justify-between">
            <div>
              <p className="field-label">classified survival order</p>
              <h2 className="mt-3 text-4xl font-black uppercase leading-none tracking-[-.08em] md:text-6xl">{scenario.codename}</h2>
              <p className="mt-3 text-sm font-bold uppercase tracking-[.18em] text-black/55">{scenario.theme} / {scenario.mode}</p>
            </div>
            <div className="flex flex-col items-start gap-3 md:items-end">
              <div className="stamp px-4 py-2 text-xs font-black">Emergency Order</div>
              <DifficultyBadge difficulty={scenario.difficulty} />
              {scenario.meryemMode && <span className="border border-black/20 px-3 py-2 text-[10px] font-black uppercase tracking-[.18em] text-black/55">♥ scratched into file</span>}
            </div>
          </div>

          <div className="mt-6 border border-black/20 bg-black/10 p-4 text-xs font-black uppercase tracking-[.14em] text-black/70">
            {scenario.radioMessage}
          </div>

          <div className="mt-6 grid gap-3 md:grid-cols-3">
            <InfoRow label="Occupation" value={scenario.occupation} />
            <InfoRow label="Starting Area" value={scenario.startingArea} />
            <InfoRow label="Base Plan" value={scenario.baseType} />
          </div>

          <div className="mt-8 space-y-8 text-black/78">
            <section className="dossier-section">
              <h3 className="mb-3 text-xl font-black uppercase tracking-[-.04em] text-black">Backstory</h3>
              <p className="leading-7">{scenario.backstory}</p>
            </section>

            <section className="dossier-section">
              <h3 className="mb-3 text-xl font-black uppercase tracking-[-.04em] text-black">Main Objective</h3>
              <p className="leading-7">{scenario.mainObjective}</p>
            </section>

            <section className="dossier-section grid gap-6 md:grid-cols-2">
              <div>
                <h3 className="mb-3 text-xl font-black uppercase tracking-[-.04em] text-black">Secondary Objectives</h3>
                <ul className="space-y-2 leading-6">
                  {scenario.secondaryObjectives.map((item) => <li key={item}>▸ {item}</li>)}
                </ul>
              </div>
              <div>
                <h3 className="mb-3 text-xl font-black uppercase tracking-[-.04em] text-black">Forbidden Actions</h3>
                <ul className="space-y-2 leading-6">
                  {scenario.restrictions.map((item) => <li key={item}>× {item}</li>)}
                </ul>
              </div>
            </section>

            <section className="dossier-section">
              <h3 className="mb-4 text-xl font-black uppercase tracking-[-.04em] text-black">First 72 Hours</h3>
              <div className="grid gap-3 md:grid-cols-3">
                <div className="border border-black/15 bg-black/5 p-4"><p className="field-label">Day 1</p><p className="mt-2 leading-6">{scenario.first72Hours.day1}</p></div>
                <div className="border border-black/15 bg-black/5 p-4"><p className="field-label">Day 2</p><p className="mt-2 leading-6">{scenario.first72Hours.day2}</p></div>
                <div className="border border-black/15 bg-black/5 p-4"><p className="field-label">Day 3</p><p className="mt-2 leading-6">{scenario.first72Hours.day3}</p></div>
              </div>
            </section>

            <section className="dossier-section grid gap-6 md:grid-cols-2">
              <div>
                <h3 className="mb-3 text-xl font-black uppercase tracking-[-.04em] text-black">Loot Priority</h3>
                <p className="leading-7 font-bold">{scenario.lootPriority.join(" > ")}</p>
              </div>
              <div>
                <h3 className="mb-3 text-xl font-black uppercase tracking-[-.04em] text-black">Base Rules</h3>
                <ul className="space-y-2 leading-6">
                  {scenario.baseRules.map((item) => <li key={item}>▸ {item}</li>)}
                </ul>
              </div>
            </section>

            <section className="dossier-section grid gap-6 md:grid-cols-2">
              <div>
                <h3 className="mb-3 text-xl font-black uppercase tracking-[-.04em] text-black">Vehicle Rule</h3>
                <p className="leading-7">{scenario.vehicleRule}</p>
              </div>
              <div>
                <h3 className="mb-3 text-xl font-black uppercase tracking-[-.04em] text-black">Zombie Settings</h3>
                <p className="leading-7">{scenario.zombieSettings}</p>
              </div>
            </section>

            <section className="dossier-section grid gap-6 md:grid-cols-2">
              <div>
                <h3 className="mb-3 text-xl font-black uppercase tracking-[-.04em] text-black">Survival Goal</h3>
                <p className="leading-7">{scenario.survivalGoal}</p>
              </div>
              <div>
                <h3 className="mb-3 text-xl font-black uppercase tracking-[-.04em] text-black">Ending Condition</h3>
                <p className="leading-7">{scenario.endingCondition}</p>
              </div>
            </section>

            <section className="dossier-section">
              <h3 className="mb-3 text-xl font-black uppercase tracking-[-.04em] text-black">Meryem&apos;e Özel Not</h3>
              <p className="border-l-4 border-blood bg-blood/10 p-4 leading-7 font-bold text-black/80">“{scenario.meryemNote}”</p>
            </section>
          </div>
        </article>
      </div>
    </section>
  );
}

function SavedScenarios({ saved, onDelete, onToggleFavorite, onCopy, onRegenerate }: {
  saved: Scenario[];
  onDelete: (id: string) => void;
  onToggleFavorite: (id: string) => void;
  onCopy: (scenario: Scenario) => void;
  onRegenerate: (scenario: Scenario) => void;
}) {
  const sorted = useMemo(() => [...saved].sort((a, b) => Number(b.isFavorite) - Number(a.isFavorite) || new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()), [saved]);

  return (
    <section id="saved" className="no-print px-5 py-12">
      <div className="mx-auto max-w-7xl">
        <div className="mb-6 flex flex-col gap-3 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="text-xs font-black uppercase tracking-[.24em] text-blood">saved orders</p>
            <h2 className="mt-3 text-3xl font-black uppercase tracking-[-.06em] text-[#eadfbd] md:text-5xl">Kayıtlı Senaryolar</h2>
          </div>
          <p className="text-sm text-[#eadfbd]/50">{saved.length} emir kayıtlı</p>
        </div>

        {saved.length === 0 ? (
          <div className="border border-[#eadfbd]/12 bg-[#eadfbd]/5 p-8 text-center text-[#eadfbd]/55">
            Henüz kayıtlı emir yok. Knox County Meryem&apos;i bekliyor.
          </div>
        ) : (
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {sorted.map((scenario) => (
              <div key={scenario.id} className="border border-[#eadfbd]/12 bg-[#11140d] p-5 transition hover:-translate-y-1 hover:border-[#eadfbd]/28">
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <p className="text-[10px] font-black uppercase tracking-[.2em] text-blood">{scenario.mode}</p>
                    <h3 className="mt-2 text-xl font-black uppercase tracking-[-.05em] text-[#eadfbd]">{scenario.codename}</h3>
                  </div>
                  <button onClick={() => onToggleFavorite(scenario.id)} className="text-xl text-[#eadfbd]/70 hover:text-[#eadfbd]" aria-label="favorite">
                    {scenario.isFavorite ? "♥" : "♡"}
                  </button>
                </div>
                <p className="mt-3 text-xs uppercase tracking-[.14em] text-[#eadfbd]/45">{scenario.occupation} / {scenario.startingArea}</p>
                <p className="mt-4 line-clamp-3 text-sm leading-6 text-[#eadfbd]/62">{scenario.mainObjective}</p>
                <div className="mt-5 flex flex-wrap gap-2">
                  <button onClick={() => onCopy(scenario)} className="border border-[#eadfbd]/15 px-3 py-2 text-xs uppercase tracking-[.14em] text-[#eadfbd]/65 hover:bg-[#eadfbd]/10">Copy</button>
                  <button onClick={() => onRegenerate(scenario)} className="border border-[#eadfbd]/15 px-3 py-2 text-xs uppercase tracking-[.14em] text-[#eadfbd]/65 hover:bg-[#eadfbd]/10">Same Theme</button>
                  <button onClick={() => onDelete(scenario.id)} className="border border-blood/40 px-3 py-2 text-xs uppercase tracking-[.14em] text-blood hover:bg-blood/10">Delete</button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}

function ScenarioHistory({ scenario }: { scenario: Scenario }) {
  return (
    <section id="rules" className="no-print px-5 py-12">
      <div className="mx-auto grid max-w-7xl gap-4 md:grid-cols-3">
        <div className="border border-[#eadfbd]/12 bg-[#eadfbd]/5 p-6">
          <p className="text-xs font-black uppercase tracking-[.22em] text-blood">rule 01</p>
          <h3 className="mt-3 text-xl font-black uppercase tracking-[-.04em]">Run bir hikaye olmalı</h3>
          <p className="mt-3 text-sm leading-6 text-[#eadfbd]/55">Min-max yapmak serbest, ama senaryonun karakteri kararları etkilemeli.</p>
        </div>
        <div className="border border-[#eadfbd]/12 bg-[#eadfbd]/5 p-6">
          <p className="text-xs font-black uppercase tracking-[.22em] text-blood">rule 02</p>
          <h3 className="mt-3 text-xl font-black uppercase tracking-[-.04em]">Haritaya iz bırak</h3>
          <p className="mt-3 text-sm leading-6 text-[#eadfbd]/55">Her önemli gün, bina veya kayıp haritada bir işarete dönüşmeli.</p>
        </div>
        <div className="border border-[#eadfbd]/12 bg-[#eadfbd]/5 p-6">
          <p className="text-xs font-black uppercase tracking-[.22em] text-blood">current order</p>
          <h3 className="mt-3 text-xl font-black uppercase tracking-[-.04em]">{scenario.codename}</h3>
          <p className="mt-3 text-sm leading-6 text-[#eadfbd]/55">{scenario.theme}, {scenario.difficulty}. Emir basıldı, geri dönüş yok.</p>
        </div>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="no-print border-t border-[#eadfbd]/10 px-5 py-8 text-center text-xs uppercase tracking-[.18em] text-[#eadfbd]/40">
      built for meryem / no official game assets / survival order generator
    </footer>
  );
}

export default function Home() {
  const [mode, setMode] = useState<Mode>("Uzun Hikaye");
  const [scenario, setScenario] = useState<Scenario>(() => generateScenario("Uzun Hikaye"));
  const [saved, setSaved] = useState<Scenario[]>([]);
  const [toast, setToast] = useState("");

  useEffect(() => {
    const raw = window.localStorage.getItem("meryems-last-stand-scenarios");
    if (raw) {
      try {
        setSaved(JSON.parse(raw) as Scenario[]);
      } catch {
        setSaved([]);
      }
    }
  }, []);

  useEffect(() => {
    window.localStorage.setItem("meryems-last-stand-scenarios", JSON.stringify(saved));
  }, [saved]);

  useEffect(() => {
    if (!toast) return;
    const timer = window.setTimeout(() => setToast(""), 2200);
    return () => window.clearTimeout(timer);
  }, [toast]);

  function showToast(message: string) {
    setToast(message);
  }

  function createScenario(forcedTheme?: string) {
    const next = generateScenario(mode, forcedTheme);
    setScenario(next);
    window.setTimeout(() => document.getElementById("dossier")?.scrollIntoView({ behavior: "smooth", block: "start" }), 50);
  }

  async function copyScenario(target = scenario) {
    const text = scenarioToText(target);
    try {
      await navigator.clipboard.writeText(text);
      showToast("Emir kopyalandı.");
    } catch {
      const textarea = document.createElement("textarea");
      textarea.value = text;
      document.body.appendChild(textarea);
      textarea.select();
      document.execCommand("copy");
      textarea.remove();
      showToast("Emir kopyalandı.");
    }
  }

  function saveScenario() {
    setSaved((current) => {
      if (current.some((item) => item.id === scenario.id)) return current;
      return [{ ...scenario }, ...current];
    });
    showToast("Senaryo kaydedildi.");
  }

  function toggleCurrentFavorite() {
    setScenario((current) => ({ ...current, isFavorite: !current.isFavorite }));
    setSaved((current) => current.map((item) => item.id === scenario.id ? { ...item, isFavorite: !item.isFavorite } : item));
  }

  function deleteSaved(id: string) {
    setSaved((current) => current.filter((item) => item.id !== id));
    showToast("Kayıt silindi.");
  }

  function toggleSavedFavorite(id: string) {
    setSaved((current) => current.map((item) => item.id === id ? { ...item, isFavorite: !item.isFavorite } : item));
  }

  function regenerateSameTheme(target: Scenario) {
    setMode(target.mode);
    const next = generateScenario(target.mode, target.theme);
    setScenario(next);
    document.getElementById("dossier")?.scrollIntoView({ behavior: "smooth", block: "start" });
  }

  function scrollSaved() {
    document.getElementById("saved")?.scrollIntoView({ behavior: "smooth" });
  }

  return (
    <main className="min-h-screen overflow-hidden bg-bunker text-[#eadfbd]">
      <NoiseOverlay />
      <Header />
      <Hero onGenerate={() => createScenario()} onSaved={scrollSaved} />
      <RadioBroadcastBar message={scenario.radioMessage} />
      <GeneratorCard mode={mode} setMode={setMode} onGenerate={() => createScenario()} />
      <div id="dossier">
        <ScenarioDossier
          scenario={scenario}
          onGenerate={() => createScenario()}
          onSave={saveScenario}
          onCopy={() => copyScenario()}
          onPrint={() => window.print()}
          onFavorite={toggleCurrentFavorite}
        />
      </div>
      <SavedScenarios
        saved={saved}
        onDelete={deleteSaved}
        onToggleFavorite={toggleSavedFavorite}
        onCopy={copyScenario}
        onRegenerate={regenerateSameTheme}
      />
      <ScenarioHistory scenario={scenario} />
      <Footer />

      {toast && (
        <div className="no-print fixed bottom-5 left-1/2 z-50 -translate-x-1/2 border border-[#eadfbd]/20 bg-black px-5 py-3 text-xs font-black uppercase tracking-[.18em] text-[#eadfbd] shadow-2xl">
          {toast}
        </div>
      )}
    </main>
  );
}
