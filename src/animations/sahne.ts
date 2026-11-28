/**
 * Premium Senaryo Sahnesi Motoru (v2) — saf geometri ve vektörel SVG üreteci, sıfır runtime import.
 *
 * Kuşbakışı 2D sahne (100 x 60 birim). İki katmanlı render mimarisi:
 *  1) zeminSvg(sahne): Dokulu asfalt, kaldırım, bordür, çim, ağaçlar, şeritler, levhalar (1 kez çizilir).
 *  2) hareketliSvg(sahne, t): Gradyanlı/gölgeli araçlar, sinyal/fren/far/çakar, yürüyen yayalar,
 *     değişen trafik ışıkları, kapanan bariyer, uyarılar (her karede hafifçe güncellenir).
 *  3) sahneTamSvg(sahne, t): İki katmanı birleştirir (Node PNG önizleme ve testler için birebir aynı çıktı).
 *
 * Yön kuralı: Türkiye'de sağdan trafik. Doğuya (+X) giden aracın şeridi yolun alt yarısıdır.
 */

export type Nokta = [number, number];
/** Zaman anahtarı: [t (0..1), x, y] */
export type KF = [number, number, number];
export type AracRengi = "yesil" | "kirmizi" | "mavi" | "sari" | "beyaz" | "turuncu" | "mor";
export type AracTipi = "otomobil" | "ambulans" | "itfaiye" | "polis" | "kamyon" | "traktor" | "motosiklet" | "servis";

export const SAHNE_GENISLIK = 100;
export const SAHNE_YUKSEKLIK = 60;
export const ARAC_UZUNLUK = 9.2;
export const ARAC_GENISLIK = 4.6;
export const YAYA_YARICAP = 1.5;
export const COCUK_YARICAP = 1.2;

export const SAHNE_RENK = {
  arkaplan: "#1E293B",
  yol: "#30353B",
  yolAcik: "#3B424B",
  cizgi: "#ECEAE4",
  sari: "#F5C443",
  yaya: "#F8FAFC",
  cocuk: "#FDE68A",
  ada: "#2F6E42",
  cim: "#2B5B3A",
  cimAcik: "#356E47",
  kaldirim: "#6E7681",
  kaldirimAcik: "#8B949E",
  govdeKenar: "#0B1220",
  cam: "#121D27",
  camAcik: "#2B4657",
  sinyal: "#FFAE1F",
  fren: "#FF3B30",
  uyari: "#EF4444",
  arac: {
    yesil: "#10B981",
    kirmizi: "#EF4444",
    mavi: "#3B82F6",
    sari: "#F59E0B",
    beyaz: "#E5E7EB",
    turuncu: "#F97316",
    mor: "#8B5CF6",
  },
} as const;

const BOYALAR: Record<AracRengi, { koyu: string; ana: string; acik: string; tavan: string }> = {
  yesil: { koyu: "#065F46", ana: "#10B981", acik: "#6EE7B7", tavan: "#059669" },
  kirmizi: { koyu: "#991B1B", ana: "#EF4444", acik: "#FCA5A5", tavan: "#DC2626" },
  mavi: { koyu: "#1E40AF", ana: "#3B82F6", acik: "#93C5FD", tavan: "#2563EB" },
  sari: { koyu: "#B45309", ana: "#F59E0B", acik: "#FDE68A", tavan: "#D97706" },
  beyaz: { koyu: "#9CA3AF", ana: "#E5E7EB", acik: "#FFFFFF", tavan: "#D1D5DB" },
  turuncu: { koyu: "#9A3412", ana: "#F97316", acik: "#FDBA74", tavan: "#EA580C" },
  mor: { koyu: "#5B21B6", ana: "#8B5CF6", acik: "#C4B5FD", tavan: "#7C3AED" },
};

export type Prim =
  | { tip: "rect"; x: number; y: number; w: number; h: number; dolgu: string; kenar?: string; kenarKalinlik?: number; opaklik?: number }
  | { tip: "cizgi"; x1: number; y1: number; x2: number; y2: number; renk: string; kalinlik: number; kesik?: string; opaklik?: number }
  | { tip: "daire"; cx: number; cy: number; r: number; dolgu?: string; kenar?: string; kenarKalinlik?: number; opaklik?: number }
  | { tip: "cokgen"; noktalar: Nokta[]; dolgu: string; kenar?: string; kenarKalinlik?: number; opaklik?: number }
  | { tip: "metin"; x: number; y: number; s: string; boyut: number; renk: string; hizala?: "start" | "middle" | "end"; kalin?: boolean; opaklik?: number };

/** `zaman` verilirse yalnızca bu t aralığında görünür */
export type SahnePrim = Prim & { zaman?: [number, number] };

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

const EPS = 1e-9;
const n = (v: number) => String(Math.round(v * 100) / 100);

function kacis(s: string): string {
  return s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
}

function rastgele(tohum: number): () => number {
  let a = tohum >>> 0;
  return () => {
    a = (a + 0x6d2b79f5) >>> 0;
    let t = a;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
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

function durgunMu(a: KF, b: KF): boolean {
  return Math.abs(a[1] - b[1]) < EPS && Math.abs(a[2] - b[2]) < EPS;
}

function gecis(u: number, girisYumusak: boolean, cikisYumusak: boolean): number {
  if (girisYumusak && cikisYumusak) return u * u * (3 - 2 * u);
  if (girisYumusak) return u * u;
  if (cikisYumusak) return 1 - (1 - u) * (1 - u);
  return u;
}

/**
 * Zaman anahtarlarından t anındaki konum.
 * Duruştan kalkış / durmaya yaklaşış yumuşatılır; sabit hızlı geçişler doğrusal kalır.
 */
export function konumHesapla(kareler: KF[], t: number): { x: number; y: number } {
  const nLen = kareler.length;
  if (nLen === 0) return { x: 0, y: 0 };
  if (nLen === 1 || t <= kareler[0][0]) return { x: kareler[0][1], y: kareler[0][2] };
  if (t >= kareler[nLen - 1][0]) return { x: kareler[nLen - 1][1], y: kareler[nLen - 1][2] };

  let i = 0;
  while (i < nLen - 2 && t > kareler[i + 1][0]) i++;
  const a = kareler[i];
  const b = kareler[i + 1];
  const sure = b[0] - a[0];
  const u = sure <= EPS ? 1 : (t - a[0]) / sure;
  const girisYumusak = i === 0 || durgunMu(kareler[i - 1], a);
  const cikisYumusak = i === nLen - 2 || durgunMu(b, kareler[i + 2]);
  const e = gecis(u, girisYumusak, cikisYumusak);
  return { x: a[1] + (b[1] - a[1]) * e, y: a[2] + (b[2] - a[2]) * e };
}

/** Bakış yönü (radyan). Küçük bir pencerede ortalama hız yönü alınır; dururken son hareket yönü korunur. */
export function aciHesapla(kareler: KF[], t: number): number {
  const h = 0.035;
  const p1 = konumHesapla(kareler, Math.min(1, t + h));
  const p0 = konumHesapla(kareler, Math.max(0, t - h));
  const dx = p1.x - p0.x;
  const dy = p1.y - p0.y;
  if (Math.hypot(dx, dy) > 1e-3) return Math.atan2(dy, dx);

  const yon = (j: number) => Math.atan2(kareler[j + 1][2] - kareler[j][2], kareler[j + 1][1] - kareler[j][1]);
  const hareketli = (j: number) => !durgunMu(kareler[j], kareler[j + 1]);
  let simdiki = -1;
  for (let j = 0; j < kareler.length - 1; j++) if (kareler[j][0] <= t) simdiki = j;
  for (let j = simdiki; j >= 0; j--) if (hareketli(j)) return yon(j);
  for (let j = 0; j < kareler.length - 1; j++) if (hareketli(j)) return yon(j);
  return 0;
}

export function sinyalAcikMi(arac: SahneArac, t: number): boolean {
  if (!arac.sinyal) return false;
  const [t0, t1] = arac.sinyal.zaman;
  if (t < t0 || t > t1) return false;
  return Math.floor(t * 24) % 2 === 0;
}

function frenAcikMi(arac: SahneArac, t: number): boolean {
  if (arac.fren) return t >= arac.fren[0] && t <= arac.fren[1];
  const k = arac.kareler;
  if (k.length < 3) return false;
  // Araç hareket edip duraklama segmentine giriyorsa ya da duruyorsa fren ışığı yansın
  const dt = 0.025;
  const p0 = konumHesapla(k, Math.max(0, t - dt));
  const p1 = konumHesapla(k, t);
  const p2 = konumHesapla(k, Math.min(1, t + dt));
  const vOnce = Math.hypot(p1.x - p0.x, p1.y - p0.y);
  const vSonra = Math.hypot(p2.x - p1.x, p2.y - p1.y);
  // Başlangıçta hareketsiz olan araçta değil, önceden gelip durmuşsa veya hız kesiyorsa
  const basladiMi = Math.hypot(p1.x - k[0][1], p1.y - k[0][2]) > 1.5;
  if (!basladiMi) return false;
  return (vSonra < 0.06 && t < 0.96) || (vOnce > 0.25 && vSonra < vOnce * 0.72);
}

function farDurumu(arac: SahneArac, t: number): "kisa" | "uzun" | null {
  if (!arac.far) return null;
  if (typeof arac.far === "string") return arac.far;
  let aktif: "kisa" | "uzun" = arac.far[0][1];
  for (const [z, d] of arac.far) if (t >= z) aktif = d;
  return aktif;
}

function gorunur(p: SahnePrim, t: number): boolean {
  return !p.zaman || (t >= p.zaman[0] && t <= p.zaman[1]);
}

// ---------------- Prim -> SVG ----------------

function primSvg(p: Prim): string {
  const ac = p.opaklik === undefined ? "" : ` opacity="${n(p.opaklik)}"`;
  switch (p.tip) {
    case "rect":
      return `<rect x="${n(p.x)}" y="${n(p.y)}" width="${n(p.w)}" height="${n(p.h)}" rx="0.4" fill="${p.dolgu}"${p.kenar ? ` stroke="${p.kenar}" stroke-width="${n(p.kenarKalinlik ?? 0.3)}"` : ""}${ac}/>`;
    case "cizgi":
      return `<line x1="${n(p.x1)}" y1="${n(p.y1)}" x2="${n(p.x2)}" y2="${n(p.y2)}" stroke="${p.renk}" stroke-width="${n(p.kalinlik)}" stroke-linecap="round"${p.kesik ? ` stroke-dasharray="${p.kesik}"` : ""}${ac}/>`;
    case "daire":
      return `<circle cx="${n(p.cx)}" cy="${n(p.cy)}" r="${n(p.r)}" fill="${p.dolgu ?? "none"}"${p.kenar ? ` stroke="${p.kenar}" stroke-width="${n(p.kenarKalinlik ?? 0.3)}"` : ""}${ac}/>`;
    case "cokgen":
      return `<polygon points="${p.noktalar.map((pt) => `${n(pt[0])},${n(pt[1])}`).join(" ")}" fill="${p.dolgu}"${p.kenar ? ` stroke="${p.kenar}" stroke-width="${n(p.kenarKalinlik ?? 0.3)}"` : ""}${ac}/>`;
    case "metin":
      return `<text x="${n(p.x)}" y="${n(p.y)}" font-size="${n(p.boyut)}" fill="${p.renk}" text-anchor="${p.hizala ?? "start"}" font-family="Arial, sans-serif"${p.kalin ? ' font-weight="bold"' : ""}>${kacis(p.s)}</text>`;
  }
}

// ---------------- Peyzaj & Levha Yardımcıları ----------------

function agacSvg(cx: number, cy: number, r: number, gece = false): string {
  const c1 = gece ? "#132A1C" : "#1F4D2E";
  const c2 = gece ? "#1A3825" : "#2D6A3E";
  const c3 = gece ? "#244932" : "#3E8B52";
  return (
    `<circle cx="${n(cx + 0.7)}" cy="${n(cy + 0.9)}" r="${n(r)}" fill="#000000" opacity="0.28"/>` +
    `<circle cx="${n(cx)}" cy="${n(cy)}" r="${n(r)}" fill="${c1}"/>` +
    `<circle cx="${n(cx - r * 0.2)}" cy="${n(cy - r * 0.18)}" r="${n(r * 0.78)}" fill="${c2}"/>` +
    `<circle cx="${n(cx - r * 0.32)}" cy="${n(cy - r * 0.3)}" r="${n(r * 0.45)}" fill="${c3}" opacity="0.8"/>`
  );
}

function bordurYatay(x0: number, x1: number, y: number, kirmiziBeyaz = false): string {
  const h = 0.85;
  if (!kirmiziBeyaz) {
    return `<rect x="${n(x0)}" y="${n(y)}" width="${n(x1 - x0)}" height="${h}" fill="#9CA3AF" opacity="0.7"/>`;
  }
  let s = "";
  const parca = 3.2;
  let k = 0;
  for (let x = x0; x < x1 - 0.1; x += parca) {
    const w = Math.min(parca, x1 - x);
    s += `<rect x="${n(x)}" y="${n(y)}" width="${n(w)}" height="${h}" fill="${k % 2 === 0 ? "#D4483E" : "#ECEAE4"}"/>`;
    k++;
  }
  return s;
}

function asfaltBenek(x0: number, y0: number, w: number, h: number, tohum: number, adet: number): string {
  const r = rastgele(tohum);
  let s = "";
  for (let i = 0; i < adet; i++) {
    const acik = r() < 0.45;
    s += `<circle cx="${n(x0 + r() * w)}" cy="${n(y0 + r() * h)}" r="${n(0.16 + r() * 0.28)}" fill="${acik ? "#FFFFFF" : "#000000"}" opacity="${n(acik ? 0.04 : 0.09)}"/>`;
  }
  return s;
}

function okSvg(x: number, y: number, aciDeg: number, opaklik = 0.52): string {
  return (
    `<g transform="translate(${n(x)} ${n(y)}) rotate(${n(aciDeg)})" opacity="${n(opaklik)}">` +
    `<path d="M-3.2 0 L1.8 0 M0.4 -1.4 L2.4 0 L0.4 1.4" fill="none" stroke="#ECEAE4" stroke-width="0.7" stroke-linecap="round" stroke-linejoin="round"/>` +
    `</g>`
  );
}

function levhaSvg(l: SahneLevha): string {
  const tr = `translate(${n(l.x)} ${n(l.y)})${l.aci ? ` rotate(${n(l.aci)})` : ""}`;
  let ic = "";
  switch (l.tip) {
    case "dur": {
      const pts = Array.from({ length: 8 }, (_, i) => {
        const a = Math.PI / 8 + (i * Math.PI) / 4;
        return `${n(3.1 * Math.cos(a))},${n(3.1 * Math.sin(a))}`;
      }).join(" ");
      ic =
        `<circle cx="0.3" cy="0.4" r="3.2" fill="#000000" opacity="0.35"/>` +
        `<polygon points="${pts}" fill="#DC2626" stroke="#FFFFFF" stroke-width="0.45"/>` +
        `<text x="0" y="0.85" font-size="2.1" fill="#FFFFFF" text-anchor="middle" font-family="Arial, sans-serif" font-weight="bold">DUR</text>`;
      break;
    }
    case "yol-ver":
      ic =
        `<polygon points="0,3.3 -3.2,-2.3 3.2,-2.3" fill="#FFFFFF" stroke="#DC2626" stroke-width="0.9" stroke-linejoin="round"/>`;
      break;
    case "ana-yol":
      ic =
        `<polygon points="0,-3.2 3.2,0 0,3.2 -3.2,0" fill="#FFFFFF" stroke="#111827" stroke-width="0.3"/>` +
        `<polygon points="0,-2.0 2.0,0 0,2.0 -2.0,0" fill="#FACC15"/>`;
      break;
    case "sollama-yasak":
      ic =
        `<circle cx="0" cy="0" r="3.1" fill="#FFFFFF" stroke="#DC2626" stroke-width="0.75"/>` +
        `<rect x="-1.8" y="-0.9" width="1.4" height="1.9" rx="0.3" fill="#DC2626"/>` +
        `<rect x="0.4" y="-0.9" width="1.4" height="1.9" rx="0.3" fill="#111827"/>`;
      break;
    case "park-yasak":
      ic =
        `<circle cx="0" cy="0" r="3.1" fill="#1D4ED8" stroke="#DC2626" stroke-width="0.75"/>` +
        `<line x1="-2.1" y1="-2.1" x2="2.1" y2="2.1" stroke="#DC2626" stroke-width="0.8"/>`;
      break;
    case "duraklama-yasak":
      ic =
        `<circle cx="0" cy="0" r="3.1" fill="#1D4ED8" stroke="#DC2626" stroke-width="0.75"/>` +
        `<line x1="-2.1" y1="-2.1" x2="2.1" y2="2.1" stroke="#DC2626" stroke-width="0.75"/>` +
        `<line x1="-2.1" y1="2.1" x2="2.1" y2="-2.1" stroke="#DC2626" stroke-width="0.75"/>`;
      break;
    case "yaya":
      ic =
        `<rect x="-2.9" y="-2.9" width="5.8" height="5.8" rx="0.7" fill="#2563EB" stroke="#FFFFFF" stroke-width="0.35"/>` +
        `<polygon points="0,-2.1 2.2,1.9 -2.2,1.9" fill="#FFFFFF"/>` +
        `<circle cx="0" cy="-0.6" r="0.45" fill="#111827"/><line x1="0" y1="-0.1" x2="0" y2="1.2" stroke="#111827" stroke-width="0.45"/>`;
      break;
    case "okul":
      ic =
        `<polygon points="0,-3.1 3.1,2.4 -3.1,2.4" fill="#FEF08A" stroke="#DC2626" stroke-width="0.7" stroke-linejoin="round"/>` +
        `<circle cx="-0.7" cy="-0.4" r="0.45" fill="#111827"/><circle cx="0.8" cy="-0.1" r="0.4" fill="#111827"/>` +
        `<line x1="-0.7" y1="0.1" x2="-0.7" y2="1.7" stroke="#111827" stroke-width="0.45"/>` +
        `<line x1="0.8" y1="0.3" x2="0.8" y2="1.7" stroke="#111827" stroke-width="0.4"/>`;
      break;
    case "donel":
      ic =
        `<circle cx="0" cy="0" r="3.0" fill="#2563EB" stroke="#FFFFFF" stroke-width="0.35"/>` +
        `<circle cx="0" cy="0" r="1.5" fill="none" stroke="#FFFFFF" stroke-width="0.55" stroke-dasharray="2.3 1.0"/>`;
      break;
    case "dar-yol":
      ic =
        `<polygon points="0,-3.1 3.1,2.4 -3.1,2.4" fill="#FFFFFF" stroke="#DC2626" stroke-width="0.7" stroke-linejoin="round"/>` +
        `<path d="M-1.2 1.6 L-0.7 0.2 L-0.7 -1.2 M1.2 1.6 L0.7 0.2 L0.7 -1.2" fill="none" stroke="#111827" stroke-width="0.5"/>`;
      break;
    case "egim":
      ic =
        `<polygon points="0,-3.1 3.1,2.4 -3.1,2.4" fill="#FFFFFF" stroke="#DC2626" stroke-width="0.7" stroke-linejoin="round"/>` +
        `<polygon points="-1.7,1.6 1.7,1.6 1.7,0.1" fill="#111827"/>`;
      break;
    case "engelli":
      ic =
        `<rect x="-2.9" y="-2.9" width="5.8" height="5.8" rx="0.7" fill="#1D4ED8" stroke="#FFFFFF" stroke-width="0.35"/>` +
        `<text x="0" y="1.2" font-size="3.4" fill="#FFFFFF" text-anchor="middle" font-family="Arial, sans-serif" font-weight="bold">P</text>`;
      break;
  }
  return `<g transform="${tr}">${ic}</g>`;
}

// ---------------- Katman 1: Zengin Zemin SVG ----------------

export function zeminIcerigiSvg(sahne: Sahne): string {
  const gece = sahne.zemin === "gece-yol";
  const cimAna = gece ? "#14241B" : SAHNE_RENK.cim;
  const cimAcik = gece ? "#1A2E22" : SAHNE_RENK.cimAcik;
  const yolKoyu = gece ? "#1A1E24" : "#2B3036";
  const yolAcik = gece ? "#232830" : "#373D45";
  const kaldirim = gece ? "#363D47" : SAHNE_RENK.kaldirim;

  let s =
    `<defs>` +
    `<linearGradient id="sg_cim" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="${cimAna}"/><stop offset="1" stop-color="${cimAcik}"/></linearGradient>` +
    `<linearGradient id="sg_yol" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${yolKoyu}"/><stop offset="0.5" stop-color="${yolAcik}"/><stop offset="1" stop-color="${yolKoyu}"/></linearGradient>` +
    `<linearGradient id="sg_yol_d" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="${yolKoyu}"/><stop offset="0.5" stop-color="${yolAcik}"/><stop offset="1" stop-color="${yolKoyu}"/></linearGradient>` +
    `</defs>` +
    `<rect x="0" y="0" width="100" height="60" fill="url(#sg_cim)"/>`;

  const kesik = (x1: number, y1: number, x2: number, y2: number, renk = SAHNE_RENK.cizgi) =>
    `<line x1="${n(x1)}" y1="${n(y1)}" x2="${n(x2)}" y2="${n(y2)}" stroke="${renk}" stroke-width="0.55" stroke-dasharray="3.2 2.8" opacity="0.88"/>`;
  const duz = (x1: number, y1: number, x2: number, y2: number, renk = SAHNE_RENK.cizgi, k = 0.45, op = 0.85) =>
    `<line x1="${n(x1)}" y1="${n(y1)}" x2="${n(x2)}" y2="${n(y2)}" stroke="${renk}" stroke-width="${n(k)}" opacity="${n(op)}"/>`;

  switch (sahne.zemin) {
    case "duz-yol":
    case "gece-yol": {
      s +=
        `<rect x="0" y="17.5" width="100" height="25" fill="${kaldirim}"/>` +
        `<rect x="0" y="20.5" width="100" height="19" fill="url(#sg_yol)"/>` +
        asfaltBenek(0, 20.5, 100, 19, 101, 70) +
        bordurYatay(0, 100, 20.1) +
        bordurYatay(0, 100, 39.1) +
        duz(0, 21.4, 100, 21.4, SAHNE_RENK.cizgi, 0.35, 0.55) +
        duz(0, 38.6, 100, 38.6, SAHNE_RENK.cizgi, 0.35, 0.55) +
        kesik(0, 30, 100, 30) +
        okSvg(16, 34.5, 0, 0.32) +
        okSvg(84, 25.5, 180, 0.32) +
        agacSvg(10, 8, 4.2, gece) +
        agacSvg(32, 6, 3.6, gece) +
        agacSvg(76, 8, 4.4, gece) +
        agacSvg(92, 52, 4.2, gece) +
        agacSvg(14, 52, 3.8, gece);
      break;
    }

    case "iki-serit": {
      s +=
        `<rect x="0" y="14.5" width="100" height="31" fill="${kaldirim}"/>` +
        `<rect x="0" y="17.5" width="100" height="25" fill="url(#sg_yol)"/>` +
        asfaltBenek(0, 17.5, 100, 25, 202, 80) +
        bordurYatay(0, 100, 17.0, false) +
        bordurYatay(0, 100, 42.1, false) +
        duz(0, 18.6, 100, 18.6, SAHNE_RENK.cizgi, 0.45, 0.8) +
        duz(0, 41.4, 100, 41.4, SAHNE_RENK.cizgi, 0.45, 0.8) +
        kesik(0, 30, 100, 30) +
        okSvg(18, 24, 0, 0.35) +
        okSvg(18, 36, 0, 0.35) +
        okSvg(80, 24, 0, 0.35) +
        okSvg(80, 36, 0, 0.35) +
        agacSvg(12, 6.5, 3.8) +
        agacSvg(54, 6, 4.0) +
        agacSvg(88, 7, 3.6) +
        agacSvg(26, 53, 3.8) +
        agacSvg(72, 53.5, 4.0);
      break;
    }

    case "kavsak": {
      s +=
        `<rect x="0" y="18" width="100" height="24" fill="${kaldirim}"/>` +
        `<rect x="38" y="0" width="24" height="60" fill="${kaldirim}"/>` +
        `<rect x="0" y="21" width="100" height="18" fill="url(#sg_yol)"/>` +
        `<rect x="41" y="0" width="18" height="60" fill="url(#sg_yol_d)"/>` +
        `<rect x="40.5" y="20.5" width="19" height="19" fill="${yolAcik}"/>` +
        asfaltBenek(0, 21, 100, 18, 303, 55) +
        asfaltBenek(41, 0, 18, 60, 304, 45) +
        duz(0, 21.5, 40.5, 21.5, SAHNE_RENK.cizgi, 0.3, 0.5) +
        duz(59.5, 21.5, 100, 21.5, SAHNE_RENK.cizgi, 0.3, 0.5) +
        duz(0, 38.5, 40.5, 38.5, SAHNE_RENK.cizgi, 0.3, 0.5) +
        duz(59.5, 38.5, 100, 38.5, SAHNE_RENK.cizgi, 0.3, 0.5) +
        kesik(0, 30, 40, 30) +
        kesik(60, 30, 100, 30) +
        kesik(50, 0, 50, 20) +
        kesik(50, 40, 50, 60) +
        agacSvg(12, 8, 4.2) +
        agacSvg(88, 8, 4.2) +
        agacSvg(12, 52, 4.0) +
        agacSvg(88, 52, 4.0);
      break;
    }

    case "t-kavsak": {
      s +=
        `<rect x="0" y="18" width="100" height="24" fill="${kaldirim}"/>` +
        `<rect x="38" y="30" width="24" height="30" fill="${kaldirim}"/>` +
        `<rect x="0" y="21" width="100" height="18" fill="url(#sg_yol)"/>` +
        `<rect x="41" y="30" width="18" height="30" fill="url(#sg_yol_d)"/>` +
        `<rect x="40.5" y="21" width="19" height="18.5" fill="${yolAcik}"/>` +
        asfaltBenek(0, 21, 100, 18, 404, 55) +
        asfaltBenek(41, 39, 18, 21, 405, 25) +
        bordurYatay(0, 100, 20.2) +
        kesik(0, 30, 100, 30) +
        kesik(50, 40, 50, 60) +
        duz(41, 39.5, 59, 39.5, SAHNE_RENK.cizgi, 0.65, 0.85) +
        agacSvg(14, 8.5, 4.3) +
        agacSvg(50, 8, 4.5) +
        agacSvg(84, 8.5, 4.1) +
        agacSvg(16, 52, 4.0) +
        agacSvg(84, 52, 4.0);
      break;
    }

    case "yaya-gecidi": {
      s +=
        `<rect x="0" y="15.5" width="100" height="29" fill="${kaldirim}"/>` +
        `<rect x="0" y="21" width="100" height="18" fill="url(#sg_yol)"/>` +
        asfaltBenek(0, 21, 100, 18, 505, 65) +
        bordurYatay(0, 42, 20.2, true) +
        bordurYatay(58, 100, 20.2, true) +
        bordurYatay(0, 42, 39.0, true) +
        bordurYatay(58, 100, 39.0, true) +
        kesik(0, 30, 42, 30) +
        kesik(58, 30, 100, 30) +
        duz(42.2, 30.5, 42.2, 38.6, SAHNE_RENK.cizgi, 0.75, 0.9);
      for (let y = 22.1; y <= 37.5; y += 2.9) {
        s += `<rect x="44" y="${n(y)}" width="12" height="1.75" rx="0.3" fill="${SAHNE_RENK.cizgi}" opacity="0.95"/>`;
      }
      s += agacSvg(12, 7, 4.0) + agacSvg(86, 7, 4.2) + agacSvg(14, 53, 3.8) + agacSvg(84, 53, 4.0);
      break;
    }

    case "donel-kavsak": {
      s +=
        `<rect x="0" y="18.5" width="100" height="23" fill="${kaldirim}"/>` +
        `<rect x="38.5" y="0" width="23" height="60" fill="${kaldirim}"/>` +
        `<circle cx="50" cy="30" r="17.8" fill="${kaldirim}"/>` +
        `<rect x="0" y="21" width="100" height="18" fill="url(#sg_yol)"/>` +
        `<rect x="41" y="0" width="18" height="60" fill="url(#sg_yol_d)"/>` +
        `<circle cx="50" cy="30" r="15.4" fill="${yolAcik}"/>` +
        asfaltBenek(36, 16, 28, 28, 606, 40) +
        kesik(0, 30, 34, 30) +
        kesik(66, 30, 100, 30) +
        kesik(50, 0, 50, 14) +
        kesik(50, 46, 50, 60) +
        `<circle cx="50" cy="30" r="11.6" fill="none" stroke="${SAHNE_RENK.cizgi}" stroke-width="0.45" stroke-dasharray="2.5 2.5" opacity="0.55"/>` +
        `<circle cx="50" cy="30" r="8.2" fill="#8B949E"/>` +
        `<circle cx="50" cy="30" r="7.2" fill="${SAHNE_RENK.ada}" stroke="#ECEAE4" stroke-width="0.4"/>` +
        agacSvg(50, 30, 3.4) +
        agacSvg(12, 8, 4.0) +
        agacSvg(88, 8, 4.0) +
        agacSvg(12, 52, 4.0) +
        agacSvg(88, 52, 4.0);
      break;
    }

    case "hemzemin": {
      s +=
        `<rect x="0" y="18" width="100" height="24" fill="${kaldirim}"/>` +
        `<rect x="0" y="21" width="100" height="18" fill="url(#sg_yol)"/>` +
        asfaltBenek(0, 21, 100, 18, 707, 55) +
        `<rect x="46" y="0" width="12" height="60" fill="#4B443C" opacity="0.75"/>`;
      // Ahşap traversler
      for (let y = 1; y < 60; y += 3.2) {
        s += `<rect x="46.6" y="${n(y)}" width="10.8" height="1.2" rx="0.2" fill="#6D4C41"/>`;
      }
      // Çelik raylar
      s +=
        `<rect x="48.5" y="0" width="0.85" height="60" fill="#CBD5E1"/>` +
        `<rect x="54.6" y="0" width="0.85" height="60" fill="#CBD5E1"/>` +
        kesik(0, 30, 42, 30) +
        kesik(62, 30, 100, 30) +
        duz(41.5, 30.5, 41.5, 38.6, SAHNE_RENK.cizgi, 0.85, 0.95) +
        agacSvg(14, 8, 4.0) +
        agacSvg(84, 8, 4.0) +
        agacSvg(14, 52, 4.0) +
        agacSvg(84, 52, 4.0);
      break;
    }

    case "otoyol-katilim": {
      s +=
        `<rect x="0" y="13.5" width="100" height="28" fill="${kaldirim}"/>` +
        `<rect x="0" y="16" width="100" height="23" fill="url(#sg_yol)"/>` +
        // Alttan katılan rampa + hızlanma şeridi
        `<polygon points="0,56 30,39 74,39 62,48 0,60" fill="${kaldirim}"/>` +
        `<polygon points="0,52 28,38.5 72,38.5 60,46.5 0,58" fill="url(#sg_yol)"/>` +
        asfaltBenek(0, 16, 100, 23, 808, 65) +
        duz(0, 17, 100, 17, SAHNE_RENK.cizgi, 0.45, 0.85) +
        kesik(0, 27.5, 100, 27.5) +
        duz(0, 38.2, 26, 38.2, SAHNE_RENK.cizgi, 0.45, 0.85) +
        kesik(26, 38.2, 68, 38.2) +
        duz(68, 38.2, 100, 38.2, SAHNE_RENK.cizgi, 0.45, 0.85) +
        okSvg(16, 22, 0, 0.38) +
        okSvg(16, 33, 0, 0.38) +
        okSvg(84, 22, 0, 0.38) +
        okSvg(84, 33, 0, 0.38) +
        agacSvg(18, 6, 3.8) +
        agacSvg(70, 6, 4.0) +
        agacSvg(86, 52, 4.2);
      break;
    }

    case "dar-kopru": {
      // Mavi dere/vadi + ortada daralan tek şeritli köprü
      s +=
        `<rect x="34" y="0" width="32" height="60" fill="#1E4E6E"/>` +
        `<rect x="36" y="0" width="28" height="60" fill="#25638A" opacity="0.7"/>` +
        `<path d="M0 20 L30 20 L36 24.5 L64 24.5 L70 20 L100 20 L100 40 L70 40 L64 35.5 L36 35.5 L30 40 L0 40 Z" fill="url(#sg_yol)"/>` +
        `<rect x="35" y="23.2" width="30" height="1.5" fill="#9CA3AF" stroke="#374151" stroke-width="0.3"/>` +
        `<rect x="35" y="35.3" width="30" height="1.5" fill="#9CA3AF" stroke="#374151" stroke-width="0.3"/>` +
        asfaltBenek(0, 21, 100, 18, 909, 55) +
        kesik(0, 30, 28, 30) +
        kesik(72, 30, 100, 30) +
        agacSvg(12, 8, 4.0) +
        agacSvg(88, 8, 4.0) +
        agacSvg(12, 52, 4.0) +
        agacSvg(88, 52, 4.0);
      break;
    }

    case "egimli-yol": {
      s +=
        `<rect x="0" y="18" width="100" height="24" fill="${kaldirim}"/>` +
        `<rect x="0" y="22.5" width="100" height="15" fill="url(#sg_yol)"/>` +
        asfaltBenek(0, 22.5, 100, 15, 955, 55) +
        bordurYatay(0, 100, 21.8) +
        bordurYatay(0, 100, 37.5) +
        // Yokuş yukarı okları (soldan sağa çıkış)
        `<text x="16" y="14" font-size="3.1" fill="#FDE68A" font-family="Arial, sans-serif" font-weight="bold">YOKUŞ ÇIKIŞ →</text>` +
        `<text x="84" y="14" font-size="3.1" fill="#FCA5A5" text-anchor="end" font-family="Arial, sans-serif" font-weight="bold">← İNİŞ</text>` +
        okSvg(22, 30, 0, 0.25) +
        okSvg(50, 30, 0, 0.25) +
        okSvg(78, 30, 0, 0.25) +
        agacSvg(10, 52, 4.0) +
        agacSvg(30, 52, 3.6) +
        agacSvg(72, 52, 3.6) +
        agacSvg(90, 52, 4.0);
      break;
    }
  }

  // Zamanı olmayan (statik) alt ekler zemine gömülür
  for (const p of sahne.altEkler ?? []) {
    if (!p.zaman) s += primSvg(p);
  }
  // Levhalar da statiktir
  for (const l of sahne.levhalar ?? []) {
    s += levhaSvg(l);
  }
  return s;
}

export function zeminSvg(sahne: Sahne): string {
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${SAHNE_GENISLIK} ${SAHNE_YUKSEKLIK}">${zeminIcerigiSvg(sahne)}</svg>`;
}

// ---------------- Katman 2: Premium Araçlar, Yayalar ve Dinamik Öğeler ----------------

function aracSvgParcasi(arac: SahneArac, t: number, idx: number): string {
  const { x, y } = konumHesapla(arac.kareler, t);
  const a = aciHesapla(arac.kareler, t);
  const deg = (a * 180) / Math.PI;
  const b = BOYALAR[arac.renk];
  const tip = arac.tip ?? "otomobil";
  const { L, W } = aracBoyutu(tip);
  const hl = L / 2;
  const hw = W / 2;
  const on = `v${idx}`;

  const sinyalYan = sinyalAcikMi(arac, t);
  const sinyalTaraf = sinyalYan && arac.sinyal ? arac.sinyal.taraf : null;
  const frenYan = frenAcikMi(arac, t);
  const far = farDurumu(arac, t);
  const cakarAktif = arac.cakar ?? (tip === "ambulans" || tip === "itfaiye" || tip === "polis");
  const cakarFaz = Math.floor(t * 28) % 2 === 0;

  let ic =
    `<defs>` +
    `<linearGradient id="${on}g" x1="0" y1="0" x2="0" y2="1">` +
    `<stop offset="0" stop-color="${b.koyu}"/><stop offset="0.22" stop-color="${b.ana}"/>` +
    `<stop offset="0.5" stop-color="${b.acik}"/><stop offset="0.78" stop-color="${b.ana}"/>` +
    `<stop offset="1" stop-color="${b.koyu}"/></linearGradient>` +
    `<linearGradient id="${on}c" x1="0" y1="0" x2="1" y2="0">` +
    `<stop offset="0" stop-color="${SAHNE_RENK.cam}"/><stop offset="1" stop-color="${SAHNE_RENK.camAcik}"/></linearGradient>` +
    `</defs>`;

  // Gece far konisi (aracın önünde, gövdenin altında)
  if (far) {
    const uzun = far === "uzun";
    const menzil = uzun ? 28 : 13;
    const acilma = uzun ? 8.5 : 4.8;
    const op = uzun ? 0.34 : 0.24;
    ic +=
      `<polygon points="${n(hl - 0.3)},${n(-hw + 0.6)} ${n(hl + menzil)},${n(-acilma)} ${n(hl + menzil)},${n(acilma)} ${n(hl - 0.3)},${n(hw - 0.6)}" fill="#FEF9C3" opacity="${op}"/>` +
      `<polygon points="${n(hl - 0.3)},${n(-hw + 0.9)} ${n(hl + menzil * 0.6)},${n(-acilma * 0.55)} ${n(hl + menzil * 0.6)},${n(acilma * 0.55)} ${n(hl - 0.3)},${n(hw - 0.9)}" fill="#FFFFFF" opacity="${n(op * 0.65)}"/>`;
  }

  // Yumuşak zemin gölgesi
  ic += `<rect x="${n(-hl + 0.35)}" y="${n(-hw + 0.55)}" width="${n(L + 0.3)}" height="${n(W + 0.3)}" rx="${n(hw * 0.72)}" fill="#000000" opacity="0.34"/>`;

  if (tip === "motosiklet") {
    ic +=
      `<rect x="${n(-hl)}" y="${n(-0.55)}" width="${n(L)}" height="1.1" rx="0.55" fill="#111827"/>` +
      `<rect x="${n(-hl + 0.8)}" y="${n(-0.85)}" width="${n(L - 1.6)}" height="1.7" rx="0.7" fill="url(#${on}g)" stroke="#0B1220" stroke-width="0.22"/>` +
      `<line x1="${n(hl - 1.4)}" y1="${n(-1.25)}" x2="${n(hl - 1.4)}" y2="${n(1.25)}" stroke="#D1D5DB" stroke-width="0.45" stroke-linecap="round"/>` +
      `<circle cx="${n(-0.2)}" cy="0" r="1.05" fill="#1E293B" stroke="#F8FAFC" stroke-width="0.22"/>` +
      `<circle cx="${n(hl - 0.25)}" cy="0" r="0.42" fill="#FEF9C3"/>`;
  } else if (tip === "traktor") {
    // Büyük arka tekerlekler, küçük ön tekerlekler, dar kaput, kare kabin
    ic +=
      `<rect x="${n(-hl + 0.4)}" y="${n(-hw - 0.25)}" width="2.4" height="1.15" rx="0.35" fill="#111827"/>` +
      `<rect x="${n(-hl + 0.4)}" y="${n(hw - 0.9)}" width="2.4" height="1.15" rx="0.35" fill="#111827"/>` +
      `<rect x="${n(hl - 2.1)}" y="${n(-hw + 0.35)}" width="1.5" height="0.8" rx="0.25" fill="#111827"/>` +
      `<rect x="${n(hl - 2.1)}" y="${n(hw - 1.15)}" width="1.5" height="0.8" rx="0.25" fill="#111827"/>` +
      `<rect x="${n(-0.2)}" y="${n(-1.25)}" width="${n(hl + 0.1)}" height="2.5" rx="0.6" fill="url(#${on}g)" stroke="#0B1220" stroke-width="0.25"/>` +
      `<rect x="${n(-hl + 0.7)}" y="${n(-1.7)}" width="3.1" height="3.4" rx="0.5" fill="${SAHNE_RENK.cam}" stroke="${b.acik}" stroke-width="0.35"/>` +
      `<rect x="${n(-hl + 1.2)}" y="${n(-1.2)}" width="2.1" height="2.4" rx="0.35" fill="${b.tavan}"/>`;
  } else if (tip === "kamyon" || tip === "servis" || tip === "itfaiye") {
    // Uzun kasa + kabin
    const kasaRenk = tip === "itfaiye" ? "#DC2626" : tip === "servis" ? "#F59E0B" : "#E5E7EB";
    const kabinRenk = tip === "itfaiye" ? "#B91C1C" : b.ana;
    ic +=
      `<rect x="${n(-hl)}" y="${n(-hw)}" width="${n(L - 3.0)}" height="${n(W)}" rx="0.7" fill="${kasaRenk}" stroke="#1F2937" stroke-width="0.28"/>` +
      `<rect x="${n(hl - 3.2)}" y="${n(-hw + 0.15)}" width="3.2" height="${n(W - 0.3)}" rx="0.85" fill="${kabinRenk}" stroke="#0B1220" stroke-width="0.28"/>` +
      `<rect x="${n(hl - 1.45)}" y="${n(-hw + 0.55)}" width="1.05" height="${n(W - 1.1)}" rx="0.3" fill="url(#${on}c)"/>`;
    if (tip === "itfaiye") {
      // Beyaz merdiven detayı
      ic += `<rect x="${n(-hl + 0.8)}" y="-0.75" width="${n(L - 4.8)}" height="1.5" rx="0.2" fill="#F8FAFC" opacity="0.9"/>`;
      for (let lx = -hl + 1.6; lx < hl - 4.4; lx += 1.2) {
        ic += `<line x1="${n(lx)}" y1="-0.7" x2="${n(lx)}" y2="0.7" stroke="#94A3B8" stroke-width="0.25"/>`;
      }
    } else if (tip === "servis") {
      ic += `<rect x="${n(-hl + 0.6)}" y="${n(-hw + 0.5)}" width="${n(L - 4.4)}" height="${n(W - 1.0)}" rx="0.4" fill="#FBBF24" stroke="#92400E" stroke-width="0.2"/>`;
    } else {
      ic += `<line x1="${n(-hl + 0.9)}" y1="0" x2="${n(hl - 3.9)}" y2="0" stroke="#9CA3AF" stroke-width="0.3" opacity="0.6"/>`;
    }
  } else {
    // Otomobil, Ambulans veya Polis — aerodinamik simGorsel tarzı kaporta
    const govdeFill = tip === "ambulans" ? "#F8FAFC" : tip === "polis" ? "#F8FAFC" : `url(#${on}g)`;
    const tavanFill = tip === "ambulans" ? "#E2E8F0" : tip === "polis" ? "#1E3A8A" : b.tavan;
    // Tekerlek çıkıntıları + yan aynalar
    ic +=
      `<ellipse cx="${n(hl - 2.6)}" cy="${n(-hw - 0.25)}" rx="0.35" ry="0.48" fill="${b.koyu}"/>` +
      `<ellipse cx="${n(hl - 2.6)}" cy="${n(hw + 0.25)}" rx="0.35" ry="0.48" fill="${b.koyu}"/>` +
      `<rect x="${n(-hl)}" y="${n(-hw)}" width="${n(L)}" height="${n(W)}" rx="${n(hw * 0.58)}" fill="${govdeFill}" stroke="#0B1220" stroke-width="0.28"/>` +
      // Ön cam
      `<path d="M${n(hl - 3.3)} ${n(-hw + 0.55)} Q${n(hl - 1.4)} 0 ${n(hl - 3.3)} ${n(hw - 0.55)} L${n(hl - 1.8)} ${n(hw - 0.7)} Q${n(hl - 0.8)} 0 ${n(hl - 1.8)} ${n(-hw + 0.7)} Z" fill="url(#${on}c)"/>` +
      // Tavan
      `<rect x="${n(-hl + 2.0)}" y="${n(-hw + 0.85)}" width="${n(L - 5.2)}" height="${n(W - 1.7)}" rx="0.7" fill="${tavanFill}" opacity="0.92"/>` +
      // Arka cam
      `<rect x="${n(-hl + 0.9)}" y="${n(-hw + 0.7)}" width="1.15" height="${n(W - 1.4)}" rx="0.35" fill="${SAHNE_RENK.cam}" opacity="0.88"/>` +
      // Kaput parlama çizgisi
      `<ellipse cx="${n(hl - 1.1)}" cy="0" rx="0.8" ry="1.1" fill="#FFFFFF" opacity="0.16"/>`;

    if (tip === "ambulans") {
      // Kırmızı yan şerit + üst kırmızı artı/hilal
      ic +=
        `<line x1="${n(-hl + 0.8)}" y1="${n(-hw + 0.3)}" x2="${n(hl - 1.5)}" y2="${n(-hw + 0.3)}" stroke="#DC2626" stroke-width="0.45"/>` +
        `<line x1="${n(-hl + 0.8)}" y1="${n(hw - 0.3)}" x2="${n(hl - 1.5)}" y2="${n(hw - 0.3)}" stroke="#DC2626" stroke-width="0.45"/>` +
        `<rect x="${n(-1.7)}" y="-0.35" width="2.2" height="0.7" fill="#DC2626"/>` +
        `<rect x="${n(-0.95)}" y="-1.1" width="0.7" height="2.2" fill="#DC2626"/>`;
    } else if (tip === "polis") {
      ic += `<rect x="${n(hl - 1.8)}" y="${n(-hw + 0.3)}" width="1.3" height="${n(W - 0.6)}" rx="0.3" fill="#1E3A8A" opacity="0.85"/>`;
    }
  }

  // Farlar ve stoplar (motosiklet dışı)
  if (tip !== "motosiklet") {
    for (const yy of [-hw + 0.75, hw - 0.75]) {
      ic += `<ellipse cx="${n(hl - 0.28)}" cy="${n(yy)}" rx="0.42" ry="0.32" fill="#FEF9C3"/>`;
      ic += `<rect x="${n(-hl + 0.1)}" y="${n(yy - 0.32)}" width="0.45" height="0.64" rx="0.15" fill="${frenYan ? "#FF4D42" : "#7F1D1D"}"/>`;
    }
  }

  // Fren parıltısı
  if (frenYan && tip !== "motosiklet") {
    for (const yy of [-hw + 0.75, hw - 0.75]) {
      ic += `<circle cx="${n(-hl - 0.1)}" cy="${n(yy)}" r="1.45" fill="${SAHNE_RENK.fren}" opacity="0.45"/>`;
    }
  }

  // Sinyal / dörtlü parıltısı
  if (sinyalTaraf) {
    const taraflar = sinyalTaraf === "dortlu" ? [-hw, hw] : [sinyalTaraf === "sol" ? -hw : hw];
    for (const yy of taraflar) {
      for (const xx of [hl - 0.6, -hl + 0.6]) {
        ic +=
          `<circle cx="${n(xx)}" cy="${n(yy)}" r="1.55" fill="${SAHNE_RENK.sinyal}" opacity="0.42"/>` +
          `<circle cx="${n(xx)}" cy="${n(yy)}" r="0.68" fill="#FFD27A"/>`;
      }
    }
  }

  // Tepe çakarı (ambulans / itfaiye / polis)
  if (cakarAktif) {
    const cx = tip === "itfaiye" ? hl - 1.9 : hl - 3.6;
    const solRenk = cakarFaz ? "#38BDF8" : "#EF4444";
    const sagRenk = cakarFaz ? "#EF4444" : "#38BDF8";
    ic +=
      `<circle cx="${n(cx)}" cy="-0.85" r="2.2" fill="${solRenk}" opacity="0.45"/>` +
      `<circle cx="${n(cx)}" cy="0.85" r="2.2" fill="${sagRenk}" opacity="0.45"/>` +
      `<rect x="${n(cx - 0.4)}" y="-1.35" width="0.8" height="1.25" rx="0.25" fill="${solRenk}"/>` +
      `<rect x="${n(cx - 0.4)}" y="0.1" width="0.8" height="1.25" rx="0.25" fill="${sagRenk}"/>`;
  }

  let sonuc = `<g transform="translate(${n(x)} ${n(y)}) rotate(${n(deg)})">${ic}</g>`;

  // Araç numara rozeti (dönmeden, daima düz okunur; motosiklette gövdeyi kapatmamak için hafif yukarıda)
  if (arac.etiket) {
    const moto = tip === "motosiklet";
    const rozetR = moto ? 1.9 : 2.35;
    const ry = moto ? y - 3.0 : y;
    const fontB = moto ? 2.4 : 2.8;
    sonuc +=
      `<g transform="translate(${n(x)} ${n(ry)})">` +
      `<circle cx="0" cy="0" r="${n(rozetR + 0.35)}" fill="#000000" opacity="0.4"/>` +
      `<circle cx="0" cy="0" r="${n(rozetR)}" fill="#0F172A" stroke="#FFFFFF" stroke-width="0.45"/>` +
      `<text x="0" y="${moto ? "0.85" : "0.95"}" font-size="${fontB}" fill="#FFFFFF" text-anchor="middle" font-family="Arial, sans-serif" font-weight="bold">${kacis(arac.etiket)}</text>` +
      `</g>`;
  }
  return sonuc;
}

function yayaSvgParcasi(yaya: SahneYaya, t: number): string {
  const { x, y } = konumHesapla(yaya.kareler, t);
  const a = aciHesapla(yaya.kareler, t);
  const deg = (a * 180) / Math.PI;
  const r = yaya.cocuk ? COCUK_YARICAP : YAYA_YARICAP;
  const govde = yaya.renk ?? (yaya.cocuk ? "#FBBF24" : "#38BDF8");
  const adim = Math.sin(t * Math.PI * 16) * 0.45;
  return (
    `<g transform="translate(${n(x)} ${n(y)}) rotate(${n(deg)})">` +
    `<circle cx="0.25" cy="0.35" r="${n(r + 0.15)}" fill="#000000" opacity="0.32"/>` +
    `<ellipse cx="${n(adim)}" cy="${n(-r * 0.55)}" rx="${n(r * 0.42)}" ry="${n(r * 0.25)}" fill="#1E293B"/>` +
    `<ellipse cx="${n(-adim)}" cy="${n(r * 0.55)}" rx="${n(r * 0.42)}" ry="${n(r * 0.25)}" fill="#1E293B"/>` +
    `<ellipse cx="0" cy="0" rx="${n(r * 0.58)}" ry="${n(r * 0.98)}" fill="${govde}" stroke="#0F172A" stroke-width="0.24"/>` +
    (yaya.cocuk ? `<rect x="${n(-r * 0.85)}" y="${n(-r * 0.5)}" width="${n(r * 0.48)}" height="${n(r)}" rx="0.25" fill="#EF4444"/>` : "") +
    `<circle cx="${n(r * 0.18)}" cy="0" r="${n(r * 0.48)}" fill="#FDE68A" stroke="#1E293B" stroke-width="0.2"/>` +
    `</g>`
  );
}

function trafikIsigiSvg(ti: TrafikIsigi, t: number): string {
  let durum: TrafikIsigiDurumu = ti.durumlar[0][1];
  for (const [z, d] of ti.durumlar) if (t >= z) durum = d;
  const yanipSon = Math.floor(t * 14) % 2 === 0;
  const kirmizi = durum === "kirmizi" || durum === "kirmizi-sari" || (durum === "fasilali-kirmizi" && yanipSon);
  const sari = durum === "sari" || durum === "kirmizi-sari" || (durum === "fasilali-sari" && yanipSon);
  const yesil = durum === "yesil";
  const okluSol = durum === "oklu-sol-yesil";

  const kutu = ti.yatay
    ? `<rect x="-3.9" y="-1.5" width="7.8" height="3.0" rx="0.8" fill="#111827" stroke="#475569" stroke-width="0.3"/>`
    : `<rect x="-1.5" y="-3.9" width="3.0" height="7.8" rx="0.8" fill="#111827" stroke="#475569" stroke-width="0.3"/>`;
  const pos = (i: number): [number, number] => (ti.yatay ? [-2.4 + i * 2.4, 0] : [0, -2.4 + i * 2.4]);
  const lamba = (i: number, acik: boolean, renk: string, kapali: string) => {
    const [cx, cy] = pos(i);
    return (
      (acik ? `<circle cx="${n(cx)}" cy="${n(cy)}" r="2.1" fill="${renk}" opacity="0.42"/>` : "") +
      `<circle cx="${n(cx)}" cy="${n(cy)}" r="0.92" fill="${acik ? renk : kapali}"/>`
    );
  };

  let ic =
    kutu +
    lamba(0, kirmizi || okluSol, "#EF4444", "#450A0A") +
    lamba(1, sari, "#FACC15", "#422006") +
    lamba(2, yesil, "#22C55E", "#052E16");

  if (okluSol) {
    const [cx, cy] = pos(2);
    ic +=
      `<circle cx="${n(cx)}" cy="${n(cy)}" r="2.0" fill="#22C55E" opacity="0.42"/>` +
      `<circle cx="${n(cx)}" cy="${n(cy)}" r="0.95" fill="#052E16"/>` +
      `<path d="M${n(cx + 0.5)} ${n(cy)} L${n(cx - 0.5)} ${n(cy)} M${n(cx - 0.1)} ${n(cy - 0.45)} L${n(cx - 0.55)} ${n(cy)} L${n(cx - 0.1)} ${n(cy + 0.45)}" fill="none" stroke="#22C55E" stroke-width="0.35" stroke-linecap="round"/>`;
  }
  return `<g transform="translate(${n(ti.x)} ${n(ti.y)})">${ic}</g>`;
}

function polisSvg(p: TrafikPolisi, t: number): string {
  const nabiz = 0.88 + 0.12 * Math.sin(t * Math.PI * 6);
  const tr = `translate(${n(p.x)} ${n(p.y)}) rotate(${n(p.aci ?? 0)})`;
  let kollar = "";
  if (p.durus === "iki-kol") {
    kollar =
      `<line x1="-4.6" y1="0" x2="4.6" y2="0" stroke="#1D4ED8" stroke-width="1.25" stroke-linecap="round"/>` +
      `<line x1="-4.6" y1="0" x2="-2.4" y2="0" stroke="#FFFFFF" stroke-width="1.25" stroke-linecap="round"/>` +
      `<line x1="2.4" y1="0" x2="4.6" y2="0" stroke="#FFFFFF" stroke-width="1.25" stroke-linecap="round"/>`;
  } else {
    kollar =
      `<line x1="0" y1="0" x2="2.8" y2="-2.8" stroke="#1D4ED8" stroke-width="1.25" stroke-linecap="round"/>` +
      `<circle cx="3.1" cy="-3.1" r="1.15" fill="#FACC15" opacity="${n(nabiz)}"/>` +
      `<circle cx="3.1" cy="-3.1" r="0.55" fill="#FFFFFF"/>`;
  }
  return (
    `<g transform="${tr}">` +
    `<circle cx="0" cy="0" r="3.4" fill="#3B82F6" opacity="0.22"/>` +
    kollar +
    `<ellipse cx="0" cy="0" rx="2.0" ry="1.35" fill="#1E3A8A" stroke="#F8FAFC" stroke-width="0.25"/>` +
    `<circle cx="0" cy="0" r="1.15" fill="#0F172A" stroke="#FACC15" stroke-width="0.3"/>` +
    `</g>`
  );
}

function bariyerSvg(b: HemzeminBariyer, t: number): string {
  const [t0, t1] = b.kapanis;
  const u = Math.max(0, Math.min(1, (t - t0) / Math.max(0.01, t1 - t0)));
  // Kapalıyken dikey (y=21..39), açıkken sola yatık
  const aci = -72 * (1 - u);
  let s =
    `<g transform="translate(43.5 39.2) rotate(${n(aci)})">` +
    `<rect x="-0.5" y="-17.5" width="1.0" height="17.5" rx="0.3" fill="#FFFFFF" stroke="#DC2626" stroke-width="0.25"/>` +
    `<rect x="-0.5" y="-16" width="1.0" height="3" fill="#DC2626"/>` +
    `<rect x="-0.5" y="-10" width="1.0" height="3" fill="#DC2626"/>` +
    `<rect x="-0.5" y="-4" width="1.0" height="3" fill="#DC2626"/>` +
    `</g>` +
    `<circle cx="43.5" cy="39.2" r="1.1" fill="#F59E0B" stroke="#111827" stroke-width="0.3"/>`;

  // Yanıp sönen hemzemin uyarı lambası
  const yan = Math.floor(t * 16) % 2 === 0;
  s += `<circle cx="43.5" cy="19.5" r="1.8" fill="#EF4444" opacity="${yan ? 0.55 : 0.12}"/>` + `<circle cx="43.5" cy="19.5" r="0.85" fill="${yan ? "#EF4444" : "#7F1D1D"}"/>`;

  // Tren (varsa)
  if (b.tren && t >= b.tren[0] && t <= b.tren[1]) {
    const tu = (t - b.tren[0]) / Math.max(0.01, b.tren[1] - b.tren[0]);
    const ty = -24 + tu * 108;
    s +=
      `<g transform="translate(52 ${n(ty)})">` +
      `<rect x="-4.4" y="-18" width="8.8" height="36" rx="2.0" fill="#1E293B" stroke="#94A3B8" stroke-width="0.45"/>` +
      `<rect x="-3.4" y="-16" width="6.8" height="32" rx="1.2" fill="#334155"/>` +
      `<rect x="-3.0" y="13.5" width="6.0" height="2.4" rx="0.6" fill="#38BDF8"/>` +
      `<circle cx="-2.2" cy="17.2" r="0.7" fill="#FEF08A"/><circle cx="2.2" cy="17.2" r="0.7" fill="#FEF08A"/>` +
      `</g>`;
  }
  return s;
}

export function hareketliIcerigiSvg(sahne: Sahne, t: number): string {
  const t01 = Math.min(1, Math.max(0, t));
  let s = "";
  for (const p of sahne.altEkler ?? []) {
    if (p.zaman && gorunur(p, t01)) s += primSvg(p);
  }
  for (let i = 0; i < sahne.araclar.length; i++) {
    s += aracSvgParcasi(sahne.araclar[i], t01, i);
  }
  for (const y of sahne.yayalar ?? []) {
    s += yayaSvgParcasi(y, t01);
  }
  if (sahne.bariyer) s += bariyerSvg(sahne.bariyer, t01);
  if (sahne.polis) s += polisSvg(sahne.polis, t01);
  for (const ti of sahne.trafikIsiklari ?? []) {
    s += trafikIsigiSvg(ti, t01);
  }
  for (const p of sahne.ustEkler ?? []) {
    if (gorunur(p, t01)) s += primSvg(p);
  }
  return s;
}

export function hareketliSvg(sahne: Sahne, t: number): string {
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${SAHNE_GENISLIK} ${SAHNE_YUKSEKLIK}">${hareketliIcerigiSvg(sahne, t)}</svg>`;
}

/** Tam sahne tek SVG (Node PNG önizleme ve test doğrulama için; uygulamadaki 2 katmanla birebir aynı) */
export function sahneTamSvg(sahne: Sahne, t: number, olcek = 3): string {
  return (
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${SAHNE_GENISLIK} ${SAHNE_YUKSEKLIK}" width="${SAHNE_GENISLIK * olcek}" height="${SAHNE_YUKSEKLIK * olcek}">` +
    zeminIcerigiSvg(sahne) +
    hareketliIcerigiSvg(sahne, t) +
    `</svg>`
  );
}

// ---------------- Geriye uyumlu API & Doğrulama Yardımcıları ----------------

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

/** Eski testlerle uyumluluk için hafif prim dizisi + svgMetni */
export function sahneKaresi(sahne: Sahne, t: number): Prim[] {
  const t01 = Math.min(1, Math.max(0, t));
  const primler: Prim[] = [
    { tip: "rect", x: 0, y: 0, w: SAHNE_GENISLIK, h: SAHNE_YUKSEKLIK, dolgu: SAHNE_RENK.arkaplan },
    ...(sahne.altEkler ?? []).filter((p) => gorunur(p, t01)),
  ];
  for (const arac of sahne.araclar) {
    const { x, y } = konumHesapla(arac.kareler, t01);
    const { L, W } = aracBoyutu(arac.tip);
    primler.push({ tip: "rect", x: x - L / 2, y: y - W / 2, w: L, h: W, dolgu: SAHNE_RENK.arac[arac.renk] });
  }
  for (const yaya of sahne.yayalar ?? []) {
    const { x, y } = konumHesapla(yaya.kareler, t01);
    primler.push({ tip: "daire", cx: x, cy: y, r: yaya.cocuk ? COCUK_YARICAP : YAYA_YARICAP, dolgu: SAHNE_RENK.yaya });
  }
  primler.push(...(sahne.ustEkler ?? []).filter((p) => gorunur(p, t01)));
  return primler;
}

export function svgMetni(primler: Prim[], olcek = 3): string {
  const govde = primler.map(primSvg).join("");
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${SAHNE_GENISLIK} ${SAHNE_YUKSEKLIK}" width="${SAHNE_GENISLIK * olcek}" height="${SAHNE_YUKSEKLIK * olcek}">${govde}</svg>`;
}
