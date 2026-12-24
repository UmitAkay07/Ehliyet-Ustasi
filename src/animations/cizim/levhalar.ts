/** Trafik levhalarının sade çizimleri (saf SVG metni). (0, 0) levhanın ortasıdır; r: yarı boy. */
import { YAZI, n } from "./film.ts";

export type LevhaCizimi =
  | "dur" | "yol-ver" | "ana-yol" | "sollama-yasak" | "park-yasak" | "duraklama-yasak" | "yaya" | "okul" | "donel" | "dar-yol" | "egim" | "engelli";

/** Sahne levha adı ile çizim adı aynıdır; tek yerden denetlensin diye eşlenir */
export const TRAFIK_LEVHASI: Record<LevhaCizimi, LevhaCizimi> = {
  dur: "dur", "yol-ver": "yol-ver", "ana-yol": "ana-yol", "sollama-yasak": "sollama-yasak", "park-yasak": "park-yasak",
  "duraklama-yasak": "duraklama-yasak", yaya: "yaya", okul: "okul", donel: "donel", "dar-yol": "dar-yol", egim: "egim", engelli: "engelli",
};

const K = "#D8282F";
const M = "#1F5FBF";
const S = "#14181D";

/** 20 x 20 birimlik (merkez 0,0, yarı boy 10) çizimler */
const IC: Record<LevhaCizimi, string> = {
  dur:
    `<path d="M-4.1 -9.9H4.1L9.9 -4.1V4.1L4.1 9.9H-4.1L-9.9 4.1V-4.1Z" fill="#FFFFFF"/><path d="M-3.8 -9.1H3.8L9.1 -3.8V3.8L3.8 9.1H-3.8L-9.1 3.8V-3.8Z" fill="${K}"/>` +
    `<text x="0" y="2.7" font-size="7.6" fill="#FFFFFF" text-anchor="middle" font-family="${YAZI}">DUR</text>`,
  "yol-ver": `<path d="M0 9.4L-10 -7.6H10Z" fill="${K}" stroke="${K}" stroke-width="1.6" stroke-linejoin="round"/><path d="M0 4.9L-6 -5.2H6Z" fill="#FFFFFF" stroke="#FFFFFF" stroke-width="0.6" stroke-linejoin="round"/>`,
  "ana-yol": `<path d="M0 -10L10 0L0 10L-10 0Z" fill="#FFFFFF" stroke="${S}" stroke-width="0.8" stroke-linejoin="round"/><path d="M0 -6.6L6.6 0L0 6.6L-6.6 0Z" fill="#F5C518" stroke="${S}" stroke-width="0.5"/>`,
  "sollama-yasak": `<circle r="10" fill="${K}"/><circle r="7.7" fill="#FFFFFF"/>` +
    [[-3.1, K], [3.1, S]].map(([x, c]) => `<g transform="translate(${x} 0.4)"><path d="M-2.4 3V0.2L-1.7 -2.4H1.7L2.4 0.2V3H1.2V2.2H-1.2V3Z" fill="${c}"/><path d="M-1.5 -0.2L-1.1 -1.7H1.1L1.5 -0.2Z" fill="#FFFFFF"/><path d="M-1.8 1h0.9v0.6h-0.9zM0.9 1h0.9v0.6h-0.9z" fill="#FFFFFF"/></g>`).join(""),
  "park-yasak": `<circle r="10" fill="${K}"/><circle r="7.8" fill="${M}"/><path d="M-5.5 -5.5L5.5 5.5" stroke="${K}" stroke-width="2.2"/>`,
  "duraklama-yasak": `<circle r="10" fill="${K}"/><circle r="7.8" fill="${M}"/><path d="M-5.5 -5.5L5.5 5.5M5.5 -5.5L-5.5 5.5" stroke="${K}" stroke-width="2.2"/>`,
  yaya: `<rect x="-9.6" y="-9.6" width="19.2" height="19.2" rx="1.8" fill="#FFFFFF"/><rect x="-8.9" y="-8.9" width="17.8" height="17.8" rx="1.3" fill="${M}"/><path d="M0 -7.4L7.6 6.6H-7.6Z" fill="#FFFFFF"/>` +
    `<circle cx="0.5" cy="-3.1" r="1.1" fill="${S}"/><path d="M0.3 -1.7L-0.1 1.4M0.3 -1.6L2 0.2M0.2 -1.5L-1.5 0.1M-0.1 1.3L1.5 4M-0.1 1.3L-1.5 4M-4.6 5.4H4.6" stroke="${S}" stroke-width="1" stroke-linecap="round" fill="none"/>`,
  okul: `<path d="M0 -9.4L10 7.6H-10Z" fill="${K}" stroke="${K}" stroke-width="1.6" stroke-linejoin="round"/><path d="M0 -5.6L6.8 6H-6.8Z" fill="#FFFFFF"/>` +
    `<circle cx="-1.6" cy="-0.8" r="1" fill="${S}"/><circle cx="1.8" cy="0.2" r="0.85" fill="${S}"/><path d="M-1.6 0.5V2.8M-1.6 2.7L-2.7 5M-1.6 2.7L-0.6 5M-1.6 0.9L0.2 2L1.6 1.6M1.8 1.3V3.1M1.8 3L0.9 5M1.8 3L2.8 5" stroke="${S}" stroke-width="0.9" stroke-linecap="round" fill="none"/>`,
  donel: `<circle r="10" fill="#FFFFFF"/><circle r="9.2" fill="${M}"/>` +
    [0, 120, 240].map((a) => `<g transform="rotate(${a})"><path d="M-4.7 -1.4A4.9 4.9 0 0 1 1.6 -4.6" fill="none" stroke="#FFFFFF" stroke-width="1.7"/><path d="M-6.7 -1.6H-2.5L-4.8 2Z" fill="#FFFFFF"/></g>`).join(""),
  "dar-yol": `<path d="M0 -9.4L10 7.6H-10Z" fill="${K}" stroke="${K}" stroke-width="1.6" stroke-linejoin="round"/><path d="M0 -5.6L6.8 6H-6.8Z" fill="#FFFFFF"/><path d="M-2.7 5.4V3Q-2.7 1.8 -1.3 0.6V-1.8M2.7 5.4V3Q2.7 1.8 1.3 0.6V-1.8" fill="none" stroke="${S}" stroke-width="1.3"/>`,
  egim: `<path d="M0 -9.4L10 7.6H-10Z" fill="${K}" stroke="${K}" stroke-width="1.6" stroke-linejoin="round"/><path d="M0 -5.6L6.8 6H-6.8Z" fill="#FFFFFF"/><path d="M-4.4 5H4.4V0.6Z" fill="${S}"/>`,
  engelli: `<rect x="-9.6" y="-9.6" width="19.2" height="19.2" rx="1.8" fill="#FFFFFF"/><rect x="-8.9" y="-8.9" width="17.8" height="17.8" rx="1.3" fill="${M}"/>` +
    `<circle cx="-0.8" cy="-5.4" r="1.5" fill="#FFFFFF"/><path d="M-0.8 -3.2V1.2H3L4.6 5H6M-0.8 -1H2.6" fill="none" stroke="#FFFFFF" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/><path d="M-2.6 -0.6A4 4 0 1 0 3 4.2" fill="none" stroke="#FFFFFF" stroke-width="1.4" stroke-linecap="round"/>`,
};

/** Gölge levhanın kendi biçimindedir */
const GOLGE = (tur: LevhaCizimi): string =>
  tur === "yol-ver" ? `<path d="M0 9.6L-10 -7.8H10Z" stroke="#000000" stroke-width="1.6" stroke-linejoin="round"/>`
  : ["okul", "dar-yol", "egim"].includes(tur) ? `<path d="M0 -9.4L10 7.6H-10Z" stroke="#000000" stroke-width="1.6" stroke-linejoin="round"/>`
  : tur === "ana-yol" ? `<path d="M0 -10L10 0L0 10L-10 0Z"/>`
  : tur === "yaya" || tur === "engelli" ? `<rect x="-9.6" y="-9.6" width="19.2" height="19.2" rx="1.8"/>`
  : `<circle r="9.8"/>`;

/** Gölgesiz, ölçeksiz levha çizimi (merkez 0,0; yarı boy 10) */
export const levhaIci = (tur: LevhaCizimi): string => IC[tur];

export function trafikLevhasi(tur: LevhaCizimi, r: number): string {
  const k = r / 10;
  return `<g transform="scale(${n(k)})"><g transform="translate(1.4 2)" opacity="0.3">${GOLGE(tur)}</g>${IC[tur]}</g>`;
}
