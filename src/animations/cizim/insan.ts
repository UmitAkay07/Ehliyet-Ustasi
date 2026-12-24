/**
 * İnsan çizimleri (saf SVG metni): eklemleri verilen yandan vücut, önden büst ve yüzler.
 * Yandan figür sağa bakar; boyu yaklaşık 100 birimdir, ayak tabanı y = 0.
 */
import { n, sinirla, ton } from "./film.ts";
import type { Katman } from "./film.ts";

export type Nokta = readonly [number, number];
export type SacTuru = "kisa" | "topuz" | "uzun" | "kivircik" | "kel";
export interface Kisi {
  ten: string;
  sac: string;
  sacTuru: SacTuru;
  ust: string;
  pantolon: string;
  ayakkabi?: string;
  /** Kısa kollu üst: ön kol ten rengi */
  kisaKol?: boolean;
  biyik?: boolean;
  /** Yelek/reflektör şeridi rengi */
  serit?: string;
}

export const KISI = {
  ilkYardimci: { ten: "#EDB98F", sac: "#4A2E20", sacTuru: "topuz", ust: "#E9EDF1", pantolon: "#2E4668", ayakkabi: "#3B4552", serit: "#D8403A", kisaKol: true },
  hasta: { ten: "#E3A87C", sac: "#2B211C", sacTuru: "kisa", ust: "#5B9BD0", pantolon: "#4A5261", ayakkabi: "#23272D" },
  surucu: { ten: "#EDB98F", sac: "#3A2A20", sacTuru: "kisa", ust: "#2F6FD6", pantolon: "#39424F" },
  kadin: { ten: "#F0C09A", sac: "#6B3E22", sacTuru: "uzun", ust: "#E0774B", pantolon: "#34506F" },
  cocuk: { ten: "#F0C09A", sac: "#5A3A22", sacTuru: "kisa", ust: "#F0B323", pantolon: "#3E7DD8" },
  yasli: { ten: "#E8B794", sac: "#C9CCD0", sacTuru: "kisa", ust: "#6E7F62", pantolon: "#5A5046" },
  usta: { ten: "#DDA077", sac: "#2B211C", sacTuru: "kisa", ust: "#E08A1E", pantolon: "#2F3946", biyik: true },
} satisfies Record<string, Kisi>;

/** Kalınlığı eklemden ekleme değişen uzuv */
export function uzuv(noktalar: readonly Nokta[], en: readonly number[], renk: string, isik = 0.14): string {
  let s = "";
  let hat = "";
  for (let i = 0; i < noktalar.length - 1; i++) {
    const [x0, y0] = noktalar[i];
    const [x1, y1] = noktalar[i + 1];
    const b = Math.hypot(x1 - x0, y1 - y0) || 1;
    const [px, py] = [-(y1 - y0) / b, (x1 - x0) / b];
    const [r0, r1] = [en[i] / 2, en[i + 1] / 2];
    s += `M${n(x0 + px * r0)} ${n(y0 + py * r0)}L${n(x1 + px * r1)} ${n(y1 + py * r1)}L${n(x1 - px * r1)} ${n(y1 - py * r1)}L${n(x0 - px * r0)} ${n(y0 - py * r0)}Z`;
  }
  const daire = noktalar.map(([x, y], i) => `<circle cx="${n(x)}" cy="${n(y)}" r="${n(en[i] / 2)}"/>`).join("");
  const ince = Math.min(...en) * 0.26;
  hat = noktalar.map(([x, y], i) => `${i ? "L" : "M"}${n(x + en[i] * 0.16)} ${n(y - en[i] * 0.16)}`).join("");
  return `<g fill="${renk}"><path d="${s}"/>${daire}</g>` + (isik > 0 ? `<path d="${hat}" stroke="#FFFFFF" stroke-opacity="${isik}" stroke-width="${n(ince)}" stroke-linecap="round" stroke-linejoin="round" fill="none"/>` : "");
}

/** Yandan baş; (0, 0) boyun kökü, yüz sağa bakar */
export function basYan(k: Kisi, goz: "acik" | "kapali" = "acik"): string {
  const g = ton(k.ten, -0.16);
  const s = k.sac;
  const arka =
    k.sacTuru === "uzun" ? `<path d="M-7.6 -13Q-10.5 -4 -8.4 2.6Q-4 4.4 -1.6 1.4L0.4 -10Z" fill="${ton(s, -0.12)}"/>`
    : k.sacTuru === "topuz" ? `<circle cx="-9.6" cy="-13.4" r="4" fill="${ton(s, -0.1)}"/><path d="M-11.6 -15Q-9.6 -17 -7.6 -15.4" stroke="#FFFFFF" stroke-opacity="0.16" stroke-width="0.9" fill="none"/>`
    : "";
  const sac =
    k.sacTuru === "kel" ? `<path d="M-7.2 -9Q-7.8 -5.6 -5.2 -4.4L-3.4 -7.8Q-5 -10 -4.6 -12Z" fill="${s}"/>`
    : k.sacTuru === "kivircik" ? `<path d="M8 -15.4Q10 -18.6 6.8 -20.4Q5.8 -23.6 2 -22.6Q-1.6 -24.8 -4.4 -21.8Q-8.6 -21.8 -8.4 -17.6Q-11 -14.6 -8.4 -11.6Q-9 -8 -5.4 -7L-2.6 -8.6Q-1.8 -12.6 0.6 -14.2Q5 -13.2 8 -15.4Z" fill="${s}"/>`
    : `<path d="M8 -14.6Q9 -20.8 1.6 -21.6Q-8 -22 -8.4 -12.6Q-8.4 -8.4 -5.6 -6L-2.8 -7.4L-2.2 -11.4Q0.4 -12.4 1.2 -15.6Q4.8 -14 8 -14.6Z" fill="${s}"/><path d="M-6 -15Q-4 -19.6 1.6 -19.8" stroke="#FFFFFF" stroke-opacity="0.2" stroke-width="1" fill="none" stroke-linecap="round"/>`;
  return (
    arka +
    `<path d="M-4.6 -7L-4.4 2.6H3.4L3.6 -5Z" fill="${g}"/>` +
    `<path d="M-7 -12.5C-7.6 -18.6 -3 -21 1.6 -20.6C6 -20.2 7.8 -17 7.7 -13.6L7.6 -12.4Q8 -10.8 9.5 -8.9Q9.5 -7.8 8 -7.7L7.9 -6.8Q8.7 -6.2 8 -5.4Q8.3 -4.6 7.7 -4.1Q7.8 -1.7 5.4 -1.5Q1 -1.6 -1.6 -4.8Q-6.6 -7 -7 -12.5Z" fill="${k.ten}"/>` +
    sac +
    `<ellipse cx="-1.4" cy="-9.6" rx="1.7" ry="2.3" fill="${ton(k.ten, -0.07)}"/><path d="M-1.9 -10.6Q-0.6 -10.4 -1.2 -8.8" stroke="${g}" stroke-width="0.6" fill="none"/>` +
    (goz === "acik" ? `<ellipse cx="5.5" cy="-11.4" rx="0.8" ry="1.15" fill="#22262B"/>` : `<path d="M4.3 -11Q5.4 -10.3 6.5 -11" stroke="#22262B" stroke-width="0.7" fill="none" stroke-linecap="round"/>`) +
    `<path d="M4 -13.8Q5.4 -14.7 7 -14" stroke="${ton(s, -0.2)}" stroke-width="0.9" fill="none" stroke-linecap="round"/><path d="M7.7 -5.9Q6.6 -5.5 5.6 -5.9" stroke="${ton(k.ten, -0.42)}" stroke-width="0.7" fill="none" stroke-linecap="round"/>` +
    (k.biyik ? `<path d="M8.4 -7.5Q6.6 -7.9 5 -6.6Q6.6 -6 8.4 -6.8Z" fill="${s}"/>` : "")
  );
}

export interface YanPoz {
  bas: readonly [number, number, number?];
  omuz: Nokta;
  kalca: Nokta;
  /** [dirsek, el] */
  kolOn?: readonly [Nokta, Nokta];
  kolArka?: readonly [Nokta, Nokta];
  /** [diz, bilek, ayak ucu açısı] */
  bacakOn?: readonly [Nokta, Nokta, number?];
  bacakArka?: readonly [Nokta, Nokta, number?];
  goz?: "acik" | "kapali";
}

export const eller = (x: number, y: number, ten: string, r = 2.7): string => `<circle cx="${n(x)}" cy="${n(y)}" r="${r}" fill="${ten}"/>`;

export function kolYan(k: Kisi, omuz: Nokta, [d, e]: readonly [Nokta, Nokta], arka = false): string {
  const ust = arka ? ton(k.ust, -0.18) : k.ust;
  const ten = arka ? ton(k.ten, -0.12) : k.ten;
  if (k.kisaKol) {
    const orta: Nokta = [omuz[0] + (d[0] - omuz[0]) * 0.72, omuz[1] + (d[1] - omuz[1]) * 0.72];
    return uzuv([omuz, d, e], [6, 5.6, 4.2], ten, 0.12) + eller(e[0], e[1], ten) + uzuv([omuz, orta], [8.6, 8], ust, arka ? 0 : 0.3);
  }
  const bilek: Nokta = [d[0] + (e[0] - d[0]) * 0.86, d[1] + (e[1] - d[1]) * 0.86];
  return (
    eller(e[0], e[1], ten, 2.9) +
    (arka ? "" : uzuv([omuz, d, bilek], [10, 8.2, 6.6], ton(k.ust, -0.24), 0)) +
    uzuv([omuz, d, bilek], [8.6, 7, 5.6], arka ? ust : ton(k.ust, 0.04), arka ? 0 : 0.2)
  );
}

export function bacakYan(k: Kisi, kalca: Nokta, [d, b, a = 0]: readonly [Nokta, Nokta, number?], arka = false): string {
  const p = arka ? ton(k.pantolon, -0.2) : k.pantolon;
  const ayak = k.ayakkabi ?? "#23272D";
  return (
    `<g transform="translate(${n(b[0])} ${n(b[1])}) rotate(${n(a)})"><path d="M-3.6 -2.4H2.6Q4 0.4 8.4 1.2Q9.8 1.8 9.6 4H-3.8Q-4.6 0.6 -3.6 -2.4Z" fill="${arka ? ton(ayak, -0.2) : ayak}"/><path d="M-3.9 3.2H9.6V4.1H-3.8Z" fill="#E8E6E0"/></g>` +
    uzuv([kalca, d, b], [13, 9.4, 6.6], p, arka ? 0 : 0.12)
  );
}

export function govdeYan(k: Kisi, omuz: Nokta, kalca: Nokta): string {
  const b = Math.hypot(kalca[0] - omuz[0], kalca[1] - omuz[1]);
  const a = (Math.atan2(kalca[1] - omuz[1], kalca[0] - omuz[0]) * 180) / Math.PI - 90;
  return (
    `<g transform="translate(${n(omuz[0])} ${n(omuz[1])}) rotate(${n(a)})">` +
    `<path d="M-6.4 -3.4Q0 -6.6 5.6 -3.6Q8.8 4 8 ${n(b * 0.5)}Q7.4 ${n(b * 0.8)} 7 ${n(b + 3)}H-6.8Q-7.4 ${n(b * 0.7)} -7.2 ${n(b * 0.4)}Q-8.4 2 -6.4 -3.4Z" fill="${k.ust}"/>` +
    `<path d="M-6.4 -3.4Q-8.4 2 -7.2 ${n(b * 0.4)}Q-7.4 ${n(b * 0.7)} -6.8 ${n(b + 3)}H-3.4Q-4.4 ${n(b * 0.5)} -3.4 -4.8Z" fill="#000000" opacity="0.1"/>` +
    (k.serit ? `<path d="M-7.3 ${n(b * 0.52)}H8V${n(b * 0.52 + 4)}H-7.2Z" fill="${k.serit}"/>` : "") +
    `</g>`
  );
}

/** Ayakta / oturan / diz çökmüş yandan figür */
export function insanYan(k: Kisi, p: YanPoz): string {
  const [bx, by, ba = 0] = p.bas;
  return (
    (p.kolArka ? kolYan(k, p.omuz, p.kolArka, true) : "") +
    (p.bacakArka ? bacakYan(k, p.kalca, p.bacakArka, true) : "") +
    `<g transform="translate(${n(bx)} ${n(by)}) rotate(${n(ba)})">${basYan(k, p.goz)}</g>` +
    (p.bacakOn ? bacakYan(k, p.kalca, p.bacakOn) : "") +
    govdeYan(k, p.omuz, p.kalca) +
    (p.kolOn ? kolYan(k, p.omuz, p.kolOn) : "")
  );
}

/** Rahat ayakta duruş (ayak tabanı y = 0, boy ~100) */
export const AYAKTA: YanPoz = {
  bas: [1, -81],
  omuz: [0, -77],
  kalca: [0, -47],
  kolOn: [[-2.4, -62], [2, -48]],
  kolArka: [[2, -62], [6, -49]],
  bacakOn: [[1, -26], [-1, -4]],
  bacakArka: [[4, -26], [5, -4]],
};

// ---------------- Önden yüz ve büst ----------------

export interface Yuz {
  ten: string;
  sac: string;
  sacTuru: SacTuru | "kep" | "ortadan";
  kepRengi?: string;
  biyik?: boolean;
  sakal?: boolean;
  /** Ağız: gülümseme, ciddi, konuşma */
  agiz?: "gulum" | "ciddi" | "acik" | "kizgin";
  goz?: "acik" | "kapali" | "asagi" | "yok";
}

/** Önden baş: (0, 0) yüzün ortası, genişlik 36, boy 46 */
export function basOn(y: Yuz): string {
  const { ten, sac } = y;
  const g = ton(ten, -0.15);
  const koyu = ton(sac, -0.25);
  const isik = `stroke="#FFFFFF" stroke-opacity="0.2" stroke-width="1.8" fill="none" stroke-linecap="round"`;
  const arka =
    y.sacTuru === "uzun" ? `<path d="M-20 -8C-23 16 -20 26 -17 32H17C20 26 23 16 20 -8C18 -30 -18 -30 -20 -8Z" fill="${koyu}"/>`
    : y.sacTuru === "topuz" ? `<path d="M12 -20Q27 -22 27 -8Q27 6 21 14Q23 0 15 -8Z" fill="${koyu}"/><path d="M-19 -6C-19 -28 19 -28 19 -6L17 4H-17Z" fill="${koyu}"/>`
    : "";
  const on =
    y.sacTuru === "uzun" || y.sacTuru === "topuz"
      ? `<path d="M-18.6 2C-22 -26 -4 -29 3 -27C18 -26 21 -14 18.6 2Q17.6 -8 11 -13.4Q-2 -11 -10 -16.6Q-17 -10 -18.6 2Z" fill="${sac}"/><path d="M-9 -21.6Q0 -25.4 9 -22.6" ${isik}/>`
      : y.sacTuru === "ortadan"
        ? `<path d="M-18.4 0C-22.4 -16 -16 -28.6 1 -28.4C19 -28.6 22 -14 18.4 -1Q17 -9 13.4 -13Q5 -13.4 -1.6 -19Q-5.6 -13 -13.6 -12Q-17 -7.6 -18.4 0Z" fill="${sac}"/><path d="M4 -24.4Q12 -23.4 15 -17.4" ${isik}/>`
        : y.sacTuru === "kep"
          ? `<path d="M-18.4 -2Q-19.4 -10 -16 -14H16Q19.4 -10 18.4 -2Q17 -7 16 -9H-16Q-17 -7 -18.4 -2Z" fill="${sac}"/>` +
            `<path d="M-19.4 -11C-21 -31 21 -31 19.4 -11Q0 -16.6 -19.4 -11Z" fill="${y.kepRengi ?? "#24406E"}"/><path d="M-19.6 -13.6Q0 -19.4 19.6 -13.6L20.6 -8.6Q0 -13.6 -20.6 -8.6Z" fill="${ton(y.kepRengi ?? "#24406E", -0.38)}"/><path d="M-11 -22.6Q-4 -26 5 -25.6" ${isik}/>`
          : y.sacTuru === "kel"
            ? `<path d="M-18.2 0Q-20 -10 -16 -14Q-16.6 -6 -16 -2ZM18.2 0Q20 -10 16 -14Q16.6 -6 16 -2Z" fill="${sac}"/>`
            : `<path d="M-18.4 -1C-21 -17 -14 -27.6 1 -27.4C15 -27.6 21.4 -17 18.4 -1Q17.4 -7.4 15.6 -11.6Q8 -10.6 0 -14Q-8 -10.8 -15.4 -11.8Q-17.4 -7 -18.4 -1Z" fill="${sac}"/><path d="M-8 -22.8Q0 -25.6 8 -23" ${isik}/>`;
  const gozler =
    y.goz === "yok" ? ""
    : y.goz === "kapali" ? `<path d="M-10.4 0Q-7.4 2 -4.6 0M4.6 0Q7.4 2 10.4 0" stroke="#2A2320" stroke-width="1.5" fill="none" stroke-linecap="round"/>`
    : y.goz === "asagi" ? `<path d="M-10.6 -0.6Q-7.4 -2.6 -4.4 -0.6Q-7.4 2.8 -10.6 -0.6ZM4.4 -0.6Q7.4 -2.6 10.6 -0.6Q7.4 2.8 4.4 -0.6Z" fill="${g}"/><path d="M-10.6 0.4Q-7.4 2.6 -4.4 0.4M4.4 0.4Q7.4 2.6 10.6 0.4" stroke="#2A2320" stroke-width="1.4" fill="none" stroke-linecap="round"/>`
    : gozSvg();
  const kas = y.agiz === "kizgin" ? "M-11.6 -8.4Q-8 -7.6 -4.2 -4.6M11.6 -8.4Q8 -7.6 4.2 -4.6" : "M-11.4 -5.8Q-7.8 -8.6 -4.2 -6.4M11.4 -5.8Q7.8 -8.6 4.2 -6.4";
  const agizRengi = ton(ten, -0.5);
  const agiz =
    y.agiz === "ciddi" ? `<path d="M-4 13H4" stroke="${agizRengi}" stroke-width="1.6" stroke-linecap="round"/>`
    : y.agiz === "kizgin" ? `<path d="M-5.6 15.4Q0 9.8 5.6 15.4Q0 13.6 -5.6 15.4Z" fill="#7A2A22" stroke="#7A2A22" stroke-width="1" stroke-linejoin="round"/>`
    : y.agiz === "acik" ? `<path d="M-5.4 11.4Q0 13.2 5.4 11.4Q4.4 18 0 18Q-4.4 18 -5.4 11.4Z" fill="#7A2A22"/><path d="M-4.4 12.2Q0 13.6 4.4 12.2L4 13.8Q0 15 -4 13.8Z" fill="#FFFFFF"/>`
    : `<path d="M-6 11.6Q0 17.4 6 11.6" stroke="${agizRengi}" stroke-width="1.7" fill="none" stroke-linecap="round"/>`;
  return (
    arka +
    `<ellipse cx="-17.6" cy="2.4" rx="3.2" ry="4.6" fill="${ton(ten, -0.06)}"/><ellipse cx="17.6" cy="2.4" rx="3.2" ry="4.6" fill="${ton(ten, -0.1)}"/>` +
    `<path d="M-17 -8C-18 7 -13.6 20.4 0 22.4C13.6 20.4 18 7 17 -8C16 -24 -16 -24 -17 -8Z" fill="${ten}"/>` +
    `<path d="M6 21Q15.6 15.6 17 -8Q14 8 6 21Z" fill="${g}" opacity="0.55"/>` +
    `<ellipse cx="-10.6" cy="7.6" rx="3.6" ry="2.4" fill="#E5735C" opacity="0.2"/><ellipse cx="10.6" cy="7.6" rx="3.6" ry="2.4" fill="#E5735C" opacity="0.2"/>` +
    (y.sakal ? `<path d="M-16.6 2Q-15.4 21.4 0 23Q15.4 21.4 16.6 2Q14 9.4 8.4 9Q0 6.6 -8.4 9Q-14 9.4 -16.6 2Z" fill="${sac}" opacity="0.9"/>` : "") +
    `<path d="M-0.6 1.6Q2.8 6 1.6 7.4Q0 8.4 -1.8 7.4" stroke="${ton(ten, -0.3)}" stroke-width="1.3" fill="none" stroke-linecap="round"/>` +
    `<path d="${kas}" stroke="${koyu}" stroke-width="2" fill="none" stroke-linecap="round"/>` +
    gozler +
    agiz +
    (y.biyik ? `<path d="M0 8.6Q-6 6.6 -10.4 12Q-5 13.4 0 11.4Q5 13.4 10.4 12Q6 6.6 0 8.6Z" fill="${sac}"/>` : "") +
    on
  );
}

/** Açık gözler (kırpma için ayrı katman olarak da kullanılır) */
export const gozSvg = (): string =>
  [-7.5, 7.5].map((x) => `<ellipse cx="${x}" cy="0.4" rx="3.3" ry="3.1" fill="#FFFFFF"/><ellipse cx="${x + 0.3}" cy="0.6" rx="2.1" ry="2.5" fill="#33261F"/><circle cx="${x + 1.1}" cy="-0.5" r="0.75" fill="#FFFFFF"/>`).join("") +
  `<path d="M-11 -0.8Q-7.4 -4 -4 -0.8M4 -0.8Q7.4 -4 11 -0.8" stroke="#2A2320" stroke-width="1.1" fill="none" stroke-linecap="round"/>`;

export type EgitmenKimlik = "kemal" | "elif" | "ali" | "deniz";

export const EGITMEN_YUZU: Record<EgitmenKimlik, Yuz> = {
  kemal: { ten: "#E9B48A", sac: "#5B5F66", sacTuru: "kep", kepRengi: "#25477F", biyik: true },
  elif: { ten: "#F2C39D", sac: "#4B2C1D", sacTuru: "topuz" },
  ali: { ten: "#DDA077", sac: "#2E241E", sacTuru: "kep", kepRengi: "#E08A1E", sakal: true },
  deniz: { ten: "#EDB98F", sac: "#33261F", sacTuru: "ortadan" },
};

/** Büst: baş (0, -26) civarında, omuz çizgisi y = 10, alt kenar y = 44; genişlik 88 */
export function egitmenBustu(id: EgitmenKimlik, goz: Yuz["goz"] = "acik"): string {
  const yuz = EGITMEN_YUZU[id];
  const boyun = `<path d="M-8.6 -8V6Q0 14 8.6 6V-8Z" fill="${ton(yuz.ten, -0.16)}"/>`;
  const omuz = (renk: string) =>
    `<path d="M-42 46Q-42 14 -22 8.6L-8.6 4Q0 12 8.6 4L22 8.6Q42 14 42 46Z" fill="${renk}"/><path d="M24 9.4Q42 14 42 46H31Q32 24 24 9.4Z" fill="#000000" opacity="0.1"/>`;
  const giysi =
    id === "kemal"
      ? omuz("#F1F4F7") + `<path d="M-42 46Q-42 14 -22 8.6L-14 6L-5 46ZM42 46Q42 14 22 8.6L14 6L5 46Z" fill="#25477F"/><path d="M-3.6 10.4H3.6L4.6 14L3 17L4.8 40L0 46L-4.8 40L-3 17L-4.6 14Z" fill="#C93A34"/><path d="M-8.8 3.4L0 11.4L-7.4 18L-13 6.6ZM8.8 3.4L0 11.4L7.4 18L13 6.6Z" fill="#FFFFFF"/><rect x="17" y="25" width="13" height="7" rx="1.6" fill="#E9EDF1"/><path d="M19 27.4H28M19 29.8H25" stroke="#25477F" stroke-width="1.1"/>`
      : id === "elif"
        ? omuz("#F4F6F8") + `<path d="M-8.6 4L0 22L8.6 4L13.4 5.6L1.8 30H-1.8L-13.4 5.6Z" fill="#D8403A"/><path d="M-17 7.4Q-19 28 -4 31Q8 32 15.4 22" fill="none" stroke="#3B4552" stroke-width="2.6" stroke-linecap="round"/><path d="M17 7.4Q18.6 15 16.4 21" fill="none" stroke="#3B4552" stroke-width="2.6" stroke-linecap="round"/><circle cx="15" cy="24.4" r="4.4" fill="#AEB8C2" stroke="#3B4552" stroke-width="1.6"/><path d="M-31 31.6q1.8 -3.6 4.4 -1.2q2.6 -2.4 4.4 1.2q0.4 3 -4.4 6.2q-4.8 -3.2 -4.4 -6.2z" fill="#D8403A"/>`
        : id === "ali"
          ? omuz("#3E4B5C") + `<path d="M-20 46V25H20V46Z" fill="#E08A1E"/><path d="M-24 9.2L-15.4 6.2L-12 27H-20ZM24 9.2L15.4 6.2L12 27H20Z" fill="#C87512"/><circle cx="-15.6" cy="27.6" r="2.5" fill="#F6D9A6"/><circle cx="15.6" cy="27.6" r="2.5" fill="#F6D9A6"/><rect x="-9" y="33" width="18" height="10" rx="2" fill="#C87512"/><path d="M3.4 27V35.6" stroke="#DDE3E8" stroke-width="2.4" stroke-linecap="round"/>`
          : omuz("#F1F4F7") + `<path d="M-42 46Q-42 14 -22 8.6L-11 5L-8 46ZM42 46Q42 14 22 8.6L11 5L8 46Z" fill="#1F9D74"/><path d="M-11 5L-4 30L-8 46L-15.6 20L-20 17.6ZM11 5L4 30L8 46L15.6 20L20 17.6Z" fill="#168160"/><path d="M-30 30H-18" stroke="#BFEBDA" stroke-width="1.6" stroke-linecap="round" opacity="0.7"/>`;
  return giysi + boyun + `<path d="M-8.6 -4Q0 7.4 8.6 -4V-1Q0 11 -8.6 -1Z" fill="#000000" opacity="0.12"/>` + `<g transform="translate(0 -26)">${basOn({ ...yuz, goz })}</g>`;
}

/** Önden tüm vücut (ayak tabanı y = 0, boy ~100); kollar iki yanda */
export function insanOn(k: Kisi, yuz: Pick<Yuz, "goz" | "agiz"> = {}, kollar = true): string {
  const g = ton(k.ust, -0.16);
  const ayak = k.ayakkabi ?? "#23272D";
  const kol = (y: 1 | -1) => eller(21 * y, -44, k.ten, 3.1) + uzuv([[12.6 * y, -73], [17.6 * y, -59], [20.6 * y, -47]], [8.4, 7, 5.6], y > 0 ? ton(k.ust, -0.07) : k.ust, 0.14);
  return (
    `<path d="M-10 -5Q-12.4 -1 -11 0.4H-2.4V-5ZM10 -5Q12.4 -1 11 0.4H2.4V-5Z" fill="${ayak}"/>` +
    `<path d="M-11 -48L-10 -4H-1.8L-0.6 -36H0.6L1.8 -4H10L11 -48Z" fill="${k.pantolon}"/><path d="M4 -44L6.4 -4H10L11 -48Z" fill="#000000" opacity="0.1"/>` +
    (kollar ? kol(-1) + kol(1) : "") +
    `<path d="M-4 -82V-76Q0 -71 4 -76V-82Z" fill="${ton(k.ten, -0.16)}"/>` +
    `<path d="M-15.4 -71Q-14 -76.4 -5 -78Q0 -73 5 -78Q14 -76.4 15.4 -71L12.4 -45Q0 -42.6 -12.4 -45Z" fill="${k.ust}"/><path d="M15.4 -71L12.4 -45Q9 -44 6 -43.8Q10 -58 9.4 -76.4Q14 -75 15.4 -71Z" fill="${g}" opacity="0.7"/>` +
    (k.serit ? `<path d="M-13.9 -60H13.9L13.3 -55H-13.3Z" fill="${k.serit}"/>` : "") +
    `<g transform="translate(0 -89) scale(0.47)">${basOn({ ten: k.ten, sac: k.sac, sacTuru: k.sacTuru, biyik: k.biyik, ...yuz })}</g>`
  );
}

// ---------------- Eklemli (hareketli) yandan figür ----------------

/** Eklem hedefleri; dirsek ve diz iki kemik çözümüyle bulunur. Ayak tabanı y = 0, boy ~100, sağa bakar */
export interface KuklaPoz {
  kalca: Nokta;
  omuz: Nokta;
  /** Başın gövdeden bağımsız açısı */
  bas: number;
  elOn: Nokta;
  elArka: Nokta;
  bilekOn: Nokta;
  bilekArka: Nokta;
  ayakOn?: number;
  ayakArka?: number;
}
const KOL = [15.5, 14.5] as const;
const BACAK = [21.5, 22] as const;

/** Kök ile hedef arasındaki orta eklem; `yon` bükülme tarafı */
export function eklem(kok: Nokta, hedef: Nokta, [l1, l2]: readonly [number, number], yon: 1 | -1): { orta: Nokta; uc: Nokta } {
  const [dx, dy] = [hedef[0] - kok[0], hedef[1] - kok[1]];
  const ham = Math.hypot(dx, dy) || 0.001;
  const m = sinirla(ham, Math.abs(l1 - l2) + 0.5, l1 + l2 - 0.05);
  const taban = Math.atan2(dy, dx);
  const ic = Math.acos(sinirla((l1 * l1 + m * m - l2 * l2) / (2 * l1 * m), -1, 1));
  const a = taban + ic * yon;
  return { orta: [kok[0] + Math.cos(a) * l1, kok[1] + Math.sin(a) * l1], uc: [kok[0] + Math.cos(taban) * m, kok[1] + Math.sin(taban) * m] };
}

export interface KuklaKatmanlari {
  /** Gövdenin arkasında kalanlar */
  arka: Katman[];
  govde: Katman[];
  /** Öndeki kol: başka bir figürün önünden geçebilir */
  on: Katman[];
}

export function kukla(k: Kisi, poz: (t: number) => KuklaPoz, ayar: { goz?: "acik" | "kapali"; gogus?: (t: number) => number; dirsek?: 1 | -1; o?: Katman["o"] } = {}): KuklaKatmanlari {
  const dirsek = ayar.dirsek ?? 1;
  const coz = (t: number) => {
    const p = poz(t);
    return {
      p,
      kOn: eklem(p.omuz, p.elOn, KOL, dirsek),
      kArka: eklem(p.omuz, p.elArka, KOL, dirsek),
      bOn: eklem(p.kalca, p.bilekOn, BACAK, -1),
      bArka: eklem(p.kalca, p.bilekArka, BACAK, -1),
      govde: (Math.atan2(p.kalca[1] - p.omuz[1], p.kalca[0] - p.omuz[0]) * 180) / Math.PI - 90,
    };
  };
  // Film katman katman örneklenir; aynı anın pozu bütün uzuvlar için bir kez çözülür
  const cozulen = new Map<number, ReturnType<typeof coz>>();
  const al = (t: number) => {
    let c = cozulen.get(t);
    if (!c) cozulen.set(t, (c = coz(t)));
    return c;
  };
  type C = ReturnType<typeof coz>;
  const kemik = (svg: string, boy: number, r: number, a: (c: C) => Nokta, b: (c: C) => Nokta): Katman => ({
    svg,
    kutu: [-r, -r, boy + r * 2, r * 2],
    x: (t) => a(al(t))[0],
    y: (t) => a(al(t))[1],
    a: (t) => {
      const [p, q] = [a(al(t)), b(al(t))];
      return (Math.atan2(q[1] - p[1], q[0] - p[0]) * 180) / Math.PI;
    },
  });
  const kol = (on: boolean): Katman[] => {
    const ust = on ? ton(k.ust, 0.04) : ton(k.ust, -0.18);
    const ten = on ? k.ten : ton(k.ten, -0.12);
    const sec = (c: C) => (on ? c.kOn : c.kArka);
    const kenar = on ? uzuv([[0, 0], [KOL[0], 0]], [9.8, 8], ton(k.ust, -0.24), 0) : "";
    const kenar2 = on ? uzuv([[0, 0], [KOL[1] * 0.84, 0]], [8, 6.6], ton(k.ust, -0.24), 0) : "";
    return [
      kemik(eller(KOL[1], 0, ten, 3) + (k.kisaKol ? uzuv([[0, 0], [KOL[1], 0]], [5.6, 4.4], ten, on ? 0.12 : 0) : kenar2 + uzuv([[0, 0], [KOL[1] * 0.84, 0]], [6.8, 5.4], ust, on ? 0.16 : 0)), KOL[1], 6, (c) => sec(c).orta, (c) => sec(c).uc),
      kemik(k.kisaKol ? uzuv([[0, 0], [KOL[0], 0]], [6.4, 5.6], ten, 0) + uzuv([[0, 0], [KOL[0] * 0.7, 0]], [9.4, 8.6], ton(k.ust, -0.16), 0) + uzuv([[0, 0], [KOL[0] * 0.7, 0]], [8.4, 7.6], ust, on ? 0.2 : 0) : kenar + uzuv([[0, 0], [KOL[0], 0]], [8.6, 6.8], ust, on ? 0.16 : 0), KOL[0], 6, (c) => c.p.omuz, (c) => sec(c).orta),
    ];
  };
  const bacak = (on: boolean): Katman[] => {
    const p = on ? k.pantolon : ton(k.pantolon, -0.2);
    const ayak = on ? (k.ayakkabi ?? "#23272D") : ton(k.ayakkabi ?? "#23272D", -0.2);
    const sec = (c: C) => (on ? c.bOn : c.bArka);
    return [
      {
        svg: `<path d="M-3.6 -2.4H2.6Q4 0.4 8.4 1.2Q9.8 1.8 9.6 4H-3.8Q-4.6 0.6 -3.6 -2.4Z" fill="${ayak}"/><path d="M-3.9 3.2H9.6V4.1H-3.8Z" fill="#E8E6E0"/>`,
        kutu: [-5, -3, 16, 8],
        x: (t) => sec(al(t)).uc[0],
        y: (t) => sec(al(t)).uc[1],
        a: (t) => (on ? al(t).p.ayakOn : al(t).p.ayakArka) ?? 0,
      },
      kemik(uzuv([[0, 0], [BACAK[1], 0]], [9.4, 6.6], p, on ? 0.12 : 0), BACAK[1], 6, (c) => sec(c).orta, (c) => sec(c).uc),
      kemik(uzuv([[0, 0], [BACAK[0], 0]], [13, 9.4], p, on ? 0.12 : 0), BACAK[0], 7.5, (c) => c.p.kalca, (c) => sec(c).orta),
    ];
  };
  const G = 7.6;
  const govde: Katman = {
    svg: `<g transform="translate(${G} 0)">${govdeYan(k, [0, 0], [0, 30])}</g>`,
    kutu: [-2, -8, 22, 43],
    x: (t) => al(t).p.omuz[0] - G * Math.cos((al(t).govde * Math.PI) / 180),
    y: (t) => al(t).p.omuz[1] - G * Math.sin((al(t).govde * Math.PI) / 180),
    a: (t) => al(t).govde,
    sx: ayar.gogus,
  };
  const bas: Katman = {
    svg: basYan(k, ayar.goz),
    kutu: [-15, -26, 27, 33],
    x: (t) => al(t).p.omuz[0] + 4 * Math.sin((al(t).govde * Math.PI) / 180),
    y: (t) => al(t).p.omuz[1] - 4 * Math.cos((al(t).govde * Math.PI) / 180),
    a: (t) => al(t).p.bas,
  };
  return { arka: [...kol(false), ...bacak(false)], govde: [bas, ...bacak(true), govde], on: kol(true) };
}

/** İki poz arasında geçiş */
export function pozKaristir(a: KuklaPoz, b: KuklaPoz, u: number): KuklaPoz {
  const f = (x: number, y: number) => x + (y - x) * u;
  const p = (x: Nokta, y: Nokta): Nokta => [f(x[0], y[0]), f(x[1], y[1])];
  return {
    kalca: p(a.kalca, b.kalca), omuz: p(a.omuz, b.omuz), bas: f(a.bas, b.bas), elOn: p(a.elOn, b.elOn), elArka: p(a.elArka, b.elArka),
    bilekOn: p(a.bilekOn, b.bilekOn), bilekArka: p(a.bilekArka, b.bilekArka), ayakOn: f(a.ayakOn ?? 0, b.ayakOn ?? 0), ayakArka: f(a.ayakArka ?? 0, b.ayakArka ?? 0),
  };
}

/** Eklemli pozun duran çizimi */
export function kuklaCiz(k: Kisi, p: KuklaPoz, goz: "acik" | "kapali" = "acik", dirsek: 1 | -1 = 1): string {
  const govde = Math.atan2(p.kalca[1] - p.omuz[1], p.kalca[0] - p.omuz[0]) - Math.PI / 2;
  const kol = (h: Nokta): readonly [Nokta, Nokta] => {
    const e = eklem(p.omuz, h, KOL, dirsek);
    return [e.orta, e.uc];
  };
  const bacak = (h: Nokta, a = 0): readonly [Nokta, Nokta, number] => {
    const e = eklem(p.kalca, h, BACAK, -1);
    return [e.orta, e.uc, a];
  };
  return insanYan(k, {
    bas: [p.omuz[0] + 4 * Math.sin(govde), p.omuz[1] - 4 * Math.cos(govde), p.bas], omuz: p.omuz, kalca: p.kalca, goz,
    kolOn: kol(p.elOn), kolArka: kol(p.elArka), bacakOn: bacak(p.bilekOn, p.ayakOn), bacakArka: bacak(p.bilekArka, p.ayakArka),
  });
}

/** Bir adım döngüsünde (iki adım) gidilen yol, figürün kendi biriminde */
export const ADIM_YOLU = 50;
/** Yürüyüş: `u` tamamlanan döngü sayısı; basan ayak yerde kaymaz */
export function yuruyus(u: number, eller?: Partial<Pick<KuklaPoz, "elOn" | "elArka">>, bas = 0): KuklaPoz {
  const ayak = (f: number): { p: Nokta; a: number } => {
    const v = ((f % 1) + 1) % 1;
    if (v < 0.6) return { p: [15 - v * ADIM_YOLU, -4], a: v < 0.08 ? -14 * (1 - v / 0.08) : v > 0.46 ? ((v - 0.46) / 0.14) * 34 : 0 };
    const w = (v - 0.6) / 0.4;
    const y = w * w * (3 - 2 * w);
    return { p: [-15 + 30 * y, -4 - 9 * Math.sin(Math.PI * w)], a: 34 - 48 * y };
  };
  const [o, r] = [ayak(u), ayak(u + 0.5)];
  const s = Math.sin((u + 0.28) * Math.PI * 2);
  const zip = Math.abs(Math.cos((u + 0.05) * Math.PI * 2)) * 1.5;
  const kalca: Nokta = [0, -45.4 - zip];
  const omuz: Nokta = [1.6, -75.2 - zip];
  return {
    kalca, omuz, bas,
    elOn: eller?.elOn ?? [2 - 11 * s, -50 - Math.abs(s) * 2.4 - zip], elArka: eller?.elArka ?? [4 + 11 * s, -50 - Math.abs(s) * 2.4 - zip],
    bilekOn: o.p, bilekArka: r.p, ayakOn: o.a, ayakArka: r.a,
  };
}
