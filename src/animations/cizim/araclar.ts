/**
 * Kuşbakışı taşıtlar ve yayalar. Her parça (0, 0) merkezlidir ve burnu sağa (doğuya) bakar; ölçü `boy` x `en`
 * ile verilir. Işıklar ayrı parçalardır, görünürlükleri dışarıdan değiştirilir.
 */
import { YAZI, n, sinirla, ton, yazi, yuvarlakGecis } from "./film.ts";
import type { KF, Katman, Parca } from "./film.ts";

export type TasitTuru = "otomobil" | "ambulans" | "itfaiye" | "polis" | "kamyon" | "traktor" | "motosiklet" | "servis";

/** Çizim ölçüleri (araba 28 x 50 birim) */
const OLCU: Record<TasitTuru, { w: number; h: number }> = {
  otomobil: { w: 28, h: 50 },
  polis: { w: 28, h: 50 },
  ambulans: { w: 30, h: 57 },
  itfaiye: { w: 31, h: 68 },
  kamyon: { w: 31, h: 68 },
  servis: { w: 30, h: 64 },
  traktor: { w: 30, h: 43 },
  motosiklet: { w: 15, h: 34 },
};
const PAY = 13;
const CAM = "#14212B";
const CAM_ACIK = "#3C5C6E";

/** Burnu yukarı çizilmiş w x h birimlik çizimi, burnu sağa bakan `boy` x `en` parçaya çevirir */
function yatir(ic: string, w: number, h: number, boy: number, en: number): Parca {
  const sb = boy / h;
  const se = en / w;
  return {
    svg: `<g transform="rotate(90) scale(${(se).toFixed(4)} ${(sb).toFixed(4)}) translate(${-w / 2} ${-h / 2})">${ic}</g>`,
    kutu: [-(h / 2 + PAY) * sb, -(w / 2 + PAY) * se, (h + PAY * 2) * sb, (w + PAY * 2) * se],
  };
}

const dik = (id: string, d: ReadonlyArray<readonly [number, string]>) =>
  `<linearGradient id="${id}" x1="0" y1="0" x2="1" y2="0">${d.map(([o, r]) => `<stop offset="${o}" stop-color="${r}"/>`).join("")}</linearGradient>`;
const govdeGecis = (id: string, c: string) =>
  dik(id, [[0, ton(c, -0.34)], [0.16, c], [0.5, ton(c, 0.34)], [0.84, c], [1, ton(c, -0.34)]]);
const camGecis = (id: string) =>
  `<linearGradient id="${id}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${CAM_ACIK}"/><stop offset="1" stop-color="${CAM}"/></linearGradient>`;

const golge = (w: number, h: number, r = 10) =>
  `<defs>${yuvarlakGecis("gl", [[0.55, "#000000", 0.4], [1, "#000000", 0]])}</defs>` +
  `<rect x="-5" y="-3" width="${w + 11}" height="${h + 10}" rx="${r + 5}" fill="url(#gl)"/>`;

const teker = (cx: number, cy: number, w = 4.6, h = 10) =>
  `<rect x="${n(cx - w / 2)}" y="${n(cy - h / 2)}" width="${w}" height="${h}" rx="1.6" fill="#121417"/>`;

/** Ön farlar ve sönük stoplar */
const farlar = (w: number, h: number) =>
  `<path d="M2.2 4.8Q3.2 2 7 1.6L7.8 3.7Q4.6 4.4 3.2 6.8Z" fill="#F6F2E4"/>` +
  `<path d="M${w - 2.2} 4.8Q${w - 3.2} 2 ${w - 7} 1.6L${w - 7.8} 3.7Q${w - 4.6} 4.4 ${w - 3.2} 6.8Z" fill="#F6F2E4"/>` +
  `<rect x="1.6" y="${h - 4.6}" width="6" height="2.6" rx="1.1" fill="#701B1B"/><rect x="${w - 7.6}" y="${h - 4.6}" width="6" height="2.6" rx="1.1" fill="#701B1B"/>`;

const GOVDE = "M5 0.8C9 0 19 0 23 0.8Q27.6 2 27.8 9L28 41Q28 49 22 49.6C18 50 10 50 6 49.6Q0 49 0 41L0.2 9Q0.4 2 5 0.8Z";

function otomobil(c: string, polis = false, onTekersiz = false): string {
  const W = 28;
  const tavan = polis ? "#F3F5F7" : ton(c, -0.1);
  return (
    `<defs>${govdeGecis("g", polis ? "#F3F5F7" : c)}${camGecis("c")}<linearGradient id="t" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="${ton(tavan, 0.3)}"/><stop offset="1" stop-color="${ton(tavan, -0.16)}"/></linearGradient></defs>` +
    [[0.6, 12], [27.4, 12], [0.6, 38.5], [27.4, 38.5]].map(([x, y]) => (onTekersiz && y === 12 ? "" : teker(x, y))).join("") +
    `<ellipse cx="-1.7" cy="15.6" rx="2.1" ry="1.5" fill="${ton(c, -0.3)}"/><ellipse cx="29.7" cy="15.6" rx="2.1" ry="1.5" fill="${ton(c, -0.3)}"/>` +
    `<path d="${GOVDE}" fill="url(#g)" stroke="#0A0D10" stroke-opacity="0.55" stroke-width="0.8"/>` +
    (polis ? `<path d="M1 27H27V34H1ZM4 1.4C9 0.4 19 0.4 24 1.4L25.5 8.5H2.5Z" fill="#1E4FA3"/>` : "") +
    `<path d="M8.4 2.6L7.6 12.6M19.6 2.6L20.4 12.6" stroke="#FFFFFF" stroke-opacity="0.22" stroke-width="0.7"/>` +
    `<path d="M4.2 14.5Q14 11.2 23.8 14.5L22.2 21.5Q14 20.3 5.8 21.5Z" fill="url(#c)"/><path d="M7 15.2L11.5 13.4L9.3 20.7L6.6 20.9Z" fill="#FFFFFF" opacity="0.16"/>` +
    `<rect x="4.1" y="16" width="1.5" height="24.6" rx="0.7" fill="${CAM}"/><rect x="22.4" y="16" width="1.5" height="24.6" rx="0.7" fill="${CAM}"/>` +
    `<rect x="5.6" y="21.3" width="16.8" height="14.8" rx="3" fill="url(#t)"/><ellipse cx="11.4" cy="25.2" rx="4.4" ry="3" fill="#FFFFFF" opacity="0.2"/>` +
    `<path d="M5.9 36Q14 37 22.1 36L23 41.5Q14 43.2 5 41.5Z" fill="url(#c)"/>` +
    farlar(W, 50) +
    (polis ? tepeLambasi(14, 23.6, 15) : "")
  );
}

const tepeLambasi = (cx: number, cy: number, w: number) =>
  `<rect x="${n(cx - w / 2)}" y="${n(cy - 1.9)}" width="${w}" height="3.8" rx="1.4" fill="#20262D"/>` +
  `<rect x="${n(cx - w / 2 + 0.7)}" y="${n(cy - 1.2)}" width="${n(w / 2 - 1.6)}" height="2.4" rx="0.9" fill="#2E6FD0"/>` +
  `<rect x="${n(cx + 0.9)}" y="${n(cy - 1.2)}" width="${n(w / 2 - 1.6)}" height="2.4" rx="0.9" fill="#C6302B"/>`;

function ambulans(): string {
  const [W, H] = [30, 57];
  const yildiz = [0, 60, 120].map((a) => `<rect x="-1.5" y="-6" width="3" height="12" rx="0.6" transform="rotate(${a})" fill="#1F63B8"/>`).join("");
  return (
    `<defs>${govdeGecis("g", "#F2F4F6")}${camGecis("c")}</defs>` +
    [[0.8, 12], [29.2, 12], [0.8, 45], [29.2, 45]].map(([x, y]) => teker(x, y)).join("") +
    `<ellipse cx="-2" cy="15" rx="2.2" ry="1.5" fill="#D9DDE1"/><ellipse cx="32" cy="15" rx="2.2" ry="1.5" fill="#D9DDE1"/>` +
    `<path d="M5 1Q15 -0.8 25 1Q29.4 2.4 29.8 9L30 53Q30 56.6 26.4 56.8L3.6 56.8Q0 56.6 0 53L0.2 9Q0.6 2.4 5 1Z" fill="url(#g)" stroke="#0A0D10" stroke-opacity="0.5" stroke-width="0.8"/>` +
    `<path d="M4 10.5Q15 6.8 26 10.5L24.6 17Q15 15.6 5.4 17Z" fill="url(#c)"/><path d="M7 11L12 9.4L9.6 16.2L6.6 16.5Z" fill="#FFFFFF" opacity="0.16"/>` +
    `<rect x="3.6" y="19" width="22.8" height="34.6" rx="2" fill="#FBFCFD" stroke="#CBD1D7" stroke-width="0.6"/>` +
    `<path d="M0.4 20H3V55H0.4ZM27 20H29.6V55H27Z" fill="#D6322C"/>` +
    `<path d="M3.6 47H26.4V50.4H3.6Z" fill="#D6322C"/>` +
    `<g transform="translate(15 37.5)">${yildiz}</g>` +
    farlar(W, H) +
    tepeLambasi(15, 22.4, 19)
  );
}

function itfaiye(): string {
  const [W, H] = [31, 68];
  let basamak = "";
  for (let y = 25; y < 62; y += 3.6) basamak += `M11.4 ${n(y)}H19.6`;
  return (
    `<defs>${govdeGecis("g", "#D22B25")}${camGecis("c")}</defs>` +
    [[0.8, 11], [30.2, 11], [0.8, 50], [30.2, 50], [0.8, 60], [30.2, 60]].map(([x, y]) => teker(x, y, 4.8, 9.4)).join("") +
    `<ellipse cx="-2" cy="9" rx="2.2" ry="1.5" fill="#8F1B17"/><ellipse cx="33" cy="9" rx="2.2" ry="1.5" fill="#8F1B17"/>` +
    `<rect x="0" y="0.5" width="31" height="19.5" rx="4" fill="url(#g)" stroke="#0A0D10" stroke-opacity="0.5" stroke-width="0.8"/>` +
    `<path d="M3 5.6Q15.5 2.2 28 5.6L26.8 11Q15.5 9.6 4.2 11Z" fill="url(#c)"/><path d="M6.4 6L11.4 4.6L9.6 10.2L6 10.4Z" fill="#FFFFFF" opacity="0.16"/>` +
    `<rect x="0" y="21" width="31" height="46.5" rx="2" fill="url(#g)" stroke="#0A0D10" stroke-opacity="0.5" stroke-width="0.8"/>` +
    `<path d="M0.4 40H4V44H0.4ZM27 40H30.6V44H27Z" fill="#F5F1E4"/>` +
    `<rect x="4.4" y="23.4" width="5" height="41" rx="1" fill="#9C1E19"/><rect x="21.6" y="23.4" width="5" height="41" rx="1" fill="#9C1E19"/>` +
    `<path d="M11.4 22V65M19.6 22V65${basamak}" stroke="#E7EAED" stroke-width="1.5" fill="none"/>` +
    farlar(W, H) +
    tepeLambasi(15.5, 15.2, 19)
  );
}

function kamyon(c: string): string {
  const [W, H] = [31, 68];
  let kaburga = "";
  for (let y = 26; y < 66; y += 6.4) kaburga += `M1.4 ${n(y)}H29.6`;
  return (
    `<defs>${govdeGecis("g", c)}${dik("k", [[0, "#B7BDC3"], [0.2, "#E3E6E9"], [0.5, "#F7F8F9"], [0.8, "#E3E6E9"], [1, "#B7BDC3"]])}${camGecis("c")}</defs>` +
    [[0.8, 10], [30.2, 10], [0.8, 49], [30.2, 49], [0.8, 60], [30.2, 60]].map(([x, y]) => teker(x, y, 4.8, 9.4)).join("") +
    `<ellipse cx="-2.2" cy="7.6" rx="2.4" ry="1.6" fill="${ton(c, -0.3)}"/><ellipse cx="33.2" cy="7.6" rx="2.4" ry="1.6" fill="${ton(c, -0.3)}"/>` +
    `<rect x="8" y="16" width="15" height="8" fill="#22272D"/>` +
    `<rect x="0.4" y="0.5" width="30.2" height="17.5" rx="4" fill="url(#g)" stroke="#0A0D10" stroke-opacity="0.5" stroke-width="0.8"/>` +
    `<path d="M3 4.8Q15.5 1.6 28 4.8L26.8 10Q15.5 8.6 4.2 10Z" fill="url(#c)"/><path d="M6.4 5.2L11.4 3.8L9.6 9.2L6 9.4Z" fill="#FFFFFF" opacity="0.16"/>` +
    `<rect x="0" y="20.5" width="31" height="47" rx="1.6" fill="url(#k)" stroke="#5B636C" stroke-width="0.8"/>` +
    `<path d="${kaburga}" stroke="#A3AAB1" stroke-width="0.8" fill="none"/>` +
    farlar(W, H)
  );
}

function servis(): string {
  const [W, H] = [30, 64];
  return (
    `<defs>${govdeGecis("g", "#F2B21B")}${camGecis("c")}</defs>` +
    [[0.8, 12], [29.2, 12], [0.8, 50], [29.2, 50]].map(([x, y]) => teker(x, y)).join("") +
    `<ellipse cx="-2" cy="11" rx="2.2" ry="1.5" fill="#B27A06"/><ellipse cx="32" cy="11" rx="2.2" ry="1.5" fill="#B27A06"/>` +
    `<path d="M5 1Q15 -0.8 25 1Q29.4 2.4 29.8 8L30 60Q30 63.6 26.4 63.8L3.6 63.8Q0 63.6 0 60L0.2 8Q0.6 2.4 5 1Z" fill="url(#g)" stroke="#0A0D10" stroke-opacity="0.5" stroke-width="0.8"/>` +
    `<path d="M3.8 6.4Q15 2.8 26.2 6.4L25 12.8Q15 11.4 5 12.8Z" fill="url(#c)"/><path d="M7 7L12 5.4L9.8 12L6.4 12.2Z" fill="#FFFFFF" opacity="0.16"/>` +
    `<rect x="4.4" y="16" width="21.2" height="43" rx="3" fill="#F9CB4C" stroke="#C98F0D" stroke-width="0.7"/>` +
    `<rect x="9.4" y="20" width="11.2" height="7" rx="1.4" fill="#E9EDF0" stroke="#AEB6BE" stroke-width="0.6"/><rect x="9.4" y="48" width="11.2" height="7" rx="1.4" fill="#E9EDF0" stroke="#AEB6BE" stroke-width="0.6"/>` +
    `<path d="M3.2 60.6H26.8V62.6H3.2Z" fill="#2A2F35"/>` +
    farlar(W, H)
  );
}

function traktor(c: string): string {
  const dis = (x: number) => {
    let s = "";
    for (let y = 25; y < 42; y += 2.6) s += `M${x} ${n(y)}l3.4 1.5l3.4 -1.5`;
    return `<path d="${s}" stroke="#3A3F45" stroke-width="1" fill="none"/>`;
  };
  return (
    `<defs>${govdeGecis("g", c)}${camGecis("c")}</defs>` +
    `<rect x="6.4" y="5" width="17.2" height="3" fill="#2A2F35"/>` + teker(6, 6.5, 4.6, 9.4) + teker(24, 6.5, 4.6, 9.4) +
    `<rect x="0" y="23" width="7" height="20" rx="2.4" fill="#15181B"/><rect x="23" y="23" width="7" height="20" rx="2.4" fill="#15181B"/>` + dis(0.1) + dis(23.1) +
    `<path d="M10 1.4Q15 -0.4 20 1.4L20.6 22H9.4Z" fill="url(#g)" stroke="#0A0D10" stroke-opacity="0.5" stroke-width="0.8"/>` +
    `<path d="M12.4 5H17.6M12.4 7.4H17.6M12.4 9.8H17.6" stroke="${ton(c, -0.4)}" stroke-width="0.9"/><circle cx="19" cy="14.6" r="1.3" fill="#1B1F24"/>` +
    `<path d="M4.6 27Q6 22 9 21.4H21Q24 22 25.4 27V38H4.6Z" fill="url(#g)" stroke="#0A0D10" stroke-opacity="0.45" stroke-width="0.7"/>` +
    `<rect x="7.4" y="20.6" width="15.2" height="17.4" rx="2" fill="${CAM}"/><rect x="8.8" y="24.4" width="12.4" height="12" rx="1.6" fill="#EDEFF1"/><rect x="10.6" y="26.2" width="8.8" height="8.4" rx="1.2" fill="#DADFE3"/>` +
    `<path d="M11 1.8h2.4v1.7H11zM16.6 1.8H19v1.7h-2.4z" fill="#F6F2E4"/><rect x="7.6" y="39" width="3" height="2" fill="#701B1B"/><rect x="19.4" y="39" width="3" height="2" fill="#701B1B"/>`
  );
}

function motosiklet(c: string): string {
  return (
    `<defs>${govdeGecis("g", c)}</defs>` +
    `<rect x="5.9" y="0.6" width="3.2" height="9.4" rx="1.5" fill="#15181B"/><rect x="5.7" y="23.6" width="3.6" height="10" rx="1.6" fill="#15181B"/>` +
    `<path d="M1 10.4Q7.5 6.6 14 10.4" stroke="#23282E" stroke-width="1.5" fill="none" stroke-linecap="round"/><path d="M0.2 10.6L2.6 9.9M12.4 9.9L14.8 10.6" stroke="#0E1012" stroke-width="2" stroke-linecap="round"/>` +
    `<path d="M5.2 7.4Q7.5 5 9.8 7.4L10.4 16L9.6 28Q7.5 30.4 5.4 28L4.6 16Z" fill="url(#g)" stroke="#0A0D10" stroke-opacity="0.5" stroke-width="0.6"/>` +
    // Sürücü: omuzlar, kollar, kask
    `<path d="M1.8 11.2Q1.6 16 4 18.4M13.2 11.2Q13.4 16 11 18.4" stroke="#2F3B4B" stroke-width="2.7" fill="none" stroke-linecap="round"/>` +
    `<path d="M2.6 18.4Q3 15.6 7.5 15.6Q12 15.6 12.4 18.4Q12.8 24 7.5 24.4Q2.2 24 2.6 18.4Z" fill="#3C4A5E"/><path d="M4 22.4Q7.5 24 11 22.4" stroke="#55657C" stroke-width="0.9" fill="none"/>` +
    `<ellipse cx="7.5" cy="17" rx="3.7" ry="4.1" fill="${ton(c, 0.1)}" stroke="#0A0D10" stroke-opacity="0.5" stroke-width="0.6"/><path d="M4.4 15.2Q7.5 11.6 10.6 15.2Q7.5 14 4.4 15.2Z" fill="${CAM}"/><ellipse cx="6.4" cy="17.6" rx="1" ry="1.7" fill="#FFFFFF" opacity="0.35"/>` +
    `<ellipse cx="7.5" cy="5.9" rx="1.5" ry="1" fill="#F6F2E4"/><rect x="6.2" y="28.6" width="2.6" height="1.6" rx="0.6" fill="#701B1B"/>`
  );
}

/** `onTekersiz`: ön tekerlekler ayrı katman olarak (dönerek) çizilecekse */
export function tasit(tur: TasitTuru, renk: string, boy: number, en: number, onTekersiz = false): Parca {
  const { w, h } = OLCU[tur];
  const ic =
    tur === "otomobil" ? otomobil(renk, false, onTekersiz)
    : tur === "polis" ? otomobil("#F3F5F7", true)
    : tur === "ambulans" ? ambulans()
    : tur === "itfaiye" ? itfaiye()
    : tur === "kamyon" ? kamyon(renk)
    : tur === "servis" ? servis()
    : tur === "traktor" ? traktor(renk)
    : motosiklet(renk);
  return yatir(golge(w, h, tur === "motosiklet" ? 5 : 10) + ic, w, h, boy, en);
}

export type TasitIsigi = "fren" | "sinyalSol" | "sinyalSag" | "geri";

const parilti = (id: string, cx: number, cy: number, r: number, renk: string, guc: number) =>
  `<defs>${yuvarlakGecis(id, [[0, renk, guc], [0.35, renk, guc * 0.45], [1, renk, 0]])}</defs><circle cx="${n(cx)}" cy="${n(cy)}" r="${r}" fill="url(#${id})"/>`;

export function tasitIsigi(tur: TasitTuru, isik: TasitIsigi, boy: number, en: number): Parca {
  const { w, h } = OLCU[tur];
  const tek = tur === "motosiklet";
  let ic: string;
  if (isik === "fren" || isik === "geri") {
    const renk = isik === "fren" ? "#FF3326" : "#FFFFFF";
    const xs = tek ? [w / 2] : isik === "fren" ? [4.6, w - 4.6] : [9.5, w - 9.5];
    ic = xs.map((x, i) => parilti(`p${i}`, x, h - 2.6, tek ? 7 : 10.5, renk, 0.9) + `<rect x="${n(x - 2.6)}" y="${n(h - 4.4)}" width="5.2" height="2.4" rx="1" fill="${isik === "fren" ? "#FF6A5C" : "#FFFFFF"}"/>`).join("");
  } else {
    const x = isik === "sinyalSol" ? 2.4 : w - 2.4;
    ic = [3.6, h - 3.4].map((y, i) => parilti(`p${i}`, x, y, tek ? 7 : 10.5, "#FFA51F", 1) + `<circle cx="${n(x)}" cy="${n(y)}" r="${tek ? 1.4 : 2}" fill="#FFE0A3"/>`).join("");
  }
  return yatir(ic, w, h, boy, en);
}

/** Tepe çakarının bir yarısı; iki yarı sırayla yanar */
export function cakarIsigi(tur: TasitTuru, taraf: "sol" | "sag", boy: number, en: number): Parca {
  const { w, h } = OLCU[tur];
  const y = tur === "itfaiye" ? 15.2 : tur === "ambulans" ? 22.4 : 23.6;
  const x = w / 2 + (taraf === "sol" ? -5 : 5);
  const renk = taraf === "sol" ? "#4AA8FF" : "#FF4438";
  return yatir(parilti("p", x, y, 17, renk, 0.95) + `<rect x="${n(x - 3.6)}" y="${n(y - 1.4)}" width="7.2" height="2.8" rx="1.2" fill="#FFFFFF" opacity="0.9"/>`, w, h, boy, en);
}

/** Far huzmesi: aracın önünden yayılan, uçta kaybolan ışık. (0, 0) aracın merkezi */
export function farHuzmesi(boy: number, en: number, menzil: number, acilma: number, guc: number): Parca {
  const x0 = boy / 2 - 0.4;
  const w = menzil;
  const koni = (y: number, id: string) =>
    `<path d="M${n(x0)} ${n(y - 0.3)}L${n(x0 + w)} ${n(y - acilma)}Q${n(x0 + w * 1.12)} ${n(y)} ${n(x0 + w)} ${n(y + acilma)}L${n(x0)} ${n(y + 0.3)}Z" fill="url(#${id})"/>`;
  return {
    svg:
      `<defs><linearGradient id="h" gradientUnits="userSpaceOnUse" x1="${n(x0)}" y1="0" x2="${n(x0 + w * 1.08)}" y2="0"><stop offset="0" stop-color="#FFF6CF" stop-opacity="${guc}"/><stop offset="0.45" stop-color="#FFF1B8" stop-opacity="${n(guc * 0.5)}"/><stop offset="1" stop-color="#FFF1B8" stop-opacity="0"/></linearGradient></defs>` +
      koni(-en * 0.33, "h") + koni(en * 0.33, "h"),
    kutu: [x0 - 1, -acilma - en, w * 1.12 + 2, (acilma + en) * 2],
  };
}

/** Aracın tavanındaki numara; araç dönse de düz okunur */
export function numaraRozeti(s: string, r: number): Parca {
  const k = r * 1.45;
  return {
    svg:
      `<circle cx="${n(r * 0.08)}" cy="${n(r * 0.16)}" r="${n(r * 1.12)}" fill="#000000" opacity="0.35"/><circle r="${n(r)}" fill="#FFFFFF"/><circle r="${n(r * 0.86)}" fill="#14181D"/>` +
      `<text x="0" y="${n(r * 0.5)}" font-size="${n(r * 1.42)}" fill="#FFFFFF" text-anchor="middle" font-family="${YAZI}">${s}</text>`,
    kutu: [-k, -k, k * 2, k * 2],
  };
}

// ---------------- Yayalar (kuşbakışı) ----------------

export interface YayaGorunusu {
  giysi: string;
  pantolon?: string;
  sac?: string;
  ten?: string;
  canta?: string;
}

/**
 * Yürüyen yaya: adımlar gidilen yola bağlıdır (dururken ayak oynamaz), kollar bacaklarla ters salınır.
 * `boy`: omuz genişliği; `yol(t)`: o ana kadar yürünen yol.
 */
export function yayaKatmanlari(g: YayaGorunusu, boy: number, yol: (t: number) => number): Katman[] {
  const k = boy / 20;
  const pantolon = g.pantolon ?? "#33415C";
  const ten = g.ten ?? "#E8B48E";
  const sac = g.sac ?? "#3B2A20";
  const adim = (t: number) => Math.sin((yol(t) / (boy * 1.5)) * Math.PI);
  const P = (ic: string, x: number, y: number, w: number, h: number): Parca => ({
    svg: `<g transform="scale(${k.toFixed(4)})">${ic}</g>`,
    kutu: [x * k, y * k, w * k, h * k],
  });
  const ayak = (yon: number): Katman => ({
    ...P(`<rect x="-5" y="-2.4" width="11" height="4.8" rx="2.4" fill="#1D2126"/><rect x="-7" y="-2.6" width="8" height="5.2" rx="2.6" fill="${pantolon}"/>`, -8, -3, 15, 6),
    x: (t) => adim(t) * 7 * k * yon,
    y: 4.2 * k * yon,
  });
  const kol = (yon: number): Katman => ({
    ...P(`<path d="M0 0L7 ${yon * 1.2}" stroke="${ton(g.giysi, -0.16)}" stroke-width="5" stroke-linecap="round"/><circle cx="8.6" cy="${yon * 1.4}" r="2.3" fill="${ten}"/>`, -3, -5, 15, 10),
    x: 0,
    y: 9 * k * yon,
    sx: (t) => {
      const v = -adim(t) * yon;
      return Math.abs(v) < 0.12 ? 0.12 : v;
    },
  });
  return [
    { ...P(`<ellipse cx="2.5" cy="3.5" rx="10" ry="12" fill="#000000" opacity="0.26"/>`, -9, -10, 24, 28) },
    ayak(1),
    ayak(-1),
    kol(1),
    kol(-1),
    P(
      (g.canta ? `<rect x="-10.5" y="-6" width="7" height="12" rx="3" fill="${g.canta}"/>` : "") +
        `<ellipse cx="0" cy="0" rx="5.6" ry="10.4" fill="${g.giysi}"/><ellipse cx="1" cy="-3" rx="3.4" ry="5.6" fill="${ton(g.giysi, 0.2)}" opacity="0.7"/>` +
        `<circle cx="1" cy="0" r="5.7" fill="${ten}"/><path d="M1 -6A6 6 0 0 0 1 6Q4.6 4.6 4.4 0Q4.6 -4.6 1 -6Z" fill="${sac}"/><path d="M-3 -2.4Q-1.4 -4.4 1 -4.4" stroke="#FFFFFF" stroke-opacity="0.25" stroke-width="1" fill="none"/>`,
      -12, -11, 24, 22
    ),
  ];
}

/** Anahtar noktalardan o ana kadar yürünen yol */
export function yurunenYol(kareler: readonly KF[], x: (t: number) => number, y: (t: number) => number, adet = 240): (t: number) => number {
  const d = [0];
  for (let i = 1; i <= adet; i++) d.push(d[i - 1] + Math.hypot(x(i / adet) - x((i - 1) / adet), y(i / adet) - y((i - 1) / adet)));
  return (t) => {
    const f = sinirla(t, 0, 1) * adet;
    const i = Math.min(adet - 1, Math.floor(f));
    return kareler.length === 0 ? 0 : d[i] + (d[i + 1] - d[i]) * (f - i);
  };
}

export { yazi };
