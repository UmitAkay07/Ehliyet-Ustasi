/**
 * Yandan görünüş çizimleri (saf SVG metni): taşıtlar, gökyüzü, tepeler, şehir, ağaç, levha direği.
 * Taşıtlar sağa bakar; (0, 0) tekerleklerin yere değdiği çizginin ortasıdır, yukarı eksi y'dir. 1 metre = 26 birim.
 */
import { gecisli, n, rastgele, ton, yuvarlakGecis } from "./film.ts";
import type { Katman, Parca } from "./film.ts";

export type YanTur = "otomobil" | "suv" | "ambulans" | "polis" | "itfaiye" | "kamyon" | "otobus" | "motosiklet";

interface YanOlcu {
  boy: number;
  yuk: number;
  teker: number[];
  r: number;
}
export const YAN_OLCU: Record<YanTur, YanOlcu> = {
  otomobil: { boy: 116, yuk: 38, teker: [-35, 36], r: 9.4 },
  suv: { boy: 118, yuk: 45, teker: [-35, 36], r: 10.4 },
  polis: { boy: 116, yuk: 44, teker: [-35, 36], r: 9.4 },
  ambulans: { boy: 140, yuk: 62, teker: [-42, 46], r: 10 },
  itfaiye: { boy: 196, yuk: 76, teker: [-58, -34, 66], r: 12.5 },
  kamyon: { boy: 190, yuk: 82, teker: [-62, -36, 64], r: 12.5 },
  otobus: { boy: 214, yuk: 74, teker: [-62, 66], r: 12.5 },
  motosiklet: { boy: 54, yuk: 44, teker: [-17, 18], r: 9 },
};

/** Tekerlek; (0, 0) göbek. Dönebilmesi için ayrı parçadır */
export function yanTeker(r: number, tel = false): Parca {
  const kol = tel
    ? [0, 36, 72, 108, 144].map((a) => `<path d="M0 ${n(-r * 0.72)}V${n(r * 0.72)}" stroke="#AEB6BE" stroke-width="0.7" transform="rotate(${a})"/>`).join("")
    : [0, 72, 144, 216, 288].map((a) => `<path d="M${n(-r * 0.1)} ${n(-r * 0.12)}L${n(-r * 0.15)} ${n(-r * 0.56)}H${n(r * 0.15)}L${n(r * 0.1)} ${n(-r * 0.12)}Z" fill="#DDE2E7" transform="rotate(${a})"/>`).join("");
  return {
    svg:
      `<circle r="${r}" fill="#17191D"/><circle r="${n(r * 0.9)}" fill="none" stroke="#2D3137" stroke-width="${n(r * 0.1)}"/><circle r="${n(r * (tel ? 0.76 : 0.66))}" fill="${tel ? "#30363D" : "#7C858E"}"/><circle r="${n(r * 0.58)}" fill="#3C434B"/>` +
      kol + `<circle r="${n(r * 0.16)}" fill="#8D969F"/>`,
    kutu: [-r - 0.5, -r - 0.5, r * 2 + 1, r * 2 + 1],
  };
}

const camD = (id: string) => gecisli(id, "c", [[0, "#6F98AE"], [0.55, "#33505F"], [1, "#22363F"]]);
const govdeD = (id: string, c: string) => gecisli(id, "d", [[0, ton(c, 0.24)], [0.42, c], [0.78, ton(c, -0.14)], [1, ton(c, -0.36)]]);
const davlumbaz = (x: number, r: number) => `<path d="M${n(x - r - 2.6)} ${n(-r + 1)}A${n(r + 2.6)} ${n(r + 2.6)} 0 0 1 ${n(x + r + 2.6)} ${n(-r + 1)}V${n(-r * 0.36)}H${n(x - r - 2.6)}Z" fill="#101317"/>`;
const golgeYan = (boy: number) => `<ellipse cx="0" cy="0.6" rx="${n(boy * 0.5)}" ry="2.8" fill="#000000" opacity="0.32"/>`;
const farYan = (x: number, y: number) => `<path d="M${x} ${y}q4.4 0.6 5 4.4l-6.4 0.4q-1 -2.8 1.4 -4.8z" fill="#FFF7DC" stroke="#C9CED3" stroke-width="0.4"/>`;

/** Gövde (tekerleksiz) */
function govde(tur: YanTur, c: string): string {
  const { boy, teker, r } = YAN_OLCU[tur];
  const D = teker.map((x) => davlumbaz(x, r)).join("");
  if (tur === "otomobil" || tur === "polis" || tur === "suv") {
    const h = tur === "suv" ? 7 : 0;
    const renk = tur === "polis" ? "#F2F4F6" : c;
    const T = -37.6 - h;
    const B = -23 - h * 0.6;
    const ust =
      tur === "suv"
        ? `M-54 ${B}Q-52 ${T + 1} -38 ${T}H10Q19 ${T} 26 ${B + 0.6}Z`
        : `M-46 ${B}Q-34 ${T + 0.6} -20 ${T}H2Q14 ${T} 27 ${B + 0.6}Z`;
    const cam =
      tur === "suv"
        ? [`M-49 ${B + 0.4}Q-47 ${T + 3.6} -37 ${T + 3}H-30V${B + 0.4}Z`, `M-27 ${T + 3}H-5V${B + 0.4}H-27Z`, `M-2 ${T + 3}H9Q15 ${T + 3.4} 20.6 ${B + 0.4}H-2Z`]
        : [`M-38 ${B + 0.4}Q-30 ${T + 3.6} -20 ${T + 3}H-10V${B + 0.4}Z`, `M-7 ${T + 3}H1.4Q11 ${T + 3.4} 20 ${B + 0.4}H-7Z`];
    return (
      golgeYan(boy) + `<defs>${govdeD("g", renk)}${camD("c")}</defs>` +
      `<path d="${ust}" fill="${ton(renk, tur === "polis" ? -0.05 : 0.1)}"/>` +
      `<path d="M-57 ${B + 3}Q-57 ${B} -50 ${B - 0.4}L26 ${B}Q46 ${B + 2} 54 ${B + 6.6}Q58 ${B + 9} 57.6 -9.6Q57.4 -5 53 -5H-53Q-57.8 -5 -57.8 -10Z" fill="url(#g)"/>` +
      (tur === "polis" ? `<path d="M-57.8 -17H57.4L57.6 -11H-57.8Z" fill="#1E4FA3"/><path d="M-57.8 -10.4H57.6V-8.8H-57.8Z" fill="#C6302B"/>` : "") +
      cam.map((d) => `<path d="${d}" fill="url(#c)"/>`).join("") +
      `<path d="M-4 ${T + 4}L-6.6 ${B - 0.6}M4 ${T + 4}L-0.4 ${B - 0.6}" stroke="#FFFFFF" stroke-opacity="0.28" stroke-width="1.6"/>` +
      `<path d="M-8.6 ${B}V-7.4M-31 ${B}Q-28 -12 -24.6 -7.4M22 ${B}L20.4 -7.4" stroke="#0B0E11" stroke-opacity="0.35" stroke-width="0.7" fill="none"/><path d="M-20 ${B + 4.4}h5M2.6 ${B + 4.4}h5" stroke="#0B0E11" stroke-opacity="0.45" stroke-width="1.3" stroke-linecap="round"/>` +
      `<path d="M-55 ${B + 2.4}Q0 ${B + 0.4} 48 ${B + 4.6}" stroke="#FFFFFF" stroke-opacity="0.35" stroke-width="0.8" fill="none"/>` +
      `<ellipse cx="22.4" cy="${B - 1}" rx="2.6" ry="2" fill="${ton(renk, -0.2)}"/>` +
      farYan(50.6, B + 5.2) + `<path d="M-57.6 ${B + 3.4}H-52.6V${B + 8}H-57.8Z" fill="#B3261E"/>` +
      `<path d="M-57 -8.6H57.4Q57.2 -5 53 -5H-53Q-57 -5 -57 -8.6Z" fill="#23282E"/>` +
      D +
      (tur === "polis" ? `<rect x="-17" y="${T - 4}" width="16" height="4" rx="1.4" fill="#20262D"/><rect x="-16" y="${T - 3.4}" width="6.6" height="2.6" rx="1" fill="#2E6FD0"/><rect x="-8.4" y="${T - 3.4}" width="6.6" height="2.6" rx="1" fill="#C6302B"/>` : "")
    );
  }
  if (tur === "ambulans") {
    const yildiz = [0, 60, 120].map((a) => `<rect x="-2" y="-8" width="4" height="16" rx="0.8" fill="#1F63B8" transform="rotate(${a})"/>`).join("");
    return (
      golgeYan(boy) + `<defs>${govdeD("g", "#F4F6F8")}${camD("c")}</defs>` +
      `<path d="M-69 -12V-56Q-69 -60 -65 -60H18Q28 -60 35 -50L46 -32Q64 -29 68 -22Q70 -18 69.4 -10Q69 -5 64 -5H-65Q-69 -5 -69 -12Z" fill="url(#g)"/>` +
      `<path d="M-69 -25H67.4L69.4 -18.4H-69Z" fill="#D6322C"/>` +
      `<path d="M22 -54Q28 -53 31.6 -47.6L40.6 -32.6H18V-54Z" fill="url(#c)"/><path d="M24 -52L18.6 -38" stroke="#FFFFFF" stroke-opacity="0.3" stroke-width="2"/>` +
      `<rect x="-60" y="-53" width="24" height="15" rx="2" fill="url(#c)"/><g transform="translate(-14 -42)">${yildiz}</g>` +
      `<path d="M13.6 -56V-7.4M41 -31.6L37 -7.4M-32 -56V-7.4" stroke="#0B0E11" stroke-opacity="0.25" stroke-width="0.7"/><path d="M17 -29h5" stroke="#0B0E11" stroke-opacity="0.45" stroke-width="1.3" stroke-linecap="round"/>` +
      `<ellipse cx="42.6" cy="-34" rx="2.8" ry="3" fill="#D3D8DD"/>` + farYan(62.6, -25) + `<path d="M-69 -34H-66V-26H-69Z" fill="#B3261E"/>` +
      `<path d="M-68.6 -8.8H69.2Q68.6 -5 64 -5H-65Q-68.6 -5 -68.6 -8.8Z" fill="#23282E"/>` + D +
      `<rect x="2" y="-64.4" width="17" height="4.6" rx="1.6" fill="#1D5FBE"/>`
    );
  }
  if (tur === "itfaiye") {
    let basamak = "";
    for (let x = -86; x < 34; x += 8) basamak += `M${x} -73.6V-68`;
    return (
      golgeYan(boy) + `<defs>${govdeD("g", "#D22B25")}${camD("c")}</defs>` +
      `<rect x="-97" y="-64" width="136" height="52" rx="3" fill="url(#g)"/><path d="M42 -12V-58Q42 -64 48 -64H76Q86 -64 90 -52L96 -30Q98 -20 97.4 -12Z" fill="url(#g)"/><rect x="38" y="-50" width="5" height="38" fill="#7E1814"/>` +
      `<path d="M68 -58H76Q82 -57.6 85 -49L90 -34H68Z" fill="url(#c)"/><rect x="47" y="-58" width="17" height="22" rx="2" fill="url(#c)"/>` +
      `<path d="M-97 -30H97L97.6 -25H-97Z" fill="#F5F1E4"/>` +
      [-91, -63, -35, -7].map((x) => `<rect x="${x}" y="-58" width="24" height="23" rx="1.6" fill="#B9C0C7"/><path d="M${x} -52.4H${x + 24}M${x} -46.8H${x + 24}M${x} -41.2H${x + 24}" stroke="#8A929A" stroke-width="0.8"/>`).join("") +
      `<path d="M-92 -73.6H40M-92 -68H40${basamak}" stroke="#D9DEE3" stroke-width="2" fill="none"/>` +
      `<path d="M66 -30.6h6" stroke="#0B0E11" stroke-opacity="0.45" stroke-width="1.4" stroke-linecap="round"/>` + farYan(90.4, -23) +
      `<path d="M-97 -14H97.6V-8H-97Z" fill="#23282E"/>` + D + `<rect x="52" y="-69" width="20" height="5" rx="1.6" fill="#1D5FBE"/>`
    );
  }
  if (tur === "kamyon") {
    return (
      golgeYan(boy) + `<defs>${govdeD("g", c)}${gecisli("k", "d", [[0, "#FAFBFC"], [0.7, "#E1E5E9"], [1, "#BCC3CA"]])}${camD("c")}</defs>` +
      `<rect x="-94" y="-80" width="126" height="60" rx="2" fill="url(#k)"/>` + [-76, -58, -40, -22, -4, 14].map((x) => `<path d="M${x} -78V-22" stroke="#A9B1B9" stroke-width="0.9"/>`).join("") + `<path d="M-94 -30H32V-26H-94Z" fill="${c}"/>` +
      `<rect x="-94" y="-20" width="140" height="8" fill="#2A2F35"/>` +
      `<path d="M38 -12V-60Q38 -68 46 -68H70Q80 -68 84 -56L91 -34Q93 -30 93 -12Z" fill="url(#g)"/><path d="M52 -61H70Q76 -60.6 79 -52L84.6 -36H52Z" fill="url(#c)"/><path d="M60 -59L54 -42" stroke="#FFFFFF" stroke-opacity="0.3" stroke-width="2.4"/>` +
      `<path d="M49 -62V-14" stroke="#0B0E11" stroke-opacity="0.3" stroke-width="0.8"/><path d="M52 -30h6" stroke="#0B0E11" stroke-opacity="0.45" stroke-width="1.4" stroke-linecap="round"/>` + farYan(86.4, -24) +
      `<path d="M38 -13H93V-7H38Z" fill="#23282E"/>` + D
    );
  }
  if (tur === "otobus") {
    return (
      golgeYan(boy) + `<defs>${govdeD("g", c)}${camD("c")}</defs>` +
      `<path d="M-106 -10V-66Q-106 -73 -99 -73H92Q103 -73 105 -60L107 -30V-10Q107 -6 103 -6H-102Q-106 -6 -106 -10Z" fill="url(#g)"/>` +
      `<path d="M-100 -65H70V-38H-100Z" fill="url(#c)"/><path d="M75 -65H91Q98 -65 100 -56L101.6 -34H75Z" fill="url(#c)"/>` +
      [-72, -44, -16, 12, 40].map((x) => `<rect x="${x}" y="-65" width="3" height="27" fill="${ton(c, -0.1)}"/>`).join("") + `<path d="M-90 -63L-98 -44M-34 -63L-42 -44M22 -63L14 -44" stroke="#FFFFFF" stroke-opacity="0.22" stroke-width="3"/>` +
      `<path d="M-106 -30H107V-25H-106Z" fill="#FFFFFF" opacity="0.85"/><rect x="75" y="-34" width="16" height="26" rx="1.4" fill="url(#c)" stroke="#0B0E11" stroke-opacity="0.4" stroke-width="0.8"/>` + farYan(100.6, -21) + `<path d="M-106 -40H-103V-31H-106Z" fill="#B3261E"/>` +
      `<path d="M-105.6 -11H107V-10Q107 -6 103 -6H-102Q-105.6 -6 -105.6 -11Z" fill="#23282E"/>` + D
    );
  }
  // Motosiklet ve sürücüsü
  return (
    golgeYan(boy) + `<defs>${govdeD("g", c)}</defs>` +
    `<path d="M-17 -9L-6 -16H6L13 -26M18 -9L12 -28" stroke="#5B646E" stroke-width="3" fill="none" stroke-linecap="round" stroke-linejoin="round"/><path d="M-8 -14Q0 -8 7 -14L5 -19H-7Z" fill="#2B3138"/><path d="M-25 -13L-6 -10" stroke="#AEB6BE" stroke-width="2.6" stroke-linecap="round"/>` +
    `<path d="M-24 -23Q-14 -25 -8 -21Q0 -27 9 -26L13 -20Q4 -15 -6 -17Q-16 -17 -24 -23Z" fill="url(#g)"/><path d="M12 -30L16 -31" stroke="#17191D" stroke-width="2.4" stroke-linecap="round"/><path d="M14 -24q5 0 5.4 3.6l-5 1z" fill="#FFF7DC"/>` +
    // Sürücü
    `<path d="M-9 -23L3 -19L0 -8" stroke="#2F3946" stroke-width="6" fill="none" stroke-linecap="round" stroke-linejoin="round"/><path d="M-3 -8H5V-5.6H-3Z" fill="#17191D"/>` +
    `<path d="M-13 -22Q-14 -36 -3 -40Q4 -40 4 -34L-3 -21Z" fill="#3E4B5C"/><path d="M-1 -36L6 -29L13 -30" stroke="#55657C" stroke-width="4.4" fill="none" stroke-linecap="round" stroke-linejoin="round"/>` +
    `<path d="M-6 -46Q-6 -54 2.4 -54Q10 -53.6 10 -46.6Q10 -40.6 4 -40H-1Q-6 -41 -6 -46Z" fill="${ton(c, 0.08)}"/><path d="M3 -50.4Q9.6 -50 10 -45.4L3.6 -45Q1.6 -47.6 3 -50.4Z" fill="#1B2A33"/><path d="M-3 -50Q0 -52.6 3 -52.4" stroke="#FFFFFF" stroke-opacity="0.4" stroke-width="1.2" fill="none" stroke-linecap="round"/>`
  );
}

/** Tek parça (duran) taşıt */
export function yanTasit(tur: YanTur, c = "#E1483E"): Parca {
  const { boy, yuk, teker, r } = YAN_OLCU[tur];
  const t = yanTeker(r, tur === "motosiklet");
  const once = tur === "motosiklet" ? teker.map((x) => `<g transform="translate(${x} ${-r})">${t.svg}</g>`).join("") : "";
  const sonra = tur === "motosiklet" ? "" : teker.map((x) => `<g transform="translate(${x} ${-r})">${t.svg}</g>`).join("");
  return { svg: once + govde(tur, c) + sonra, kutu: [-boy / 2 - 3, -yuk - 20, boy + 6, yuk + 25] };
}

/** Tekerlekleri gidilen yola göre dönen taşıt; `yol(t)` birim cinsinden */
export function yanTasitKatmani(tur: YanTur, c: string, x: Katman["x"], y: Katman["y"], yol: (t: number) => number, olcek = 1, ek: Katman[] = []): Katman {
  const { boy, yuk, teker, r } = YAN_OLCU[tur];
  const tekerler: Katman[] = teker.map((tx) => ({ ...yanTeker(r, tur === "motosiklet"), x: tx, y: -r, a: (t) => (yol(t) / (r * olcek)) * (180 / Math.PI) }));
  const g: Katman = { svg: govde(tur, c), kutu: [-boy / 2 - 3, -yuk - 20, boy + 6, yuk + 25] };
  return { x, y, s: olcek, alt: tur === "motosiklet" ? [...tekerler, g, ...ek] : [g, ...tekerler, ...ek] };
}

/** Yandan far huzmesi */
export function yanFar(menzil: number, uzun: boolean): Parca {
  // İç içe üç koni: kenarı yumuşak, ortası parlak huzme
  const koni = (ust: number, alt: number, oran: number) => `<path d="M0 -1.6L${n(menzil * oran)} ${n(ust)}V${n(alt)}Q${n(menzil * 0.32)} ${n(alt)} 0 1.8Z" fill="url(#h)"/>`;
  const ic = uzun ? [koni(-24, 15, 1), koni(-15, 12, 0.94), koni(-7, 8, 0.86)] : [koni(4, 15, 1), koni(7, 14, 0.9), koni(9, 13, 0.76)];
  return {
    svg: `<defs>${gecisli("h", "y", [[0, "#FFF6CF", 0.42], [0.45, "#FFF1B8", 0.2], [1, "#FFF1B8", 0]])}</defs>${ic.join("")}<circle r="5" fill="#FFF6CF" opacity="0.5"/>`,
    kutu: [-6, -25, menzil + 8, 42],
  };
}

export const cakarYan = (renk: string, r = 16): Parca => ({
  svg: `<defs>${yuvarlakGecis("p", [[0, renk, 0.95], [0.3, renk, 0.45], [1, renk, 0]])}</defs><circle r="${r}" fill="url(#p)"/><circle r="2.4" fill="#FFFFFF"/>`,
  kutu: [-r, -r, r * 2, r * 2],
});

// ---------------- Çevre ----------------

export type GunHali = "gunduz" | "aksam" | "gece" | "bulutlu";
const GOK: Record<GunHali, [string, string, string]> = {
  gunduz: ["#7CC4EC", "#BFE3F3", "#EAF5F4"],
  aksam: ["#4C5C96", "#E08E7A", "#F8D3A4"],
  gece: ["#0E1730", "#1D2B4F", "#34466E"],
  bulutlu: ["#8CA2B4", "#B8C7D1", "#DCE4E8"],
};

export function gokyuzu(w: number, ufuk: number, hal: GunHali): string {
  const [a, b, c] = GOK[hal];
  let s = `<defs>${gecisli("gok", "d", [[0, a], [0.6, b], [1, c]])}</defs><rect width="${w}" height="${ufuk + 2}" fill="url(#gok)"/>`;
  if (hal === "gece") {
    const r = rastgele(31);
    for (let i = 0; i < 34; i++) s += `<circle cx="${n(r() * w)}" cy="${n(r() * ufuk * 0.7)}" r="${n(0.5 + r() * 0.8)}" fill="#FFFFFF" opacity="${n(0.35 + r() * 0.6)}"/>`;
  }
  return s;
}

export function gunes(x: number, y: number, r: number, hal: GunHali): string {
  if (hal === "gece")
    return `<defs>${yuvarlakGecis("ay", [[0.3, "#F5EFD6", 0.35], [1, "#F5EFD6", 0]])}</defs><circle cx="${x}" cy="${y}" r="${r * 2.2}" fill="url(#ay)"/><path d="M${x + r * 0.35} ${y - r * 0.94}A${r} ${r} 0 1 0 ${x + r * 0.94} ${y + r * 0.35}A${n(r * 0.8)} ${n(r * 0.8)} 0 0 1 ${x + r * 0.35} ${y - r * 0.94}Z" fill="#F5EFD6"/>`;
  const c = hal === "aksam" ? "#FFE1A0" : "#FFF3C4";
  return `<defs>${yuvarlakGecis("gs", [[0.3, c, 0.7], [1, c, 0]])}</defs><circle cx="${x}" cy="${y}" r="${r * 2.6}" fill="url(#gs)"/><circle cx="${x}" cy="${y}" r="${r}" fill="${hal === "aksam" ? "#FFD27A" : "#FFE38A"}"/>`;
}

export const bulutYan = (x: number, y: number, s: number, o = 0.9): string =>
  `<path transform="translate(${n(x)} ${n(y)}) scale(${n(s)})" d="M-22 6Q-30 6 -30 -1Q-30 -8 -21 -8Q-19 -17 -8 -17Q1 -17 4 -10Q9 -14 15 -11Q20 -9 20 -4Q29 -4 29 2Q29 6 22 6Z" fill="#FFFFFF" opacity="${o}"/>`;

export function tepeler(w: number, ufuk: number, hal: GunHali): string {
  const [a, b] = hal === "gece" ? ["#1B2A45", "#16302E"] : hal === "aksam" ? ["#8C6A86", "#5C6B58"] : hal === "bulutlu" ? ["#9DB0B8", "#7E9A84"] : ["#A5CBBE", "#7FB27A"];
  return (
    `<path d="M0 ${ufuk}V${ufuk - 22}Q${w * 0.14} ${ufuk - 46} ${w * 0.3} ${ufuk - 24}Q${w * 0.46} ${ufuk - 52} ${w * 0.62} ${ufuk - 26}Q${w * 0.82} ${ufuk - 50} ${w} ${ufuk - 20}V${ufuk}Z" fill="${a}"/>` +
    `<path d="M0 ${ufuk}V${ufuk - 9}Q${w * 0.2} ${ufuk - 24} ${w * 0.42} ${ufuk - 10}Q${w * 0.7} ${ufuk - 26} ${w} ${ufuk - 8}V${ufuk}Z" fill="${b}"/>`
  );
}

/** Şehir silueti: önde pencereli binalar, arkada soluk siluet */
export function sehir(w: number, ufuk: number, hal: GunHali, tohum = 3): string {
  const r = rastgele(tohum);
  const arka = hal === "gece" ? "#24345A" : hal === "aksam" ? "#A7788A" : hal === "bulutlu" ? "#A9B8C2" : "#B4D3E2";
  const on = hal === "gece" ? ["#1A2743", "#1F2E4E", "#22304B"] : hal === "aksam" ? ["#6B5672", "#7A5E70", "#5F5570"] : ["#D9A98A", "#C9BBA8", "#A9BBC6", "#E0C79C", "#B9C7BB"];
  let s = "";
  for (let x = -6; x < w; ) {
    const b = 16 + r() * 18;
    const h = 34 + r() * 40;
    s += `<rect x="${n(x)}" y="${n(ufuk - h)}" width="${n(b)}" height="${n(h)}" fill="${arka}"/>`;
    x += b - 1;
  }
  for (let x = -8; x < w; ) {
    const b = 24 + r() * 20;
    const h = 20 + r() * 34;
    const c = on[Math.floor(r() * on.length)];
    s += `<rect x="${n(x)}" y="${n(ufuk - h)}" width="${n(b)}" height="${n(h)}" fill="${c}"/><rect x="${n(x + b - 4)}" y="${n(ufuk - h)}" width="4" height="${n(h)}" fill="#000000" opacity="0.08"/><rect x="${n(x - 0.8)}" y="${n(ufuk - h - 1.6)}" width="${n(b + 1.6)}" height="2.4" fill="${ton(c, -0.2)}"/>`;
    for (let px = x + 4; px < x + b - 6; px += 7)
      for (let py = ufuk - h + 6; py < ufuk - 6; py += 9) {
        const yanan = hal === "gece" || hal === "aksam" ? r() < 0.45 : false;
        s += `<rect x="${n(px)}" y="${n(py)}" width="3.8" height="5" rx="0.6" fill="${yanan ? "#FFD98A" : hal === "gece" ? "#101A30" : "#5E7C8E"}" opacity="${yanan ? 0.95 : 0.7}"/>`;
      }
    x += b + (r() < 0.3 ? 8 : 0);
  }
  return s;
}

/** Yandan ağaç; (x, y) gövdenin dibi */
export function agacYan(x: number, y: number, s: number, gece = false, cam = false): string {
  const c = gece ? "#1E3E34" : cam ? "#3F7F5C" : "#5C9E55";
  const g = `<ellipse cx="0" cy="0.6" rx="11" ry="2" fill="#000000" opacity="0.2"/><path d="M-1.8 0L-1.2 -16H1.4L2 0Z" fill="${gece ? "#2F2A28" : "#7A5A42"}"/>`;
  const t = cam
    ? `<path d="M0 -48L9 -32H5L12 -20H6L14 -7H-14L-6 -20H-12L-5 -32H-9Z" fill="${c}"/><path d="M0 -48L9 -32H5L12 -20H6L14 -7H2Z" fill="#000000" opacity="0.12"/>`
    : `<circle cx="-7" cy="-21" r="8.6" fill="${ton(c, -0.1)}"/><circle cx="7.4" cy="-20" r="8.2" fill="${ton(c, -0.18)}"/><circle cx="0" cy="-30" r="10.6" fill="${c}"/><circle cx="-1" cy="-20" r="9" fill="${c}"/><circle cx="-3.6" cy="-33" r="5" fill="#FFFFFF" opacity="0.14"/>`;
  return `<g transform="translate(${n(x)} ${n(y)}) scale(${n(s)})">${g}${t}</g>`;
}

/** Yandan yol: ufuktan aşağı çim, kaldırım, asfalt ve şerit çizgisi */
export function yolYan(w: number, ufuk: number, y0: number, h: number, hal: GunHali, kaldirim = true): string {
  const gece = hal === "gece";
  const cim = gece ? "#1D3327" : hal === "aksam" ? "#6B7A52" : "#7DB26C";
  const as = gece ? "#2A2F38" : "#4B525B";
  return (
    `<defs>${gecisli("cy", "d", [[0, ton(cim, 0.12)], [1, ton(cim, -0.1)]])}${gecisli("ay2", "d", [[0, ton(as, -0.12)], [1, ton(as, 0.06)]])}</defs>` +
    `<rect y="${ufuk}" width="${w}" height="${y0 - ufuk + 2}" fill="url(#cy)"/>` +
    (kaldirim ? `<rect y="${y0 - 8}" width="${w}" height="6" fill="${gece ? "#4A5059" : "#D3D0C7"}"/><rect y="${y0 - 2.4}" width="${w}" height="3" fill="${gece ? "#363B43" : "#A29E94"}"/>` : "") +
    `<rect y="${y0}" width="${w}" height="${h}" fill="url(#ay2)"/>`
  );
}

/** Levha direği; (x, y) direğin dibi. `ic`: 20 x 20 birimlik merkezli levha çizimi */
export function levhaDiregi(x: number, y: number, ic: string, r: number, boy: number): string {
  return (
    `<g transform="translate(${n(x)} ${n(y)})"><ellipse cx="0" cy="0" rx="5" ry="1.3" fill="#000000" opacity="0.25"/><rect x="-1.5" y="${-boy}" width="3" height="${boy}" rx="0.8" fill="#A9B2BB"/><rect x="0.4" y="${-boy}" width="1.1" height="${boy}" fill="#7C858E"/>` +
    `<g transform="translate(0 ${n(-boy)}) scale(${n(r / 10)})">${ic}</g></g>`
  );
}

/** Önden otomobil; (0, 0) yere değdiği çizginin ortası, genişlik ~104 */
export function onArac(c: string, surucu = ""): Parca {
  return {
    svg:
      `<defs>${gecisli("og", "d", [[0, ton(c, 0.26)], [0.5, c], [1, ton(c, -0.34)]])}${gecisli("oc", "c", [[0, "#6F98AE"], [0.6, "#33505F"], [1, "#22363F"]])}</defs>` +
      `<ellipse cx="0" cy="0.6" rx="54" ry="4.4" fill="#000000" opacity="0.32"/>` + [-1, 1].map((y) => `<rect x="${y > 0 ? 29 : -45}" y="-18" width="16" height="18" rx="4" fill="#15171B"/>`).join("") +
      `<path d="M-37 -45Q-32 -74 -25 -77Q0 -81 25 -77Q32 -74 37 -45Z" fill="${ton(c, 0.08)}"/><path d="M-32.4 -46Q-28 -70 -22.6 -72.4Q0 -75.6 22.6 -72.4Q28 -70 32.4 -46Z" fill="url(#oc)"/>` + surucu +
      `<path d="M-19 -71L-27 -48M-11 -72L-21 -48" stroke="#FFFFFF" stroke-opacity="0.26" stroke-width="3.4"/><path d="M-41 -50Q-49 -51 -49 -45Q-48 -42 -40 -43ZM41 -50Q49 -51 49 -45Q48 -42 40 -43Z" fill="${ton(c, -0.12)}"/>` +
      `<path d="M-49 -13Q-51 -32 -44 -40Q-38 -46 0 -46.6Q38 -46 44 -40Q51 -32 49 -13Q48 -8 43 -8H-43Q-48 -8 -49 -13Z" fill="url(#og)"/><path d="M-39 -41Q0 -46 39 -41" stroke="#FFFFFF" stroke-opacity="0.4" stroke-width="1.4" fill="none"/>` +
      `<path d="M-25 -30H25L21 -19H-21Z" fill="#1B2026"/><path d="M-22.4 -26.4H22.4M-21.6 -22.8H21.6" stroke="#59636D" stroke-width="1.1"/><circle cy="-25" r="3.6" fill="#C9D0D6"/>` +
      [-1, 1].map((y) => `<path d="M${46 * y} -35Q${34 * y} -35 ${29 * y} -28Q${36 * y} -23 ${46.6 * y} -25Z" fill="#FFF7DC" stroke="#AEB6BE" stroke-width="0.8"/><circle cx="${39.5 * y}" cy="-29" r="3" fill="#FFFFFF"/>`).join("") +
      `<rect x="-13" y="-16.4" width="26" height="6.6" rx="1" fill="#F4F6F8" stroke="#8D969F" stroke-width="0.6"/><rect x="-13" y="-16.4" width="4" height="6.6" rx="1" fill="#1F5FBF"/><path d="M-6 -13.1H10" stroke="#22262B" stroke-width="2.2" stroke-dasharray="3 1.6"/><path d="M-48 -11Q0 -7 48 -11Q47 -8 43 -8H-43Q-47 -8 -48 -11Z" fill="#20252B"/>`,
    kutu: [-56, -84, 112, 92],
  };
}
