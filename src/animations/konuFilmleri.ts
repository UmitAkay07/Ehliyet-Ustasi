/**
 * Konu anlatımlarındaki animasyonlar (saf; `node --test` ile çalışır). Her animasyon bir filmdir;
 * altındaki açıklama satırı `KONU_FILM_ADIMLARI` ile filmle birlikte değişir ve uygulamada gerçek metin olarak yazılır.
 */
import { tasit, tasitIsigi } from "./cizim/araclar.ts";
import { RENK, agac, asfaltDokusu, cali, cim, cizgi, yolOku } from "./cizim/cevre.ts";
import { YAYLAN, arada, gecisli, iz, n, sinirla, surusHazirla, ton, yanipSonme, yazi, yuvarlakGecis } from "./cizim/film.ts";
import type { Film, Katman, Parca } from "./cizim/film.ts";
import { basOn } from "./cizim/insan.ts";
import { agacYan, bulutYan, gokyuzu, gunes, sehir, yanTasitKatmani, yolYan } from "./cizim/yan.ts";
import { ilkYardimFilmi } from "./ilkYardimFilmleri.ts";
import { sahneFilmi } from "./sahne.ts";
import type { Sahne } from "./sahne.ts";

export interface FilmAdimi {
  /** Bu adımın başladığı an (0..1) */
  t: number;
  baslik: string;
  metin: string;
  durum?: "iyi" | "kotu" | "dikkat";
}

export const KONU_FILM_ADIMLARI: Record<string, FilmAdimi[]> = {
  "takip-mesafesi": [
    { t: 0, baslik: "Çok yakın", metin: "Öndeki ani fren yaparsa durmaya yer kalmaz.", durum: "kotu" },
    { t: 0.42, baslik: "Hızın yarısı kadar metre", metin: "90 km/s hızda en az 45 m. Yağışta ve buzda daha da artır.", durum: "iyi" },
    { t: 0.94, baslik: "Çok yakın", metin: "Öndeki ani fren yaparsa durmaya yer kalmaz.", durum: "kotu" },
  ],
  "2-saniye": [
    { t: 0, baslik: "Sabit bir nokta seç", metin: "Levha, ağaç ya da direk olabilir." },
    { t: 0.3, baslik: "Öndeki geçti: saymaya başla", metin: "“Seksen sekiz, seksen dokuz” demek yaklaşık 2 saniye sürer.", durum: "dikkat" },
    { t: 0.586, baslik: "Sayarken geçmediysen mesafe yeterli", metin: "Say bitmeden noktaya vardıysan yavaşla ve arayı aç.", durum: "iyi" },
  ],
  "yaya-gecit-diyagram": [
    { t: 0, baslik: "Geçide yaklaşırken yavaşla", metin: "Işık ve görevli olmasa da ilk geçiş hakkı yayanındır.", durum: "dikkat" },
    { t: 0.34, baslik: "Dur ve bekle", metin: "Çizginin gerisinde dur, yayanın karşıya geçmesini bekle.", durum: "iyi" },
    { t: 0.8, baslik: "Geçit boşaldı", metin: "Yaya karşıya geçince yoluna devam et." },
  ],
  "sollama-kural": [
    { t: 0, baslik: "1. Aynaları ve karşı yönü kontrol et", metin: "Viraj, tepe üstü, kavşak, köprü ve tünelde sollama yasaktır.", durum: "dikkat" },
    { t: 0.16, baslik: "2. Sol sinyal ver", metin: "Arkandan ve karşıdan gelen yoksa sol şeride geç." },
    { t: 0.42, baslik: "3. Oyalanmadan geç", metin: "Geçtiğin aracı iç dikiz aynasında bütünüyle görene kadar sol şeritte kal." },
    { t: 0.62, baslik: "4. Sağ sinyal verip şeridine dön", metin: "Öne geçtiğin aracın önüne kırma.", durum: "iyi" },
  ],
  "gecis-onceligi": [
    { t: 0, baslik: "1. Trafik polisi", metin: "Görevlinin işareti ışıktan da levhadan da üstündür." },
    { t: 0.25, baslik: "2. Trafik ışığı", metin: "Görevli yoksa ışığa uyulur." },
    { t: 0.5, baslik: "3. Trafik levhası", metin: "Işık yoksa ya da çalışmıyorsa levhaya uyulur." },
    { t: 0.75, baslik: "4. Yer çizgisi", metin: "En son yer işaretlemelerine bakılır." },
  ],
  "polis-isaretleri": [
    { t: 0, baslik: "Kollar yana açık", metin: "Omuz yönündekiler geçer; önündeki ve arkasındakiler durur.", durum: "iyi" },
    { t: 0.36, baslik: "Tek kol havada", metin: "Bütün yönlerdeki araçlar durur.", durum: "kotu" },
    { t: 0.7, baslik: "Kol aşağı yukarı", metin: "Trafik yavaşlatılıyor: hızını azalt.", durum: "dikkat" },
  ],
  "isik-sirasi": [
    { t: 0, baslik: "Kırmızı", metin: "Dur ve çizginin gerisinde bekle.", durum: "kotu" },
    { t: 0.17, baslik: "Kırmızı ile birlikte sarı", metin: "Yeşil yanmak üzere: hazırlan, ama henüz geçme.", durum: "dikkat" },
    { t: 0.24, baslik: "Yeşil", metin: "Kavşak boşsa geç.", durum: "iyi" },
    { t: 0.38, baslik: "Sarı", metin: "Kırmızı yanmak üzere: güvenle durabiliyorsan dur.", durum: "dikkat" },
    { t: 0.47, baslik: "Yanıp sönen kırmızı", metin: "DUR levhası gibidir: mutlaka dur, yol boşsa geç.", durum: "kotu" },
    { t: 0.75, baslik: "Yanıp sönen sarı", metin: "YOL VER levhası gibidir: yavaşla, dikkatle geç.", durum: "dikkat" },
  ],
  "park-egim": [
    { t: 0, baslik: "Tekerlekleri çevir", metin: "Yokuş yukarı parkta sola, yokuş aşağı parkta sağa (kaldırıma)." },
    { t: 0.3, baslik: "Vitese tak, el frenini çek", metin: "Yokuş yukarı 1. vites, yokuş aşağı geri vites." },
    { t: 0.52, baslik: "Araç kayarsa kaldırım durdurur", metin: "Doğru çevrilen tekerlek kaldırıma dayanır, araç yola kaçmaz.", durum: "iyi" },
  ],
  "far-turleri": [
    { t: 0, baslik: "Uzun far: 100 metre", metin: "Aydınlatılmamış ve boş yolda kullanılır." },
    { t: 0.3, baslik: "Kısa far: 25 metre", metin: "Karşıdan araç gelirken ve öndeki aracı izlerken kısaya geç.", durum: "dikkat" },
    { t: 0.76, baslik: "Yol boşaldı: yeniden uzun far", metin: "Karşılaşma bitince uzun fara dönebilirsin.", durum: "iyi" },
  ],
  "tyd-30-2": [],
  heimlich: [
    { t: 0, baslik: "Arkasına geç", metin: "Yumruğunu göbek ile göğüs kemiğinin ucu arasına koy, diğer elinle kavra." },
    { t: 0.24, baslik: "İçe ve yukarı bastır", metin: "Hızlı ve güçlü 5 kez bas.", durum: "dikkat" },
    { t: 0.8, baslik: "Cisim çıktı", metin: "Çıkmazsa 5 sırt vuruşu ve 5 karın basısını sırayla sürdür.", durum: "iyi" },
  ],
  "dort-zaman": [
    { t: 0, baslik: "1. Emme", metin: "Emme supabı açık, piston aşağı iner; yakıt-hava karışımı içeri dolar." },
    { t: 0.25, baslik: "2. Sıkıştırma", metin: "İki supap da kapalı, piston yukarı çıkar; karışım sıkışır." },
    { t: 0.5, baslik: "3. Ateşleme (iş)", metin: "Buji ateşler, yanan gaz pistonu aşağı iter. Güç bu zamanda üretilir.", durum: "iyi" },
    { t: 0.75, baslik: "4. Egzoz", metin: "Egzoz supabı açık, piston yukarı çıkar; yanmış gaz atılır." },
  ],
  "vites-akisi": [
    { t: 0, baslik: "Motor", metin: "Hareketi üretir." },
    { t: 0.14, baslik: "Debriyaj (kavrama)", metin: "Motorla vites kutusunun bağlantısını keser ya da kurar." },
    { t: 0.28, baslik: "Vites kutusu (şanzıman)", metin: "Hızı ve çekiş gücünü yola göre ayarlar." },
    { t: 0.42, baslik: "Şaft", metin: "Hareketi arkadaki diferansiyele taşır." },
    { t: 0.58, baslik: "Diferansiyel", metin: "Hareketi tekerleklere böler; virajda dış tekerlek daha hızlı döner." },
    { t: 0.74, baslik: "Akslar ve tekerlekler", metin: "Hareket tekerleklere ulaşır, araç ilerler.", durum: "iyi" },
  ],
  "abs-sema": [
    { t: 0, baslik: "Önüne engel çıktı", metin: "İki araç da aynı yerde sert fren yapıyor.", durum: "dikkat" },
    { t: 0.32, baslik: "ABS yoksa tekerlek kilitlenir", metin: "Araç kayar, direksiyonu çevirsen de dönmez.", durum: "kotu" },
    { t: 0.6, baslik: "ABS varsa direksiyon çalışır", metin: "Pedala sonuna kadar bas ve engelin yanından geç.", durum: "iyi" },
  ],
  "sok-pozisyonu": [
    { t: 0, baslik: "Sırtüstü yatır", metin: "Baş, göğüs, omurga ya da bacak yaralanmasında bu pozisyon verilmez.", durum: "dikkat" },
    { t: 0.25, baslik: "Bacakları 30 cm kaldır", metin: "Altına çanta ya da katlanmış battaniye koy; kan beyne ve kalbe yönelir." },
    { t: 0.55, baslik: "Üzerini ört", metin: "Sıcak tut, yanında kal, yiyecek ve içecek verme.", durum: "iyi" },
  ],
  "koma-pozisyonu": [
    { t: 0, baslik: "Bilinç kapalı, solunum var", metin: "Sırtüstü kalırsa dili ya da kusmuğu soluk yolunu tıkayabilir.", durum: "dikkat" },
    { t: 0.3, baslik: "Yan çevir", metin: "Karşı kolunu ve dizini tutup kendine doğru çevir; omurgası düz kalsın." },
    { t: 0.6, baslik: "Koma pozisyonu", metin: "Eli yanağının altında, üstteki dizi bükük, başı hafif geride. 112 gelene kadar solunumunu izle.", durum: "iyi" },
  ],
};

// 30 bası + 2 nefes: her basının kendi satırı var (dakikada 110 bası)
export const TYD = { sureMs: 21400, basiBas: 0.02, basiSon: 0.785, nefes: [0.83, 0.91] as const };
for (let i = 0; i < 30; i++)
  KONU_FILM_ADIMLARI["tyd-30-2"].push({
    t: i === 0 ? 0 : TYD.basiBas + ((TYD.basiSon - TYD.basiBas) * i) / 30,
    baslik: `Göğüs basısı: ${i + 1} / 30`,
    metin: "Göğsün ortasına 5 cm çökecek kadar, dakikada 100-120 bas.",
  });
TYD.nefes.forEach((t, i) =>
  KONU_FILM_ADIMLARI["tyd-30-2"].push({ t: i === 0 ? TYD.basiSon : t - 0.01, baslik: `Kurtarıcı nefes: ${i + 1} / 2`, metin: "Baş geride, çene yukarıda; burnu kapat, göğüs yükselene kadar üfle.", durum: "iyi" })
);

// ---------------- Ortak parçalar ----------------

const W = 340;

export function hap(x: number, y: number, s: string, zemin: string, renk = "#FFFFFF", boyut = 12): string {
  const w = s.length * boyut * 0.57 + boyut * 1.3;
  return `<rect x="${n(x - w / 2)}" y="${n(y - boyut * 0.92)}" width="${n(w)}" height="${n(boyut * 1.84)}" rx="${n(boyut * 0.92)}" fill="${zemin}"/>` + yazi(x, y + boyut * 0.36, s, boyut, renk);
}
const hapKatmani = (s: string, zemin: string, boyut = 12): Parca => {
  const w = s.length * boyut * 0.57 + boyut * 1.3;
  return { svg: hap(0, 0, s, zemin, "#FFFFFF", boyut), kutu: [-w / 2 - 1, -boyut, w + 2, boyut * 2] };
};
const KIRMIZI = "#D8342B";
const YESIL = "#1E9E5A";
const KOYU = "#14181D";

/** Dalgalı kesit yok: düz yol şeridi (kuşbakışı), y0..y1 arası asfalt, iki yanda bordür ve çim */
function duzYol(h: number, y0: number, y1: number, orta: string): string {
  const kenar = (y: number, dy: number) =>
    `<rect x="0" y="${y}" width="${W}" height="${Math.abs(dy)}" fill="${RENK.kaldirim}"/>` + Array.from({ length: 24 }, (_, i) => `<rect x="${i * 15}" y="${y}" width="0.6" height="${Math.abs(dy)}" fill="${RENK.kaldirimDerz}"/>`).join("");
  return (
    cim(0, 0, W, h, 0.8, 5) + kenar(y0 - 11, 9) + kenar(y1 + 2, 9) +
    `<rect y="${y0 - 2.4}" width="${W}" height="3" fill="${RENK.bordur}"/><rect y="${y1 - 0.6}" width="${W}" height="3" fill="${RENK.bordur}"/>` +
    `<rect y="${y0}" width="${W}" height="${y1 - y0}" fill="${RENK.asfalt}"/><rect y="${y0}" width="${W}" height="2.4" fill="#0B0E12" opacity="0.25"/>` + asfaltDokusu(0, y0, W, y1 - y0, 0.9, 9) + orta
  );
}

const araba = (renk: string, boy = 58): Parca => tasit("otomobil", renk, boy, boy * 0.55);
const arabaIsigi = (isik: "fren" | "sinyalSol" | "sinyalSag", boy = 58): Parca => tasitIsigi("otomobil", isik, boy, boy * 0.55);

// ---------------- Filmler ----------------

function takipMesafesi(): Film {
  const YOL = 2380;
  const h = 178;
  const kay = (t: number) => -((t * YOL) % W);
  let serit = "";
  for (let x = 0; x < W * 2; x += 34) serit += cizgi(x, 88, x + 20, 88, RENK.cizgi, 2.4);
  const agaclar = [0, W].map((x) => agac(x + 46, 15, 13, 3) + cali(x + 120, 20, 7, 4) + agac(x + 214, 13, 14, 8) + cali(x + 300, 19, 6, 9) + agac(x + 90, 166, 13, 12) + cali(x + 172, 163, 7, 6) + agac(x + 268, 167, 14, 21)).join("");
  const ON = 282;
  const arka = iz([[0, 196], [0.18, 196], [0.46, 84], [0.9, 84], [1, 196]]);
  const bosluk = (t: number) => ON - 29 - (arka(t) + 29);
  const iyi = arada(0.42, 0.93, 0.03);
  const kotu = (t: number) => 1 - iyi(t);
  const cubuk = (renk: string, o: (t: number) => number): Katman[] => [
    { svg: `<rect x="0" y="-1.6" width="100" height="3.2" fill="${renk}"/>`, kutu: [0, -2, 100, 4], x: (t) => arka(t) + 31, y: 109, sx: (t) => (bosluk(t) - 4) / 100, o },
    { svg: `<path d="M0 -8V8" stroke="${renk}" stroke-width="3" stroke-linecap="round"/>`, kutu: [-3, -10, 6, 20], x: (t) => arka(t) + 32, y: 109, o },
    { svg: `<path d="M0 -8V8" stroke="${renk}" stroke-width="3" stroke-linecap="round"/>`, kutu: [-3, -10, 6, 20], x: ON - 32, y: 109, o },
  ];
  const orta = (t: number) => arka(t) + 29 + bosluk(t) / 2;
  return {
    w: W,
    h,
    zemin: duzYol(h, 44, 132, cizgi(0, 48, W, 48, RENK.cizgi, 1.4) + cizgi(0, 128, W, 128, RENK.cizgi, 1.4)),
    sureMs: 9000,
    katmanlar: [
      { svg: serit, kutu: [0, 80, W * 2, 16], x: kay },
      { svg: agaclar, kutu: [0, -10, W * 2, 210], x: kay },
      ...cubuk("#FF6A5C", kotu),
      ...cubuk("#4FD88A", iyi),
      { x: arka, y: 109, alt: [araba("#F2652B"), { ...arabaIsigi("fren"), o: arada(0.17, 0.34, 0.02) }] },
      { x: ON, y: 109, alt: [araba("#2F6FD6")] },
      { ...hapKatmani("Çok yakın!", KIRMIZI), x: orta, y: 72, o: kotu },
      { ...hapKatmani("En az 45 m", YESIL), x: orta, y: 72, o: iyi },
      { ...hapKatmani("90 km/s", KOYU, 11), x: 40, y: 66 },
    ],
  };
}

function ikiSaniye(): Film {
  const h = 178;
  const v = 620;
  const on = (t: number) => 170 + v * (t - 0.3) - 29;
  const arka = (t: number) => 170 + v * (t - 0.586) - 29;
  const say = (s: string, a: number, b: number, renk: string, boy: number): Katman => ({ ...hapKatmani(s, renk, boy), x: 170, y: 68, o: arada(a, b, 0.012), s: iz([[a, 0.6], [a + 0.04, 1]], YAYLAN) });
  return {
    w: W,
    h,
    zemin:
      duzYol(h, 44, 132, cizgi(0, 48, W, 48, RENK.cizgi, 1.4) + cizgi(0, 128, W, 128, RENK.cizgi, 1.4) + cizgi(0, 88, W, 88, RENK.cizgi, 2.4, "20 14") + cizgi(170, 91, 170, 126, "#7DD0F0", 2.6, "4 4")) +
      agac(40, 14, 13, 3) + cali(96, 19, 7, 4) + agac(262, 14, 14, 8) + agac(74, 166, 13, 12) + cali(250, 164, 7, 6) + agac(306, 166, 13, 21) +
      `<g transform="translate(170 154)"><ellipse cx="2" cy="4" rx="13" ry="13" fill="#000000" opacity="0.25"/><path d="M0 -11L11 0L0 11L-11 0Z" fill="#7DD0F0" stroke="#FFFFFF" stroke-width="2" stroke-linejoin="round"/><circle r="3.4" fill="${KOYU}"/></g>`,
    sureMs: 7000,
    bekleMs: 900,
    perde: true,
    katmanlar: [
      { x: arka, y: 109, alt: [araba("#F2652B")] },
      { x: on, y: 109, alt: [araba("#2F6FD6")] },
      say("88", 0.3, 0.443, KOYU, 24),
      say("89", 0.443, 0.586, KOYU, 24),
      say("2 saniye", 0.586, 1.1, YESIL, 16),
    ],
  };
}

const SAHNELER: Record<string, Sahne> = {
  "yaya-gecit-diyagram": {
    zemin: "yaya-gecidi",
    sureMs: 8600,
    araclar: [{ renk: "turuncu", kareler: [[0, -8, 34.5], [0.32, 34, 34.5], [0.82, 34, 34.5], [1, 74, 34.5]] }],
    yayalar: [
      { kareler: [[0, 48, 17.5], [0.3, 48, 17.5], [0.72, 48, 43], [1, 48, 50]] },
      { cocuk: true, kareler: [[0, 52, 16.5], [0.33, 52, 16.5], [0.76, 52, 43], [1, 52, 50]] },
    ],
    levhalar: [{ tip: "yaya", x: 36, y: 49 }],
    lejant: ["Yaya geçidinde ilk geçiş hakkı"],
  },
  "sollama-kural": {
    zemin: "duz-yol",
    sureMs: 9000,
    araclar: [
      { renk: "beyaz", tip: "kamyon", kareler: [[0, 38, 34.5], [1, 66, 34.5]] },
      { renk: "turuncu", kareler: [[0, -8, 34.5], [0.2, 6, 34.5], [0.42, 36, 25.5], [0.62, 64, 25.5], [0.88, 94, 34.5], [1, 108, 34.5]], sinyal: { taraf: "sol", zaman: [0.14, 0.42] } },
    ],
    lejant: ["Sollama aşamaları"],
  },
  "far-turleri": {
    zemin: "gece-yol",
    sureMs: 9000,
    araclar: [
      { renk: "turuncu", kareler: [[0, 4, 34.5], [1, 66, 34.5]], far: [[0, "uzun"], [0.3, "kisa"], [0.76, "uzun"]] },
      { renk: "beyaz", kareler: [[0, 150, 25.5], [1, -40, 25.5]], far: "kisa" },
    ],
    lejant: ["Far kullanımı"],
  },
  "gecis-onceligi": {
    zemin: "kavsak",
    sureMs: 12000,
    araclar: [
      { renk: "turuncu", kareler: [[0, 32.5, 34.5], [1, 32.5, 34.5]], fren: [0, 1] },
      { renk: "mavi", kareler: [[0, 54.5, 47], [0.001, 54.5, 46.6], [1, 54.5, 46.6]], fren: [0, 1] },
    ],
    altEkler: [{ tip: "cizgi", x1: 39.6, y1: 30.6, x2: 39.6, y2: 38.8, renk: RENK.cizgi, kalinlik: 1.1 }],
    levhalar: [{ tip: "yol-ver", x: 66, y: 46 }],
    trafikIsiklari: [{ x: 35, y: 48.5, durumlar: [[0, "kirmizi"]] }],
    polis: { x: 50, y: 29, durus: "iki-kol" },
    lejant: ["Kavşakta öncelik sırası"],
  },
};

function sahneliFilm(id: string): Film {
  const film = sahneFilmi(SAHNELER[id]);
  if (id === "gecis-onceligi") {
    const nokta: Array<[number, number, number]> = [[50, 28.6, 9], [35, 48.5, 7.4], [66, 46, 6.4], [39.6, 34.6, 6]];
    nokta.forEach(([x, y, r], i) => {
      const o = arada(i / 4 + 0.004, (i + 1) / 4 - 0.004, 0.012);
      film.katmanlar.push(
        { svg: `<circle r="${r}" fill="#7DD0F0" fill-opacity="0.14" stroke="#7DD0F0" stroke-width="0.9"/>`, kutu: [-r - 1, -r - 1, r * 2 + 2, r * 2 + 2], x, y, o, s: (t) => 1 + 0.06 * Math.sin(t * 75) },
        { ...hapKatmani(String(i + 1), KOYU, 5), x: x + r * 0.74, y: y - r * 0.74, o }
      );
    });
  }
  if (id === "far-turleri") {
    const x = (t: number) => 4 + 62 * t + 16;
    film.katmanlar.push(
      { ...hapKatmani("Uzun far · 100 m", "#2B4C86", 3.6), x: (t) => Math.max(20, x(t)), y: 46, o: (t) => (t < 0.3 || t > 0.76 ? 1 : 0) },
      { ...hapKatmani("Kısa far · 25 m", "#8A6414", 3.6), x, y: 46, o: (t) => (t >= 0.3 && t <= 0.76 ? 1 : 0) }
    );
  }
  return film;
}

/** Önden trafik polisi; (0, 0) ayak tabanı, boy `boy` birim. Kollar ayrı katmandır */
function polisKatmani(x: number, y: number, boy: number, sol: (t: number) => number, sag: (t: number) => number): Katman {
  const k = boy / 100;
  const P = (ic: string, kx: number, ky: number, kw: number, kh: number): Parca => ({ svg: `<g transform="scale(${n(k * 100) } ${n(k * 100)}) scale(0.01)">${ic}</g>`, kutu: [kx * k, ky * k, kw * k, kh * k] });
  const kol = (yon: 1 | -1, a: (t: number) => number): Katman => ({
    ...P(
      `<path d="M0 0L${30 * yon} 0" stroke="#223A63" stroke-width="9" stroke-linecap="round"/><path d="M${17 * yon} 0H${31 * yon}" stroke="#E6F05A" stroke-width="9.4"/><path d="M${22 * yon} -4.7V4.7" stroke="#F6F8F9" stroke-width="3"/>` +
        `<path d="M${31 * yon} -3.6H${38 * yon}Q${43 * yon} -3 ${43 * yon} 0.4Q${43 * yon} 4 ${38 * yon} 4H${31 * yon}Z" fill="#FFFFFF" stroke="#C9D0D6" stroke-width="0.7"/>`,
      -46, -8, 92, 16
    ),
    x: 11 * k * yon,
    y: -71 * k,
    a,
  });
  const govde = P(
    `<ellipse cx="0" cy="0" rx="20" ry="4" fill="#000000" opacity="0.35"/>` +
      `<path d="M-11 -46L-9.4 -3H-1.4L0 -34L1.4 -3H9.4L11 -46Z" fill="#1C2E50"/><path d="M-11.4 -4H-1.2V0.4H-13.4Q-13.4 -3 -11.4 -4ZM11.4 -4H1.2V0.4H13.4Q13.4 -3 11.4 -4Z" fill="#14181D"/>` +
      `<path d="M-14 -71Q-13 -77 0 -78Q13 -77 14 -71L12 -44H-12Z" fill="#223A63"/><path d="M-13.6 -74Q-9 -77 -4.6 -77.6L-3.4 -44H-12L-13.8 -69ZM13.6 -74Q9 -77 4.6 -77.6L3.4 -44H12L13.8 -69Z" fill="#E6F05A"/>` +
      `<path d="M-13 -60H-3.9L-3.7 -56H-12.8ZM13 -60H3.9L3.7 -56H12.8Z" fill="#F6F8F9"/><path d="M-12.2 -47H12.2V-43.4H-12.2Z" fill="#14181D"/><rect x="-2" y="-47.4" width="4" height="4.2" rx="0.8" fill="#C9D0D6"/>` +
      `<path d="M-4 -82V-76Q0 -72 4 -76V-82Z" fill="#C99A75"/><g transform="translate(0 -89) scale(0.46)">${basOn({ ten: "#EDB98F", sac: "#33261F", sacTuru: "kep", kepRengi: "#F4F6F8", agiz: "ciddi" })}<circle cx="0" cy="-20" r="3.2" fill="#F2C14E"/></g>`,
    -22, -106, 44, 112
  );
  return { x, y, alt: [kol(-1, sol), kol(1, sag), govde] };
}

function polisIsaretleri(): Film {
  const sahne: Sahne = {
    zemin: "kavsak",
    sureMs: 13000,
    lejant: ["Trafik polisi işaretleri"],
    araclar: [
      { renk: "yesil", kareler: [[0, 86, 25.5], [0.04, 80, 25.5], [0.3, -16, 25.5], [1, -16, 25.5]] },
      { renk: "sari", kareler: [[0, 130, 25.5], [0.3, 130, 25.5], [0.5, 68, 25.5], [0.74, 68, 25.5], [1, 46, 25.5]] },
      { renk: "kirmizi", kareler: [[0, 45.5, 5], [0.01, 45.5, 5.6], [1, 45.5, 5.6]], fren: [0, 1] },
      { renk: "mavi", kareler: [[0, 54.5, 50], [0.01, 54.5, 49], [1, 54.5, 49]], fren: [0, 1] },
      { renk: "turuncu", kareler: [[0, 14, 35], [0.04, 20, 35], [0.3, 116, 35], [1, 116, 35]] },
      { renk: "beyaz", kareler: [[0, -30, 35], [0.3, -30, 35], [0.5, 31, 35], [0.74, 31, 35], [1, 52, 35]] },
    ],
  };
  const film = sahneFilmi(sahne);
  const sag = iz([[0, 0], [0.34, 0], [0.39, 66], [0.68, 66], [0.72, 66], [1, 66]]);
  const sol = (t: number) => {
    if (t < 0.7) return iz([[0, 0], [0.34, 0], [0.39, 84], [0.66, 84], [0.7, 0]])(t);
    return 22 * Math.sin((t - 0.7) * Math.PI * 2 * 11);
  };
  // Ekranda soldaki kol görevlinin sağ koludur; +84 derece kolu yukarı kaldırır
  const polis = polisKatmani(50, 31.4, 19, (t) => sol(t), (t) => sag(t));
  film.katmanlar.splice(4, 0, polis);
  return { ...film, bekleMs: 700 };
}

function isikSirasi(): Film {
  const h = 196;
  const sureMs = 19000;
  const LX = 262;
  const LAMBA: Array<[string, string, number]> = [["#FF3B30", "#4A1512", -26], ["#FFC42E", "#4A3A10", 0], ["#33D06A", "#0F3A20", 26]];
  const yanipK = yanipSonme(sureMs, 0.47, 0.745, 1000);
  const yanipS = yanipSonme(sureMs, 0.75, 1, 1000);
  const acik = [
    (t: number) => Math.max(arada(0, 0.238, 0.004)(t), yanipK(t)),
    (t: number) => Math.max(arada(0.17, 0.238, 0.004)(t), arada(0.38, 0.468, 0.004)(t), yanipS(t)),
    arada(0.24, 0.378, 0.004),
  ];
  const oto = (renk: string, tur: "otomobil" | "suv", kareler: Array<[number, number]>): Katman => {
    const x = surusHazirla(kareler.map(([t, v]) => [t, v, 0]), 20).x;
    return yanTasitKatmani(tur, renk, x, 176, x, 0.92);
  };
  return {
    w: W,
    h,
    zemin:
      gokyuzu(W, 112, "gunduz") + gunes(48, 30, 11, "gunduz") + bulutYan(118, 34, 0.9) + sehir(W, 114, "gunduz", 9) + yolYan(W, 112, 142, 54, "gunduz") + agacYan(36, 136, 1) + agacYan(196, 136, 0.9) +
      `<path d="M208 142L200 196H207L214 142Z" fill="${RENK.cizgi}"/>` +
      `<ellipse cx="${LX}" cy="137" rx="10" ry="2.4" fill="#000000" opacity="0.3"/><rect x="${LX - 3}" y="96" width="6" height="41" fill="#6F7983"/><rect x="${LX + 0.6}" y="96" width="2.4" height="41" fill="#545D66"/>` +
      `<g transform="translate(${LX} 56)"><rect x="-19" y="-43" width="38" height="86" rx="10" fill="#1B2026" stroke="#59626C" stroke-width="1.6"/>` +
      LAMBA.map(([, k, y]) => `<circle cy="${y}" r="11" fill="${k}"/><path d="M-13 ${y - 2}A13 13 0 0 1 13 ${y - 2}" fill="none" stroke="#0A0C0F" stroke-width="3.4"/>`).join("") + `</g>`,
    sureMs,
    bekleMs: 400,
    perde: true,
    katmanlar: [
      ...LAMBA.map(([r, , y], i): Katman => ({
        svg: `<defs>${yuvarlakGecis("p", [[0, r, 0.8], [0.36, r, 0.35], [1, r, 0]])}</defs><circle r="30" fill="url(#p)"/><circle r="11" fill="${r}"/><ellipse cx="-3" cy="-4" rx="4" ry="2.8" fill="#FFFFFF" opacity="0.6"/>`,
        kutu: [-31, -31, 62, 62],
        x: LX,
        y: 56 + y,
        o: acik[i],
      })),
      oto("#F2652B", "otomobil", [[0, 144], [0.255, 144], [0.4, 440], [1, 440]]),
      oto("#2F6FD6", "suv", [[0, -90], [0.36, -90], [0.5, 142], [0.62, 142], [0.75, 440], [1, 440]]),
      oto("#27A567", "otomobil", [[0, -90], [0.76, -90], [0.86, 96], [0.93, 190], [1, 440]]),
    ],
  };
}

function parkEgim(): Film {
  const h = 200;
  const panel = (x0: number, yukari: boolean): string => {
    const renk = yukari ? "#2F6FD6" : KIRMIZI;
    const don = yukari ? "" : ` transform="rotate(180 ${x0 + 84} ${h / 2})"`;
    const ok = [44, 100, 156].map((y) => `<path d="M${x0 + 22} ${y + 6}l9 -9l9 9M${x0 + 22} ${y + 14}l9 -9l9 9" fill="none" stroke="#FFFFFF" stroke-opacity="0.4" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>`).join("");
    return (
      `<g${don}>` +
      `<rect x="${x0}" width="168" height="${h}" fill="${RENK.asfalt}"/><rect x="${x0}" width="168" height="${h}" fill="url(#${yukari ? "eu" : "ea"})"/>` + asfaltDokusu(x0, 0, 126, h, 0.9, yukari ? 4 : 8) +
      cizgi(x0 + 62, 0, x0 + 62, h, RENK.cizgi, 2, "16 12") + ok +
      `<rect x="${x0 + 126}" width="42" height="${h}" fill="${RENK.kaldirim}"/>` + Array.from({ length: 14 }, (_, i) => `<rect x="${x0 + 126}" y="${i * 15}" width="42" height="0.7" fill="${RENK.kaldirimDerz}"/>`).join("") + `<rect x="${x0 + 146}" width="0.7" height="${h}" fill="${RENK.kaldirimDerz}"/>` +
      `<rect x="${x0 + 121}" width="6" height="${h}" fill="${RENK.bordur}"/><rect x="${x0 + 118.6}" width="2.6" height="${h}" fill="#0B0E12" opacity="0.3"/></g>` +
      hap(x0 + 84, 17, yukari ? "Yokuş yukarı" : "Yokuş aşağı", renk, "#FFFFFF", 12.5) + hap(x0 + 84, h - 16, yukari ? "1. vites" : "Geri vites", KOYU, "#FFFFFF", 12.5)
    );
  };
  const oto = (x: number, yukari: boolean): Katman => {
    const cevir = iz([[0.04, 0], [0.24, yukari ? -32 : 32]]);
    const kay = iz([[0.5, 0], [0.64, 1]], (u) => 1 - (1 - u) ** 2);
    const [boy, en] = [84, 46];
    const teker = (yon: number): Katman => ({
      svg: `<rect x="-9" y="-4" width="18" height="8" rx="2.6" fill="#0E1013"/><path d="M-5 -4V4M0 -4V4M5 -4V4" stroke="#343A41" stroke-width="1"/>`,
      kutu: [-10, -5, 20, 10],
      x: (13 / 50) * boy,
      y: 21.6 * yon,
      a: cevir,
    });
    return { x: (t) => x + (yukari ? 2.4 : -2.4) * kay(t), y: (t) => 98 + 9 * kay(t), a: (t) => (yukari ? -90 : 90) + 3.2 * kay(t), alt: [teker(-1), teker(1), tasit("otomobil", yukari ? "#F2652B" : "#2FA36B", boy, en, true)] };
  };
  const dayan = (x: number, y: number): Katman => ({
    svg: `<circle r="13" fill="none" stroke="#4FD88A" stroke-width="3.2"/>`,
    kutu: [-16, -16, 32, 32],
    x,
    y,
    o: arada(0.63, 0.95, 0.02),
    s: (t) => 1 + 0.14 * Math.abs(Math.sin(t * 26)),
  });
  return {
    w: W,
    h,
    zemin: `<defs>${gecisli("eu", "d", [[0, "#000000", 0.32], [1, "#FFFFFF", 0.14]])}${gecisli("ea", "d", [[0, "#000000", 0.32], [1, "#FFFFFF", 0.14]])}</defs><rect width="${W}" height="${h}" fill="${KOYU}"/>` + panel(0, true) + panel(172, false),
    sureMs: 9000,
    bekleMs: 700,
    perde: true,
    katmanlar: [oto(92, true), oto(248, false), dayan(118, 86), dayan(222, 128)],
  };
}

function dortZaman(karanlik: boolean): Film {
  const h = 236;
  const [CX, CY, R, L] = [128, 194, 27, 76];
  const teta = (t: number) => t * Math.PI * 4;
  const pim = (t: number) => CY - (R * Math.cos(teta(t)) + Math.sqrt(L * L - (R * Math.sin(teta(t))) ** 2));
  const KAFA = 66;
  const pistonUst = (t: number) => pim(t) - 19;
  const sup = (bas: number) => (t: number) => {
    const u = (t - bas) / 0.25;
    return u <= 0 || u >= 1 ? 0 : 9.5 * Math.sin(Math.PI * u) ** 0.7;
  };
  const M = karanlik ? { bg: "#1B2129", blok: "#56616D", blok2: "#3F4852", yazi: "#E8ECEF", soluk: "#9AA6B1", cizgi: "#6B7783" } : { bg: "#EAF0F4", blok: "#9BA8B4", blok2: "#7C8996", yazi: "#1B2A33", soluk: "#5A6873", cizgi: "#8896A2" };
  const gaz = (r1: string, r2: string, o: (t: number) => number): Katman => ({
    svg: `<defs>${gecisli("z", "d", [[0, r1, 0.95], [1, r2, 0.6]])}</defs><rect x="-37" y="0" width="74" height="100" fill="url(#z)"/>`,
    kutu: [-37, 0, 74, 100],
    x: CX,
    y: KAFA,
    sy: (t) => Math.max(0.02, (pistonUst(t) - KAFA + 1) / 100),
    o,
  });
  const supap = (x: number, bas: number): Katman => ({
    svg: `<rect x="-1.8" y="-40" width="3.6" height="38" fill="#D5DBE0"/><path d="M-13 1Q-3 -1.6 -1.8 -8H1.8Q3 -1.6 13 1V3.4H-13Z" fill="#E6EAED" stroke="#5B646E" stroke-width="0.8"/><rect x="-6" y="-43" width="12" height="4" rx="1.4" fill="#AEB6BE"/><path d="M-5 -38L5 -35L-5 -32L5 -29L-5 -26L5 -23" stroke="#8D969F" stroke-width="1.5" fill="none"/>`,
    kutu: [-14, -45, 28, 50],
    x,
    y: (t) => KAFA + sup(bas)(t) - 1,
  });
  const akis = (x0: number, y0: number, x1: number, y1: number, bas: number, renk: string, sira: number): Katman => {
    const u = (t: number) => ((t - bas) / 0.25) * 2.4 - sira * 0.36;
    // Önce kanal boyunca yatay, sonra silindire doğru dikey (egzozda tersi)
    const [ux, uy] = bas === 0 ? [0.68, 0.62] : [0.34, 0.38];
    const px = (v: number) => (bas === 0 ? sinirla(v / ux, 0, 1) : sinirla((v - ux) / (1 - ux), 0, 1));
    const py = (v: number) => (bas === 0 ? sinirla((v - uy) / (1 - uy), 0, 1) : sinirla(v / uy, 0, 1));
    return { svg: `<circle r="3.2" fill="${renk}"/>`, kutu: [-4, -4, 8, 8], x: (t) => x0 + (x1 - x0) * px(u(t)), y: (t) => y0 + (y1 - y0) * py(u(t)), o: (t) => (t > bas && t < bas + 0.25 ? Math.sin(Math.PI * sinirla(u(t), 0, 1)) : 0) };
  };
  // Etiket çizgisi parçayla birlikte uzar, kısalır; piston etiketi pistonla birlikte iner, çıkar
  const etiket = (s: string, y: Katman["y"], x: (t: number) => number): Katman[] => [
    { svg: `<rect x="0" y="-0.7" width="100" height="1.4" fill="${M.yazi}"/>`, kutu: [0, -1, 100, 2], x, y, sx: (t) => (212 - x(t)) / 100 },
    { svg: `<circle r="2.8" fill="${M.yazi}" stroke="${M.bg}" stroke-width="1"/>`, kutu: [-4, -4, 8, 8], x, y },
    { svg: yazi(217, 4.4, s, 12.5, M.yazi, "start"), kutu: [214, -12, 126, 24], x: 0, y },
  ];
  const pimX = (t: number) => CX + R * Math.sin(teta(t));
  const BY = 174;
  const biyelX = (t: number) => {
    const p = pim(t);
    const q = CY - R * Math.cos(teta(t));
    return CX + (pimX(t) - CX) * sinirla((BY - p) / (q - p), 0, 1);
  };
  const [c, s1] = [CX - 38, CX + 38];
  return {
    w: W,
    h,
    zemin:
      `<rect width="${W}" height="${h}" fill="${M.bg}"/><defs>${gecisli("bl", "y", [[0, M.blok2], [0.5, M.blok], [1, M.blok2]])}${yuvarlakGecis("kr", [[0, ton(M.bg, karanlik ? 0.08 : -0.06)], [1, M.bg]])}</defs>` +
      // Karter
      `<path d="M${CX - 62} 152H${CX + 62}L${CX + 58} 226Q${CX + 56} 232 ${CX + 48} 232H${CX - 48}Q${CX - 56} 232 ${CX - 58} 226Z" fill="url(#bl)"/><circle cx="${CX}" cy="${CY}" r="45" fill="${ton(M.bg, karanlik ? -0.25 : -0.1)}"/><rect x="${CX - 37}" y="140" width="74" height="30" fill="${ton(M.bg, karanlik ? -0.25 : -0.1)}"/>` +
      // Silindir duvarları ve su kanalları
      `<rect x="${c - 22}" y="60" width="22" height="100" fill="url(#bl)"/><rect x="${s1}" y="60" width="22" height="100" fill="url(#bl)"/>` + [c - 15, s1 + 7].map((x) => [70, 92, 114, 136].map((y) => `<rect x="${x}" y="${y}" width="8" height="16" rx="3" fill="#5AA9D6"/>`).join("")).join("") +
      `<rect x="${c}" y="${KAFA}" width="76" height="96" fill="${ton(M.bg, karanlik ? -0.3 : 0.4)}"/><rect x="${c}" y="60" width="1.6" height="104" fill="#E6EAED"/><rect x="${s1 - 1.6}" y="60" width="1.6" height="104" fill="#E6EAED"/>` +
      // Silindir kafası ve kanallar
      `<path d="M${c - 22} 62V30Q${c - 22} 24 ${c - 16} 24H${s1 + 16}Q${s1 + 22} 24 ${s1 + 22} 30V62H${s1}V${KAFA}H${c}V62Z" fill="url(#bl)"/>` +
      `<path d="M${c - 22} 34Q${CX - 32} 32 ${CX - 32} ${KAFA}H${CX - 8}Q${CX - 8} 50 ${c - 22} 50Z" fill="#7FB9DC"/><path d="M${s1 + 22} 34Q${CX + 32} 32 ${CX + 32} ${KAFA}H${CX + 8}Q${CX + 8} 50 ${s1 + 22} 50Z" fill="#8B8F94"/>` +
      `<path d="M16 34H${c - 22}V50H16Z" fill="#7FB9DC" opacity="0.75"/><path d="M${s1 + 22} 34H${s1 + 34}V50H${s1 + 22}Z" fill="#8B8F94" opacity="0.8"/>` +
      yazi(40, 27, "Karışım", 11.5, M.soluk),
    sureMs: 9600,
    katmanlar: [
      gaz("#7FC0EA", "#B5DDF2", arada(0, 0.255, 0.02)),
      gaz("#7C7BE0", "#8FB4EE", arada(0.245, 0.505, 0.02)),
      gaz("#FFD04A", "#F2652B", arada(0.5, 0.755, 0.015)),
      gaz("#8B8F94", "#B4B8BC", arada(0.75, 1.1, 0.02)),
      { svg: `<defs>${yuvarlakGecis("a", [[0, "#FFFFFF"], [0.3, "#FFE38A", 0.95], [0.7, "#F2652B", 0.6], [1, "#F2652B", 0]])}</defs><circle r="32" fill="url(#a)"/>`, kutu: [-32, 0, 64, 32], x: CX, y: KAFA, o: arada(0.492, 0.6, 0.03), s: iz([[0.49, 0.2], [0.56, 1.1]]) },
      supap(CX - 20, 0),
      supap(CX + 20, 0.75),
      { svg: `<rect x="-3" y="-46" width="6" height="20" rx="1.5" fill="#F4F6F8"/><rect x="-5" y="-27" width="10" height="7" fill="#8D969F"/><rect x="-3.4" y="-20" width="6.8" height="16" fill="#C9D0D6"/><path d="M0 -4V1M4 -6V4H0.6" stroke="#5B646E" stroke-width="1.6" fill="none"/>`, kutu: [-6, -47, 12, 54], x: CX, y: KAFA - 1 },
      ...[0, 1, 2].map((i) => akis(20, 42, CX - 20, KAFA + 16, 0, "#DDF0FB", i)),
      ...[0, 1, 2].map((i) => akis(CX + 20, KAFA + 16, s1 + 31, 42, 0.75, "#D3D6D9", i)),
      // Krank
      { svg: `<path d="M-9 0L-7 -${R + 6}Q0 -${R + 14} 7 -${R + 6}L9 0Q30 6 26 24Q0 42 -26 24Q-30 6 -9 0Z" fill="#7C8894" stroke="#48515B" stroke-width="1.2"/><circle r="9" fill="#AEB6BE" stroke="#48515B" stroke-width="1.2"/><circle r="3" fill="#48515B"/>`, kutu: [-34, -44, 68, 84], x: CX, y: CY, a: (t) => (teta(t) * 180) / Math.PI },
      // Biyel
      { svg: `<path d="M-5 0L-7 ${L}H7L5 0Z" fill="#C2C9D0" stroke="#5B646E" stroke-width="1"/><path d="M-1.6 12L-2.4 ${L - 14}H2.4L1.6 12Z" fill="#8D969F"/><circle cy="${L}" r="10" fill="#C2C9D0" stroke="#5B646E" stroke-width="1.2"/><circle cy="${L}" r="5" fill="#5B646E"/><circle r="7" fill="#C2C9D0"/>`, kutu: [-12, -9, 24, L + 21], x: CX, y: pim, a: (t) => (-Math.asin((R * Math.sin(teta(t))) / L) * 180) / Math.PI },
      // Piston
      { svg: `<defs>${gecisli("p", "y", [[0, "#8D969F"], [0.3, "#EEF1F3"], [0.7, "#C2C9D0"], [1, "#7C858E"]])}</defs><path d="M-36 -19H36V14Q36 17 33 17H18Q14 6 0 6Q-14 6 -18 17H-33Q-36 17 -36 14Z" fill="url(#p)" stroke="#5B646E" stroke-width="0.8"/><path d="M-36 -13H36M-36 -8H36M-36 -3H36" stroke="#48515B" stroke-width="1.8"/><circle cy="0" r="4.4" fill="#5B646E"/><circle cy="0" r="2" fill="#AEB6BE"/>`, kutu: [-37, -20, 74, 38], x: CX, y: pim },
      ...etiket("Buji", 24, () => CX + 3), ...etiket("Egzoz supabı", 50, () => CX + 21), ...etiket("Piston", (t) => pim(t) + 9, () => CX + 27), ...etiket("Biyel kolu", 174, (t) => biyelX(t)), ...etiket("Krank mili", CY + 5, () => CX + 5),
    ],
  };
}

function vitesAkisi(karanlik: boolean): Film {
  const h = 206;
  const Y = 98;
  const M = karanlik ? { bg: "#1B2129", kasa: "#262E38", kenar: "#414C58", yazi: "#E8ECEF" } : { bg: "#EAF0F4", kasa: "#F8FBFC", kenar: "#B9C5CE", yazi: "#1B2A33" };
  const donus = (x: number, y: number, w: number, hh: number, yatay: boolean, bas: number): Katman[] =>
    [0, 1, 2].map((f): Katman => {
      let s = "";
      if (yatay) for (let i = -1; i < w / 14 + 1; i++) s += `M${n(i * 14 + f * 4.67)} ${hh}l8 ${-hh}`;
      else for (let i = 0; i < hh / 7; i++) s += `M0 ${n(i * 7 + f * 2.33)}H${w}`;
      return { svg: `<path d="${s}" stroke="#0E1115" stroke-opacity="0.42" stroke-width="${yatay ? 3 : 1.7}"/>`, kutu: [0, 0, w, hh], x, y, o: (t) => (Math.floor((t > bas ? t - bas : 0) * 150) % 3 === f ? 1 : 0) };
    });
  const metal = (id: string, yon: "d" | "y") => gecisli(id, yon, [[0, "#6B7681"], [0.35, "#DDE2E6"], [0.6, "#B4BCC4"], [1, "#59636D"]]);
  const teker = (x: number, y: number) => `<rect x="${x - 21}" y="${y - 10}" width="42" height="20" rx="5" fill="#1A1D21"/><rect x="${x - 21}" y="${y - 10}" width="42" height="5" rx="2.5" fill="#FFFFFF" opacity="0.08"/>`;
  const parcalar =
    `<defs>${metal("mt", "d")}${metal("my", "y")}${gecisli("mo", "d", [[0, "#F2894F"], [1, "#C7501B"]])}${gecisli("sz", "d", [[0, "#7FA8C9"], [1, "#426B8C"]])}</defs>` +
    // Ön aks (tahriksiz)
    `<rect x="66" y="34" width="5" height="128" fill="#8D969F" opacity="0.55"/>` + teker(68, 30) + teker(68, 166) + teker(276, 30) + teker(276, 166) +
    `<rect x="34" y="${Y - 30}" width="62" height="60" rx="7" fill="url(#mo)" stroke="#7E2F0C" stroke-width="1.2"/>` + [44, 57, 70, 83].map((x) => `<circle cx="${x + 1}" cy="${Y}" r="5" fill="#7E2F0C"/><circle cx="${x + 1}" cy="${Y}" r="3" fill="#DDE2E6"/>`).join("") + `<path d="M40 ${Y - 20}H90M40 ${Y + 20}H90" stroke="#FFFFFF" stroke-opacity="0.35" stroke-width="3" stroke-linecap="round"/>` +
    `<rect x="96" y="${Y - 5}" width="54" height="10" fill="url(#mt)"/><rect x="103" y="${Y - 26}" width="7" height="52" rx="2" fill="url(#mt)"/><rect x="111" y="${Y - 23}" width="4" height="46" rx="1" fill="#C79A5B"/><rect x="116" y="${Y - 26}" width="7" height="52" rx="2" fill="url(#mt)"/>` +
    `<path d="M136 ${Y - 24}H166L178 ${Y - 14}V${Y + 14}L166 ${Y + 24}H136Q132 ${Y + 24} 132 ${Y + 20}V${Y - 20}Q132 ${Y - 24} 136 ${Y - 24}Z" fill="url(#sz)" stroke="#2C4A62" stroke-width="1.2"/>` + [142, 151, 160].map((x, i) => `<rect x="${x}" y="${Y - 16 + i * 2}" width="6" height="${32 - i * 4}" rx="1.6" fill="#DDE2E6"/><path d="M${x} ${Y - 9}h6M${x} ${Y - 3}h6M${x} ${Y + 3}h6M${x} ${Y + 9}h6" stroke="#59636D" stroke-width="1.2"/>`).join("") +
    `<rect x="178" y="${Y - 6}" width="78" height="12" fill="url(#mt)"/><rect x="180" y="${Y - 9}" width="8" height="18" rx="2" fill="#59636D"/><rect x="246" y="${Y - 9}" width="8" height="18" rx="2" fill="#59636D"/>` +
    `<rect x="271" y="40" width="10" height="116" fill="url(#my)"/><circle cx="276" cy="${Y}" r="21" fill="url(#sz)" stroke="#2C4A62" stroke-width="1.2"/><circle cx="276" cy="${Y}" r="12" fill="#DDE2E6"/><path d="M276 ${Y - 12}V${Y + 12}M264 ${Y}H288M267.6 ${Y - 8.4}L284.4 ${Y + 8.4}M284.4 ${Y - 8.4}L267.6 ${Y + 8.4}" stroke="#59636D" stroke-width="2"/><circle cx="276" cy="${Y}" r="4.4" fill="#59636D"/>`;
  const vurgu = (x: number, y: number, w: number, hh: number, a: number, b: number): Katman => ({ svg: `<rect x="${-w / 2}" y="${-hh / 2}" width="${w}" height="${hh}" rx="10" fill="#7DD0F0" fill-opacity="0.18" stroke="#3FB3E3" stroke-width="2.6"/>`, kutu: [-w / 2 - 2, -hh / 2 - 2, w + 4, hh + 4], x, y, o: arada(a === 0 ? -1 : a, b, 0.012) });
  const isik = (faz: number, kol: 1 | -1): Katman => {
    const u = (t: number) => ((t * 4 + faz) % 1) * 1;
    // Motor → şaft → diferansiyel → tekerlek
    const yol = (v: number): [number, number] => (v < 0.76 ? [92 + (276 - 92) * (v / 0.76), Y] : [276, Y + kol * 58 * ((v - 0.76) / 0.24)]);
    return { svg: `<defs>${yuvarlakGecis("i", [[0, "#FFF6CF"], [0.35, "#FFC42E", 0.9], [1, "#FFC42E", 0]])}</defs><circle r="8" fill="url(#i)"/>`, kutu: [-8, -8, 16, 16], x: (t) => yol(u(t))[0], y: (t) => yol(u(t))[1], o: (t) => Math.min(1, Math.sin(Math.PI * u(t)) * 3) };
  };
  return {
    w: W,
    h,
    zemin:
      `<rect width="${W}" height="${h}" fill="${M.bg}"/><path d="M52 22H288Q322 24 324 60V136Q322 172 288 174H52Q16 170 12 ${Y}Q16 26 52 22Z" fill="${M.kasa}" stroke="${M.kenar}" stroke-width="2"/><path d="M112 34Q104 ${Y} 112 162M238 34Q246 ${Y} 238 162" stroke="${M.kenar}" stroke-width="1.6" fill="none"/>` + parcalar +
      [["Motor", 65, 146], ["Debriyaj", 114, 60], ["Vites kutusu", 156, 142], ["Şaft", 217, 72], ["Diferansiyel", 268, 195]].map(([s, x, y]) => yazi(x as number, y as number, s as string, 12, M.yazi)).join(""),
    sureMs: 12000,
    katmanlar: [
      ...donus(190, Y - 6, 56, 12, true, 0),
      ...donus(255, 20, 42, 20, false, 0).map((k) => k),
      ...donus(255, 156, 42, 20, false, 0),
      vurgu(65, Y, 72, 72, 0, 0.14),
      vurgu(113, Y, 32, 66, 0.14, 0.28),
      vurgu(155, Y, 56, 62, 0.28, 0.42),
      vurgu(217, Y, 86, 30, 0.42, 0.58),
      vurgu(276, Y, 54, 54, 0.58, 0.74),
      vurgu(276, Y, 54, 158, 0.74, 2),
      isik(0, 1), isik(0, -1), isik(0.5, 1), isik(0.5, -1),
    ],
  };
}

function absSema(): Film {
  const h = 222;
  const yol = (y0: number) => `<rect y="${y0}" width="${W}" height="92" fill="${RENK.asfalt}"/>` + asfaltDokusu(0, y0, W, 92, 0.9, y0 + 3) + cizgi(0, y0 + 4, W, y0 + 4, RENK.cizgi, 1.6) + cizgi(0, y0 + 88, W, y0 + 88, RENK.cizgi, 1.6) + cizgi(0, y0 + 46, W, y0 + 46, RENK.cizgi, 2.2, "18 13") + yolOku(126, y0 + 25, 24, 180, "duz", 0.35);
  const kutu = `<rect x="-15" y="-15" width="33" height="34" rx="3" fill="#000000" opacity="0.3"/><rect x="-16" y="-17" width="32" height="34" rx="2" fill="#C79A5B"/><path d="M-16 -4H16M0 -17V17" stroke="#A57A3E" stroke-width="1.6"/><rect x="-4" y="-17" width="8" height="34" fill="#E3C28C" opacity="0.8"/><path d="M-13 -14L-7 -14M-13 -14V-9" stroke="#FFFFFF" stroke-opacity="0.5" stroke-width="1.4" fill="none"/>`;
  const [Y1, Y2] = [79, 191];
  const ust = surusHazirla([[0, -40, Y1], [0.3, 104, Y1], [0.44, 172, Y1], [0.56, 212, Y1], [0.62, 220, Y1], [1, 220, Y1]], 15);
  const alt = surusHazirla([[0, -40, Y2], [0.3, 104, Y2], [0.37, 136, Y2 - 7], [0.49, 184, Y2 - 28], [0.62, 228, Y2 - 44], [0.76, 266, Y2 - 45], [0.86, 278, Y2 - 45], [1, 278, Y2 - 45]], 15);
  const FREN = 0.3;
  const iz1 = (dy: number): Katman => ({ svg: `<rect x="0" y="-2.6" width="100" height="5.2" fill="#0C0E11" opacity="0.6"/>`, kutu: [0, -3, 100, 6], x: 88, y: Y1 + dy, sx: (t) => Math.max(0.005, (ust.x(t) - 20 - 88) / 100), o: (t) => (t > FREN ? 1 : 0) });
  const duman = (dy: number, i: number): Katman => ({
    svg: `<defs>${yuvarlakGecis("d", [[0, "#FFFFFF", 0.5], [1, "#FFFFFF", 0]])}</defs><circle r="13" fill="url(#d)"/>`,
    kutu: [-13, -13, 26, 26],
    x: (t) => ust.x(t) - 24 - ((t * 9 + i * 0.33) % 1) * 26,
    y: Y1 + dy,
    o: (t) => (t > FREN && t < 0.62 ? 1 - ((t * 9 + i * 0.33) % 1) : 0),
    s: (t) => 0.4 + ((t * 9 + i * 0.33) % 1) * 0.9,
  });
  const direksiyon = (y: number, a: (t: number) => number): Katman => ({
    svg: `<circle r="15" fill="#14181D" opacity="0.82"/><circle r="10" fill="none" stroke="#F2652B" stroke-width="3.4"/><path d="M-9 0H9M0 0V9" stroke="#F2652B" stroke-width="3"/><circle r="3" fill="#F2652B"/>`,
    kutu: [-16, -16, 32, 32],
    x: 314,
    y,
    a,
  });
  return {
    w: W,
    h,
    zemin:
      `<rect width="${W}" height="${h}" fill="${RENK.cimKoyu}"/>` + cim(0, 96, W, 30, 0.7, 4) + yol(8) + yol(122) +
      hap(48, 24, "ABS yok", KIRMIZI, "#FFFFFF", 12) + hap(48, 138, "ABS var", YESIL, "#FFFFFF", 12) + `<g transform="translate(262 ${Y2})">${kutu}</g>`,
    sureMs: 7000,
    bekleMs: 1600,
    perde: true,
    katmanlar: [
      iz1(-13), iz1(13),
      { svg: kutu, kutu: [-19, -20, 40, 42], x: iz([[0.55, 262], [0.64, 271]]), y: Y1, a: iz([[0.55, 0], [0.64, 11]]) },
      { x: ust.x, y: ust.y, a: ust.a, alt: [araba("#DC3A32", 56), { ...arabaIsigi("fren", 56), o: (t) => (t > FREN ? 1 : 0) }] },
      ...[0, 1, 2].flatMap((i) => [duman(-13, i), duman(13, i)]),
      { x: alt.x, y: alt.y, a: alt.a, alt: [araba("#27A567", 56), { ...arabaIsigi("fren", 56), o: (t) => (t > FREN ? 1 : 0) }] },
      direksiyon(30, iz([[0.33, 0], [0.46, -80], [1, -80]])),
      direksiyon(200, iz([[0.3, 0], [0.4, -60], [0.52, 30], [0.68, 0]])),
    ],
  };
}

export const KONU_FILM_IDS = Object.keys(KONU_FILM_ADIMLARI);

export function konuFilmi(id: string, karanlik = true): Film {
  switch (id) {
    case "takip-mesafesi": return takipMesafesi();
    case "2-saniye": return ikiSaniye();
    case "polis-isaretleri": return polisIsaretleri();
    case "isik-sirasi": return isikSirasi();
    case "park-egim": return parkEgim();
    case "dort-zaman": return dortZaman(karanlik);
    case "vites-akisi": return vitesAkisi(karanlik);
    case "abs-sema": return absSema();
    case "yaya-gecit-diyagram":
    case "sollama-kural":
    case "far-turleri":
    case "gecis-onceligi": return sahneliFilm(id);
    default: return ilkYardimFilmi(id, TYD, karanlik);
  }
}

/** t anında geçerli açıklama adımının sırası */
export function adimSirasi(adimlar: readonly { t: number }[], t: number): number {
  let i = 0;
  while (i < adimlar.length - 1 && t >= adimlar[i + 1].t) i++;
  return i;
}
