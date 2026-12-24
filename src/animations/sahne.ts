/**
 * Senaryo sahnesi motoru (v3): 100 x 60 birimlik kuşbakışı trafik sahnesi (saf; yalnızca saf çizim dosyalarını içe aktarır).
 *
 * `sahneFilmi(sahne)` sahneyi katmanlı filme çevirir: zemin (çim, kaldırım, asfalt, çizgiler, evler, ağaçlar, levhalar)
 * bir kez çizilir; araçlar, ışıklar, yayalar, polis, bariyer ve tren ayrı katman olarak hareket eder.
 * Araçlar anahtar noktalardan geçerken yumuşak hızlanır, durur ve arka aksı yana kaymadan döner.
 *
 * Yön kuralı: Türkiye'de sağdan trafik. Doğuya (+X) giden aracın şeridi yolun alt yarısıdır.
 */
import { cakarIsigi, farHuzmesi, numaraRozeti, tasit, tasitIsigi, yayaKatmanlari, yurunenYol } from "./cizim/araclar.ts";
import { RENK, agac, asfaltDokusu, cali, cati, cim, cizgi, yolOku } from "./cizim/cevre.ts";
import {
  YAZI, YAYLAN, arada, filmSvg, gecisli, iz, n, parcaSvg, rastgele, sinirla, surusHazirla, ton, yanipSonme, yazi, yuvarlakGecis,
} from "./cizim/film.ts";
import type { Film, KF, Katman, Parca, Surus } from "./cizim/film.ts";
import { TRAFIK_LEVHASI, trafikLevhasi } from "./cizim/levhalar.ts";

export type { KF };
export type Nokta = [number, number];
export type AracRengi = "yesil" | "kirmizi" | "mavi" | "sari" | "beyaz" | "turuncu" | "mor";
export type AracTipi = "otomobil" | "ambulans" | "itfaiye" | "polis" | "kamyon" | "traktor" | "motosiklet" | "servis";

export const SAHNE_GENISLIK = 100;
export const SAHNE_YUKSEKLIK = 60;
export const ARAC_UZUNLUK = 9.2;
export const ARAC_GENISLIK = 4.6;
export const YAYA_YARICAP = 1.5;
export const COCUK_YARICAP = 1.2;
export const VARSAYILAN_SURE_MS = 7000;
/** Döngü sonunda son karede bekleme */
const BEKLEME_MS = 1400;

const BOYA: Record<AracRengi, string> = {
  yesil: "#27A567",
  kirmizi: "#DC3A32",
  mavi: "#2F6FD6",
  sari: "#F0B323",
  beyaz: "#E9ECEF",
  turuncu: "#F2652B",
  mor: "#7C5CC4",
};

export type Prim =
  | { tip: "rect"; x: number; y: number; w: number; h: number; dolgu: string; kenar?: string; kenarKalinlik?: number; opaklik?: number }
  | { tip: "cizgi"; x1: number; y1: number; x2: number; y2: number; renk: string; kalinlik: number; kesik?: string; opaklik?: number }
  | { tip: "daire"; cx: number; cy: number; r: number; dolgu?: string; kenar?: string; kenarKalinlik?: number; opaklik?: number }
  | { tip: "cokgen"; noktalar: Nokta[]; dolgu: string; kenar?: string; kenarKalinlik?: number; opaklik?: number }
  | { tip: "metin"; x: number; y: number; s: string; boyut: number; renk: string; hizala?: "start" | "middle" | "end"; kalin?: boolean; opaklik?: number };

/** Hazır çizimler: uyarı işareti (dikkat çekerek belirir) ve arıza reflektörü */
export type HazirCizim =
  | { tip: "uyari"; x: number; y: number }
  | { tip: "reflektor"; x: number; y: number }
  /** Yolun alt kenarından kaldırıma girinti yapan park cebi: x0-x1 arası, yolun kenarı `ust` */
  | { tip: "cep"; x0: number; x1: number; ust: number };

/** `zaman` verilirse yalnızca bu t aralığında görünür */
export type SahnePrim = (Prim | HazirCizim) & { zaman?: [number, number] };

export type TrafikIsigiDurumu =
  | "kirmizi"
  | "kirmizi-sari"
  | "sari"
  | "yesil"
  | "fasilali-sari"
  | "fasilali-kirmizi"
  | "oklu-sol-yesil";

export interface TrafikIsigi {
  x: number;
  y: number;
  /** Zaman aralıklarına göre durum değişimi; tek durumsa [[0, "kirmizi"]] */
  durumlar: Array<[number, TrafikIsigiDurumu]>;
  /** Yön etiketi (opsiyonel) */
  yatay?: boolean;
}

export type LevhaTipi =
  | "dur"
  | "yol-ver"
  | "ana-yol"
  | "sollama-yasak"
  | "park-yasak"
  | "duraklama-yasak"
  | "yaya"
  | "okul"
  | "donel"
  | "dar-yol"
  | "egim"
  | "engelli";

export interface SahneLevha {
  tip: LevhaTipi;
  x: number;
  y: number;
  /** Derece cinsinden döndürme (opsiyonel) */
  aci?: number;
}

export interface TrafikPolisi {
  x: number;
  y: number;
  /** "iki-kol": ön-arka dur, sağ-sol geç; "tek-kol-yukari": tüm yönler dur/hazırlan */
  durus: "iki-kol" | "tek-kol-yukari";
  /** Gövde açısı derece (0 = kuzeye/güneye bakan, kollar doğu-batı uzanır) */
  aci?: number;
}

export interface HemzeminBariyer {
  /** Kapanma aralığı [tBasla, tKapali] */
  kapanis: [number, number];
  /** Tren geçiş aralığı (opsiyonel) */
  tren?: [number, number];
}

export interface SahneArac {
  renk: AracRengi;
  tip?: AracTipi;
  kareler: KF[];
  /** Araç üstünde gösterilecek numara veya kısa etiket (örn: "1", "2", "3") */
  etiket?: string;
  /** Belirtilen t aralığında sinyal veya dörtlü yanıp söner */
  /** Numara rozeti motosiklette aracın üstünde durur; `true` ise altında */
  rozetAltta?: boolean;
  sinyal?: { taraf: "sol" | "sag" | "dortlu"; zaman: [number, number] };
  /** Manuel fren ışığı aralığı; verilmezse dururken/yavaşlarken otomatik yanar */
  fren?: [number, number];
  /** Ön far ışık konisi (gece sahneleri için) */
  far?: "kisa" | "uzun" | Array<[number, "kisa" | "uzun"]>;
  /** Tepe çakarı (ambulans/itfaiye/polis için varsayılan true) */
  cakar?: boolean;
}

export interface SahneYaya {
  kareler: KF[];
  cocuk?: boolean;
  /** Kıyafet rengi (opsiyonel) */
  renk?: string;
}

export type SahneZemin =
  | "duz-yol"
  | "iki-serit"
  | "kavsak"
  | "kavsak-tek-yon"
  | "t-kavsak"
  | "yaya-gecidi"
  | "donel-kavsak"
  | "hemzemin"
  | "otoyol-katilim"
  | "dar-kopru"
  | "gece-yol"
  | "egimli-yol";

export interface Sahne {
  zemin: SahneZemin;
  araclar: SahneArac[];
  yayalar?: SahneYaya[];
  levhalar?: SahneLevha[];
  trafikIsiklari?: TrafikIsigi[];
  polis?: TrafikPolisi;
  bariyer?: HemzeminBariyer;
  /** Araçların altında çizilen ek şekiller (yasak alan, çizgi, taralı bölge...) */
  altEkler?: SahnePrim[];
  /** Araçların üstünde çizilen ek şekiller (uyarı işareti, kör nokta, ölçü...) */
  ustEkler?: SahnePrim[];
  /** Sahne altındaki açıklama satırları */
  lejant: string[];
  /** Bir döngünün süresi (ms); varsayılan 7000 */
  sureMs?: number;
}

/** Sahne ölçeği: 28 birimlik araba burada 4,6 birimdir */
const U = 0.18;

function kacis(s: string): string {
  return s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
}

function aracBoyutu(tip?: AracTipi): { L: number; W: number } {
  switch (tip) {
    case "kamyon":
    case "servis":
    case "itfaiye":
      return { L: 11.4, W: 4.8 };
    case "ambulans":
      return { L: 10.0, W: 4.7 };
    case "traktor":
      return { L: 7.4, W: 4.5 };
    case "motosiklet":
      return { L: 5.4, W: 2.3 };
    default:
      return { L: ARAC_UZUNLUK, W: ARAC_GENISLIK };
  }
}

// ---------------- Hareket ----------------

const SURUSLER = new WeakMap<KF[], Surus>();
function surusAl(kareler: KF[]): Surus {
  let s = SURUSLER.get(kareler);
  if (!s) {
    s = surusHazirla(kareler, 2.9);
    SURUSLER.set(kareler, s);
  }
  return s;
}

/** t anındaki konum: duruştan kalkış, yavaşlama ve dönüşler yumuşaktır; anahtar noktalardan tam geçilir */
export function konumHesapla(kareler: KF[], t: number): { x: number; y: number } {
  if (kareler.length === 0) return { x: 0, y: 0 };
  const s = surusAl(kareler);
  return { x: s.x(t), y: s.y(t) };
}

/** Bakış yönü (radyan); arka aks merkezin peşinden sürüklenir, dururken yön korunur */
export function aciHesapla(kareler: KF[], t: number): number {
  return kareler.length === 0 ? 0 : (surusAl(kareler).a(t) * Math.PI) / 180;
}

const sureAl = (sahne: Sahne) => sahne.sureMs ?? VARSAYILAN_SURE_MS;

export function sinyalAcikMi(arac: SahneArac, t: number, sureMs = VARSAYILAN_SURE_MS): boolean {
  if (!arac.sinyal) return false;
  const [t0, t1] = arac.sinyal.zaman;
  return yanipSonme(sureMs, t0, t1)(t) > 0.5;
}

/** Fren lambası: yavaşlarken ve (gelip durmuşsa) dururken yanar */
export function frenAcikMi(arac: SahneArac, t: number): boolean {
  if (arac.fren) return t >= arac.fren[0] && t <= arac.fren[1];
  const s = surusAl(arac.kareler);
  const k = arac.kareler;
  if (Math.hypot(s.x(t) - k[0][1], s.y(t) - k[0][2]) < 1.5) return false;
  const simdi = s.hiz(t);
  if (simdi < 3) return true;
  return s.hiz(Math.min(1, t + 0.03)) < simdi * 0.86;
}

function farDurumu(arac: SahneArac, t: number): "kisa" | "uzun" | null {
  if (!arac.far) return null;
  if (typeof arac.far === "string") return arac.far;
  let aktif: "kisa" | "uzun" = arac.far[0][1];
  for (const [z, d] of arac.far) if (t >= z) aktif = d;
  return aktif;
}

// ---------------- Şekiller ----------------

const UYARI: Parca = {
  svg:
    `<path d="M0.3 -3.5L4.4 3.6H-3.8Z" fill="#000000" opacity="0.3" stroke="#000000" stroke-width="1.6" stroke-linejoin="round"/>` +
    `<path d="M0 -3.9L4 3H-4Z" fill="#DC3A32" stroke="#FFFFFF" stroke-width="1.5" stroke-linejoin="round"/>` +
    `<path d="M0 -3.9L4 3H-4Z" fill="#DC3A32" stroke="#DC3A32" stroke-width="0.6" stroke-linejoin="round"/>` +
    `<rect x="-0.55" y="-2" width="1.1" height="3" rx="0.5" fill="#FFFFFF"/><circle cy="2" r="0.65" fill="#FFFFFF"/>`,
  kutu: [-5.4, -5.4, 11, 10.4],
};

const REFLEKTOR =
  `<path d="M0.4 -2.2L3.4 3.1H-2.8Z" fill="#000000" opacity="0.3"/>` +
  `<path d="M0 -2.6L3 2.6H-3Z" fill="#F4F1E8" stroke="#D8342B" stroke-width="1.15" stroke-linejoin="round"/>` +
  `<path d="M0 -2.6L3 2.6H-3Z" fill="none" stroke="#FFB9A8" stroke-width="0.25" stroke-dasharray="0.5 0.5"/><path d="M-3.4 3.4H3.4" stroke="#2A2F35" stroke-width="0.5"/>`;

function primSvg(p: Prim | HazirCizim): string {
  const ac = "opaklik" in p && p.opaklik !== undefined ? ` opacity="${n(p.opaklik)}"` : "";
  switch (p.tip) {
    case "rect":
      return `<rect x="${n(p.x)}" y="${n(p.y)}" width="${n(p.w)}" height="${n(p.h)}" rx="0.6" fill="${p.dolgu}"${p.kenar ? ` stroke="${p.kenar}" stroke-width="${n(p.kenarKalinlik ?? 0.3)}"` : ""}${ac}/>`;
    case "cizgi":
      return `<line x1="${n(p.x1)}" y1="${n(p.y1)}" x2="${n(p.x2)}" y2="${n(p.y2)}" stroke="${p.renk}" stroke-width="${n(p.kalinlik)}"${p.kesik ? ` stroke-dasharray="${p.kesik}"` : ""}${ac}/>`;
    case "daire":
      return `<circle cx="${n(p.cx)}" cy="${n(p.cy)}" r="${n(p.r)}" fill="${p.dolgu ?? "none"}"${p.kenar ? ` stroke="${p.kenar}" stroke-width="${n(p.kenarKalinlik ?? 0.3)}"` : ""}${ac}/>`;
    case "cokgen":
      return `<polygon points="${p.noktalar.map((pt) => `${n(pt[0])},${n(pt[1])}`).join(" ")}" fill="${p.dolgu}"${p.kenar ? ` stroke="${p.kenar}" stroke-width="${n(p.kenarKalinlik ?? 0.3)}"` : ""}${ac}/>`;
    case "metin":
      if (p.boyut > 3.2) return yazi(p.x, p.y, kacis(p.s), p.boyut, p.renk, p.hizala ?? "start");
      return [`stroke="#14181D" stroke-width="${n(p.boyut * 0.3)}" stroke-linejoin="round" stroke-opacity="0.55" fill="#14181D"`, `fill="${p.renk}"`]
        .map((b) => `<text x="${n(p.x)}" y="${n(p.y)}" font-size="${n(p.boyut)}" ${b} text-anchor="${p.hizala ?? "start"}" font-family="${YAZI}">${kacis(p.s)}</text>`)
        .join("");
    case "uyari":
      return `<g transform="translate(${n(p.x)} ${n(p.y)})">${UYARI.svg}</g>`;
    case "cep": {
      const [alt, g] = [p.ust + 5.6, 4.6];
      const kenar = `M${n(p.x0 - 1)} ${n(p.ust)}Q${n(p.x0 + 1.4)} ${n(p.ust)} ${n(p.x0 + 2.4)} ${n(p.ust + 2.6)}Q${n(p.x0 + 3)} ${n(alt)} ${n(p.x0 + g + 1.4)} ${n(alt)}H${n(p.x1 - g - 1.4)}Q${n(p.x1 - 3)} ${n(alt)} ${n(p.x1 - 2.4)} ${n(p.ust + 2.6)}Q${n(p.x1 - 1.4)} ${n(p.ust)} ${n(p.x1 + 1)} ${n(p.ust)}`;
      const ciz = (renk: string, en: number, ek = "") => `<path d="${kenar}" fill="none" stroke="${renk}" stroke-width="${en}"${ek}/>`;
      return (
        ciz(RENK.kaldirim, 6) + ciz(RENK.kaldirimDerz, 6, ' stroke-dasharray="0.13 1.9"') + ciz(RENK.kaldirim, 1.9) + ciz(RENK.bordur, 1.5) +
        `<path d="${kenar}V${n(p.ust - 0.9)}H${n(p.x0 - 1)}Z" fill="${RENK.asfalt}"/>` +
        // Cep uçlarında kaldırımın yola taşan kısmı yeniden asfalt olur
        `<rect x="${n(p.x0 - 5)}" y="${n(p.ust - 3.6)}" width="${n(p.x1 - p.x0 + 10)}" height="3.6" fill="${RENK.asfalt}"/>` +
        (p.ust === 39.5 ? cizgi(p.x0 - 5, 38.5, p.x0 + 1, 38.5, RENK.cizgi, 0.32) + cizgi(p.x1 - 1, 38.5, p.x1 + 5, 38.5, RENK.cizgi, 0.32) : "") +
        asfaltDokusu(p.x0 + g, p.ust, p.x1 - p.x0 - g * 2, 5.4, U, 55) +
        cizgi(p.x0 + 2, p.ust - 0.9, p.x1 - 2, p.ust - 0.9, RENK.cizgi, 0.4, "1.6 1.2")
      );
    }
    case "reflektor":
      return `<g transform="translate(${n(p.x)} ${n(p.y)})">${REFLEKTOR}</g>`;
  }
}

/** Zamanı olan ek şekil: yumuşak belirir; uyarı işareti hafif yaylanarak gelir */
function primKatmani(p: SahnePrim): Katman {
  const [z0, z1] = p.zaman ?? [0, 1];
  if (p.tip === "uyari") {
    return { ...UYARI, x: p.x, y: p.y, o: arada(z0, z1, 0.012), s: iz([[z0, 0.3], [Math.min(1, z0 + 0.06), 1]], YAYLAN) };
  }
  return { svg: primSvg(p), kutu: [0, 0, SAHNE_GENISLIK, SAHNE_YUKSEKLIK], o: arada(z0, z1, 0.02) };
}

// ---------------- Zemin ----------------

/** Yol yüzeyi: kaldırım, taş derzleri ve bordür yolun kenarını köşe kavisleriyle birlikte izler */
function yolYuzeyi(yollar: string[], gece: boolean, kaldirimEni = 3): string {
  const k = gece ? RENK.kaldirimGece : RENK.kaldirim;
  const cizgiler = (renk: string, en: number, ek = "") =>
    yollar.map((d) => `<path d="${d}" fill="none" stroke="${renk}" stroke-width="${n(en)}" stroke-linejoin="round"${ek}/>`).join("");
  const dis = kaldirimEni * 2;
  return (
    (kaldirimEni > 0
      ? cizgiler("#0A1410", dis + 0.9, ' opacity="0.22"') +
        cizgiler(k, dis) +
        cizgiler(gece ? "#3B4149" : RENK.kaldirimDerz, dis, ' stroke-dasharray="0.13 1.9"') +
        cizgiler(k, 1.9)
      : cizgiler("#0A1410", 1.2, ' opacity="0.2"')) +
    cizgiler(gece ? "#737A84" : RENK.bordur, 1.5) +
    cizgiler("#8D8A82", 1.5, ' stroke-dasharray="0.14 3.4"') +
    cizgiler("#0B0E12", 0.7, ' opacity="0.35"') +
    yollar.map((d) => `<path d="${d}" fill="${gece ? RENK.asfaltGece : RENK.asfalt}"/>`).join("")
  );
}

const yatayYol = (y0: number, y1: number) => `M-6 ${y0}H106V${y1}H-6Z`;
const KESIK = "3.2 2.8";

interface ZeminTanimi {
  yollar: string[];
  kaldirim?: number;
  /** Asfalt dokusu alanları */
  doku: Array<[number, number, number, number]>;
  isaretler: string;
  /** Çevre çizimlerinin girmeyeceği alanlar (yol + kaldırım) */
  dolu: Array<[number, number, number, number]>;
  /** Çevreden önce çizilen ek (dere, tren yolu) */
  once?: string;
  sonra?: string;
  /** Ağaç ve evlerin üstünde kalan yazılar */
  etiket?: string;
}

const B = RENK.cizgi;
const yaya = (x: number, y0: number, y1: number, w = 12): string => {
  let s = "";
  for (let y = y0; y <= y1 - 1.6; y += 2.9) s += `<rect x="${n(x)}" y="${n(y)}" width="${w}" height="1.75" fill="${B}"/>`;
  return s;
};

/** `orta`: yolun ortasındaki kesik çizgi (sahne kendi orta çizgisini çiziyorsa boş) */
function zeminTanimi(z: SahneZemin, orta: string): ZeminTanimi {
  switch (z) {
    case "duz-yol":
    case "gece-yol":
      return {
        yollar: [yatayYol(20.5, 39.5)],
        doku: [[0, 20.5, 100, 19]],
        dolu: [[0, 16, 100, 28]],
        isaretler: cizgi(0, 21.5, 100, 21.5, B, 0.32) + cizgi(0, 38.5, 100, 38.5, B, 0.32) + orta,
      };
    case "iki-serit":
      return {
        yollar: [yatayYol(17.5, 42.5)],
        doku: [[0, 17.5, 100, 25]],
        dolu: [[0, 13, 100, 34]],
        isaretler:
          cizgi(0, 18.7, 100, 18.7, B, 0.4) + cizgi(0, 41.3, 100, 41.3, B, 0.4) + cizgi(0, 30, 100, 30, B, 0.5, KESIK) +
          [24, 36].map((y) => yolOku(16, y, 6.4, 0, "duz", 0.5) + yolOku(84, y, 6.4, 0, "duz", 0.5)).join(""),
      };
    case "kavsak":
      return {
        yollar: [
          "M-6 21H37.5Q41 21 41 17.5V-6H59V17.5Q59 21 62.5 21H106V39H62.5Q59 39 59 42.5V66H41V42.5Q41 39 37.5 39H-6Z",
        ],
        doku: [[0, 21, 100, 18], [41, 0, 18, 21], [41, 39, 18, 21]],
        dolu: [[0, 17, 100, 26], [37, 0, 26, 60]],
        isaretler:
          cizgi(0, 30, 38, 30, B, 0.5, KESIK) + cizgi(62, 30, 100, 30, B, 0.5, KESIK) + cizgi(50, 0, 50, 18, B, 0.5, KESIK) + cizgi(50, 42, 50, 60, B, 0.5, KESIK),
      };
    case "kavsak-tek-yon": {
      // Yatay yol tek yönlü ve iki şeritli (doğuya); dikey yol iki yönlü
      const k = zeminTanimi("kavsak", orta);
      return { ...k, isaretler: k.isaretler + [25.5, 34.5].flatMap((y) => [yolOku(9, y, 6, 0, "duz", 0.55), yolOku(80, y, 6, 0, "duz", 0.55)]).join("") + cizgi(39.8, 21.4, 39.8, 38.6, B, 0.9) };
    }
    case "t-kavsak":
      return {
        yollar: ["M-6 21H106V39H62.5Q59 39 59 42.5V66H41V42.5Q41 39 37.5 39H-6Z"],
        doku: [[0, 21, 100, 18], [41, 39, 18, 21]],
        dolu: [[0, 17, 100, 26], [37, 39, 26, 21]],
        isaretler: cizgi(0, 30, 100, 30, B, 0.5, KESIK) + cizgi(50, 42.5, 50, 60, B, 0.5, KESIK) + cizgi(50.6, 40.6, 58.6, 40.6, B, 0.6, "1 0.7"),
      };
    case "yaya-gecidi":
      return {
        yollar: [yatayYol(21, 39)],
        doku: [[0, 21, 100, 18]],
        dolu: [[0, 16, 100, 28]],
        isaretler:
          cizgi(0, 30, 41, 30, B, 0.5, KESIK) + cizgi(59, 30, 100, 30, B, 0.5, KESIK) + cizgi(41.6, 30.4, 41.6, 38.8, B, 0.8) + cizgi(58.4, 21.2, 58.4, 29.6, B, 0.8) +
          yaya(44, 22, 38.4),
      };
    case "donel-kavsak":
      return {
        yollar: [
          "M-6 21H33Q37 21 39.4 18.8Q41 17.2 41 13V-6H59V13Q59 17.2 60.6 18.8Q63 21 67 21H106V39H67Q63 39 60.6 41.2Q59 42.8 59 47V66H41V47Q41 42.8 39.4 41.2Q37 39 33 39H-6Z",
          "M34.6 30A15.4 15.4 0 1 1 65.4 30A15.4 15.4 0 1 1 34.6 30Z",
        ],
        doku: [[0, 21, 34, 18], [66, 21, 34, 18], [36, 16, 28, 28]],
        dolu: [[0, 17, 100, 26], [37, 0, 26, 60], [30, 10, 40, 40]],
        isaretler:
          cizgi(0, 30, 31, 30, B, 0.5, KESIK) + cizgi(69, 30, 100, 30, B, 0.5, KESIK) + cizgi(50, 0, 50, 11, B, 0.5, KESIK) + cizgi(50, 49, 50, 60, B, 0.5, KESIK) +
          cizgi(34.4, 30.8, 35.4, 38.4, B, 0.6, "1 0.7") + cizgi(65.6, 29.2, 64.6, 21.6, B, 0.6, "1 0.7") + cizgi(50.8, 45.6, 58.4, 44.4, B, 0.6, "1 0.7") + cizgi(49.2, 14.4, 41.6, 15.6, B, 0.6, "1 0.7"),
        sonra:
          `<circle cx="50.4" cy="30.6" r="8.2" fill="#0B0E12" opacity="0.3"/><circle cx="50" cy="30" r="8.2" fill="${RENK.bordur}"/>` +
          `<circle cx="50" cy="30" r="8.2" fill="none" stroke="#C8473F" stroke-width="1.1" stroke-dasharray="1.6 1.6"/>` +
          `<circle cx="50" cy="30" r="7.2" fill="${RENK.cim}"/><circle cx="50" cy="30" r="5.6" fill="${ton(RENK.cim, 0.12)}"/>` +
          [0, 60, 120, 180, 240, 300].map((a) => `<circle cx="${n(50 + 4.6 * Math.cos((a * Math.PI) / 180))}" cy="${n(30 + 4.6 * Math.sin((a * Math.PI) / 180))}" r="0.8" fill="${a % 120 ? "#F2C14E" : "#E0574B"}"/>`).join("") +
          agac(50, 30, 3.2, 5),
      };
    case "hemzemin": {
      let travers = "";
      for (let y = -1; y < 61; y += 2.7) travers += `<rect x="47.2" y="${n(y)}" width="9.6" height="1.3" rx="0.2" fill="#6B5444"/>`;
      return {
        yollar: [yatayYol(21, 39)],
        doku: [[0, 21, 100, 18]],
        dolu: [[0, 16, 100, 28], [41, 0, 22, 60]],
        isaretler:
          cizgi(0, 30, 40, 30, B, 0.5, KESIK) + cizgi(64, 30, 100, 30, B, 0.5, KESIK) + cizgi(41, 30.4, 41, 38.8, B, 0.9) + cizgi(63, 21.2, 63, 29.6, B, 0.9) +
          `<rect x="46.6" y="21" width="10.8" height="18" fill="#5A5047"/><path d="M46.6 24.6H57.4M46.6 28.2H57.4M46.6 31.8H57.4M46.6 35.4H57.4" stroke="#463D36" stroke-width="0.3"/>`,
        once: `<rect x="44.6" y="0" width="14.8" height="60" fill="#8C8073"/>${asfaltDokusu(44.6, 0, 14.8, 60, U, 77)}${travers}`,
        sonra: [48.9, 54.3].map((x) => `<rect x="${x + 0.25}" y="0" width="0.8" height="60" fill="#0B0E12" opacity="0.35"/><rect x="${x}" y="0" width="0.8" height="60" fill="#C9D0D6"/><rect x="${x + 0.25}" y="0" width="0.25" height="60" fill="#F4F6F8"/>`).join(""),
      };
    }
    case "otoyol-katilim":
      return {
        yollar: [yatayYol(16, 39), "M-6 48Q14 46 26 40.5L30 38H76L70 42.6Q66 46.6 58 46.8H36Q18 54 -6 58Z"],
        kaldirim: 0,
        doku: [[0, 16, 100, 23], [30, 39, 38, 7]],
        dolu: [[0, 13, 100, 28], [0, 38, 80, 22]],
        isaretler:
          cizgi(0, 17.2, 100, 17.2, B, 0.45) + cizgi(0, 27.5, 100, 27.5, B, 0.5, KESIK) + cizgi(0, 38.2, 27, 38.2, B, 0.45) + cizgi(30, 38.2, 72, 38.2, B, 0.6, "1.6 1.2") + cizgi(75, 38.2, 100, 38.2, B, 0.45) +
          [22, 33].map((y) => yolOku(12, y, 6.4, 0, "duz", 0.45) + yolOku(88, y, 6.4, 0, "duz", 0.45)).join(""),
        sonra:
          // Orta refüj bariyeri
          `<rect x="0" y="13.6" width="100" height="1.1" fill="#B8BEC4"/><path d="M0 14.15H100" stroke="#7E868E" stroke-width="0.4" stroke-dasharray="0.6 4"/>`,
      };
    case "dar-kopru":
      return {
        yollar: ["M-6 20.5H28Q32 20.5 34 23.4L35 24.5H65L66 23.4Q68 20.5 72 20.5H106V39.5H72Q68 39.5 66 36.6L65 35.5H35L34 36.6Q32 39.5 28 39.5H-6Z"],
        doku: [[0, 21, 30, 18], [70, 21, 30, 18], [35, 24.5, 30, 11]],
        dolu: [[0, 16, 100, 28], [30, 0, 40, 60]],
        isaretler: cizgi(0, 30, 27, 30, B, 0.5, KESIK) + cizgi(73, 30, 100, 30, B, 0.5, KESIK),
        once:
          `<defs>${gecisli("su", "y", [[0, "#2F7C99"], [0.5, "#4FA3BD"], [1, "#2F7C99"]])}</defs>` +
          `<path d="M35 -2Q31 14 36 30T34 62H65Q69 46 64 30T66 -2Z" fill="#A58F6E"/><path d="M37 -2Q33.4 14 38 30T36 62H63Q66.6 46 62 30T64 -2Z" fill="url(#su)"/>` +
          `<path d="M42 6q3 -1 6 0t6 0M44 15q3 -1 6 0M40 48q3 -1 6 0t6 0M48 55q3 -1 6 0" stroke="#D3EDF4" stroke-width="0.45" fill="none" stroke-linecap="round" opacity="0.75"/>`,
        sonra: [22.7, 35.9].map((y) => `<rect x="34.4" y="${y + 0.5}" width="31.2" height="1.5" fill="#0B0E12" opacity="0.3"/><rect x="34" y="${y}" width="32" height="1.4" rx="0.3" fill="#D5D2C9"/><path d="M36 ${y + 0.7}H64" stroke="#8D8A82" stroke-width="0.7" stroke-dasharray="0.7 3.3"/>`).join(""),
      };
    case "egimli-yol":
      return {
        yollar: [yatayYol(22.5, 37.5)],
        doku: [[0, 22.5, 100, 15]],
        dolu: [[0, 18, 100, 24]],
        isaretler:
          // Eşyükselti gölgesi ve yokuş okları: soldan sağa çıkılır
          `<defs>${gecisli("eg", "y", [[0, "#000000", 0.2], [0.5, "#000000", 0], [1, "#FFFFFF", 0.14]])}</defs><rect y="22.5" width="100" height="15" fill="url(#eg)"/>` +
          [16, 50, 84].map((x) => `<path d="M${x - 1.6} 27.4l2 2.6l-2 2.6M${x + 0.6} 27.4l2 2.6l-2 2.6" stroke="${B}" stroke-width="0.6" fill="none" stroke-linecap="round" stroke-linejoin="round" opacity="0.55"/>`).join(""),
        etiket:
          `<g><rect x="3" y="3" width="29" height="6.4" rx="3.2" fill="#14181D" opacity="0.8"/>${`<text x="17.5" y="7.5" font-size="3.4" fill="#FFFFFF" text-anchor="middle" font-family="${YAZI}">Yokuş yukarı →</text>`}` +
          `<rect x="68" y="3" width="29" height="6.4" rx="3.2" fill="#14181D" opacity="0.8"/><text x="82.5" y="7.5" font-size="3.4" fill="#FFFFFF" text-anchor="middle" font-family="${YAZI}">← Yokuş aşağı</text></g>`,
      };
  }
}

/** Yol dışındaki alanı sahneye göre değişen ev, ağaç ve çalılarla doldurur; levha ve yazıların üstüne gelmez */
function cevre(sahne: Sahne, dolu: ZeminTanimi["dolu"], gece: boolean): string {
  let tohum = 7;
  for (const c of sahne.lejant[0] ?? "") tohum = (tohum * 31 + c.charCodeAt(0)) >>> 0;
  const rnd = rastgele(tohum);
  const engeller: Nokta[] = [
    ...(sahne.levhalar ?? []).map((l) => [l.x, l.y] as Nokta),
    ...(sahne.trafikIsiklari ?? []).map((l) => [l.x, l.y] as Nokta),
    ...[...(sahne.altEkler ?? []), ...(sahne.ustEkler ?? [])].flatMap((p): Nokta[] =>
      p.tip === "metin" || p.tip === "uyari" || p.tip === "reflektor" ? [[p.x, p.y]]
      : p.tip === "cep" ? [0, 0.25, 0.5, 0.75, 1].map((u): Nokta => [p.x0 + (p.x1 - p.x0) * u, p.ust + 5])
      : p.tip === "rect" ? [[p.x + p.w / 2, p.y + p.h / 2], [p.x, p.y + p.h], [p.x + p.w, p.y + p.h]]
      : []
    ),
    ...(sahne.yayalar ?? []).flatMap((y) => y.kareler.map((k): Nokta => [k[1], k[2]])),
    ...(sahne.zemin === "egimli-yol" ? ([6, 12, 18, 24, 30, 70, 76, 82, 88, 94].map((x) => [x, 6]) as Nokta[]) : []),
  ];
  const konan: Array<[number, number, number, number]> = [];
  const bos = (x: number, y: number, w: number, h: number) =>
    !konan.some(([a, b, c, d]) => x < a + c + 1 && x + w + 1 > a && y < b + d + 1 && y + h + 1 > b) &&
    !dolu.some(([a, b, c, d]) => x < a + c && x + w > a && y < b + d && y + h > b) &&
    !engeller.some(([a, b]) => a > x - 5 && a < x + w + 5 && b > y - 6 && b < y + h + 6);
  const CATI = ["#B4553F", "#A7684A", "#8C6A5A", "#6F7F8C", "#B98A4E"];
  let s = "";
  for (const [ust, x0] of [0, 1, 2, 3, 4, 5, 6].flatMap((i) => [[true, i * 15 - 3], [false, i * 15 - 5]] as Array<[boolean, number]>)) {
    const x = x0 + rnd() * 4;
    const secim = rnd();
    const w = 11 + rnd() * 4;
    const h = 8 + rnd() * 2;
    const y = ust ? 1 + rnd() * 2 : 60 - h - 1 - rnd() * 2;
    if (secim < 0.38 && bos(x, y, w, h)) {
      konan.push([x, y, w, h]);
      s += cati(x, y, w, h, CATI[Math.floor(rnd() * CATI.length)], U, rnd() < 0.7, gece);
      continue;
    }
    const r = 3 + rnd() * 1.3;
    const ay = ust ? 5 + rnd() * 4 : 53 + rnd() * 3;
    if (secim < 0.86 && bos(x + 2, ay - r, r * 2, r * 2)) {
      konan.push([x + 2, ay - r, r * 2, r * 2]);
      s += agac(x + 2 + r, ay, r, Math.floor(rnd() * 90) + 1, gece);
      if (rnd() < 0.6 && bos(x + 9, ay - 1, 4, 4)) s += cali(x + 10.6, ay + 1.6, 1.5, Math.floor(rnd() * 40), gece);
    } else if (bos(x + 2, ay - 1, 4, 4)) {
      s += cali(x + 4, ay, 1.7, Math.floor(rnd() * 40) + 1, gece) + cali(x + 7, ay + 1.4, 1.3, Math.floor(rnd() * 40) + 2, gece);
    }
  }
  return s;
}

export function zeminIcerigiSvg(sahne: Sahne): string {
  const gece = sahne.zemin === "gece-yol";
  const ortaVar = (sahne.altEkler ?? []).some((p) => p.tip === "cizgi" && p.y1 === p.y2 && Math.abs(p.y1 - 30) < 2);
  const z = zeminTanimi(sahne.zemin, ortaVar ? "" : cizgi(0, 30, 100, 30, B, 0.5, KESIK));
  return (
    cim(0, 0, SAHNE_GENISLIK, SAHNE_YUKSEKLIK, U, 11 + sahne.zemin.length, gece) +
    (z.once ?? "") +
    yolYuzeyi(z.yollar, gece, z.kaldirim) +
    z.doku.map(([x, y, w, h], i) => asfaltDokusu(x, y, w, h, U, 101 + i)).join("") +
    `<g${gece ? ' opacity="0.72"' : ""}>${z.isaretler}</g>` +
    (z.sonra ?? "") +
    (sahne.altEkler ?? []).filter((p) => !p.zaman).map(primSvg).join("") +
    cevre(sahne, z.dolu, gece) +
    (z.etiket ?? "") +
    (sahne.levhalar ?? []).map((l) => `<g transform="translate(${n(l.x)} ${n(l.y)})${l.aci ? ` rotate(${n(l.aci)})` : ""}">${trafikLevhasi(TRAFIK_LEVHASI[l.tip], 3.7)}</g>`).join("") +
    (sahne.trafikIsiklari ?? []).map(isikGovdesi).join("") +
    `<defs>${yuvarlakGecis("vn", [[0.62, "#000000", 0], [1, "#000000", gece ? 0.5 : 0.22]], 0.5, 0.5, 0.74)}</defs><rect width="100" height="60" fill="url(#vn)"/>`
  );
}

export function zeminSvg(sahne: Sahne): string {
  return parcaSvg({ svg: zeminIcerigiSvg(sahne), kutu: [0, 0, SAHNE_GENISLIK, SAHNE_YUKSEKLIK] });
}

// ---------------- Trafik ışığı ----------------

const LAMBA = [
  ["kirmizi", "#FF3B30", "#4A1512"],
  ["sari", "#FFC42E", "#4A3A10"],
  ["yesil", "#33D06A", "#0F3A20"],
] as const;
const lambaYeri = (i: number, yatay?: boolean): Nokta => (yatay ? [-3.1 + i * 3.1, 0] : [0, -3.1 + i * 3.1]);

function isikGovdesi(ti: TrafikIsigi): string {
  const kutu = ti.yatay ? `x="-5.2" y="-2" width="10.4" height="4"` : `x="-2" y="-5.2" width="4" height="10.4"`;
  return (
    `<g transform="translate(${n(ti.x)} ${n(ti.y)})">` +
    `<rect ${kutu} rx="1.4" fill="#000000" opacity="0.35" transform="translate(0.6 0.8)"/>` +
    `<rect ${kutu} rx="1.4" fill="#1B2026" stroke="#59626C" stroke-width="0.35"/>` +
    LAMBA.map(([, , sonuk], i) => {
      const [x, y] = lambaYeri(i, ti.yatay);
      return `<circle cx="${n(x)}" cy="${n(y)}" r="1.3" fill="${sonuk}"/><path d="M${n(x - 1.5)} ${n(y - 0.4)}A1.55 1.55 0 0 1 ${n(x + 1.5)} ${n(y - 0.4)}" fill="none" stroke="#0B0E12" stroke-width="0.5"/>`;
    }).join("") +
    `</g>`
  );
}

function isikKatmanlari(ti: TrafikIsigi, sureMs: number): Katman[] {
  const durum = (t: number): TrafikIsigiDurumu => {
    let d = ti.durumlar[0][1];
    for (const [z, v] of ti.durumlar) if (t >= z) d = v;
    return d;
  };
  const yanip = yanipSonme(sureMs, 0, 1, 1000);
  const acik = [
    (t: number) => (["kirmizi", "kirmizi-sari", "oklu-sol-yesil"].includes(durum(t)) ? 1 : durum(t) === "fasilali-kirmizi" ? yanip(t) : 0),
    (t: number) => (["sari", "kirmizi-sari"].includes(durum(t)) ? 1 : durum(t) === "fasilali-sari" ? yanip(t) : 0),
    (t: number) => (durum(t) === "yesil" ? 1 : 0),
  ];
  const parlak = (i: number, ic: string): Parca => ({
    svg: `<defs>${yuvarlakGecis("p", [[0, LAMBA[i][1], 0.75], [0.4, LAMBA[i][1], 0.3], [1, LAMBA[i][1], 0]])}</defs><circle r="4.2" fill="url(#p)"/>${ic}`,
    kutu: [-4.4, -4.4, 8.8, 8.8],
  });
  const yer = (i: number) => {
    const [x, y] = lambaYeri(i, ti.yatay);
    return { x: ti.x + x, y: ti.y + y };
  };
  const katmanlar: Katman[] = LAMBA.map(([, renk], i) => ({
    ...parlak(i, `<circle r="1.3" fill="${renk}"/><ellipse cx="-0.35" cy="-0.45" rx="0.5" ry="0.35" fill="#FFFFFF" opacity="0.6"/>`),
    ...yer(i),
    o: acik[i],
  }));
  if (ti.durumlar.some(([, d]) => d === "oklu-sol-yesil")) {
    katmanlar.push({
      ...parlak(2, `<circle r="1.3" fill="#0B2415"/><path d="M0.9 0H-0.7M0 -0.75L-0.85 0L0 0.75" fill="none" stroke="#3DF07E" stroke-width="0.5" stroke-linecap="round" stroke-linejoin="round"/>`),
      ...yer(2),
      o: (t) => (durum(t) === "oklu-sol-yesil" ? 1 : 0),
    });
  }
  return katmanlar;
}

// ---------------- Trafik polisi (önden görünüş) ----------------

function polisKatmani(p: TrafikPolisi): Katman {
  const kol = (sag: boolean, aci: (t: number) => number): Katman => ({
    svg:
      `<path d="M0 0L${sag ? 3.7 : -3.7} 0" stroke="#223A63" stroke-width="1.5" stroke-linecap="round"/><path d="M${sag ? 2.1 : -2.1} 0L${sag ? 3.7 : -3.7} 0" stroke="#EAF36B" stroke-width="1.55"/>` +
      `<circle cx="${sag ? 4.6 : -4.6}" cy="0" r="0.95" fill="#FFFFFF" stroke="#C9D0D6" stroke-width="0.15"/>`,
    kutu: [-6, -1.6, 12, 3.2],
    x: sag ? 1.25 : -1.25,
    y: -1.7,
    a: aci,
  });
  const govde: Parca = {
    svg:
      `<ellipse cx="0.6" cy="5.6" rx="3.2" ry="1.1" fill="#000000" opacity="0.35"/>` +
      `<path d="M-1.5 1.2L-1.3 5.4H-0.2L0 2.4L0.2 5.4H1.3L1.5 1.2Z" fill="#1C2E50"/><path d="M-1.5 5.1H-0.1V5.8H-1.7ZM0.1 5.1H1.5L1.7 5.8H0.1Z" fill="#14181D"/>` +
      `<path d="M-1.8 -2.2Q0 -3 1.8 -2.2L1.6 1.6H-1.6Z" fill="#223A63"/><path d="M-1.7 -2.2L-0.6 -2.5L-0.5 1.6H-1.6ZM1.7 -2.2L0.6 -2.5L0.5 1.6H1.6Z" fill="#EAF36B"/><path d="M-1.65 -0.4H1.65V0.3H-1.65Z" fill="#F6F8F9"/><path d="M-1.6 1.2H1.6V1.7H-1.6Z" fill="#14181D"/>` +
      `<circle cy="-3.7" r="1.35" fill="#E8B48E"/><path d="M-1.5 -4.1Q-1.7 -5.5 0 -5.6Q1.7 -5.5 1.5 -4.1Q0 -4.6 -1.5 -4.1Z" fill="#F4F6F8"/><path d="M-1.55 -4.15Q0 -4.7 1.55 -4.15L1.35 -3.75Q0 -4.2 -1.35 -3.75Z" fill="#1C2E50"/><circle cy="-4.95" r="0.3" fill="#F2C14E"/>` +
      `<path d="M-0.5 -3.5h0.02M0.5 -3.5h0.02" stroke="#2A211C" stroke-width="0.32" stroke-linecap="round"/><path d="M-0.4 -3Q0 -2.75 0.4 -3" stroke="#8A4B35" stroke-width="0.2" fill="none" stroke-linecap="round"/>`,
    kutu: [-4, -6.2, 8.4, 13.2],
  };
  const kalk = iz([[0.05, 0], [0.22, 1]]);
  const nefes = (t: number) => Math.sin(t * Math.PI * 10) * 1.6;
  return {
    x: p.x,
    y: p.y,
    alt:
      p.durus === "iki-kol"
        ? [kol(false, (t) => -78 * (1 - kalk(t)) + nefes(t)), kol(true, (t) => 78 * (1 - kalk(t)) - nefes(t)), govde]
        : [kol(true, () => 80), govde, kol(false, (t) => -80 + 156 * kalk(t) + nefes(t))],
  };
}

// ---------------- Hemzemin geçit ----------------

function bariyerKatmanlari(b: HemzeminBariyer, sureMs: number): Katman[] {
  const [t0, t1] = b.kapanis;
  const kol = (yukari: boolean): Katman => {
    let serit = "";
    for (let i = 0; i < 3; i++) serit += `<rect x="-0.45" y="${n((yukari ? -4.4 : 1.9) + (yukari ? -1 : 1) * i * 3)}" width="0.9" height="1.5" fill="#D8342B"/>`;
    return {
      svg:
        `<rect x="${yukari ? -0.1 : -0.1}" y="${yukari ? -9.6 : 0.4}" width="0.9" height="9.6" fill="#000000" opacity="0.3"/>` +
        `<rect x="-0.45" y="${yukari ? -9.8 : 0}" width="0.9" height="9.8" rx="0.3" fill="#F7F6F2"/>${serit}<circle cy="${yukari ? -9.4 : 9.4}" r="0.55" fill="#FF3B30"/>`,
      kutu: [-2, yukari ? -10.4 : -1, 4, 11.4],
      x: yukari ? 42.6 : 61.4,
      y: yukari ? 40.4 : 19.6,
      // Açıkken kol dikey durur: kuşbakışı kısa görünür
      sy: iz([[t0, 0.16], [t1, 1]]),
    };
  };
  const direk = `<rect x="-1.2" y="-1.2" width="2.4" height="2.4" rx="0.5" fill="#2A2F35"/><circle r="0.7" fill="#F2C14E"/>`;
  const katmanlar: Katman[] = [
    kol(true),
    kol(false),
    { svg: direk, kutu: [-1.6, -1.6, 3.2, 3.2], x: 42.6, y: 40.6 },
    { svg: direk, kutu: [-1.6, -1.6, 3.2, 3.2], x: 61.4, y: 19.4 },
  ];
  // Uyarı lambaları: iki kırmızı sırayla yanar
  for (const [x, y] of [[37.6, 46.5], [66.4, 13.5]] as Nokta[]) {
    katmanlar.push({
      svg: `<rect x="-3" y="-1.6" width="6" height="3.2" rx="1.6" fill="#1B2026" stroke="#59626C" stroke-width="0.3"/><circle cx="-1.4" r="1" fill="#4A1512"/><circle cx="1.4" r="1" fill="#4A1512"/><path d="M-3 -5.6L3 -2.2M3 -5.6L-3 -2.2" stroke="#14181D" stroke-width="1.75" stroke-opacity="0.45"/><path d="M-3 -5.6L3 -2.2M3 -5.6L-3 -2.2" stroke="#D8342B" stroke-width="1.4"/><path d="M-2 -5.03L2 -2.77M2 -5.03L-2 -2.77" stroke="#FFFFFF" stroke-width="1.4"/>`,
      kutu: [-4, -7, 8, 9],
      x,
      y,
    });
    for (const [dx, faz] of [[-1.4, 0], [1.4, 0.5]]) {
      katmanlar.push({
        svg: `<defs>${yuvarlakGecis("p", [[0, "#FF3B30", 0.8], [0.4, "#FF3B30", 0.3], [1, "#FF3B30", 0]])}</defs><circle r="3.4" fill="url(#p)"/><circle r="1" fill="#FF5A4E"/>`,
        kutu: [-3.6, -3.6, 7.2, 7.2],
        x: x + dx,
        y,
        o: (t) => (((t * sureMs) / 900 + faz) % 1 < 0.5 ? 1 : 0),
      });
    }
  }
  if (b.tren) {
    const [r0, r1] = b.tren;
    const vagon = (y: number, lokomotif: boolean): string => {
      const c = lokomotif ? "#C9302C" : "#E9ECEF";
      return (
        `<g transform="translate(0 ${y})"><rect x="-3.7" y="-10.6" width="8.4" height="22" rx="1.6" fill="#000000" opacity="0.32"/>` +
        `<rect x="-4.1" y="-11" width="8.2" height="22" rx="${lokomotif ? 2.2 : 0.9}" fill="${c}" stroke="#14181D" stroke-width="0.3"/><rect x="-4.1" y="-11" width="1.3" height="22" fill="${ton(c, -0.22)}" opacity="0.7"/><rect x="2.8" y="-11" width="1.3" height="22" fill="${ton(c, -0.22)}" opacity="0.7"/>` +
        (lokomotif
          ? `<path d="M-3 8.2Q0 10.2 3 8.2L2.6 5.8H-2.6Z" fill="#14212B"/><circle cx="-2.6" cy="10" r="0.55" fill="#FFF6CF"/><circle cx="2.6" cy="10" r="0.55" fill="#FFF6CF"/><rect x="-1.8" y="-8" width="3.6" height="4" rx="0.5" fill="#8F1B17"/><rect x="-1.8" y="-2.6" width="3.6" height="4" rx="0.5" fill="#8F1B17"/><path d="M-4.1 3.6H4.1" stroke="#FFFFFF" stroke-width="0.8"/>`
          : `<rect x="-1.7" y="-8.4" width="3.4" height="3" rx="0.4" fill="#AEB6BE"/><rect x="-1.7" y="5.4" width="3.4" height="3" rx="0.4" fill="#AEB6BE"/><path d="M-4.1 0H4.1" stroke="#C9302C" stroke-width="1.1"/>`) +
        `</g>`
      );
    };
    katmanlar.push({
      svg: `<rect x="-0.6" y="-36" width="1.2" height="60" fill="#2A2F35"/>` + vagon(23, true) + vagon(0, false) + vagon(-23, false),
      kutu: [-5, -35, 10.6, 71],
      x: 52,
      y: (t) => -36 + 134 * sinirla((t - r0) / (r1 - r0), 0, 1),
      o: (t) => (t >= r0 && t <= r1 ? 1 : 0),
    });
  }
  return katmanlar;
}

// ---------------- Araçlar ve yayalar ----------------

function aracKatmanlari(arac: SahneArac, sureMs: number): { arac: Katman; rozet?: Katman } {
  const tip = arac.tip ?? "otomobil";
  const { L, W } = aracBoyutu(tip);
  const s = surusAl(arac.kareler);
  const govde = tasit(tip, BOYA[arac.renk], L, W);
  const alt: Katman[] = [];
  if (arac.far) {
    const menzil = (uzun: boolean) => (uzun ? farHuzmesi(L, W, 34, 7, 0.62) : farHuzmesi(L, W, 15, 3.8, 0.6));
    alt.push(
      { ...menzil(false), o: (t) => (farDurumu(arac, t) === "kisa" ? 1 : 0) },
      { ...menzil(true), o: (t) => (farDurumu(arac, t) === "uzun" ? 1 : 0) }
    );
  }
  alt.push(govde, { ...tasitIsigi(tip, "fren", L, W), o: (t) => (frenAcikMi(arac, t) ? 1 : 0) });
  if (arac.sinyal) {
    const { taraf, zaman } = arac.sinyal;
    const o = yanipSonme(sureMs, zaman[0], zaman[1]);
    if (taraf !== "sag") alt.push({ ...tasitIsigi(tip, "sinyalSol", L, W), o });
    if (taraf !== "sol") alt.push({ ...tasitIsigi(tip, "sinyalSag", L, W), o });
  }
  if (arac.cakar ?? (tip === "ambulans" || tip === "itfaiye" || tip === "polis")) {
    const yarim = (taraf: "sol" | "sag", kayma: number): Katman => ({
      ...cakarIsigi(tip, taraf, L, W),
      o: (t) => {
        const f = ((t * sureMs) / 520 + kayma) % 1;
        return f < 0.12 || (f > 0.2 && f < 0.34) ? 1 : 0;
      },
    });
    alt.push(yarim("sol", 0), yarim("sag", 0.5));
  }
  const moto = tip === "motosiklet";
  return {
    arac: { x: s.x, y: s.y, a: s.a, alt },
    rozet: arac.etiket
      ? { ...numaraRozeti(kacis(arac.etiket), moto ? 1.7 : 1.95), x: s.x, y: moto ? (t) => s.y(t) + (arac.rozetAltta ? 3.6 : -3.6) : s.y }
      : undefined,
  };
}

const YAYA_GIYSI = ["#E0574B", "#3E7DD8", "#8E5CC4", "#2C9C8F"];

function yayaKatmani(y: SahneYaya, sira: number): Katman {
  const s = surusHazirla(y.kareler, 0.5);
  const boy = y.cocuk ? 3 : 3.7;
  return {
    x: s.x,
    y: s.y,
    a: s.a,
    alt: yayaKatmanlari(
      y.cocuk
        ? { giysi: y.renk ?? (sira % 2 ? "#4FA3BD" : "#F0B323"), canta: sira % 2 ? "#E0574B" : "#3E7DD8", sac: "#6B3E22", pantolon: "#4A5568" }
        : { giysi: y.renk ?? YAYA_GIYSI[sira % YAYA_GIYSI.length] },
      boy,
      yurunenYol(y.kareler, s.x, s.y)
    ),
  };
}

// ---------------- Film ----------------

export function sahneFilmi(sahne: Sahne): Film {
  const sureMs = sureAl(sahne);
  const araclar = sahne.araclar.map((a) => aracKatmanlari(a, sureMs));
  return {
    w: SAHNE_GENISLIK,
    h: SAHNE_YUKSEKLIK,
    zemin: zeminIcerigiSvg(sahne),
    sureMs,
    bekleMs: BEKLEME_MS,
    perde: true,
    katmanlar: [
      ...(sahne.altEkler ?? []).filter((p) => p.zaman).map(primKatmani),
      ...(sahne.yayalar ?? []).map(yayaKatmani),
      ...araclar.map((a) => a.arac),
      ...(sahne.bariyer ? bariyerKatmanlari(sahne.bariyer, sureMs) : []),
      ...(sahne.polis ? [polisKatmani(sahne.polis)] : []),
      ...(sahne.trafikIsiklari ?? []).flatMap((ti) => isikKatmanlari(ti, sureMs)),
      ...araclar.flatMap((a) => (a.rozet ? [a.rozet] : [])),
      ...(sahne.ustEkler ?? []).map(primKatmani),
    ],
  };
}

/** Sahnenin t anındaki karesi (bilgisayarda önizleme ve testler; uygulamadaki katmanlarla aynı) */
export function sahneTamSvg(sahne: Sahne, t: number, olcek = 3): string {
  return filmSvg(sahneFilmi(sahne), sinirla(t, 0, 1), olcek);
}

// ---------------- Doğrulama yardımcıları ----------------

/** Araç gövdesini uzunluğu boyunca 3 daireyle yaklaşık temsil eder (çarpışma testleri için) */
export function aracDaireleri(arac: SahneArac, t: number): Array<{ x: number; y: number; r: number }> {
  const { x, y } = konumHesapla(arac.kareler, t);
  const a = aciHesapla(arac.kareler, t);
  const { L, W } = aracBoyutu(arac.tip);
  const r = W / 2;
  const ofset = Math.max(0.8, L / 2 - r);
  return [-ofset, 0, ofset].map((d) => ({ x: x + d * Math.cos(a), y: y + d * Math.sin(a), r }));
}

export function enYakinMesafe(a: Array<{ x: number; y: number; r: number }>, b: Array<{ x: number; y: number; r: number }>): number {
  let en = Infinity;
  for (const p of a) for (const q of b) en = Math.min(en, Math.hypot(p.x - q.x, p.y - q.y) - p.r - q.r);
  return en;
}
