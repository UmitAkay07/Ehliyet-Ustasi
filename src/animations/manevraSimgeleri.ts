/** Direksiyon dersleri listesindeki 8 küçük sahne (saf). Çizim alanı 100×100, köşeler uygulamada yuvarlatılır. */
import { tasit, tasitIsigi } from "./cizim/araclar.ts";
import { RENK } from "./cizim/cevre.ts";
import { gecisli, n, ton } from "./cizim/film.ts";
import type { Parca } from "./cizim/film.ts";
import { yanTasit } from "./cizim/yan.ts";

let sayi = 0;
/** Bir çizim içinde her parçanın renk geçişi kimlikleri ayrı olsun */
const ayir = (svg: string): string => {
  const on = `m${sayi++}_`;
  return svg.replace(/\bid="([^"]+)"/g, `id="${on}$1"`).replace(/url\(#([^)]+)\)/g, `url(#${on}$1)`);
};
const koy = (p: Parca, x: number, y: number, a = 0, s = 1): string => `<g transform="translate(${n(x)} ${n(y)}) rotate(${n(a)}) scale(${n(s)})">${ayir(p.svg)}</g>`;
const araba = (renk: string, boy: number): Parca => tasit("otomobil", renk, boy, boy * 0.55);
const isik = (i: "fren" | "geri" | "sinyalSol" | "sinyalSag", boy: number): Parca => tasitIsigi("otomobil", i, boy, boy * 0.55);

/** Beyaz hareket oku; uç (x, y) noktasında `a` yönüne bakar */
const ok = (d: string, x: number, y: number, a: number): string =>
  `<path d="${d}" fill="none" stroke="#000000" stroke-opacity="0.28" stroke-width="9" stroke-linecap="round"/><path d="${d}" fill="none" stroke="#FFFFFF" stroke-width="5.4" stroke-linecap="round"/>` +
  `<path d="M11 0L-5 -9.4V9.4Z" fill="#FFFFFF" stroke="#FFFFFF" stroke-width="2" stroke-linejoin="round" transform="translate(${x} ${y}) rotate(${a})"/>`;
const zemin = (renk = RENK.asfalt): string => `<defs>${gecisli("zz", "d", [[0, ton(renk, 0.1)], [1, ton(renk, -0.16)]])}</defs><rect width="100" height="100" fill="url(#zz)"/>`;
const kesik = (x: number): string => [-6, 22, 50, 78].map((y) => `<rect x="${x - 1.8}" y="${y}" width="3.6" height="16" rx="0.8" fill="${RENK.cizgi}"/>`).join("");
const GRI = "#A9B3BD";

const CIZIMLER: Record<string, (renk: string) => string> = {
  "dr-temel-kumanda": () =>
    `<defs>${gecisli("dz", "d", [[0, "#33404C"], [1, "#171D23"]])}${gecisli("ds", "d", [[0, "#FF9A4D"], [1, "#D9551A"]])}</defs><rect width="100" height="100" fill="url(#dz)"/>` +
    `<circle cx="50" cy="52" r="33" fill="none" stroke="#000000" stroke-opacity="0.35" stroke-width="12"/><circle cx="50" cy="50" r="33" fill="none" stroke="url(#ds)" stroke-width="11"/><path d="M22 42A29.5 29.5 0 0 1 44 21" fill="none" stroke="#FFFFFF" stroke-opacity="0.55" stroke-width="3" stroke-linecap="round"/>` +
    `<path d="M22 46Q50 38 78 46L77 56Q62 55 57 64L55 80H45L43 64Q38 55 23 56Z" fill="#DD6420"/><path d="M24 48Q50 41 76 48" fill="none" stroke="#FFFFFF" stroke-opacity="0.35" stroke-width="2"/><circle cx="50" cy="52" r="10.5" fill="#2B3138" stroke="#FFB27A" stroke-width="1.6"/><path d="M45.6 52H54.4M50 47.6V56.4" stroke="#FFB27A" stroke-width="2.2" stroke-linecap="round"/>`,
  "dr-paralel-park": (r) =>
    zemin() + `<rect x="84" width="16" height="100" fill="${RENK.kaldirim}"/><rect x="82" width="3" height="100" fill="${RENK.bordur}"/><path d="M82 27H56V73H82" fill="none" stroke="${RENK.cizgi}" stroke-width="2.4"/>` +
    koy(araba(GRI, 42), 69, 3, -90) + koy(araba(GRI, 42), 69, 97, -90) + ok("M26 58Q28 74 45 64", 47, 62, -36) + koy(araba(r, 44), 26, 30, -90),
  "dr-l-park": (r) =>
    zemin() + [-4, 28, 60, 92].map((y) => `<rect x="50" y="${y}" width="50" height="3" fill="${RENK.cizgi}"/>`).join("") + koy(araba(GRI, 42), 77, 13, 180) + koy(araba(GRI, 42), 77, 77, 180) + koy(araba(r, 42), 23, 70, -90) + ok("M23 40Q25 29 38 29V29Q46 29 46 38Q46 45 56 45", 62, 45, 0),
  "dr-rampa-kalkis": (r) =>
    `<defs>${gecisli("gk", "d", [[0, "#7CC4EA"], [1, "#D6EEF7"]])}</defs><rect width="100" height="100" fill="url(#gk)"/><circle cx="20" cy="20" r="9" fill="#FFDF7A"/><path d="M0 92L100 46V100H0Z" fill="#6FA85E"/><path d="M-4 88L104 38V54L-4 104Z" fill="#4B525B"/><path d="M-4 88L104 38" stroke="#D5D9DD" stroke-width="2.6"/><path d="M4 92.5L20 85M34 78.7L50 71.2M64 64.8L80 57.3" stroke="${RENK.cizgi}" stroke-width="2.2"/>` +
    koy(yanTasit("otomobil", r), 48, 66.5, -24.8, 0.62) + ok("M36 30L56 20.8", 62, 18, -24.8),
  "dr-u-donusu": (r) =>
    zemin() + `<rect x="45" y="46" width="10" height="60" rx="5" fill="${RENK.bordur}"/><rect x="47" y="48.4" width="6" height="56" rx="3" fill="#5E9A55"/>` + koy(araba(r, 42), 74, 76, -90) + ok("M74 48Q74 21 50 21Q26 21 26 48V66", 26, 74, 90),
  "dr-ani-fren": (r) =>
    zemin() + `<path d="M40 100V60M60 100V60" stroke="#1B1E22" stroke-width="5.4" opacity="0.85"/>` + koy(araba(r, 48), 50, 48, -90) + koy(isik("fren", 48), 50, 48, -90) +
    `<path d="M50 3L62 21H38Z" fill="#FFC42E" stroke="#FFC42E" stroke-width="5" stroke-linejoin="round"/><path d="M50 8V14.4" stroke="#1B1E22" stroke-width="3.4" stroke-linecap="round"/><circle cx="50" cy="19.4" r="1.9" fill="#1B1E22"/>`,
  "dr-sinyal-ayna": (r) =>
    zemin() + kesik(50) + `<rect x="3" width="2.6" height="100" fill="${RENK.cizgi}"/><rect x="94.4" width="2.6" height="100" fill="${RENK.cizgi}"/>` + koy(araba(r, 44), 73, 72, -90) + koy(isik("sinyalSol", 44), 73, 72, -90) + ok("M73 42Q73 32 50 30Q27 28 27 20", 27, 14, -90),
  "dr-geri-manevra": (r) =>
    zemin() + `<rect x="18" width="2.6" height="100" fill="${RENK.cizgi}"/><rect x="79.4" width="2.6" height="100" fill="${RENK.cizgi}"/>` + koy(araba(r, 48), 50, 29, -90) + koy(isik("geri", 48), 50, 29, -90) + ok("M50 62V80", 50, 86, 90),
};
export const MANEVRA_SIMGE_IDS = Object.keys(CIZIMLER);

export function manevraSimgeSvg(id: string, renk: string): string | null {
  const c = CIZIMLER[id];
  if (!c) return null;
  sayi = 0;
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100" width="100" height="100">${c(renk)}</svg>`;
}
