/**
 * Simülasyonların ortak görsel dili (saf fonksiyonlar, SVG metni üretir; yalnızca saf çizim dosyalarını içe aktarır).
 * Uygulamada react-native-svg'nin SvgXml'i ile, bilgisayarda önizleme betiğiyle birebir aynı çizilir.
 *
 * Araba kuşbakışı ve burnu yukarıdadır: gövde 28 x 50 birim, tuval (gölge ve aynalar dahil) 44 x 66 birim,
 * tuvalin merkezi arabanın merkezidir. Manevra sahneleri 300 x 220 birimdir.
 */

import { RENK, agac, asfalt, cali, cati, cim, cizgi, kaldirim, yolOku } from "./cizim/cevre.ts";
import { YAZI, n, ton } from "./cizim/film.ts";

export const ARAC_W = 28;
export const ARAC_H = 50;
export const TUVAL_PAY = 8;
export const TUVAL_W = ARAC_W + TUVAL_PAY * 2;
export const TUVAL_H = ARAC_H + TUVAL_PAY * 2;
/** Ön tekerleklerin merkezi (araba koordinatı) ve tekerlek ölçüsü */
export const ON_TEKER_Y = 12;
export const ARKA_TEKER_Y = 38.5;
export const TEKER_W = 4.6;
export const TEKER_H = 10;
export const TEKER_X = [0.6, ARAC_W - 0.6] as const;

export const SAHNE_W = 300;
export const SAHNE_H = 220;

export type AracBoyasi = "turuncu" | "gumus" | "lacivert" | "beyaz";

const BOYALAR: Record<AracBoyasi, { koyu: string; ana: string; acik: string; tavan: string }> = {
  turuncu: { koyu: "#A8381A", ana: "#E5532B", acik: "#F98A5F", tavan: "#C94522" },
  gumus: { koyu: "#5E6670", ana: "#9AA3AD", acik: "#D3D9DF", tavan: "#7F8892" },
  lacivert: { koyu: "#1C2638", ana: "#33486B", acik: "#5E7AA6", tavan: "#29395A" },
  beyaz: { koyu: "#A9AFB6", ana: "#E4E7EA", acik: "#FFFFFF", tavan: "#C9CED3" },
};

export const PALET = {
  asfalt: "#30353B",
  asfaltAcik: "#3A4047",
  cizgi: "#ECEAE4",
  sari: "#F2C14E",
  beton: "#A9AFB5",
  betonKoyu: "#7E858D",
  bordurKirmizi: "#C8473F",
  bordurBeyaz: "#EEEEEE",
  cim: "#3F7E4B",
  cimKoyu: "#2F6339",
  duba: "#EC6A2E",
  dubaKoyu: "#B9481A",
  cam: "#16222B",
  camAcik: "#33505F",
  lastik: "#121417",
  fren: "#FF3326",
  sinyal: "#FFAE1F",
  geri: "#FFFFFF",
  rota: "#FFFFFF",
} as const;


// ---------------- Araba ----------------

const GOVDE_YOLU =
  "M5 0.8 C9 0 19 0 23 0.8 Q27.6 2 27.8 9 L28 41 Q28 49 22 49.6 C18 50 10 50 6 49.6 Q0 49 0 41 L0.2 9 Q0.4 2 5 0.8 Z";

/** Gövdenin tanımları (gradyanlar). `on`: belgede benzersiz kimlik öneki */
function aracTanimlari(on: string, boya: AracBoyasi): string {
  const b = BOYALAR[boya];
  return (
    `<linearGradient id="${on}g" x1="0" y1="0" x2="1" y2="0">` +
    `<stop offset="0" stop-color="${b.koyu}"/><stop offset="0.17" stop-color="${b.ana}"/>` +
    `<stop offset="0.5" stop-color="${b.acik}"/><stop offset="0.83" stop-color="${b.ana}"/>` +
    `<stop offset="1" stop-color="${b.koyu}"/></linearGradient>` +
    `<linearGradient id="${on}t" x1="0" y1="0" x2="1" y2="1">` +
    `<stop offset="0" stop-color="${b.acik}" stop-opacity="0.55"/><stop offset="0.6" stop-color="${b.tavan}"/>` +
    `<stop offset="1" stop-color="${b.koyu}"/></linearGradient>` +
    `<linearGradient id="${on}c" x1="0" y1="0" x2="0" y2="1">` +
    `<stop offset="0" stop-color="${PALET.camAcik}"/><stop offset="1" stop-color="${PALET.cam}"/></linearGradient>` +
    `<radialGradient id="${on}p" cx="0.5" cy="0.5" r="0.5">` +
    `<stop offset="0" stop-color="#FFFFFF" stop-opacity="0.35"/><stop offset="1" stop-color="#FFFFFF" stop-opacity="0"/></radialGradient>`
  );
}

/** Gölge ve arka tekerlekler (gövdenin altında kalan katman) */
export function aracAltGrubu(on: string): string {
  const arka = TEKER_X.map((x) => tekerGrubu(x, ARKA_TEKER_Y)).join("");
  return (
    `<defs><radialGradient id="${on}s" cx="0.5" cy="0.5" r="0.5">` +
    `<stop offset="0.55" stop-color="#000000" stop-opacity="0.42"/><stop offset="1" stop-color="#000000" stop-opacity="0"/>` +
    `</radialGradient></defs>` +
    `<rect x="-4.5" y="-3" width="${ARAC_W + 9}" height="${ARAC_H + 8}" rx="14" fill="url(#${on}s)" transform="translate(1.6 2.6)"/>` +
    arka
  );
}

function tekerGrubu(cx: number, cy: number): string {
  const x = cx - TEKER_W / 2;
  const y = cy - TEKER_H / 2;
  let dis = "";
  for (let i = 1; i < 5; i++) {
    dis += `<line x1="${n(x + 0.6)}" y1="${n(y + i * 2)}" x2="${n(x + TEKER_W - 0.6)}" y2="${n(y + i * 2)}" stroke="#2C3137" stroke-width="0.5"/>`;
  }
  return `<rect x="${n(x)}" y="${n(y)}" width="${TEKER_W}" height="${TEKER_H}" rx="1.6" fill="${PALET.lastik}"/>${dis}`;
}

/** Tek tekerleğin kendi tuvali (döndürülebilmesi için ayrı çizilir) */
export function tekerSvg(): string {
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${TEKER_W} ${TEKER_H}" preserveAspectRatio="none">${tekerGrubu(TEKER_W / 2, TEKER_H / 2)}</svg>`;
}

/** Gövde: kaporta, camlar, farlar, stoplar (kapalı), aynalar */
export function aracGovdeGrubu(onEk: string, boya: AracBoyasi): string {
  const b = BOYALAR[boya];
  const W = ARAC_W;
  const on = `${onEk}${boya}`;
  return (
    `<defs>${aracTanimlari(on, boya)}</defs>` +
    `<ellipse cx="-1.7" cy="15.6" rx="2.1" ry="1.5" fill="${b.koyu}"/>` +
    `<ellipse cx="${W + 1.7}" cy="15.6" rx="2.1" ry="1.5" fill="${b.koyu}"/>` +
    `<path d="${GOVDE_YOLU}" fill="url(#${on}g)" stroke="#000000" stroke-opacity="0.45" stroke-width="0.7"/>` +
    `<line x1="8.4" y1="2.6" x2="7.6" y2="12.6" stroke="#FFFFFF" stroke-opacity="0.16" stroke-width="0.6"/>` +
    `<line x1="19.6" y1="2.6" x2="20.4" y2="12.6" stroke="#FFFFFF" stroke-opacity="0.16" stroke-width="0.6"/>` +
    `<ellipse cx="14" cy="6.8" rx="7.5" ry="3.2" fill="url(#${on}p)"/>` +
    `<path d="M4.2 14.5 Q14 11.2 23.8 14.5 L22.2 21.5 Q14 20.3 5.8 21.5 Z" fill="url(#${on}c)"/>` +
    `<path d="M7 15.2 L11.5 13.4 L9.3 20.7 L6.6 20.9 Z" fill="#FFFFFF" fill-opacity="0.13"/>` +
    `<rect x="4.1" y="16" width="1.5" height="24.6" rx="0.7" fill="${PALET.cam}" opacity="0.9"/>` +
    `<rect x="${W - 5.6}" y="16" width="1.5" height="24.6" rx="0.7" fill="${PALET.cam}" opacity="0.9"/>` +
    `<rect x="5.6" y="21.3" width="16.8" height="14.8" rx="3" fill="url(#${on}t)"/>` +
    `<ellipse cx="11.6" cy="25.4" rx="4.6" ry="3.4" fill="url(#${on}p)"/>` +
    `<path d="M5.9 36 Q14 37 22.1 36 L23 41.5 Q14 43.2 5 41.5 Z" fill="url(#${on}c)"/>` +
    `<path d="M2.2 4.6 Q3.2 2.2 7 1.7 L7.6 3.6 Q4.4 4.3 3.2 6.4 Z" fill="#F4F1E8"/>` +
    `<path d="M${W - 2.2} 4.6 Q${W - 3.2} 2.2 ${W - 7} 1.7 L${W - 7.6} 3.6 Q${W - 4.4} 4.3 ${W - 3.2} 6.4 Z" fill="#F4F1E8"/>` +
    `<rect x="1.5" y="45.3" width="5.6" height="2.5" rx="1.1" fill="#6B1717"/>` +
    `<rect x="${W - 7.1}" y="45.3" width="5.6" height="2.5" rx="1.1" fill="#6B1717"/>`
  );
}

function tuval(ic: string): string {
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="${-TUVAL_PAY} ${-TUVAL_PAY} ${TUVAL_W} ${TUVAL_H}" preserveAspectRatio="none">${ic}</svg>`;
}

/** Gölge + arka tekerlekler katmanı (tuval ölçüsünde) */
export function aracAltSvg(on = "a"): string {
  return tuval(aracAltGrubu(on));
}

/** Gövde katmanı (tuval ölçüsünde) */
export function aracGovdeSvg(boya: AracBoyasi, on = "a"): string {
  return tuval(aracGovdeGrubu(on, boya));
}

/** Tüm araba tek parça (park halindeki araçlar ve önizleme için) */
export function aracSvg(boya: AracBoyasi, on = "a"): string {
  const onTeker = TEKER_X.map((x) => tekerGrubu(x, ON_TEKER_Y)).join("");
  return tuval(aracAltGrubu(on) + onTeker + aracGovdeGrubu(on, boya));
}

export type IsikTuru = "fren" | "sinyalSol" | "sinyalSag" | "geri";

function parilti(on: string, cx: number, cy: number, r: number, renk: string, guc: number): string {
  const id = `${on}${Math.round(cx * 10)}_${Math.round(cy * 10)}`;
  return (
    `<defs><radialGradient id="${id}" cx="0.5" cy="0.5" r="0.5">` +
    `<stop offset="0" stop-color="${renk}" stop-opacity="${guc}"/>` +
    `<stop offset="0.35" stop-color="${renk}" stop-opacity="${n(guc * 0.45)}"/>` +
    `<stop offset="1" stop-color="${renk}" stop-opacity="0"/></radialGradient></defs>` +
    `<circle cx="${n(cx)}" cy="${n(cy)}" r="${n(r)}" fill="url(#${id})"/>`
  );
}

/** Yanan ışık katmanı (tuval ölçüsünde, opaklığı dışarıdan canlandırılır) */
export function isikSvg(tur: IsikTuru, on = "i"): string {
  const W = ARAC_W;
  let ic = "";
  if (tur === "fren") {
    ic =
      parilti(on, 4.3, 46.6, 9, PALET.fren, 0.85) +
      parilti(on, W - 4.3, 46.6, 9, PALET.fren, 0.85) +
      `<rect x="1.5" y="45.3" width="5.6" height="2.5" rx="1.1" fill="#FF5446"/>` +
      `<rect x="${W - 7.1}" y="45.3" width="5.6" height="2.5" rx="1.1" fill="#FF5446"/>`;
  } else if (tur === "geri") {
    ic =
      parilti(on, 9.5, 49.6, 6.5, PALET.geri, 0.75) +
      parilti(on, W - 9.5, 49.6, 6.5, PALET.geri, 0.75) +
      `<rect x="8" y="48.4" width="3" height="1.2" rx="0.5" fill="#FFFFFF"/>` +
      `<rect x="${W - 11}" y="48.4" width="3" height="1.2" rx="0.5" fill="#FFFFFF"/>`;
  } else {
    const sol = tur === "sinyalSol";
    const x1 = sol ? 2.6 : W - 2.6;
    const x2 = sol ? 2.2 : W - 2.2;
    const ayna = sol ? -1.7 : W + 1.7;
    ic =
      parilti(on, x1, 3.4, 8, PALET.sinyal, 0.95) +
      parilti(on, x2, 46.8, 8, PALET.sinyal, 0.95) +
      parilti(on, ayna, 15.6, 4, PALET.sinyal, 0.9) +
      `<circle cx="${n(x1)}" cy="3.4" r="1.4" fill="#FFD27A"/>` +
      `<circle cx="${n(x2)}" cy="46.8" r="1.4" fill="#FFD27A"/>`;
  }
  return tuval(ic);
}

// ---------------- Zemin parçaları ----------------

/** Kuşbakışı trafik dubası: kare taban, yansıtıcı bant, gölge */
export function dubaGrubu(on: string, x: number, y: number, olcek = 1): string {
  const s = olcek;
  return (
    `<ellipse cx="${n(x + 2.4 * s)}" cy="${n(y + 3.2 * s)}" rx="${n(7 * s)}" ry="${n(5.6 * s)}" fill="url(#${on}dg)"/>` +
    `<rect x="${n(x - 5.4 * s)}" y="${n(y - 5.4 * s)}" width="${n(10.8 * s)}" height="${n(10.8 * s)}" rx="${n(2.2 * s)}" fill="${PALET.dubaKoyu}"/>` +
    `<rect x="${n(x - 5.4 * s)}" y="${n(y - 5.4 * s)}" width="${n(10.8 * s)}" height="${n(9.8 * s)}" rx="${n(2.2 * s)}" fill="${ton(PALET.dubaKoyu, 0.1)}"/>` +
    `<circle cx="${n(x)}" cy="${n(y)}" r="${n(4.6 * s)}" fill="url(#${on}dk)"/>` +
    `<circle cx="${n(x)}" cy="${n(y)}" r="${n(3.3 * s)}" fill="#F7F6F2"/>` +
    `<circle cx="${n(x)}" cy="${n(y)}" r="${n(2.2 * s)}" fill="url(#${on}dk)"/>` +
    `<circle cx="${n(x - 0.6 * s)}" cy="${n(y - 0.6 * s)}" r="${n(0.8 * s)}" fill="#FFE2CC"/>`
  );
}

export function dubaTanimlari(on: string): string {
  return (
    `<defs><radialGradient id="${on}dg" cx="0.5" cy="0.5" r="0.5">` +
    `<stop offset="0.4" stop-color="#000000" stop-opacity="0.36"/><stop offset="1" stop-color="#000000" stop-opacity="0"/></radialGradient>` +
    `<radialGradient id="${on}dk" cx="0.4" cy="0.38" r="0.65">` +
    `<stop offset="0" stop-color="#FF9A5E"/><stop offset="0.7" stop-color="${PALET.duba}"/><stop offset="1" stop-color="${PALET.dubaKoyu}"/></radialGradient></defs>`
  );
}

/** Park halindeki araba: merkez (x, y), açı derece (0 = burun yukarı), en ve boy ölçeği */
export function parkliAracGrubu(
  on: string,
  x: number,
  y: number,
  aciDerece: number,
  boya: AracBoyasi,
  olcekX = 1,
  olcekY = olcekX
): string {
  const onTeker = TEKER_X.map((tx) => tekerGrubu(tx, ON_TEKER_Y)).join("");
  return (
    `<g transform="translate(${n(x)} ${n(y)}) rotate(${n(aciDerece)}) scale(${n(olcekX)} ${n(olcekY)}) translate(${-ARAC_W / 2} ${-ARAC_H / 2})">` +
    aracAltGrubu(on) +
    onTeker +
    aracGovdeGrubu(on, boya) +
    `</g>`
  );
}

function zeminYazisi(x: number, y: number, s: string, boyut: number, renk: string, aci = 0, opaklik = 1): string {
  return (
    `<text x="${n(x)}" y="${n(y)}" font-size="${boyut}" fill="${renk}" opacity="${opaklik}" text-anchor="middle"` +
    ` font-family="${YAZI}" letter-spacing="1"${aci ? ` transform="rotate(${aci} ${n(x)} ${n(y)})"` : ""}>${s}</text>`
  );
}

/** Aracın izleyeceği yol: ince, kesik, yarı saydam rehber çizgi */
function rotaCizgisi(rota: ReadonlyArray<readonly [number, number]>): string {
  if (rota.length < 2) return "";
  const d = rota.map(([x, y], i) => `${i === 0 ? "M" : "L"}${n(x)} ${n(y)}`).join("");
  return `<path d="${d}" fill="none" stroke="#7DD0F0" stroke-opacity="0.55" stroke-width="2" stroke-dasharray="1 6" stroke-linecap="round" stroke-linejoin="round"/>`;
}

// ---------------- Manevra sahneleri ----------------

export type ManevraSahneTipi =
  | "temelKumanda"
  | "paralelPark"
  | "lPark"
  | "rampaKalkis"
  | "aniFren"
  | "uDonusu"
  | "seritDegistirme"
  | "sinyal"
  | "geriManevra";

/** Sahnelerin ölçüleri: çizim, sürüş ve testler aynı sayıları kullanır */
export const PARK_CEBI = { x0: 168, x1: 210, y0: 88, y1: 190 } as const;
export const L_CEBI = { x0: 156, x1: 208, y0: 116, y1: 214 } as const;
/** İki yönlü yolun sınırları ve sağ şeridin ortası */
export const YOL = { x0: 96, x1: 204, orta: 150, sag: 177 } as const;
export const DUR_CIZGISI_Y = 74;
export const RAMPA_CIZGISI_Y = 96;

/** Dubaların yerleri (araba bunlara değmemelidir; test eder) */
export const MANEVRA_DUBALARI: Partial<Record<ManevraSahneTipi, ReadonlyArray<readonly [number, number]>>> = {
  paralelPark: [
    [PARK_CEBI.x0, PARK_CEBI.y0], [PARK_CEBI.x1 - 5, PARK_CEBI.y0], [PARK_CEBI.x0, PARK_CEBI.y1], [PARK_CEBI.x1 - 5, PARK_CEBI.y1],
  ],
  lPark: [
    [L_CEBI.x0, L_CEBI.y0 + 6], [L_CEBI.x1, L_CEBI.y0 + 6], [L_CEBI.x0, L_CEBI.y0 + 48], [L_CEBI.x1, L_CEBI.y0 + 48],
    [L_CEBI.x0, L_CEBI.y0 + 90], [L_CEBI.x1, L_CEBI.y0 + 90],
  ],
  uDonusu: [
    ...[210, 172, 134, 96, 58].flatMap((y) => [[68, y], [232, y]] as Array<[number, number]>),
    [82, 28], [116, 20], [150, 18], [184, 20], [218, 28],
    [150, 134], [150, 158], [150, 182], [150, 206],
  ],
};

/** Düz iki yönlü yol, iki yanında kaldırım ve çim */
function ikiYonluYol(u: number, tohum: number): string {
  const H = SAHNE_H;
  return (
    cim(0, 0, 80, H, u, tohum) +
    cim(220, 0, 80, H, u, tohum + 3) +
    kaldirim(78, 0, 18, H, "sag", u) +
    kaldirim(204, 0, 18, H, "sol", u) +
    asfalt(YOL.x0, 0, YOL.x1 - YOL.x0, H, u, tohum + 9) +
    cizgi(YOL.x0 + 5, 0, YOL.x0 + 5, H, RENK.cizgi, 1.6) +
    cizgi(YOL.x1 - 5, 0, YOL.x1 - 5, H, RENK.cizgi, 1.6)
  );
}

/** Manevra sahnesinin zemini (300 x 220). Geometri, sürüş hesabındaki (keyframes.ts) sayılarla aynıdır. */
export function manevraZeminSvg(tip: ManevraSahneTipi, rota: ReadonlyArray<readonly [number, number]> = []): string {
  const on = `m${tip}`;
  const W = SAHNE_W;
  const H = SAHNE_H;
  const B = RENK.cizgi;
  const S = RENK.sari;
  let ic = dubaTanimlari(on);
  const dubalar = () => (MANEVRA_DUBALARI[tip] ?? []).map(([x, y]) => dubaGrubu(on, x, y)).join("");

  switch (tip) {
    case "temelKumanda":
      ic +=
        cim(0, 0, 60, H, 1, 41) + cim(228, 0, 72, H, 1, 44) + kaldirim(54, 0, 18, H, "sag", 1) + kaldirim(216, 0, 20, H, "sol", 1) +
        asfalt(72, 0, 144, H, 1, 47) + cizgi(126, 0, 126, H, B, 2.4, "18 14") + cizgi(77, 0, 77, H, B, 1.6) +
        cizgi(182, 0, 182, H, B, 1.8, "8 6") + yolOku(153, 60, 34, -90) + yolOku(99, 150, 34, 90) +
        cati(248, 14, 62, 56, "#B4553F", 1, false) + agac(262, 118, 17, 4) + agac(26, 40, 20, 5) + agac(30, 178, 16, 7) + cali(250, 176, 10, 3) + cali(274, 188, 12, 8);
      ic += parkliAracGrubu(`${on}p`, 198, 40, 0, "gumus");
      ic += rotaCizgisi(rota);
      break;
    case "paralelPark": {
      const c = PARK_CEBI;
      ic +=
        cim(0, 0, 46, H, 1, 21) + cim(236, 0, 64, H, 1, 23) + kaldirim(40, 0, 16, H, "sag", 1) + kaldirim(c.x1, 0, 30, H, "sol", 1) +
        asfalt(56, 0, c.x1 - 56, H, 1, 25) + cizgi(61, 0, 61, H, B, 1.6) + cizgi(112, 0, 112, H, B, 2.4, "18 14") +
        `<path d="M${c.x1 - 2} ${c.y0}H${c.x0}V${c.y1}H${c.x1 - 2}" fill="none" stroke="${B}" stroke-width="2.2"/>` +
        zeminYazisi(189, 146, "P", 30, B, 0, 0.32) +
        agac(264, 34, 19, 4) + agac(268, 128, 17, 6) + cali(256, 192, 11, 2) + cali(278, 200, 9, 5) + agac(16, 90, 19, 8) + cali(20, 190, 11, 4);
      ic += parkliAracGrubu(`${on}p`, 188, 26, 0, "lacivert") + rotaCizgisi(rota) + dubalar();
      break;
    }
    case "lPark": {
      const c = L_CEBI;
      ic +=
        cim(0, 0, W, 26, 1, 31) + kaldirim(0, 14, W, 16, "alt", 1) + asfalt(0, 30, W, H - 30, 1, 33) + cizgi(0, 35, W, 35, B, 1.6) +
        `<path d="M0 ${c.y0}H${c.x0 - 52}M${c.x1} ${c.y0}H${W}" stroke="${B}" stroke-width="1.6" stroke-dasharray="8 6"/>` +
        [c.x0 - 104, c.x0 - 52, c.x0, c.x1, c.x1 + 52].map((x) => cizgi(x, c.y0, x, H, B, 2.4)).join("") +
        `<rect x="${c.x0}" y="${c.y0}" width="${c.x1 - c.x0}" height="${H - c.y0}" fill="#7DD0F0" opacity="0.13"/>` +
        zeminYazisi((c.x0 + c.x1) / 2, 176, "P", 30, B, 0, 0.32) +
        agac(34, 6, 15, 4) + agac(120, 2, 14, 5) + cali(196, 6, 9, 3) + agac(262, 4, 16, 7);
      ic += parkliAracGrubu(`${on}p`, c.x0 - 26, 172, 0, "gumus") + parkliAracGrubu(`${on}q`, c.x1 + 26, 176, 180, "lacivert") + rotaCizgisi(rota) + dubalar();
      break;
    }
    case "uDonusu":
      ic +=
        cim(0, 0, W, H, 1, 61) + `<rect x="44" y="-4" width="212" height="232" rx="14" fill="${RENK.kaldirim}"/>` +
        `<rect x="50" y="2" width="200" height="232" rx="10" fill="${RENK.asfalt}"/>` + asfalt(56, 8, 188, H, 1, 63) +
        `<path d="M150 ${H}V122" stroke="${S}" stroke-width="2.4" stroke-dasharray="12 9"/>` + yolOku(196, 176, 32, -90, "duz", 0.4) + yolOku(104, 176, 32, 90, "duz", 0.4) +
        agac(20, 40, 18, 4) + agac(18, 150, 20, 5) + agac(280, 90, 19, 7) + cali(278, 186, 11, 2);
      ic += rotaCizgisi(rota) + dubalar();
      break;
    case "aniFren":
      ic +=
        ikiYonluYol(1, 71) + cizgi(150, 0, 150, H, B, 2.4, "18 14") +
        `<rect x="153" y="${DUR_CIZGISI_Y - 6}" width="46" height="6" fill="${B}"/>` +
        zeminYazisi(176.5, 48, "DUR", 17, B, 0, 0.9) +
        cati(6, 20, 54, 62, "#8C6A5A", 1, false) + agac(36, 150, 20, 5) + agac(262, 60, 18, 4) + cali(250, 128, 10, 3) + agac(270, 186, 17, 8);
      ic += rotaCizgisi(rota);
      break;
    case "geriManevra": {
      ic += ikiYonluYol(1, 81) + cizgi(150, 0, 150, H, B, 2.4, "18 14");
      // 25 metre ölçeği kaldırımın yanında; arabanın altında yazı kalmaz
      ic += `<path d="M232 52V186" stroke="${B}" stroke-width="1.6"/>`;
      for (let i = 0; i <= 5; i++) {
        const y = 186 - i * 26.8;
        ic += cizgi(227, y, 237, y, B, 1.6) + zeminYazisi(249, y + 3.4, String(25 - i * 5), 9.5, "#FFFFFF");
      }
      ic += zeminYazisi(274, 122, "25 METRE", 11, "#FFFFFF", -90);
      ic += cizgi(154, 28, 199, 28, S, 3) + cizgi(154, 214, 199, 214, S, 3);
      ic += agac(38, 48, 20, 5) + agac(28, 168, 17, 7) + cali(54, 116, 9, 3) + cali(286, 22, 11, 2);
      ic += rotaCizgisi(rota);
      break;
    }
    case "rampaKalkis": {
      ic += ikiYonluYol(1, 91);
      // Yukarı doğru koyulaşan yol ve yokuş okları: eğim hissi
      ic += `<defs><linearGradient id="${on}r" x1="0" y1="1" x2="0" y2="0"><stop offset="0" stop-color="#FFFFFF" stop-opacity="0.1"/><stop offset="1" stop-color="#000000" stop-opacity="0.3"/></linearGradient></defs>`;
      ic += `<rect x="${YOL.x0}" y="0" width="108" height="${H}" fill="url(#${on}r)"/>`;
      ic += cizgi(150, 0, 150, H, B, 2.4, "18 14");
      for (const y of [30, 90, 150, 210]) ic += `<path d="M112 ${y}l11 -9l11 9M112 ${y + 9}l11 -9l11 9" fill="none" stroke="${B}" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" opacity="0.28"/>`;
      ic += `<rect x="153" y="${RAMPA_CIZGISI_Y - 4}" width="46" height="4" fill="${S}"/>`;
      ic += agac(262, 40, 18, 4) + agac(250, 170, 16, 5) + cali(276, 110, 11, 3) + agac(24, 196, 18, 8);
      ic += rotaCizgisi(rota);
      break;
    }
    case "seritDegistirme":
      ic +=
        cim(0, 0, 60, H, 1, 101) + cim(240, 0, 60, H, 1, 103) + `<rect x="54" y="0" width="192" height="${H}" fill="${ton(RENK.asfalt, -0.1)}"/>` +
        asfalt(66, 0, 168, H, 1, 105) + cizgi(81, 0, 81, H, B, 2.2) + cizgi(219, 0, 219, H, B, 2.2) +
        cizgi(127, 0, 127, H, B, 2.4, "20 16") + cizgi(173, 0, 173, H, B, 2.4, "20 16") +
        yolOku(104, 40, 30, -90, "duz", 0.5) + yolOku(150, 40, 30, -90, "duz", 0.5) + yolOku(196, 40, 30, -90, "duz", 0.5) +
        agac(26, 50, 19, 4) + agac(22, 158, 17, 5) + agac(276, 106, 19, 7) + cali(264, 24, 10, 3) + cali(270, 194, 11, 6);
      ic += rotaCizgisi(rota);
      break;
    case "sinyal":
      ic +=
        cim(0, 0, 60, H, 1, 111) + cim(228, 0, 72, H, 1, 113) + kaldirim(54, 0, 18, H, "sag", 1) + kaldirim(216, 0, 20, H, "sol", 1) +
        asfalt(72, 0, 144, H, 1, 115) + cizgi(126, 0, 126, H, B, 2.4, "18 14") + cizgi(77, 0, 77, H, B, 1.6) + cizgi(182, 0, 182, H, B, 1.8, "8 6") +
        agac(30, 60, 19, 4) + agac(268, 150, 18, 5) + cali(256, 50, 11, 3) + agac(26, 176, 16, 8);
      ic += rotaCizgisi(rota);
      break;
  }

  // Kenarlara doğru hafif kararma
  ic +=
    `<defs><radialGradient id="${on}v" cx="0.5" cy="0.5" r="0.72"><stop offset="0.6" stop-color="#000000" stop-opacity="0"/>` +
    `<stop offset="1" stop-color="#000000" stop-opacity="0.26"/></radialGradient></defs><rect width="${W}" height="${H}" fill="url(#${on}v)"/>`;
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}">${ic}</svg>`;
}
