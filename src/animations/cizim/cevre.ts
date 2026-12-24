/**
 * Kuşbakışı çevre çizimleri (saf SVG metni): çim, ağaç, çatı, kaldırım, asfalt, yol çizgileri.
 * `u`: sahnenin ölçeği; araba 28 birim genişse 1, küçük soru sahnelerinde 0,18 civarı.
 */
import { n, rastgele, ton } from "./film.ts";

export const RENK = {
  cim: "#5C8F55",
  cimKoyu: "#4B7C49",
  cimAcik: "#73A565",
  cimGece: "#1D3327",
  agac: "#3E7A46",
  agacGece: "#1B3A2A",
  asfalt: "#444A52",
  asfaltKoyu: "#3A4047",
  asfaltGece: "#262B33",
  kaldirim: "#C3C0B8",
  kaldirimDerz: "#A9A59B",
  bordur: "#E3E0D8",
  kaldirimGece: "#4A5059",
  cizgi: "#F3F1EA",
  sari: "#F2C14E",
  toprak: "#B79F7C",
} as const;

/** Dalgalı kenarlı kapalı yol (ağaç tacı, çalı, su birikintisi) */
export function bulut(cx: number, cy: number, r: number, tohum: number, dalga = 0.16, adet = 9): string {
  const rnd = rastgele(tohum);
  const p: Array<[number, number]> = [];
  for (let i = 0; i < adet; i++) {
    const a = (i / adet) * Math.PI * 2 + rnd() * 0.25;
    const q = r * (1 - dalga + rnd() * dalga * 1.6);
    p.push([cx + Math.cos(a) * q, cy + Math.sin(a) * q]);
  }
  const orta = (a: [number, number], b: [number, number]) => `${n((a[0] + b[0]) / 2)} ${n((a[1] + b[1]) / 2)}`;
  let d = `M${orta(p[adet - 1], p[0])}`;
  for (let i = 0; i < adet; i++) d += `Q${n(p[i][0])} ${n(p[i][1])} ${orta(p[i], p[(i + 1) % adet])}`;
  return d + "Z";
}

export function cim(x: number, y: number, w: number, h: number, u: number, tohum: number, gece = false): string {
  const rnd = rastgele(tohum);
  const ana = gece ? RENK.cimGece : RENK.cim;
  let s = `<rect x="${n(x)}" y="${n(y)}" width="${n(w)}" height="${n(h)}" fill="${ana}"/>`;
  const leke = Math.min(26, Math.round((w * h) / (2600 * u * u)));
  for (let i = 0; i < leke; i++) {
    const r = (14 + rnd() * 26) * u;
    s += `<path d="${bulut(x + rnd() * w, y + rnd() * h, r, tohum + i * 7, 0.3, 7)}" fill="${rnd() < 0.5 ? ton(ana, 0.1) : ton(ana, -0.1)}" opacity="0.5"/>`;
  }
  let ot = "";
  const adet = Math.min(90, Math.round((w * h) / (520 * u * u)));
  for (let i = 0; i < adet; i++) {
    const ox = x + rnd() * w;
    const oy = y + rnd() * h;
    ot += `M${n(ox)} ${n(oy)}l${n(-1 * u)} ${n(-3 * u)}M${n(ox)} ${n(oy)}l${n(1.2 * u)} ${n(-2.6 * u)}`;
  }
  return s + `<path d="${ot}" stroke="${ton(ana, gece ? 0.1 : 0.22)}" stroke-width="${n(0.8 * u)}" stroke-linecap="round" fill="none" opacity="0.7"/>`;
}

export function agac(cx: number, cy: number, r: number, tohum = 1, gece = false): string {
  const c = gece ? RENK.agacGece : tohum % 3 === 0 ? "#4C8A45" : tohum % 3 === 1 ? RENK.agac : "#2F6B4A";
  const rnd = rastgele(tohum * 31);
  let yaprak = "";
  for (let i = 0; i < 9; i++) {
    const a = rnd() * Math.PI * 2;
    const q = rnd() * r * 0.75;
    yaprak += `<circle cx="${n(cx - r * 0.12 + Math.cos(a) * q)}" cy="${n(cy - r * 0.12 + Math.sin(a) * q)}" r="${n(r * (0.1 + rnd() * 0.09))}" fill="${ton(c, rnd() < 0.6 ? 0.28 : -0.14)}" opacity="0.75"/>`;
  }
  return (
    `<path d="${bulut(cx + r * 0.24, cy + r * 0.34, r * 1.04, tohum)}" fill="#0A1410" opacity="0.3"/>` +
    `<path d="${bulut(cx, cy, r, tohum)}" fill="${ton(c, -0.24)}"/>` +
    `<path d="${bulut(cx - r * 0.07, cy - r * 0.08, r * 0.86, tohum + 2)}" fill="${c}"/>` +
    `<path d="${bulut(cx - r * 0.2, cy - r * 0.22, r * 0.56, tohum + 5)}" fill="${ton(c, 0.14)}"/>` +
    yaprak
  );
}

export function cali(cx: number, cy: number, r: number, tohum = 1, gece = false): string {
  const c = gece ? "#1F4030" : "#5B9A4E";
  return (
    `<path d="${bulut(cx + r * 0.2, cy + r * 0.3, r, tohum)}" fill="#0A1410" opacity="0.28"/>` +
    `<path d="${bulut(cx, cy, r, tohum)}" fill="${ton(c, -0.16)}"/>` +
    `<path d="${bulut(cx - r * 0.15, cy - r * 0.18, r * 0.65, tohum + 3)}" fill="${ton(c, 0.1)}"/>`
  );
}

/** Kiremit çatılı ev (üstten); `yatay`: mahya soldan sağa */
export function cati(x: number, y: number, w: number, h: number, renk: string, u: number, yatay = true, gece = false): string {
  const c = gece ? ton(renk, -0.62) : renk;
  let sira = "";
  const adim = 5 * u;
  if (yatay) {
    for (let yy = y + adim; yy < y + h - 0.2 * u; yy += adim) sira += `M${n(x)} ${n(yy)}H${n(x + w)}`;
  } else {
    for (let xx = x + adim; xx < x + w - 0.2 * u; xx += adim) sira += `M${n(xx)} ${n(y)}V${n(y + h)}`;
  }
  const aydinlik = yatay
    ? `<rect x="${n(x)}" y="${n(y)}" width="${n(w)}" height="${n(h / 2)}" fill="${ton(c, 0.13)}"/>`
    : `<rect x="${n(x)}" y="${n(y)}" width="${n(w / 2)}" height="${n(h)}" fill="${ton(c, 0.13)}"/>`;
  const mahya = yatay ? `M${n(x)} ${n(y + h / 2)}H${n(x + w)}` : `M${n(x + w / 2)} ${n(y)}V${n(y + h)}`;
  const bx = x + w * 0.7;
  const by = y + h * (yatay ? 0.2 : 0.66);
  return (
    `<rect x="${n(x + 4 * u)}" y="${n(y + 6 * u)}" width="${n(w + 2 * u)}" height="${n(h + 2 * u)}" rx="${n(2 * u)}" fill="#0A1410" opacity="0.32"/>` +
    `<rect x="${n(x)}" y="${n(y)}" width="${n(w)}" height="${n(h)}" fill="${ton(c, -0.1)}"/>` +
    aydinlik +
    `<path d="${sira}" stroke="${ton(c, -0.28)}" stroke-width="${n(0.7 * u)}" opacity="0.55" fill="none"/>` +
    `<path d="${mahya}" stroke="${ton(c, 0.32)}" stroke-width="${n(2.2 * u)}" fill="none"/>` +
    `<rect x="${n(x)}" y="${n(y)}" width="${n(w)}" height="${n(h)}" fill="none" stroke="${ton(c, -0.4)}" stroke-width="${n(1.1 * u)}"/>` +
    `<rect x="${n(bx + 1.5 * u)}" y="${n(by + 2 * u)}" width="${n(7 * u)}" height="${n(7 * u)}" fill="#0A1410" opacity="0.35"/>` +
    `<rect x="${n(bx)}" y="${n(by)}" width="${n(7 * u)}" height="${n(7 * u)}" fill="${gece ? "#4B3A35" : "#B9A79B"}"/>` +
    `<rect x="${n(bx + 1.7 * u)}" y="${n(by + 1.7 * u)}" width="${n(3.6 * u)}" height="${n(3.6 * u)}" fill="#3A2F2B"/>`
  );
}

/** Asfalt dokusu: ince taneler, hafif lastik izleri ve ek yerleri. Zemin rengi çağıranda çizilir. */
export function asfaltDokusu(x: number, y: number, w: number, h: number, u: number, tohum: number): string {
  const rnd = rastgele(tohum);
  let acik = "";
  let koyu = "";
  const adet = Math.min(150, Math.round((w * h) / (190 * u * u)));
  for (let i = 0; i < adet; i++) {
    const d = `M${n(x + rnd() * w)} ${n(y + rnd() * h)}h0`;
    if (rnd() < 0.45) acik += d;
    else koyu += d;
  }
  return (
    `<path d="${acik}" stroke="#FFFFFF" stroke-width="${n(1.1 * u)}" stroke-linecap="round" opacity="0.1"/>` +
    `<path d="${koyu}" stroke="#0B0E12" stroke-width="${n(1.4 * u)}" stroke-linecap="round" opacity="0.2"/>`
  );
}

export function asfalt(x: number, y: number, w: number, h: number, u: number, tohum: number, renk: string = RENK.asfalt): string {
  return `<rect x="${n(x)}" y="${n(y)}" width="${n(w)}" height="${n(h)}" fill="${renk}"/>` + asfaltDokusu(x, y, w, h, u, tohum);
}

/** Kaldırım: taş derzleri + yol kenarında bordür. `kenar`: bordürün baktığı yön (yolun olduğu taraf) */
export function kaldirim(x: number, y: number, w: number, h: number, kenar: "sol" | "sag" | "ust" | "alt", u: number, gece = false): string {
  const ana = gece ? RENK.kaldirimGece : RENK.kaldirim;
  const adim = 11 * u;
  let derz = "";
  for (let xx = x + adim; xx < x + w - 0.1; xx += adim) derz += `M${n(xx)} ${n(y)}V${n(y + h)}`;
  for (let yy = y + adim; yy < y + h - 0.1; yy += adim) derz += `M${n(x)} ${n(yy)}H${n(x + w)}`;
  const b = 4.2 * u;
  const g = 2 * u;
  const [bx, by, bw, bh] =
    kenar === "sol" ? [x, y, b, h] : kenar === "sag" ? [x + w - b, y, b, h] : kenar === "ust" ? [x, y, w, b] : [x, y + h - b, w, b];
  const [gx, gy, gw, gh] =
    kenar === "sol" ? [x - g, y, g, h] : kenar === "sag" ? [x + w, y, g, h] : kenar === "ust" ? [x, y - g, w, g] : [x, y + h, w, g];
  let bol = "";
  if (kenar === "sol" || kenar === "sag") for (let yy = y + 20 * u; yy < y + h; yy += 20 * u) bol += `M${n(bx)} ${n(yy)}H${n(bx + bw)}`;
  else for (let xx = x + 20 * u; xx < x + w; xx += 20 * u) bol += `M${n(xx)} ${n(by)}V${n(by + bh)}`;
  return (
    `<rect x="${n(x)}" y="${n(y)}" width="${n(w)}" height="${n(h)}" fill="${ana}"/>` +
    `<path d="${derz}" stroke="${gece ? "#3B4149" : RENK.kaldirimDerz}" stroke-width="${n(0.7 * u)}" fill="none"/>` +
    `<rect x="${n(gx)}" y="${n(gy)}" width="${n(gw)}" height="${n(gh)}" fill="#0B0E12" opacity="0.28"/>` +
    `<rect x="${n(bx)}" y="${n(by)}" width="${n(bw)}" height="${n(bh)}" fill="${gece ? "#737A84" : RENK.bordur}"/>` +
    `<path d="${bol}" stroke="#8D8A82" stroke-width="${n(0.8 * u)}" fill="none"/>`
  );
}

export function cizgi(x1: number, y1: number, x2: number, y2: number, renk: string, kalinlik: number, kesik?: string): string {
  return (
    `<line x1="${n(x1)}" y1="${n(y1)}" x2="${n(x2)}" y2="${n(y2)}" stroke="${renk}" stroke-width="${n(kalinlik)}"` +
    `${kesik ? ` stroke-dasharray="${kesik}"` : ""}/>`
  );
}

/** Yola boyanmış ok; aci 0 = sağa */
export function yolOku(cx: number, cy: number, boy: number, aci: number, tur: "duz" | "sol" | "sag" = "duz", opaklik = 0.8): string {
  const k = boy / 20;
  const govde =
    tur === "duz"
      ? "M-10 -0.9H2V-3.4L10 0L2 3.4V0.9H-10Z"
      : `M-10 -0.9H0Q3.4 -0.9 3.4 -3V-4.4H1.2L4.4 -10L7.6 -4.4H5.4V-3Q5.4 0.9 0.6 0.9H-10Z`;
  return `<path d="${govde}" fill="${RENK.cizgi}" opacity="${opaklik}" transform="translate(${n(cx)} ${n(cy)}) rotate(${n(aci)}) scale(${n(k)} ${n(tur === "sag" ? -k : k)})"/>`;
}
