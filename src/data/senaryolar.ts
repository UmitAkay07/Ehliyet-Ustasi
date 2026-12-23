/**
 * 40 Adet Premium Animasyonlu MEB E-Sınav Senaryosu (soru kimliği → sahne).
 *
 * Koordinatlar: 100 x 60 birimlik kuşbakışı sahne.
 *   Doğuya (+X) giden şerit   y = 34.5    Batıya (-X) giden şerit  y = 25.5
 *   Kuzeye (-Y) giden şerit   x = 54.5    Güneye (+Y) giden şerit  x = 45.5
 *   İki şeritli (tek yön)     sağ y = 36, sol y = 24
 *
 * Pedagojik kural: "Geçiş hakkı sıralaması" sorulan kavşaklarda araçlar kavşak girişine
 * yaklaşıp bekler (cevabı ifşa etmeden durumu canlandırır); ihlal / olay akışı sorulan
 * sahnelerde ise kritik trafik anı canlı oynatılır.
 *
 * Bu dosya yalnızca tür içe aktarır (Node --test ve PNG önizleme ile doğrudan çalışır).
 */
import type { KF, Sahne, SahnePrim } from "../animations/sahne";

const R = {
  uyari: "#EF4444",
  yasak: "#F97316",
  cizgi: "#ECEAE4",
  sari: "#F5C443",
  uygun: "#10B981",
  mavi: "#3B82F6",
  beyaz: "#FFFFFF",
};

function uyari(x: number, y: number, zaman: [number, number]): SahnePrim[] {
  return [
    { tip: "cokgen", noktalar: [[x, y - 3.4], [x + 3.4, y + 2.8], [x - 3.4, y + 2.8]], dolgu: R.uyari, kenar: R.beyaz, kenarKalinlik: 0.45, zaman },
    { tip: "metin", x, y: y + 2.0, s: "!", boyut: 4.1, renk: R.beyaz, hizala: "middle", kalin: true, zaman },
  ];
}

function yasakAlan(x: number, y: number, w: number, h: number): SahnePrim[] {
  const cizgiler: SahnePrim[] = [];
  for (let cx = x; cx < x + w - 1; cx += 4) {
    cizgiler.push({
      tip: "cizgi",
      x1: cx,
      y1: y + h,
      x2: Math.min(cx + h, x + w),
      y2: y + h - Math.min(h, x + w - cx),
      renk: R.yasak,
      kalinlik: 0.4,
      opaklik: 0.75,
    });
  }
  return [{ tip: "rect", x, y, w, h, dolgu: R.yasak, opaklik: 0.28, kenar: R.yasak, kenarKalinlik: 0.45 }, ...cizgiler];
}

const ciftDevamliSari: SahnePrim[] = [
  { tip: "cizgi", x1: 0, y1: 29.3, x2: 100, y2: 29.3, renk: R.sari, kalinlik: 0.6 },
  { tip: "cizgi", x1: 0, y1: 30.7, x2: 100, y2: 30.7, renk: R.sari, kalinlik: 0.6 },
];

const kombineCizgi: SahnePrim[] = [
  // Üst taraf (batıya giden) devamlı, alt taraf (doğuya giden) kesikli
  { tip: "cizgi", x1: 0, y1: 29.2, x2: 100, y2: 29.2, renk: R.sari, kalinlik: 0.6 },
  { tip: "cizgi", x1: 0, y1: 30.8, x2: 100, y2: 30.8, renk: R.cizgi, kalinlik: 0.6, kesik: "3 3" },
];

/** Halka kavşakta (merkez 50,30, yarıçap 11.6) verilen açıdaki konum */
function halka(t: number, derece: number): KF {
  const a = (derece * Math.PI) / 180;
  return [t, 50 + 11.6 * Math.cos(a), 30 + 11.6 * Math.sin(a)];
}

// ═══════════════════════════════════════════════════════════
// 1–20: Yenilenen Mevcut Senaryolar (MEB E-Sınav Standardı)
// ═══════════════════════════════════════════════════════════

/** sen-01: Kontrolsüz kavşak — 3 otomobil geçiş sırası (1 batıdan düz, 2 güneyden düz, 3 doğudan sola) */
const sen01: Sahne = {
  zemin: "kavsak",
  araclar: [
    { renk: "yesil", etiket: "1", kareler: [[0, 6, 34.5], [0.45, 34, 34.5], [1, 34, 34.5]] },
    { renk: "kirmizi", etiket: "2", kareler: [[0, 54.5, 58], [0.45, 54.5, 45.5], [1, 54.5, 45.5]] },
    { renk: "mavi", etiket: "3", kareler: [[0, 94, 25.5], [0.45, 66, 25.5], [1, 66, 25.5]], sinyal: { taraf: "sol", zaman: [0.1, 1] } },
  ],
  lejant: ["Kontrolsüz eşdeğer kavşak (levha/ışık yok)", "1 ve 2 düz gidiyor · 3 sola sinyal veriyor"],
};

/** sen-02: Kombine çizgi (bir taraf kesikli, diğer taraf devamlı) */
const sen02: Sahne = {
  zemin: "duz-yol",
  araclar: [
    { renk: "yesil", etiket: "1", kareler: [[0, 8, 34.5], [0.22, 22, 34.5], [0.38, 36, 25.5], [0.68, 62, 25.5], [0.85, 78, 34.5], [1, 92, 34.5]], sinyal: { taraf: "sol", zaman: [0.15, 0.42] } },
    { renk: "beyaz", kareler: [[0, 34, 34.5], [1, 60, 34.5]] },
    { renk: "kirmizi", etiket: "2", kareler: [[0, 96, 25.5], [0.5, 92, 25.5], [1, 88, 25.5]] },
  ],
  altEkler: kombineCizgi,
  lejant: ["1 numaralı araç tarafında kesikli çizgi", "2 numaralı araç tarafında devamlı sarı çizgi"],
};

/** sen-03: Duraklama / park yasağı (otobüs durağı + yangın musluğu kenarı) */
const sen03: Sahne = {
  zemin: "duz-yol",
  araclar: [
    { renk: "yesil", etiket: "1", kareler: [[0, 6, 34.5], [0.42, 34, 34.5], [0.68, 45, 40.2], [0.8, 51, 40.2], [1, 51, 40.2]], sinyal: { taraf: "sag", zaman: [0.35, 0.78] } },
  ],
  altEkler: [
    ...yasakAlan(32, 39.2, 34, 6.2),
    { tip: "metin", x: 49, y: 44.2, s: "OTOBÜS DURAĞI", boyut: 2.3, renk: R.beyaz, hizala: "middle", kalin: true },
  ],
  levhalar: [{ tip: "duraklama-yasak", x: 30, y: 48 }],
  ustEkler: uyari(49, 24, [0.7, 1]),
  lejant: ["1 numaralı araç durak alanına yanaşıyor", "Levha: Duraklamak ve Park Etmek Yasaktır"],
};

/** sen-04: Yaya geçidinde duran aracın solundan geçen otomobil (ağır ihlal) */
const sen04: Sahne = {
  zemin: "yaya-gecidi",
  araclar: [
    { renk: "mavi", etiket: "1", kareler: [[0, 12, 34.5], [0.38, 35, 34.5], [1, 35, 34.5]] },
    { renk: "kirmizi", etiket: "2", kareler: [[0, 2, 34.5], [0.3, 18, 34.5], [0.6, 33, 25.5], [0.82, 39, 25.5], [1, 39, 25.5]], sinyal: { taraf: "sol", zaman: [0.25, 0.55] } },
  ],
  yayalar: [{ kareler: [[0, 50, 14], [0.15, 50, 14], [0.85, 50, 46], [1, 50, 46]] }],
  levhalar: [{ tip: "yaya", x: 36, y: 49 }],
  ustEkler: uyari(42, 13, [0.6, 1]),
  lejant: ["1: yaya geçidi önünde durdu · 2: duran aracı soldan geçmeye kalkıyor"],
};

/** sen-05: İki şeritli yolda şerit değiştirme hazırlığı */
const sen05: Sahne = {
  zemin: "iki-serit",
  araclar: [
    { renk: "mavi", etiket: "2", kareler: [[0, -8, 24], [0.48, 58, 24], [1, 112, 24]] },
    { renk: "yesil", etiket: "1", kareler: [[0, 6, 36], [0.46, 36, 36], [0.78, 64, 24], [1, 94, 24]], sinyal: { taraf: "sol", zaman: [0.28, 0.78] } },
  ],
  lejant: ["1 numaralı araç sol şeride geçmeden önce 2'nin geçmesini bekliyor"],
};

/** sen-06: Kontrolsüz kavşakta traktör + otomobil + motosiklet (1-2-3 geçiş sırası) */
const sen06: Sahne = {
  zemin: "kavsak",
  araclar: [
    { renk: "turuncu", tip: "traktor", etiket: "1", kareler: [[0, 54.5, 58], [0.45, 54.5, 45.5], [1, 54.5, 45.5]] },
    { renk: "yesil", tip: "otomobil", etiket: "2", kareler: [[0, 6, 34.5], [0.45, 34.5, 34.5], [1, 34.5, 34.5]] },
    { renk: "mavi", tip: "motosiklet", etiket: "3", kareler: [[0, 45.5, 4], [0.45, 45.5, 15.5], [1, 45.5, 15.5]] },
  ],
  lejant: ["Kontrolsüz kavşak: 1 Traktör · 2 Otomobil · 3 Motosiklet (hepsi düz gidiyor)"],
};

/** sen-07: Sollama sırasında karşıdan araç çıkması — vazgeçip sağ şeride dönme */
const sen07: Sahne = {
  zemin: "duz-yol",
  araclar: [
    { renk: "kirmizi", tip: "kamyon", etiket: "2", kareler: [[0, 36, 34.5], [1, 94, 34.5]] },
    { renk: "yesil", etiket: "1", kareler: [[0, 8, 34.5], [0.28, 28, 34.5], [0.44, 41, 28.5], [0.56, 47, 34.5], [1, 70, 34.5]], sinyal: { taraf: "sol", zaman: [0.22, 0.42] } },
    { renk: "mavi", etiket: "3", kareler: [[0, 106, 25.5], [1, -6, 25.5]] },
  ],
  ustEkler: uyari(66, 13, [0.3, 0.56]),
  lejant: ["1 numaralı araç kamyonu sollamaya çıkarken karşıdan 3 numaralı araç geliyor"],
};

/** sen-08: Kontrolsüz yaya geçidine yaklaşan yaya (adım atmak üzere) */
const sen08: Sahne = {
  zemin: "yaya-gecidi",
  araclar: [{ renk: "yesil", etiket: "1", kareler: [[0, 4, 34.5], [0.48, 34, 34.5], [0.88, 34, 34.5], [1, 56, 34.5]] }],
  yayalar: [{ kareler: [[0, 50, 17], [0.4, 50, 17], [0.92, 50, 45], [1, 50, 45]] }],
  levhalar: [{ tip: "yaya", x: 36, y: 49 }],
  lejant: ["Yaya kaldırımda geçide adım atmak üzere · 1 numaralı araç yaklaşıyor"],
};

/** sen-09: Ana yol – Tali yol T kavşak (3 araç: 1 ana yolda düz, 2 ana yolda sola, 3 tali yolda) */
const sen09: Sahne = {
  zemin: "t-kavsak",
  araclar: [
    { renk: "yesil", etiket: "1", kareler: [[0, 6, 34.5], [0.45, 34, 34.5], [1, 34, 34.5]] },
    { renk: "mavi", etiket: "2", kareler: [[0, 94, 25.5], [0.45, 66, 25.5], [1, 66, 25.5]], sinyal: { taraf: "sol", zaman: [0.1, 1] } },
    { renk: "kirmizi", etiket: "3", kareler: [[0, 54.5, 58], [0.45, 54.5, 46], [1, 54.5, 46]] },
  ],
  levhalar: [
    { tip: "ana-yol", x: 33, y: 44 },
    { tip: "yol-ver", x: 63, y: 46 },
  ],
  lejant: ["1 ve 2 ana yolda (2 sola dönüyor) · 3 tali yolda (Yol Ver levhası)"],
};

/** sen-10: Görüşün kapalı olduğu yerde karşı şeritte sollama (asli kusur) */
const sen10: Sahne = {
  zemin: "duz-yol",
  araclar: [
    { renk: "beyaz", tip: "kamyon", etiket: "2", kareler: [[0, 34, 34.5], [1, 92, 34.5]] },
    { renk: "kirmizi", etiket: "1", kareler: [[0, 8, 34.5], [0.25, 25, 34.5], [0.46, 46, 25.5], [0.7, 56, 25.5], [1, 56, 25.5]] },
    { renk: "mavi", etiket: "3", kareler: [[0, 105, 25.5], [0.7, 74, 25.5], [1, 74, 25.5]] },
  ],
  altEkler: ciftDevamliSari,
  levhalar: [{ tip: "sollama-yasak", x: 24, y: 47 }],
  ustEkler: uyari(65, 13, [0.62, 1]),
  lejant: ["1 numaralı araç sollama yasağına rağmen karşı şeride geçiyor"],
};

/** sen-11: Kavşak bağlantı noktasına 5 metre mesafe içinde park yasağı */
const sen11: Sahne = {
  zemin: "kavsak",
  araclar: [
    { renk: "yesil", etiket: "1", kareler: [[0, 6, 34.5], [0.5, 65, 34.5], [0.75, 81, 40.5], [1, 86, 40.5]], sinyal: { taraf: "sag", zaman: [0.5, 0.8] } },
  ],
  altEkler: [
    ...yasakAlan(25, 38.8, 16, 5.5),
    { tip: "rect", x: 74, y: 38.8, w: 20, h: 5.5, dolgu: R.uygun, opaklik: 0.25, kenar: R.uygun, kenarKalinlik: 0.45 },
    { tip: "metin", x: 33, y: 48.2, s: "5 m yasak", boyut: 2.5, renk: R.yasak, hizala: "middle", kalin: true },
  ],
  levhalar: [{ tip: "park-yasak", x: 21, y: 48 }],
  lejant: ["Turuncu alan: kavşağa 5 m mesafe (park yasak) · Yeşil alan: uygun park cebi"],
};

/** sen-12: Sarı ışık yanarken hızlanıp yaya geçidine giren sürücü */
const sen12: Sahne = {
  zemin: "yaya-gecidi",
  araclar: [{ renk: "kirmizi", etiket: "1", kareler: [[0, 4, 34.5], [0.55, 36, 34.5], [1, 36, 34.5]] }],
  yayalar: [{ kareler: [[0, 50, 14], [0.35, 50, 14], [0.95, 50, 46], [1, 50, 46]] }],
  trafikIsiklari: [{ x: 39, y: 12, durumlar: [[0, "yesil"], [0.22, "sari"], [0.5, "kirmizi"]] }],
  ustEkler: uyari(28, 13, [0.45, 1]),
  lejant: ["Işık yeşilden sarıya dönüyor · 1 numaralı araç kavşağa yaklaşıyor"],
};

/** sen-13: Yan ayna kör noktasında motosiklet varken şerit değiştirme */
const sen13: Sahne = {
  zemin: "iki-serit",
  araclar: [
    { renk: "mavi", tip: "motosiklet", etiket: "2", kareler: [[0, 4, 24], [1, 64, 24]] },
    { renk: "yesil", etiket: "1", kareler: [[0, 14, 36], [0.45, 42, 36], [0.7, 56, 31.8], [1, 70, 36]] },
  ],
  ustEkler: [
    // Kör nokta bölgesi görselleştirmesi
    { tip: "cokgen", noktalar: [[40, 34], [30, 22], [44, 22]], dolgu: R.uyari, opaklik: 0.28, zaman: [0.45, 0.8] },
    ...uyari(52, 11, [0.55, 1]),
  ],
  lejant: ["2 numaralı motosiklet 1 numaralı aracın sol arka kör noktasında"],
};

/** sen-14: Dönel kavşak — ada içindeki araç vs kavşağa yeni giren araç */
const sen14: Sahne = {
  zemin: "donel-kavsak",
  araclar: [
    {
      renk: "yesil",
      etiket: "1",
      kareler: [
        halka(0, 210), halka(0.2, 175), halka(0.4, 140), halka(0.6, 105), halka(0.8, 70), halka(1, 35),
      ],
    },
    { renk: "kirmizi", etiket: "2", kareler: [[0, 4, 34.5], [0.4, 28, 34.5], [1, 28, 34.5]] },
  ],
  levhalar: [{ tip: "donel", x: 30, y: 46 }],
  lejant: ["1 numaralı araç dönel kavşak içinde · 2 numaralı araç kavşağa girmek istiyor"],
};

/** sen-15: Çift devamlı sarı çizgide sollama ihlali */
const sen15: Sahne = {
  zemin: "duz-yol",
  araclar: [
    { renk: "beyaz", etiket: "2", kareler: [[0, 34, 34.5], [1, 88, 34.5]] },
    { renk: "turuncu", etiket: "1", kareler: [[0, 8, 34.5], [0.3, 28, 34.5], [0.55, 48, 25.5], [0.75, 56, 25.5], [1, 56, 25.5]] },
    { renk: "mavi", etiket: "3", kareler: [[0, 104, 25.5], [0.75, 74, 25.5], [1, 74, 25.5]] },
  ],
  altEkler: ciftDevamliSari,
  ustEkler: uyari(65, 12, [0.65, 1]),
  lejant: ["Çift devamlı sarı çizgi · 1 numaralı araç şerit çizgisini aşarak sollamaya kalkıyor"],
};

/** sen-16: Engelli park alanına ve acil çıkış önüne yetkisiz park */
const sen16: Sahne = {
  zemin: "duz-yol",
  araclar: [
    { renk: "kirmizi", etiket: "1", kareler: [[0, 6, 34.5], [0.4, 32, 34.5], [0.66, 45, 41.2], [0.8, 50, 41.2], [1, 50, 41.2]], sinyal: { taraf: "sag", zaman: [0.35, 0.78] } },
  ],
  altEkler: [
    { tip: "rect", x: 40, y: 39.2, w: 16, h: 6.4, dolgu: R.mavi, opaklik: 0.38, kenar: R.beyaz, kenarKalinlik: 0.45 },
    { tip: "metin", x: 48, y: 44.3, s: "ENGELLİ", boyut: 2.2, renk: R.beyaz, hizala: "middle", kalin: true },
  ],
  levhalar: [{ tip: "engelli", x: 35, y: 49 }],
  ustEkler: uyari(48, 24, [0.72, 1]),
  lejant: ["1 numaralı araç (engelli kartı yok) engelli park yerine yanaşıyor"],
};

/** sen-17: Okul servisi durup çocuk indirdiğinde yaklaşan araç */
const sen17: Sahne = {
  zemin: "yaya-gecidi",
  araclar: [
    { renk: "sari", tip: "servis", etiket: "1", kareler: [[0, 64.4, 25.5], [0.04, 64, 25.5], [1, 64, 25.5]], sinyal: { taraf: "dortlu", zaman: [0, 1] } },
    { renk: "yesil", etiket: "2", kareler: [[0, 4, 34.5], [0.45, 34, 34.5], [1, 34, 34.5]] },
  ],
  yayalar: [
    { cocuk: true, kareler: [[0, 47, 17], [0.25, 47, 17], [0.9, 47, 46], [1, 47, 46]] },
    { cocuk: true, kareler: [[0, 52, 17], [0.4, 52, 17], [1, 52, 46]] },
  ],
  levhalar: [{ tip: "okul", x: 36, y: 49 }],
  ustEkler: [
    // Servisin yanan "DUR" ışığı
    { tip: "rect", x: 59.2, y: 14.8, w: 9.6, h: 5.2, dolgu: R.uyari, kenar: "#FFFFFF", kenarKalinlik: 0.4 },
    { tip: "metin", x: 64, y: 18.7, s: "DUR", boyut: 3.6, renk: "#FFFFFF", hizala: "middle", kalin: true },
  ],
  lejant: ["1: DUR ışığı yanan okul servisi · 2: karşı yönden geçide yaklaşan otomobil"],
};

/** sen-18: Otoyolda hızlanma şeridinden ana yola katılım */
const sen18: Sahne = {
  zemin: "otoyol-katilim",
  araclar: [
    { renk: "mavi", etiket: "1", kareler: [[0, 6, 33], [1, 108, 33]] },
    { renk: "beyaz", etiket: "2", kareler: [[0, 18, 22], [1, 114, 22]] },
    { renk: "yesil", etiket: "3", kareler: [[0, 6, 52], [0.45, 32, 42.5], [0.68, 48, 42.5], [0.88, 66, 33], [1, 80, 33]], sinyal: { taraf: "sol", zaman: [0.35, 0.9] } },
  ],
  lejant: ["1 ve 2 otoyolda seyir halinde · 3 hızlanma şeridinden otoyola katılıyor"],
};

/** sen-19: DUR levhası vs YOL VER levhası vs Ana Yol (3 araç geçiş sırası) */
const sen19: Sahne = {
  zemin: "kavsak",
  araclar: [
    { renk: "yesil", etiket: "1", kareler: [[0, 6, 34.5], [0.45, 34, 34.5], [1, 34, 34.5]] },
    { renk: "kirmizi", etiket: "2", kareler: [[0, 54.5, 58], [0.45, 54.5, 45.5], [1, 54.5, 45.5]] },
    { renk: "mavi", etiket: "3", kareler: [[0, 94, 25.5], [0.45, 66, 25.5], [1, 66, 25.5]], sinyal: { taraf: "sol", zaman: [0.1, 1] } },
  ],
  altEkler: [
    { tip: "cizgi", x1: 50.5, y1: 39.5, x2: 58.8, y2: 39.5, renk: R.cizgi, kalinlik: 1.0 },
  ],
  levhalar: [
    { tip: "ana-yol", x: 33, y: 44 },
    { tip: "dur", x: 63, y: 45 },
  ],
  lejant: ["1 ve 3 ana yolda (3 sola dönüyor) · 2 DUR levhası olan tali yolda"],
};

/** sen-20: Sollama sonrası sağ şeride güvenli dönüş anı */
const sen20: Sahne = {
  zemin: "duz-yol",
  araclar: [
    { renk: "kirmizi", etiket: "2", kareler: [[0, 30, 34.5], [1, 66, 34.5]] },
    { renk: "yesil", etiket: "1", kareler: [[0, 8, 34.5], [0.22, 22, 34.5], [0.36, 34, 25.5], [0.64, 66, 25.5], [0.8, 82, 34.5], [1, 96, 34.5]], sinyal: { taraf: "sag", zaman: [0.6, 0.82] } },
  ],
  lejant: ["1 numaralı araç 2'yi sollayıp sağ şeride dönecek (sağ sinyal yanıyor)"],
};

// ═══════════════════════════════════════════════════════════
// 21–40: Yeni MEB E-Sınavı Animasyonlu Senaryoları
// ═══════════════════════════════════════════════════════════

/** sen-21: Ambulans + İtfaiye + Otomobil aynı kavşakta (CİPS geçiş sırası) */
const sen21: Sahne = {
  zemin: "kavsak",
  araclar: [
    { renk: "beyaz", tip: "ambulans", etiket: "1", kareler: [[0, 6, 34.5], [0.45, 33.5, 34.5], [1, 33.5, 34.5]] },
    { renk: "kirmizi", tip: "itfaiye", etiket: "2", kareler: [[0, 54.5, 58], [0.45, 54.5, 46.5], [1, 54.5, 46.5]] },
    { renk: "mavi", tip: "otomobil", etiket: "3", kareler: [[0, 45.5, 4], [0.45, 45.5, 14.5], [1, 45.5, 14.5]] },
  ],
  lejant: ["1 Ambulans (çakarlı) · 2 İtfaiye (çakarlı) · 3 Otomobil kavşakta karşılaşıyor"],
};

/** sen-22: Kavşakta sola dönen araç vs karşıdan düz gelen araç */
const sen22: Sahne = {
  zemin: "kavsak",
  araclar: [
    { renk: "yesil", etiket: "1", kareler: [[0, 6, 34.5], [0.42, 35, 34.5], [1, 35, 34.5]], sinyal: { taraf: "sol", zaman: [0.05, 1] } },
    { renk: "kirmizi", etiket: "2", kareler: [[0, 94, 25.5], [0.42, 65, 25.5], [1, 65, 25.5]] },
  ],
  lejant: ["1 numaralı araç sola dönmek istiyor · 2 numaralı araç karşıdan düz geliyor"],
};

/** sen-23: Kırmızı ışıkla birlikte yanan sarı ışık */
const sen23: Sahne = {
  zemin: "kavsak",
  araclar: [
    { renk: "yesil", etiket: "1", kareler: [[0, 12, 34.5], [0.35, 34, 34.5], [1, 34, 34.5]] },
  ],
  altEkler: [{ tip: "cizgi", x1: 40.5, y1: 30.2, x2: 40.5, y2: 38.8, renk: R.cizgi, kalinlik: 1.0 }],
  trafikIsiklari: [{ x: 37, y: 46, durumlar: [[0, "kirmizi"], [0.45, "kirmizi-sari"]] }],
  lejant: ["Dur çizgisinde bekleyen 1 numaralı araca kırmızıyla birlikte sarı ışık yanıyor"],
};

/** sen-24: Fasılalı kırmızı ışık vs Fasılalı sarı ışık */
const sen24: Sahne = {
  zemin: "kavsak",
  araclar: [
    { renk: "yesil", etiket: "1", kareler: [[0, 6, 34.5], [0.45, 34, 34.5], [1, 34, 34.5]] },
    { renk: "mavi", etiket: "2", kareler: [[0, 54.5, 58], [0.45, 54.5, 45.5], [1, 54.5, 45.5]] },
  ],
  trafikIsiklari: [
    { x: 36, y: 46, durumlar: [[0, "fasilali-kirmizi"]] },
    { x: 64, y: 46, durumlar: [[0, "fasilali-sari"]] },
  ],
  lejant: ["1 için fasılalı KIRMIZI · 2 için fasılalı SARI ışık yanıp sönüyor"],
};

/** sen-25: Oklu yeşil ışık (yalnızca sola dönüş yeşil, düz kırmızı) */
const sen25: Sahne = {
  zemin: "kavsak",
  araclar: [
    { renk: "yesil", etiket: "1", kareler: [[0, 6, 34.5], [0.45, 34, 34.5], [1, 34, 34.5]] },
  ],
  altEkler: [{ tip: "cizgi", x1: 40.5, y1: 30.2, x2: 40.5, y2: 38.8, renk: R.cizgi, kalinlik: 1.0 }],
  trafikIsiklari: [{ x: 37, y: 46, durumlar: [[0, "oklu-sol-yesil"]] }],
  lejant: ["1 numaralı araç düz gitmek istiyor · Işıkta yalnızca SOLA YEŞİL OK yanıyor"],
};

/** sen-26: Trafik görevlisi kollarını iki yana açmış (4 araçlı kavşak) */
const sen26: Sahne = {
  zemin: "kavsak",
  araclar: [
    { renk: "yesil", etiket: "1", kareler: [[0, 14, 34.5], [0.45, 33, 34.5], [1, 33, 34.5]] },
    { renk: "mavi", etiket: "2", kareler: [[0, 86, 25.5], [0.45, 67, 25.5], [1, 67, 25.5]] },
    { renk: "kirmizi", etiket: "3", kareler: [[0, 54.5, 56], [0.45, 54.5, 46], [1, 54.5, 46]] },
    { renk: "sari", etiket: "4", kareler: [[0, 45.5, 4], [0.45, 45.5, 14], [1, 45.5, 14]] },
  ],
  polis: { x: 50, y: 30, durus: "iki-kol", aci: 0 },
  lejant: ["Görevlinin kolları 1 ve 2 yönüne açık · 3 ve 4 görevlinin ön ve arkasında"],
};

/** sen-27: Trafik görevlisi tek kolunu yukarı kaldırmış */
const sen27: Sahne = {
  zemin: "kavsak",
  araclar: [
    { renk: "yesil", etiket: "1", kareler: [[0, 12, 34.5], [0.45, 33, 34.5], [1, 33, 34.5]] },
    { renk: "kirmizi", etiket: "2", kareler: [[0, 54.5, 56], [0.45, 54.5, 46], [1, 54.5, 46]] },
  ],
  polis: { x: 50, y: 30, durus: "tek-kol-yukari", aci: 0 },
  lejant: ["Trafik görevlisi sağ kolunu yukarı kaldırmış durumda"],
};

/** sen-28: Hemzemin geçitte bariyer kapanıyor, tren geçiyor */
const sen28: Sahne = {
  zemin: "hemzemin",
  araclar: [
    { renk: "yesil", etiket: "1", kareler: [[0, 6, 34.5], [0.38, 34, 34.5], [1, 34, 34.5]] },
  ],
  bariyer: { kapanis: [0.08, 0.35], tren: [0.42, 0.92] },
  lejant: ["Hemzemin geçitte kırmızı ışık yanıp sönüyor ve bariyer kapanıyor"],
};

/** sen-29: Gece karşıdan gelen araç — uzun fardan kısa fara geçiş */
const sen29: Sahne = {
  zemin: "gece-yol",
  araclar: [
    { renk: "yesil", etiket: "1", kareler: [[0, 8, 34.5], [1, 90, 34.5]], far: [[0, "uzun"], [0.35, "kisa"], [0.85, "uzun"]] },
    { renk: "beyaz", etiket: "2", kareler: [[0, 94, 25.5], [1, 8, 25.5]], far: "kisa" },
  ],
  lejant: ["Gece şehir dışı yolda 1 ve 2 numaralı araçlar karşılaşıyor"],
};

/** sen-30: Gece öndeki aracı yakından takip ederken uzun far kullanımı */
const sen30: Sahne = {
  zemin: "gece-yol",
  araclar: [
    { renk: "beyaz", etiket: "2", kareler: [[0, 44, 34.5], [1, 88, 34.5]], far: "kisa" },
    { renk: "kirmizi", etiket: "1", kareler: [[0, 22, 34.5], [1, 66, 34.5]], far: "uzun" },
  ],
  ustEkler: uyari(48, 12, [0.3, 1]),
  lejant: ["1 numaralı araç öndeki 2 numaralı aracı uzun farları açık takip ediyor"],
};

/** sen-31: Ani fren yapan araç + yetersiz takip mesafesi */
const sen31: Sahne = {
  zemin: "duz-yol",
  araclar: [
    { renk: "mavi", etiket: "1", kareler: [[0, 42, 34.5], [0.45, 70, 34.5], [1, 70, 34.5]], fren: [0.38, 1] },
    { renk: "kirmizi", etiket: "2", kareler: [[0, 29, 34.5], [0.48, 57, 34.5], [0.62, 59.5, 34.5], [1, 59.5, 34.5]], fren: [0.48, 1] },
  ],
  ustEkler: [
    ...uyari(64, 13, [0.5, 1]),
    { tip: "cizgi", x1: 64.5, y1: 42, x2: 65.5, y2: 42, renk: R.uyari, kalinlik: 0.7, zaman: [0.55, 1] },
  ],
  lejant: ["1 ani fren yapıyor · 2 çok yakın takip ettiği için zor duruyor"],
};

/** sen-32: Bölünmüş yolda sol şeridi sürekli işgal eden araç */
const sen32: Sahne = {
  zemin: "iki-serit",
  araclar: [
    { renk: "kirmizi", etiket: "1", kareler: [[0, 24, 24], [1, 84, 24]] },
    { renk: "mavi", etiket: "2", kareler: [[0, 6, 24], [0.5, 36, 24], [1, 66, 24]] },
  ],
  altEkler: [
    { tip: "metin", x: 50, y: 37, s: "SAĞ ŞERİT BOŞ", boyut: 2.8, renk: R.uygun, hizala: "middle", kalin: true },
  ],
  ustEkler: uyari(52, 11, [0.4, 1]),
  lejant: ["Sağ şerit tamamen boş olmasına rağmen 1 numaralı araç sürekli sol şeritte gidiyor"],
};

/** sen-33: Kavşakta sağa dönen araç vs yanından düz giden motosiklet/bisiklet */
const sen33: Sahne = {
  zemin: "kavsak",
  araclar: [
    { renk: "yesil", etiket: "1", kareler: [[0, 8, 32], [0.42, 36, 32], [1, 36, 32]], sinyal: { taraf: "sag", zaman: [0.05, 1] } },
    { renk: "turuncu", tip: "motosiklet", etiket: "2", kareler: [[0, 12, 37.2], [0.42, 39, 37.2], [0.85, 76, 37.2], [1, 90, 37.2]] },
  ],
  lejant: ["1 numaralı araç sağa dönmek istiyor · 2 numaralı motosiklet sağdan düz gidiyor"],
};

/** sen-34: Geçiş yolundan (otopark/benzinlik çıkışı) karayoluna çıkış */
const sen34: Sahne = {
  zemin: "t-kavsak",
  araclar: [
    { renk: "mavi", etiket: "1", kareler: [[0, 6, 34.5], [1, 94, 34.5]] },
    { renk: "kirmizi", etiket: "2", kareler: [[0, 54.5, 57], [0.45, 54.5, 45.5], [1, 54.5, 45.5]] },
  ],
  altEkler: [
    { tip: "rect", x: 42, y: 50, w: 16, h: 9, dolgu: "#475569", opaklik: 0.45, kenar: R.cizgi, kenarKalinlik: 0.35 },
    { tip: "metin", x: 50, y: 55.8, s: "OTOPARK", boyut: 2.3, renk: R.beyaz, hizala: "middle", kalin: true },
  ],
  lejant: ["1 numaralı araç karayolunda · 2 numaralı araç otopark (geçiş yolu) çıkışında"],
};

/** sen-35: Dar köprüde kamyon ile otomobil karşılaşması */
const sen35: Sahne = {
  zemin: "dar-kopru",
  araclar: [
    { renk: "yesil", tip: "otomobil", etiket: "1", kareler: [[0, 6, 34.5], [0.42, 24, 34.5], [1, 24, 34.5]] },
    { renk: "turuncu", tip: "kamyon", etiket: "2", kareler: [[0, 94, 25.5], [0.42, 76, 25.5], [1, 76, 25.5]] },
  ],
  levhalar: [{ tip: "dar-yol", x: 26, y: 47 }],
  lejant: ["İki aracın yan yana geçemediği dar köprü: 1 Otomobil · 2 Kamyon"],
};

/** sen-36: Eğimli dar yolda inen araç vs çıkan araç */
const sen36: Sahne = {
  zemin: "egimli-yol",
  araclar: [
    { renk: "yesil", etiket: "1", kareler: [[0, 8, 33], [0.48, 36, 33], [1, 36, 33]] },
    { renk: "kirmizi", etiket: "2", kareler: [[0, 92, 27], [0.48, 64, 27], [1, 64, 27]] },
  ],
  levhalar: [{ tip: "egim", x: 50, y: 47 }],
  lejant: ["Eğimli dar yol: 1 yokuş çıkıyor · 2 yokuş iniyor (aksine işaret yok)"],
};

/** sen-37: Kavşak içi doluyken yeşil ışıkta kavşağa girmeme kuralı */
const sen37: Sahne = {
  zemin: "kavsak",
  araclar: [
    { renk: "beyaz", etiket: "2", kareler: [[0, 66, 34.5], [1, 66, 34.5]] },
    { renk: "mavi", etiket: "3", kareler: [[0, 52, 34.5], [1, 52, 34.5]] },
    { renk: "yesil", etiket: "1", kareler: [[0, 8, 34.5], [0.45, 34, 34.5], [1, 34, 34.5]] },
  ],
  altEkler: [{ tip: "cizgi", x1: 40.5, y1: 30.2, x2: 40.5, y2: 38.8, renk: R.cizgi, kalinlik: 1.0 }],
  trafikIsiklari: [{ x: 37, y: 46, durumlar: [[0, "yesil"]] }],
  lejant: ["1 numaralı araca YEŞİL yanıyor ancak kavşak içi (2 ve 3) tıkalı"],
};

/** sen-38: Fermuar yöntemi (yaşam koridoru) ile ambulansa yol açma */
const sen38: Sahne = {
  zemin: "iki-serit",
  araclar: [
    { renk: "mavi", etiket: "1", kareler: [[0, 42, 24], [0.28, 48, 20.4], [0.38, 53, 20.4], [1, 53, 20.4]], sinyal: { taraf: "sol", zaman: [0.05, 0.36] } },
    { renk: "yesil", etiket: "2", kareler: [[0, 48, 36], [0.28, 54, 39.6], [0.38, 59, 39.6], [1, 59, 39.6]], sinyal: { taraf: "sag", zaman: [0.05, 0.36] } },
    { renk: "beyaz", tip: "ambulans", etiket: "A", kareler: [[0, 6, 30], [0.35, 24, 30], [1, 92, 30]] },
  ],
  lejant: ["İki şeritli yolda arkadan çakarlı ambulans (A) geliyor: 1 sola, 2 sağa yanaşıyor"],
};

/** sen-39: Sağ şeritten en sola (kural dışı) dönüş */
const sen39: Sahne = {
  zemin: "kavsak",
  araclar: [
    { renk: "kirmizi", etiket: "1", kareler: [[0, 8, 36.2], [0.45, 38, 36.2], [0.72, 48, 32], [1, 52, 22]], sinyal: { taraf: "sol", zaman: [0.45, 1] } },
    { renk: "mavi", etiket: "2", kareler: [[0, 2, 31.2], [0.45, 27, 31.2], [0.65, 35, 31.2], [1, 35, 31.2]] },
  ],
  ustEkler: uyari(43, 13, [0.55, 1]),
  lejant: ["1 numaralı araç en sağ şeritten 2 numaralı aracın önüne kırarak sola dönüyor"],
};

/** sen-40: Kaza yerinde olay yeri güvenliği (dörtlü flaşör + reflektör) */
const sen40: Sahne = {
  zemin: "duz-yol",
  araclar: [
    { renk: "kirmizi", etiket: "1", kareler: [[0, 64, 35.8], [1, 64, 35.8]], sinyal: { taraf: "dortlu", zaman: [0, 1] } },
    { renk: "mavi", etiket: "2", kareler: [[0, 6, 34.5], [0.4, 24, 34.5], [0.7, 44, 25.5], [1, 94, 25.5]], sinyal: { taraf: "sol", zaman: [0.35, 0.7] } },
  ],
  altEkler: [
    // Reflektif üçgen (kazadan geriye konulan)
    { tip: "cokgen", noktalar: [[38, 33.2], [40.8, 37.8], [35.2, 37.8]], dolgu: R.uyari, kenar: R.sari, kenarKalinlik: 0.55 },
    { tip: "metin", x: 38, y: 44.5, s: "Reflektör", boyut: 2.5, renk: R.sari, hizala: "middle", kalin: true },
  ],
  lejant: ["Arıza/kaza yapan 1 numaralı araç dörtlülerini yakıp geriye reflektör koymuş"],
};

export const SENARYO_SAHNELERI: Record<string, Sahne> = {
  "sen-01": sen01,
  "sen-02": sen02,
  "sen-03": sen03,
  "sen-04": sen04,
  "sen-05": sen05,
  "sen-06": sen06,
  "sen-07": sen07,
  "sen-08": sen08,
  "sen-09": sen09,
  "sen-10": sen10,
  "sen-11": sen11,
  "sen-12": sen12,
  "sen-13": sen13,
  "sen-14": sen14,
  "sen-15": sen15,
  "sen-16": sen16,
  "sen-17": sen17,
  "sen-18": sen18,
  "sen-19": sen19,
  "sen-20": sen20,
  "sen-21": sen21,
  "sen-22": sen22,
  "sen-23": sen23,
  "sen-24": sen24,
  "sen-25": sen25,
  "sen-26": sen26,
  "sen-27": sen27,
  "sen-28": sen28,
  "sen-29": sen29,
  "sen-30": sen30,
  "sen-31": sen31,
  "sen-32": sen32,
  "sen-33": sen33,
  "sen-34": sen34,
  "sen-35": sen35,
  "sen-36": sen36,
  "sen-37": sen37,
  "sen-38": sen38,
  "sen-39": sen39,
  "sen-40": sen40,
};
