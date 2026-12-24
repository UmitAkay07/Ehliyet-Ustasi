/** 32 konunun kapak sahneleri (saf). Her konu kendi filmini oynatır; yazılar uygulamada sahnenin altında gösterilir. */
import { tasit, tasitIsigi } from "./cizim/araclar.ts";
import type { TasitTuru } from "./cizim/araclar.ts";
import { RENK, agac, asfaltDokusu, cali, cim, cizgi, yolOku } from "./cizim/cevre.ts";
import { YAVASLA, YUMUSAK, arada, gecisli, iz, n, salinim, sinirla, surusHazirla, ton, yanipSonme, yazi, yuvarlakGecis } from "./cizim/film.ts";
import type { Film, Katman, Parca } from "./cizim/film.ts";
import { ADIM_YOLU, EGITMEN_YUZU, KISI, basOn, egitmenBustu, eller, kukla, kuklaCiz, pozKaristir, uzuv, yuruyus } from "./cizim/insan.ts";
import type { Kisi, KuklaPoz } from "./cizim/insan.ts";
import { levhaIci } from "./cizim/levhalar.ts";
import { agacYan, bulutYan, cakarYan, gokyuzu, gunes, levhaDiregi, onArac, sehir, tepeler, yanFar, yanTasit, yanTasitKatmani, yolYan } from "./cizim/yan.ts";
import type { GunHali } from "./cizim/yan.ts";
import { ikonYolu } from "./gostergeMotoru.ts";
import { ilkYardimFilmi, oda } from "./ilkYardimFilmleri.ts";
import { TYD } from "./konuFilmleri.ts";

export const KAPAK_W = 360;
export const KAPAK_H = 190;
const W = KAPAK_W;
const H = KAPAK_H;
const KOYU = "#14181D";
const B = "#FFFFFF";
const [K, S, Y, M] = ["#D8342B", "#F0B323", "#1E9E5A", "#2F6FD6"];

type Icerik = Omit<Film, "w" | "h"> & Partial<Pick<Film, "w" | "h">>;
const film = (i: Icerik): Film => ({ w: W, h: H, ...i });
const parca = (svg: string, x: number, y: number, w: number, h: number): Parca => ({ svg, kutu: [x, y, w, h] });
const hapParca = (s: string, renk: string, boyut = 13): Parca => {
  const w = s.length * boyut * 0.57 + boyut * 1.4;
  return parca(`<rect x="${n(-w / 2)}" y="${n(-boyut * 0.95)}" width="${n(w)}" height="${n(boyut * 1.9)}" rx="${n(boyut * 0.95)}" fill="${renk}"/>${yazi(0, boyut * 0.36, s, boyut, B)}`, -w / 2 - 1, -boyut, w + 2, boyut * 2);
};
/** Aynı çizimde yinelenen renk geçişi kimliklerini ayırır */
const ayir = (svg: string, on: string): string => svg.replace(/\bid="([^"]+)"/g, `id="${on}$1"`).replace(/url\(#([^)]+)\)/g, `url(#${on}$1)`);
const koy = (p: Parca, x: number, y: number, s = 1, ters = false): string => `<g transform="translate(${n(x)} ${n(y)}) scale(${n(ters ? -s : s)} ${n(s)})">${ayir(p.svg, `z${Math.round(x)}_`)}</g>`;

// ---------------- Yandan sahne ----------------

const UFUK = 112;
const YOL = 136;
/** Gök, uzak manzara, yol */
const yanZemin = (hal: GunHali, kent: boolean, tohum = 3, gunX = 306): string =>
  gokyuzu(W, UFUK, hal) + gunes(gunX, 32, 12, hal) + bulutYan(84, 34, 1, hal === "gece" ? 0.16 : 0.9) + bulutYan(210, 52, 0.66, hal === "gece" ? 0.12 : 0.75) + (kent ? sehir(W, UFUK + 2, hal, tohum) : tepeler(W, UFUK + 2, hal)) + yolYan(W, UFUK, YOL, H - YOL, hal);

/** Kayan yakın çevre: `don` film boyunca kaç ekran geçer */
function akanYol(don: number, hal: GunHali, ek = ""): Katman[] {
  const x = (t: number) => -((t * don) % 1) * W;
  const gece = hal === "gece";
  const bir = [[24, 1, 0], [88, 0.8, 1], [150, 1.05, 0], [226, 0.85, 0], [292, 1, 1], [340, 0.76, 0]].map(([ax, s, c]) => agacYan(ax, YOL - 8, s, gece, c === 1)).join("");
  let c = "";
  for (let i = 0; i < 16; i++) c += `<rect x="${i * 45}" y="164" width="27" height="3.6" rx="1" fill="${RENK.cizgi}" opacity="${gece ? 0.7 : 0.95}"/>`;
  return [
    { ...parca(bir + `<g transform="translate(${W} 0)">${bir}</g>` + ek, 0, 60, W * 2, 80), x },
    { ...parca(c, 0, 160, W * 2, 12), x },
  ];
}
const yolFazi = (don: number) => (t: number) => t * don * W;

// ---------------- Kuşbakışı sahne ----------------

function ustZemin(y0: number, y1: number, cizgiler: string): string {
  return (
    cim(0, 0, W, H, 0.9, 5) + `<rect y="${y0 - 9}" width="${W}" height="${y1 - y0 + 18}" fill="${RENK.kaldirim}"/><rect y="${y0 - 2.6}" width="${W}" height="${y1 - y0 + 5.2}" fill="${RENK.bordur}"/>` +
    `<rect y="${y0}" width="${W}" height="${y1 - y0}" fill="${RENK.asfalt}"/>` + asfaltDokusu(0, y0, W, y1 - y0, 1, 7) + cizgi(0, y0 + 4, W, y0 + 4, RENK.cizgi, 1.8) + cizgi(0, y1 - 4, W, y1 - 4, RENK.cizgi, 1.8) + cizgiler
  );
}
function ustAkan(don: number, y0: number, y1: number, kesik: number[]): Katman[] {
  const x = (t: number) => -((t * don) % 1) * W;
  let c = "";
  for (const y of kesik) for (let i = 0; i < 18; i++) c += `<rect x="${i * 40}" y="${y - 1.4}" width="23" height="2.8" fill="${RENK.cizgi}"/>`;
  const bir = agac(40, y0 - 24, 13, 3) + cali(110, y0 - 19, 7, 4) + agac(190, y0 - 26, 14, 8) + cali(276, y0 - 20, 7, 9) + agac(330, y0 - 25, 12, 5) + agac(84, y1 + 25, 13, 12) + cali(160, y1 + 20, 7, 6) + agac(250, y1 + 26, 14, 21) + cali(310, y1 + 20, 6, 2);
  return [{ ...parca(c, 0, 0, W * 2, H), x }, { ...parca(bir + `<g transform="translate(${W} 0)">${bir}</g>`, 0, -12, W * 2, H + 24), x }];
}
const ust = (tur: TasitTuru, renk: string, boy: number): Parca => tasit(tur, renk, boy, boy * 0.55);
const ustIsik = (tur: TasitTuru, i: "fren" | "sinyalSol" | "sinyalSag", boy: number): Parca => tasitIsigi(tur, i, boy, boy * 0.55);

// ---------------- Kişiler ----------------

const DURUS: KuklaPoz = { kalca: [0, -47], omuz: [0, -76.6], bas: 0, elOn: [3, -46], elArka: [6, -47], bilekOn: [-2, -4], bilekArka: [5, -4], ayakOn: 0, ayakArka: 0 };
/** Yürüyen kişi; `x` ekran konumu, `yon` 1 sağa */
function yuruyen(k: Kisi, x: (t: number) => number, y: number, s: number, yon: 1 | -1, ayar: { el?: Partial<Pick<KuklaPoz, "elOn" | "elArka">>; o?: Katman["o"]; faz?: number; dur?: [number, number] } = {}): Katman {
  const kk = kukla(k, (t) => {
    const p = yuruyus((x(t) * yon) / (ADIM_YOLU * s) + (ayar.faz ?? 0), ayar.el);
    return ayar.dur ? pozKaristir(p, DURUS, sinirla((t - ayar.dur[0]) / (ayar.dur[1] - ayar.dur[0]), 0, 1)) : p;
  });
  return { x, y, sx: s * yon, sy: s, kutu: [-34, -106, 68, 114], o: ayar.o, alt: [...kk.arka, ...kk.govde, ...kk.on] };
}
/** Duran kişi: hafifçe nefes alır */
function duran(k: Kisi, x: number, y: number, s: number, yon: 1 | -1, el: Pick<KuklaPoz, "elOn" | "elArka">, bas = 0): Katman {
  const kk = kukla(k, (t) => {
    const f = 0.5 * Math.sin(t * Math.PI * 6);
    return { kalca: [0, -47], omuz: [0, -76.6 - f], bas: bas + f, elOn: [el.elOn[0], el.elOn[1] - f], elArka: [el.elArka[0], el.elArka[1] - f], bilekOn: [-2, -4], bilekArka: [5, -4] };
  });
  return { x, y, sx: s * yon, sy: s, alt: [...kk.arka, ...kk.govde, ...kk.on] };
}
const golge = (x: number, y: number, w: number): string => `<ellipse cx="${n(x)}" cy="${n(y)}" rx="${n(w)}" ry="4" fill="#000000" opacity="0.26"/>`;
const reflektor = `<path d="M-15 0H15" stroke="#59636D" stroke-width="2.6" stroke-linecap="round"/><path d="M0 -29L17 -1.6H-17Z" fill="${K}" stroke="${K}" stroke-width="3.4" stroke-linejoin="round"/><path d="M0 -21L10.4 -5H-10.4Z" fill="${B}" stroke="${B}" stroke-width="1.8" stroke-linejoin="round"/>`;
const kalpP = parca(`<path d="M0 26C-34 4 -30 -24 -13 -24Q-3 -24 0 -13Q3 -24 13 -24C30 -24 34 4 0 26Z" fill="${K}"/><path d="M-20 -10Q-19 -17 -12 -18" stroke="${B}" stroke-opacity="0.6" stroke-width="4" fill="none" stroke-linecap="round"/>`, -32, -26, 64, 54);
/** Kalp atışı: art arda iki vuruş */
const atis = (tur: number, s: number) => (t: number) => {
  const u = (t * tur) % 1;
  return s * (1 + 0.13 * Math.exp(-(((u - 0.12) / 0.06) ** 2)) + 0.08 * Math.exp(-(((u - 0.32) / 0.07) ** 2)));
};
const levha = (x: number, ic: string, r = 15, boy = 58): string => levhaDiregi(x, YOL - 2, ic, r, boy);
const hizIc = (v: string): string => `<circle r="10" fill="#D8282F"/><circle r="7.7" fill="#FFFFFF"/>${yazi(0, v.length > 2 ? 2.7 : 3.4, v, v.length > 2 ? 7.4 : 9.6, KOYU)}`;
const parkIc = `<rect x="-9.6" y="-9.6" width="19.2" height="19.2" rx="1.8" fill="#FFFFFF"/><rect x="-8.9" y="-8.9" width="17.8" height="17.8" rx="1.3" fill="#1F5FBF"/><path d="M-3.2 6V-6H1Q5 -6 5 -2.2Q5 1.6 1 1.6H-3.2" fill="none" stroke="#FFFFFF" stroke-width="2.4" stroke-linejoin="round"/>`;

/** Önden bakış: ufka giden yol ve yaya geçidi */
function gecitZemini(hal: GunHali, tohum: number): string {
  const gece = hal === "gece";
  let cizgiler = "";
  for (let i = -3; i <= 3; i++) cizgiler += `<path d="M${180 + i * 34 - 9} 148H${180 + i * 34 + 9}L${180 + i * 42 + 12} 180H${180 + i * 42 - 12}Z" fill="${RENK.cizgi}"/>`;
  return (
    gokyuzu(W, 92, hal) + gunes(312, 28, 11, hal) + bulutYan(70, 30, 0.9) + sehir(W, 94, hal, tohum) + `<rect y="92" width="${W}" height="98" fill="${gece ? "#1D3327" : hal === "aksam" ? "#6B7A52" : "#7DB26C"}"/>` +
    agacYan(28, 112, 0.9) + agacYan(66, 104, 0.6) + agacYan(332, 112, 0.9, false, true) + agacYan(296, 104, 0.6) +
    `<path d="M150 92H210L392 190H-32Z" fill="${RENK.kaldirim}"/><path d="M154 92H206L368 190H-8Z" fill="${RENK.asfalt}"/><path d="M180 92V98M180 104V113M180 122V138" stroke="${RENK.cizgi}" stroke-width="3"/>` + cizgiler
  );
}

// ---------------- Dişli, gösterge ----------------

function disli(r: number, dis: number, renk: string, kol = 5): Parca {
  let d = "";
  const ic = r - 7;
  for (let i = 0; i < dis; i++) {
    const a = (i / dis) * Math.PI * 2;
    const g = (Math.PI * 2) / dis;
    const p = (rr: number, aa: number) => `${n(Math.cos(aa) * rr)} ${n(Math.sin(aa) * rr)}`;
    d += `${i ? "L" : "M"}${p(ic, a - g * 0.31)}L${p(r + 3, a - g * 0.15)}L${p(r + 3, a + g * 0.15)}L${p(ic, a + g * 0.31)}`;
  }
  let delik = "";
  for (let i = 0; i < kol; i++) delik += `<circle cx="${n(Math.cos((i / kol) * Math.PI * 2) * r * 0.5)}" cy="${n(Math.sin((i / kol) * Math.PI * 2) * r * 0.5)}" r="${n(r * 0.16)}" fill="#11161B" opacity="0.55"/>`;
  return parca(`<path d="${d}Z" fill="${renk}" stroke="${ton(renk, -0.4)}" stroke-width="1.4" stroke-linejoin="round"/><circle r="${n(r * 0.76)}" fill="none" stroke="#FFFFFF" stroke-opacity="0.25" stroke-width="2"/>${delik}<circle r="${n(r * 0.24)}" fill="#DDE2E6" stroke="${ton(renk, -0.4)}" stroke-width="1.6"/><circle r="${n(r * 0.1)}" fill="#3C434B"/>`, -r - 4, -r - 4, r * 2 + 8, r * 2 + 8);
}
function kadran(r: number, etiketler: string[], kirmizi = 1): string {
  let s = `<circle r="${r}" fill="#0F1318" stroke="#4A545E" stroke-width="3"/><circle r="${r - 4}" fill="none" stroke="#7DD0F0" stroke-opacity="0.25" stroke-width="1.4"/>`;
  const adet = (etiketler.length - 1) * 2;
  for (let i = 0; i <= adet; i++) {
    const a = ((-215 + (250 * i) / adet) * Math.PI) / 180;
    const uz = i % 2 ? 4 : 7;
    s += `<path d="M${n(Math.cos(a) * (r - 7))} ${n(Math.sin(a) * (r - 7))}L${n(Math.cos(a) * (r - 7 - uz))} ${n(Math.sin(a) * (r - 7 - uz))}" stroke="${i / adet >= kirmizi ? "#FF4B40" : "#E8ECEF"}" stroke-width="${i % 2 ? 1.2 : 2}"/>`;
    if (i % 2 === 0) s += yazi(Math.cos(a) * (r - 21), Math.sin(a) * (r - 21) + 2.8, etiketler[i / 2], r * 0.16, "#C4CDD5");
  }
  return s;
}
const ibre = (r: number, renk = "#F2652B"): Parca => parca(`<path d="M-8 -2.2L${r - 12} -0.7V0.7L-8 2.2Z" fill="${renk}"/><circle r="6.4" fill="#2B3138" stroke="#59636D" stroke-width="1.4"/>`, -10, -8, r, 16);
const ibreAci = (o: number) => -215 + 250 * o;
const garaj = (raflar = true, aletler = true): string => {
  let raf = "";
  for (let i = 0; i < 5; i++) raf += `<rect x="${18 + i * 17}" y="${46 - (i % 3) * 5}" width="12" height="${22 + (i % 3) * 5}" rx="2" fill="${["#D8342B", "#2F6FD6", "#F0B323", "#1E9E5A", "#8D969F"][i]}"/><rect x="${20 + i * 17}" y="${42 - (i % 3) * 5}" width="8" height="5" rx="1" fill="#22262B"/>`;
  const alet = [0, 1, 2, 3].map((i) => `<path d="M${284 + i * 17} 34V${62 + (i % 2) * 8}" stroke="#AEB6BE" stroke-width="4" stroke-linecap="round"/><path d="M${280 + i * 17} 28a5 5 0 1 0 8 0" fill="none" stroke="#AEB6BE" stroke-width="3.4"/>`).join("");
  return (
    `<defs>${gecisli("gd", "d", [[0, "#33404C"], [1, "#4B5A68"]])}${gecisli("gz", "d", [[0, "#6E7780"], [1, "#565F68"]])}</defs><rect width="${W}" height="142" fill="url(#gd)"/>` + Array.from({ length: 10 }, (_, i) => `<path d="M${i * 40} 0V142" stroke="#000000" stroke-opacity="0.1"/>`).join("") +
    `${aletler ? `<rect x="272" y="18" width="78" height="62" rx="4" fill="#25303A"/>${alet}` : ""}${raflar ? `<rect x="10" y="68" width="100" height="5" rx="1.6" fill="#A8743F"/>${raf}` : ""}<rect y="140" width="${W}" height="50" fill="url(#gz)"/><rect y="140" width="${W}" height="3" fill="#000000" opacity="0.2"/><path d="M0 190L70 143M120 190L150 143M240 190L210 143M360 190L290 143" stroke="#000000" stroke-opacity="0.1" stroke-width="1.4"/>`
  );
};
const akisNokta = (yol: ReadonlyArray<readonly [number, number]>, renk: string, faz: number, tur: number, r = 4): Katman => {
  const uz: number[] = [0];
  for (let i = 1; i < yol.length; i++) uz.push(uz[i - 1] + Math.hypot(yol[i][0] - yol[i - 1][0], yol[i][1] - yol[i - 1][1]));
  const top = uz[uz.length - 1];
  const al = (t: number): [number, number] => {
    const d = ((t * tur + faz) % 1) * top;
    let i = 1;
    while (i < uz.length - 1 && d > uz[i]) i++;
    const u = (d - uz[i - 1]) / (uz[i] - uz[i - 1]);
    return [yol[i - 1][0] + (yol[i][0] - yol[i - 1][0]) * u, yol[i - 1][1] + (yol[i][1] - yol[i - 1][1]) * u];
  };
  return { ...parca(`<circle r="${r}" fill="${renk}"/><circle cx="${n(-r * 0.3)}" cy="${n(-r * 0.3)}" r="${n(r * 0.3)}" fill="#FFFFFF" opacity="0.7"/>`, -r - 1, -r - 1, r * 2 + 2, r * 2 + 2), x: (t) => al(t)[0], y: (t) => al(t)[1], o: (t) => sinirla(Math.sin(Math.PI * ((t * tur + faz) % 1)) * 6, 0, 1) };
};

// ---------------- Sahneler ----------------

const SAHNELER: Record<string, () => Film> = {
  "trafik-kavramlar": () => {
    const [y0, y1] = [40, 150];
    const don = 3;
    return film({
      sureMs: 8000,
      zemin: ustZemin(y0, y1, `<rect y="${y1 - 22}" width="${W}" height="22" fill="#8A8378"/>${asfaltDokusu(0, y1 - 22, W, 22, 1, 4)}${cizgi(0, y1 - 23, W, y1 - 23, RENK.cizgi, 2.4)}`),
      katmanlar: [
        ...ustAkan(don, y0, y1, [84]),
        { ...ust("otomobil", "#2F6FD6", 60), x: salinim(1, 236, 34), y: 63 },
        { ...ust("otomobil", "#F2652B", 60), x: salinim(1, 166, 22, 0.4), y: 105 },
        { ...hapParca("Şerit", KOYU), x: 44, y: 63 }, { ...hapParca("Şerit", KOYU), x: 44, y: 105 }, { ...hapParca("Banket", KOYU), x: 48, y: 139 }, { ...hapParca("Taşıt yolu", "#2F6FD6"), x: 306, y: 105 },
      ],
    });
  },
  "trafik-isaretleri": () => {
    const don = 2;
    const bir = levhaDiregi(60, YOL - 4, levhaIci("okul"), 17, 60) + levhaDiregi(150, YOL - 4, hizIc("50"), 17, 60) + levhaDiregi(240, YOL - 4, levhaIci("dur"), 17, 60) + levhaDiregi(326, YOL - 4, levhaIci("ana-yol"), 17, 60);
    return film({
      sureMs: 9000,
      zemin: yanZemin("gunduz", false),
      katmanlar: [
        akanYol(don, "gunduz")[1],
        { ...parca(bir + `<g transform="translate(${W} 0)">${bir}</g>`, 0, 40, W * 2, 100), x: (t) => -((t * don) % 1) * W },
        yanTasitKatmani("otomobil", "#F2652B", 150, (t) => 176 + 0.5 * Math.sin(t * 90), yolFazi(don), 1.12),
      ],
    });
  },
  "yer-isaretlemeleri": () => {
    const [y0, y1] = [44, 146];
    const don = 3;
    const y = iz([[0.1, 121], [0.34, 70], [0.62, 70], [0.88, 121]]);
    const e = 0.004;
    const oklar = [40, 220, 400, 580].map((x) => yolOku(x, 121, 34, 0, "duz", 0.5) + yolOku(x + 90, 70, 34, 0, "duz", 0.5)).join("");
    return film({
      sureMs: 9000, perde: true,
      zemin: ustZemin(y0, y1, cizgi(0, 48, W, 48, S, 3.4) + cizgi(0, 142, W, 142, RENK.cizgi, 3.4)),
      katmanlar: [
        ...ustAkan(don, y0, y1, [95]),
        { ...parca(oklar, 0, 50, W * 2, 90), x: (t) => -((t * don) % 1) * W },
        { ...ust("kamyon", "#8D969F", 82), x: iz([[0, 262], [1, 66]]), y: 121 },
        { x: iz([[0, 88], [1, 286]]), y, a: (t) => (Math.atan2((y(t + e) - y(t - e)) / (2 * e), W * don * 1.7) * 180) / Math.PI, alt: [ust("otomobil", "#F2652B", 60), { ...ustIsik("otomobil", "sinyalSol", 60), o: yanipSonme(9000, 0.05, 0.32) }, { ...ustIsik("otomobil", "sinyalSag", 60), o: yanipSonme(9000, 0.57, 0.86) }] },
      ],
    });
  },
  "isikli-isaretler": () => {
    const sure = 6000;
    const R = ["#FF3B30", "#FFC42E", "#33D06A"];
    const kutu = (x: number) =>
      `<rect x="${x - 3}" y="116" width="6" height="22" fill="#6F7983"/><rect x="${x - 23}" y="16" width="46" height="102" rx="12" fill="#1B2026" stroke="#59626C" stroke-width="1.8"/>` + R.map((r, i) => `<circle cx="${x}" cy="${36 + i * 31}" r="13" fill="${ton(r, -0.72)}"/><path d="M${x - 15} ${34 + i * 31}A15 15 0 0 1 ${x + 15} ${34 + i * 31}" fill="none" stroke="#0A0C0F" stroke-width="4"/>`).join("");
    const lamba = (x: number, i: number, bas: number): Katman => ({
      ...parca(`<defs>${yuvarlakGecis("p", [[0, R[i], 0.8], [0.36, R[i], 0.35], [1, R[i], 0]])}</defs><circle r="38" fill="url(#p)"/><circle r="13" fill="${R[i]}"/><ellipse cx="-4" cy="-5" rx="5" ry="3.4" fill="#FFFFFF" opacity="0.6"/>`, -39, -39, 78, 78),
      x, y: 36 + i * 31, o: (t) => yanipSonme(sure, 0, 1, 1000)((t + bas) % 1),
    });
    return film({
      sureMs: sure,
      zemin: yanZemin("aksam", true, 9, 180) + kutu(96) + kutu(264),
      katmanlar: [lamba(96, 0, 0), lamba(264, 1, 0.083), { ...hapParca("DUR", K, 17), x: 96, y: 160 }, { ...hapParca("YOL VER", "#9A6A06", 17), x: 264, y: 160 }],
    });
  },
  "gecis-ustunlugu": () => {
    const [y0, y1] = [34, 156];
    const sure = 8000;
    const don = 2;
    const ax = iz([[0, -90], [1, 450]], (u) => u);
    const yan = (x0: number, y: number, yon: 1 | -1, renk: string): Katman => {
      // Ambulans gelmeden kenara açılır, geçince şeridine döner
      const v = (t: number) => YUMUSAK(sinirla((ax(t) + 200 - x0) / 110, 0, 1)) - YUMUSAK(sinirla((ax(t) - 84 - x0) / 110, 0, 1));
      const e = 0.004;
      const yy = (t: number) => y + yon * 16 * v(t);
      return { ...ust("otomobil", renk, 54), x: x0, y: yy, a: (t) => (Math.atan2((yy(t + e) - yy(t - e)) / (2 * e), W * don) * 180) / Math.PI };
    };
    return film({
      sureMs: sure, perde: true,
      zemin: ustZemin(y0, y1, ""),
      katmanlar: [
        ...ustAkan(don, y0, y1, [95]),
        yan(52, 67, -1, "#2F6FD6"), yan(168, 67, -1, "#8D969F"), yan(282, 67, -1, "#2FA36B"), yan(110, 123, 1, "#7A5AD0"), yan(226, 123, 1, "#F0B323"), yan(332, 123, 1, "#C9D2DA"),
        { x: ax, y: 95, alt: [ust("ambulans", B, 78), { ...cakarYan("#3F8CFF", 24), x: 12, y: -8, o: yanipSonme(sure, 0, 1, 420) }, { ...cakarYan("#FF4B40", 24), x: 12, y: 8, o: (t) => 1 - yanipSonme(sure, 0, 1, 420)(t) }] },
      ],
    });
  },
  "hiz-kurallari": () => {
    const don = 4;
    const v = iz([[0, 0.23], [0.4, 0.62], [0.6, 0.62], [0.9, 0.23], [1, 0.23]]);
    // Kat edilen yol hızla orantılıdır
    let top = 0;
    const N = 400;
    const yol = [0];
    for (let i = 1; i <= N; i++) yol.push((top += v(i / N)));
    const x = (t: number) => (yol[Math.min(N, Math.round(t * N))] / top) * don;
    const k = akanYol(1, "gunduz").map((q) => ({ ...q, x: (t: number) => -(x(t) % 1) * W }));
    return film({
      sureMs: 9000,
      zemin: yanZemin("gunduz", false, 3, 210),
      katmanlar: [...k, { ...parca(`<ellipse cy="3" rx="53" ry="52" fill="#000000" opacity="0.25"/>${kadran(50, ["0", "40", "80", "120", "160"], 0.8)}${yazi(0, 32, "km/s", 9, "#9AA6B1")}`, -54, -54, 108, 112), x: 296, y: 62 }, { ...ibre(50), x: 296, y: 62, a: (t) => ibreAci(v(t)) }, yanTasitKatmani("otomobil", "#E1483E", 124, (t) => 177 + 0.5 * Math.sin(t * 120), (t) => x(t) * W, 1.15)],
    });
  },
  sollama: () => {
    const [y0, y1] = [44, 146];
    const don = 4;
    const sure = 9000;
    const x = iz([[0, 74], [0.18, 96], [0.7, 288], [1, 330]]);
    const y = iz([[0.14, 121], [0.36, 70], [0.6, 70], [0.84, 121]]);
    const e = 0.004;
    return film({
      sureMs: sure, perde: true,
      zemin: ustZemin(y0, y1, ""),
      katmanlar: [
        ...ustAkan(don, y0, y1, [95]),
        { ...ust("kamyon", "#2F6FD6", 88), x: iz([[0, 214], [1, 122]]), y: 121 },
        { x, y, a: (t) => (Math.atan2((y(t + e) - y(t - e)) / (2 * e), W * don * 1.7) * 180) / Math.PI, alt: [ust("otomobil", "#F2652B", 60), { ...ustIsik("otomobil", "sinyalSol", 60), o: yanipSonme(sure, 0.06, 0.36) }, { ...ustIsik("otomobil", "sinyalSag", 60), o: yanipSonme(sure, 0.58, 0.84) }] },
      ],
    });
  },
  "duraklama-park": () => {
    const x = surusHazirla([[0, -90, 0], [0.4, 196, 0], [0.72, 196, 0], [1, 470, 0]], 20).x;
    const sure = 9000;
    return film({
      sureMs: sure,
      zemin: yanZemin("gunduz", true, 14) + agacYan(28, YOL - 4, 1.1) + levha(204, parkIc, 19, 64) + levha(84, levhaIci("park-yasak"), 16, 58) + `<path d="M130 ${YOL + 3}H290" stroke="${RENK.cizgi}" stroke-width="3"/><path d="M130 ${YOL + 3}L122 184M290 ${YOL + 3}L300 184" stroke="${RENK.cizgi}" stroke-width="4"/>`,
      katmanlar: [yanTasitKatmani("suv", "#2F6FD6", x, 176, x, 1.1, [{ ...cakarYan("#FFA62B", 12), x: 52, y: -26, o: yanipSonme(sure, 0.18, 0.74) }, { ...cakarYan("#FFA62B", 12), x: -56, y: -26, o: yanipSonme(sure, 0.18, 0.74) }])],
    });
  },
  "yaya-gecit": () => {
    const x = (bas: number) => (t: number) => bas + 430 * t;
    return film({
      sureMs: 8600,
      zemin: gecitZemini("gunduz", 5) + levhaDiregi(300, 142, levhaIci("yaya"), 15, 54) + koy(onArac("#F2652B"), 146, 146, 0.92),
      katmanlar: [
        { ...parca(`<circle cx="-36" cy="-29" r="8" fill="#FFF6CF" opacity="0.55"/><circle cx="36" cy="-29" r="8" fill="#FFF6CF" opacity="0.55"/>`, -48, -40, 96, 24), x: 146, y: 147, s: 0.92, o: salinim(2, 0.7, 0.3) },
        yuruyen(KISI.kadin, x(-50), 174, 0.9, 1), yuruyen(KISI.cocuk, x(-20), 176, 0.62, 1, { faz: 0.3 }),
      ],
    });
  },
  "aydinlatma-sinyal": () => {
    const sure = 8000;
    const kisa = arada(0.3, 0.72, 0.03);
    const sol = iz([[0, 60], [1, 150]], (u) => u);
    const sag = iz([[0, 470], [0.9, -110], [1, -110]], (u) => u);
    return film({
      sureMs: sure, perde: true,
      zemin: yanZemin("gece", false) + agacYan(40, YOL - 4, 1.1, true) + agacYan(196, YOL - 4, 1, true, true) + agacYan(318, YOL - 4, 1.2, true),
      katmanlar: [
        { x: sag, y: 158, sx: -0.82, sy: 0.82, alt: [{ ...yanFar(92, false), x: 56, y: -17 }, { ...yanTasit("suv", "#8D969F") }] },
        { x: sol, y: 178, s: 1.04, alt: [{ ...yanFar(190, true), x: 55, y: -17, o: (t) => 1 - kisa(t) }, { ...yanFar(86, false), x: 55, y: -17, o: kisa }] },
        yanTasitKatmani("otomobil", "#F2652B", sol, 178, sol, 1.04),
        { ...parca(`<circle r="21" fill="${KOYU}" opacity="0.9" stroke="#3A4552" stroke-width="1.4"/><g transform="translate(-20 -20) scale(0.417)">${ikonYolu("gs-uzun-far", "#5AA2FF")}</g>`, -23, -23, 46, 46), x: 40, y: 40, o: (t) => 1 - kisa(t) },
        { ...parca(`<circle r="21" fill="${KOYU}" opacity="0.9" stroke="#3A4552" stroke-width="1.4"/><g transform="translate(-20 -20) scale(0.417)">${ikonYolu("gs-kisa-far", "#3BE07A")}</g>`, -23, -23, 46, 46), x: 40, y: 40, o: kisa },
      ],
    });
  },
  "cevre-guvenlik": () => {
    const don = 1;
    const turbin = (x: number, y: number, s: number): Katman => ({ ...parca([0, 120, 240].map((a) => `<path d="M-1.6 0Q-4 -12 -0.6 -36Q3 -16 1.6 0Z" fill="#F6F8F8" transform="rotate(${a})"/>`).join("") + `<circle r="3" fill="#D5DBE0"/>`, -38, -38, 76, 76), x, y, s, a: (t) => t * 360 * 2 });
    const direk = (x: number, y: number, s: number) => `<path d="M${x - 1.6 * s} ${y}L${x - 2.8 * s} 114H${x + 2.8 * s}L${x + 1.6 * s} ${y}Z" fill="#E9EDF1"/>`;
    const yaprak = (faz: number, y: number): Katman => ({ ...parca(`<path d="M0 0Q4 -8 12 -7Q11 2 0 0Z" fill="#5FB55A"/><path d="M0 0L9 -5" stroke="#2F7A35" stroke-width="0.8"/>`, -1, -9, 14, 12), x: (t) => 74 - ((t * 3 + faz) % 1) * 80, y: (t) => y - 14 * Math.sin(((t * 3 + faz) % 1) * Math.PI), a: (t) => ((t * 3 + faz) % 1) * 260, o: (t) => Math.sin(Math.PI * ((t * 3 + faz) % 1)) });
    return film({
      sureMs: 10000,
      zemin: yanZemin("gunduz", false) + direk(246, 58, 1) + direk(300, 74, 0.7) + direk(196, 78, 0.6),
      katmanlar: [
        turbin(246, 58, 1), turbin(300, 74, 0.7), turbin(196, 78, 0.6), ...akanYol(don, "gunduz"),
        yanTasitKatmani("otomobil", "#27A567", 160, (t) => 177 + 0.4 * Math.sin(t * 80), yolFazi(don), 1.15, [parca(`<g transform="translate(-14 -15)"><path d="M0 0Q1 -9 12 -10Q12 1 0 0Z" fill="#DDF5D6"/><path d="M-3 3L8 -6" stroke="#DDF5D6" stroke-width="1.2"/></g>`, -20, -28, 22, 18)]),
        yaprak(0, 160), yaprak(0.33, 152), yaprak(0.66, 166),
      ],
    });
  },
  "belgeler-cezalar": () => {
    const puan = iz([[0.1, 0.05], [0.7, 1], [0.92, 1], [1, 0.05]]);
    const kart = `<rect x="-82" y="-50" width="168" height="108" rx="10" fill="#000000" opacity="0.22"/><rect x="-86" y="-55" width="168" height="108" rx="10" fill="#FBFCFD"/><path d="M-86 -25V-45Q-86 -55 -76 -55H72Q82 -55 82 -45V-25Z" fill="#C9607A"/>${yazi(-74, -34, "SÜRÜCÜ BELGESİ", 14, B, "start")}<rect x="-74" y="-15" width="46" height="58" rx="5" fill="#CFE3EA"/><g transform="translate(-51 15) scale(0.76)">${basOn(EGITMEN_YUZU.deniz)}</g><path d="M-70 43Q-70 32 -51 32Q-32 32 -32 43Z" fill="#1F9D74"/>` + [66, 50, 58].map((b, i) => `<rect x="-16" y="${-10 + i * 14}" width="${b}" height="6" rx="3" fill="#B8C4CE"/>`).join("") + yazi(60, 46, "B", 26, "#A83E59");
    return film({
      sureMs: 8000,
      zemin: `<defs>${gecisli("ms", "d", [[0, "#2A4A78"], [1, "#16263F"]])}${yuvarlakGecis("mi", [[0, "#7DB4F0", 0.35], [1, "#7DB4F0", 0]])}</defs><rect width="${W}" height="${H}" fill="url(#ms)"/><circle cx="120" cy="80" r="150" fill="url(#mi)"/><g transform="translate(290 98)"><circle r="54" fill="#0F1826"/><circle r="45" fill="none" stroke="#2B3E5C" stroke-width="13" stroke-dasharray="212 71" transform="rotate(135)"/><path d="M-31.8 31.8A45 45 0 1 1 45 0" fill="none" stroke="#3FBF7A" stroke-width="13"/><path d="M41.6 -17.2A45 45 0 0 1 31.8 31.8" fill="none" stroke="${K}" stroke-width="13"/>${yazi(0, 30, "100", 20, B)}${yazi(0, 43, "ceza puanı", 9.4, "#A9BAD0")}</g>`,
      katmanlar: [{ ...parca(kart, -88, -57, 176, 118), x: 122, y: salinim(1, 96, 3), a: salinim(1, -3, 1.2, 0.2) }, { ...ibre(48, "#FFFFFF"), x: 290, y: 98, a: (t) => 152 + 212 * puan(t) }],
    });
  },

  // ---------------- İlk yardım ----------------
  "iy-temel-kavramlar": () => {
    const halka = (x: number, ic: string, renk: string) => `<circle cx="${x}" cy="42" r="21" fill="${renk}" stroke="#FFFFFF" stroke-width="3"/><g transform="translate(${x} 42)">${ic}</g>`;
    const zincir = [0, 1, 2].map((i) => `<path d="M${157 + i * 56} 42H${167 + i * 56}" stroke="#FFFFFF" stroke-width="7" stroke-linecap="round"/>`).join("");
    const ic = [
      `<path d="M-9 -10q3 -3 5.4 0l2.4 4q1 2 -1 3.8q2.4 4.6 7 7q1.8 -2 3.8 -1l4 2.4q3 2.4 0 5.4q-4.6 4 -13 -2.6q-10.6 -9 -8.6 -19z" fill="#FFFFFF"/>`,
      `<path d="M0 12C-16 2 -14 -11 -6 -11Q-1 -11 0 -6Q1 -11 6 -11C14 -11 16 2 0 12Z" fill="#FFFFFF"/>`,
      `<path d="M3 -13L-8 3H-1L-4 13L8 -3H1Z" fill="#FFFFFF"/>`,
      `<path d="M-3.4 -11H3.4V-3.4H11V3.4H3.4V11H-3.4V3.4H-11V-3.4H-3.4Z" fill="#FFFFFF"/>`,
    ];
    return film({
      sureMs: 8000,
      zemin: `<defs>${gecisli("iz", "d", [[0, "#F7C6BF"], [1, "#F3DDD3"]])}</defs><rect width="${W}" height="${H}" fill="url(#iz)"/><rect y="150" width="${W}" height="40" fill="#D9A48F"/><rect y="150" width="${W}" height="3" fill="#000000" opacity="0.1"/>` + golge(66, 180, 34) + zincir + ic.map((c, i) => halka(134 + i * 56, c, ["#D8342B", "#E0761E", "#2F6FD6", "#1E9E5A"][i])).join("") +
        `<g transform="translate(236 178)">${golge(0, 0, 74)}<path d="M-24 -82Q-24 -100 0 -100Q24 -100 24 -82" fill="none" stroke="#8E1F1A" stroke-width="9"/><rect x="-66" y="-84" width="132" height="84" rx="14" fill="#D8403A"/><path d="M-66 -44H66" stroke="#A92B26" stroke-width="4"/><path d="M-54 -74H10" stroke="#FFFFFF" stroke-opacity="0.35" stroke-width="5" stroke-linecap="round"/><circle cy="-42" r="26" fill="#FFFFFF"/></g>`,
      katmanlar: [
        duran(KISI.ilkYardimci, 62, 180, 1.36, 1, { elOn: [22, -62], elArka: [12, -50] }),
        { ...kalpP, x: 236, y: 136, s: atis(8, 0.66) },
        ...[0, 1, 2, 3].map((i): Katman => ({ ...parca(`<circle r="25" fill="none" stroke="#FFFFFF" stroke-width="4"/>`, -28, -28, 56, 56), x: 134 + i * 56, y: 42, o: arada(i / 4, (i + 1) / 4, 0.03), s: (t) => 1 + 0.06 * Math.sin(t * 50) })),
      ],
    });
  },
  "iy-olay-yeri": () => {
    const sure = 9000;
    const ax = surusHazirla([[0, 460, 0], [0.45, 276, 0], [1, 276, 0]], 20).x;
    return film({
      sureMs: sure, bekleMs: 600, perde: true,
      zemin: yanZemin("aksam", false, 3, 190) + agacYan(18, YOL - 4, 1.1) + golge(150, 182, 14),
      katmanlar: [
        { ...yanTasit("otomobil", "#5B9BD0"), x: 60, y: 172, sx: -1 },
        { ...cakarYan("#FFA62B", 15), x: 116, y: 156, o: yanipSonme(sure) }, { ...cakarYan("#FFA62B", 15), x: 7, y: 156, o: yanipSonme(sure) },
        { ...parca(reflektor, -19, -32, 38, 34), x: 186, y: 182, s: 1.1 },
        duran(KISI.ilkYardimci, 146, 180, 0.96, 1, { elOn: [9, -86], elArka: [20, -58] }, -2),
        { x: ax, y: 170, sx: -0.92, sy: 0.92, alt: [yanTasit("ambulans", B), { ...cakarYan("#3F8CFF", 24), x: 10, y: -62, o: yanipSonme(sure, 0, 1, 420) }] },
      ],
    });
  },
  "iy-tyd": () => {
    const f = ilkYardimFilmi("tyd-30-2", TYD, false);
    return film({
      sureMs: f.sureMs,
      zemin: gokyuzu(W, 104, "gunduz") + gunes(320, 30, 12, "gunduz") + bulutYan(226, 36, 0.9) + tepeler(W, 106, "gunduz") + `<rect y="104" width="${W}" height="86" fill="#84BA70"/>` + agacYan(26, 132, 1.5) + agacYan(330, 130, 1.4, false, true) + `<path d="M0 126Q180 116 ${W} 128V136Q180 124 0 134Z" fill="#D9C7A0"/>` + golge(190, 167, 92),
      katmanlar: [...f.katmanlar, { ...kalpP, x: 60, y: 52, s: atis(36, 1) }],
    });
  },
  "iy-tikanma": () => {
    const f = ilkYardimFilmi("heimlich", TYD, false);
    return film({
      sureMs: f.sureMs, bekleMs: f.bekleMs, perde: true,
      zemin: oda(W, H, 158, false, null) + `<g transform="translate(64 184)">${golge(0, 0, 52)}<path d="M-6 0V-58H6V0Z" fill="#7A5230"/><path d="M-22 0H22" stroke="#7A5230" stroke-width="6" stroke-linecap="round"/><rect x="-56" y="-64" width="112" height="9" rx="4" fill="#A8743F"/><path d="M-56 -64H56V-52L42 -46L28 -52L14 -46L0 -52L-14 -46L-28 -52L-42 -46L-56 -52Z" fill="#F4F1E8"/><ellipse cx="-14" cy="-67" rx="24" ry="4.6" fill="#FFFFFF" stroke="#CFD6DB" stroke-width="1.2"/><path d="M-30 -68Q-26 -78 -14 -77Q-2 -78 2 -68Z" fill="#B5532C"/><path d="M30 -64V-84H42V-64Z" fill="#9CD3EE" opacity="0.8"/><rect x="31" y="-76" width="10" height="12" fill="#5AA9D6" opacity="0.6"/></g>`,
      katmanlar: [{ x: 58, y: 1, s: 0.86, alt: f.katmanlar }],
    });
  },
  "iy-kanama-sok": () => {
    const sar = iz([[0.42, 0], [0.8, 1]]);
    const bas = (t: number) => (t < 0.42 ? 2.6 * Math.sin(t * Math.PI * 2 * 7) : 0);
    const cekil = iz([[0.38, 0], [0.48, 1]]);
    return film({
      sureMs: 9000, bekleMs: 900, perde: true,
      zemin:
        `<defs>${gecisli("kz", "d", [[0, "#F5CBC4"], [1, "#EBAFA6"]])}</defs><rect width="${W}" height="${H}" fill="url(#kz)"/><circle cx="60" cy="30" r="80" fill="#FFFFFF" opacity="0.14"/><circle cx="320" cy="170" r="96" fill="#FFFFFF" opacity="0.14"/>` +
        `<path d="M-10 74Q60 66 120 76L286 88Q300 90 300 104Q300 118 286 120L120 142Q60 154 -10 152Z" fill="#DDA077"/><path d="M-10 128Q60 134 120 124L290 108Q300 112 286 120L120 142Q60 154 -10 152Z" fill="#000000" opacity="0.08"/>` +
        `<path d="M284 86Q306 78 326 84L350 90Q358 94 352 100L322 98L354 106Q360 111 353 116L322 110L346 121Q350 127 342 129L314 120Q296 126 284 120Z" fill="#DDA077"/><path d="M284 88Q292 68 306 64Q314 64 312 72L302 90Z" fill="#DDA077"/><path d="M-10 66H54Q62 110 54 160H-10Z" fill="#5B9BD0"/><path d="M46 66H54Q62 110 54 160H46Q54 110 46 66Z" fill="#000000" opacity="0.12"/>` +
        `<path d="M164 88Q176 80 190 90Q200 100 188 110Q174 116 164 106Q156 96 164 88Z" fill="#C2261F"/>`,
      katmanlar: [
        { ...parca(`<rect x="-28" y="-24" width="56" height="48" rx="5" fill="#FBFCFD" stroke="#D5DBE0" stroke-width="1.4"/><path d="M-20 -14H20M-20 -5H20M-20 4H20M-20 13H20" stroke="#E3E8EC" stroke-width="1.6"/><path d="M-10 -8Q0 -14 10 -6Q14 4 4 9Q-10 11 -12 2Z" fill="#D8342B" opacity="0.5"/>`, -30, -26, 60, 52), x: 176, y: 99 },
        // Sargı: turlar art arda gelir
        ...[0, 1, 2, 3, 4].map((i): Katman => ({ ...parca(`<path d="M-9 -34Q-2 -38 9 -33L13 33Q2 38 -7 34Z" fill="${i % 2 ? "#F1ECDD" : "#FAF6EA"}" stroke="#CFC8B4" stroke-width="1.4"/>`, -14, -40, 30, 80), x: 146 + i * 15, y: 104, s: 1.02 - i * 0.035, o: (t) => sinirla(sar(t) * 5 - i, 0, 1) })),
        // Bastıran el
        { ...parca(`<path d="M20 -120L62 -120L44 -34Q46 -8 34 2Q24 12 -14 10Q-30 8 -30 0Q-30 -7 -20 -8H-30Q-42 -9 -42 -17Q-42 -24 -32 -25L-10 -27Q4 -30 8 -42Z" fill="#F0C09A"/><path d="M-20 -8H4M-30 -17H0" stroke="#C98F66" stroke-width="2" stroke-linecap="round"/><path d="M12 -120H70L54 -66H16Z" fill="#E9EDF1"/><path d="M16 -74H56L54 -66H16Z" fill="#D8403A"/>`, -44, -122, 116, 134), x: (t) => 178 + 60 * cekil(t), y: (t) => 104 + bas(t) - 120 * cekil(t), o: (t) => 1 - sinirla((cekil(t) - 0.6) / 0.4, 0, 1) },
        { ...hapParca("Baskı uygula", K, 13), x: 302, y: 30, o: arada(0, 0.42, 0.03) }, { ...hapParca("Sargıyla sar", Y, 13), x: 302, y: 30, o: arada(0.45, 2, 0.03) },
      ],
    });
  },
  "iy-kirik-yanik": () => {
    const su: Katman[] = [
      parca(`<defs>${gecisli("su", "y", [[0, "#7CC4EA"], [0.35, "#D3EEFB"], [0.7, "#9BD5F2"], [1, "#6BB6E0"]])}</defs><path d="M252 60H260Q271 60 271 62Q269 80 270 99Q262 104 253 99Q255 80 251 62Z" fill="url(#su)" opacity="0.92"/>`, 248, 58, 26, 46),
      ...[0, 1, 2].map((i): Katman => { const u = (t: number) => (t * 8 + i / 3) % 1; return { ...parca(`<rect x="-1.1" y="-7" width="2.2" height="14" rx="1.1" fill="#FFFFFF"/>`, -2, -8, 4, 16), x: 257 + i * 4, y: (t) => 68 + 24 * u(t), o: (t) => 0.9 * Math.sin(Math.PI * u(t)) }; }),
    ];
    const damla = (i: number): Katman => {
      const u = (t: number) => (t * 6 + i / 6) % 1;
      const yon = i % 2 ? 1 : -1;
      return { ...parca(`<circle r="3" fill="#8FD0F0"/>`, -4, -4, 8, 8), x: (t) => 262 + yon * (12 + 34 * u(t)), y: (t) => 116 + 70 * u(t) ** 2 - 16 * u(t), o: (t) => 1 - u(t) ** 3 };
    };
    return film({
      sureMs: 6000,
      zemin:
        `<rect width="${W}" height="${H}" fill="#DCE9F0"/><rect width="178" height="${H}" fill="#F3DFC6"/><rect x="176" width="4" height="${H}" fill="#FFFFFF"/>` +
        // Kol askısı
        `<path d="M34 190Q34 118 62 106L78 98Q90 108 102 98L118 106Q146 118 146 190Z" fill="#5B9BD0"/><path d="M80 82V100Q90 110 100 100V82Z" fill="#C99A75"/><g transform="translate(90 62)">${basOn({ ten: KISI.hasta.ten, sac: KISI.hasta.sac, sacTuru: "kisa" })}</g>` +
        `<path d="M74 100L52 142M106 100L142 150" stroke="#F4F1E8" stroke-width="8" stroke-linecap="round"/>` + uzuv([[132, 122], [140, 162], [84, 150]], [24, 21, 17], "#4E8ABD", 0.14) + eller(72, 147, KISI.hasta.ten, 9) + `<path d="M150 146Q152 176 134 178L62 164Q54 152 62 140L136 148Z" fill="#F4F1E8" stroke="#CFC8B4" stroke-width="1.6"/><path d="M70 158L138 170" stroke="#CFC8B4" stroke-width="1.6"/>` +
        // Musluk ve lavabo
        `<path d="M200 30H240Q262 30 262 54V60H250V54Q250 44 240 44H200Z" fill="#AEB8C2"/><path d="M200 33H240Q256 33 259 48" stroke="#FFFFFF" stroke-opacity="0.7" stroke-width="3" fill="none"/><rect x="216" y="14" width="24" height="9" rx="4" fill="#7C8894"/><rect x="225" y="20" width="6" height="12" fill="#8D969F"/><rect x="190" y="24" width="12" height="28" rx="3" fill="#8D969F"/><path d="M186 158H352L340 190H198Z" fill="#F8FAFB"/><path d="M186 158H352V164H186Z" fill="#C9D3DA"/>`,
      katmanlar: [
        ...su,
        parca(`<path d="M360 98L300 98Q284 96 272 98L236 100Q226 102 228 109Q230 114 240 113L262 112L230 118Q222 121 225 127Q228 131 238 129L268 124Q290 130 308 126L360 130Z" fill="#EDB98F"/><path d="M240 113L268 111M238 129L272 121" stroke="#C98F66" stroke-width="1.8" stroke-linecap="round" fill="none"/><path d="M258 98Q270 93 282 98Q286 105 276 108Q262 109 258 98Z" fill="#E5533F" opacity="0.75"/><path d="M322 90H360V138H322Q328 114 322 90Z" fill="#E0774B"/>`, 220, 86, 140, 56),
        ...[0, 1, 2, 3, 4, 5].map(damla),
      ],
    });
  },
  "iy-bilinc-tasima": () => {
    const s = 1.02;
    const x = iz([[0, -70], [1, 300]], (u) => u);
    const L = 124;
    const f = (d: number) => (t: number) => x(t) + d;
    const yatan = kuklaCiz(KISI.hasta, { kalca: [0, -47], omuz: [0, -77], bas: 0, elOn: [-1, -48], elArka: [-3, -49], bilekOn: [-2, -4], bilekArka: [-1, -4], ayakOn: 8, ayakArka: 14 }, "kapali");
    return film({
      sureMs: 9000, perde: true,
      zemin: yanZemin("gunduz", true, 21) + koy(yanTasit("ambulans", B), 300, 162, 1.06),
      katmanlar: [
        { ...cakarYan("#3F8CFF", 24), x: 309, y: 96, o: yanipSonme(9000, 0, 1, 420) },
        yuruyen(KISI.ilkYardimci, f(-L / 2 - 4), 182, s, 1, { el: { elOn: [13, -46], elArka: [15, -46] } }),
        { x, y: (t) => 134 + 1.2 * Math.sin(t * 60), alt: [parca(`<path d="M-${L / 2 + 2} 1H${L / 2 + 2}" stroke="#59636D" stroke-width="4.6" stroke-linecap="round"/><rect x="-${L / 2 - 10}" y="-3" width="${L - 20}" height="5" rx="2" fill="#E0761E"/><g transform="translate(50 -11.4) rotate(-90)">${yatan}</g><path d="M-6 -4Q-6 -21 6 -21L44 -17Q50 -10 48 -3Z" fill="#F0B65A"/><path d="M-26 -19V-2M20 -20V-2" stroke="#2B3138" stroke-width="3"/>`, -L / 2 - 6, -30, L + 12, 38)] },
        yuruyen({ ...KISI.usta, ust: KISI.ilkYardimci.ust, serit: "#D8403A", biyik: false }, f(L / 2 + 16), 182, s, 1, { faz: 0.5, el: { elOn: [-13, -46], elArka: [-11, -46] } }),
      ],
    });
  },

  // ---------------- Motor ve araç tekniği ----------------
  "mt-motor-calisma": () => {
    const [CY, R, Lb, KAFA] = [150, 17, 50, 46];
    const X = [78, 146, 214, 282];
    const FAZ = [0, 0.75, 0.25, 0.5]; // 1-3-4-2 ateşleme sırası
    const tur = 3;
    const th = (t: number, i: number) => ((t * tur + FAZ[i]) % 1) * Math.PI * 4;
    const pim = (t: number, i: number) => CY - (R * Math.cos(th(t, i)) + Math.sqrt(Lb * Lb - (R * Math.sin(th(t, i))) ** 2));
    const z = (t: number, i: number) => (t * tur + FAZ[i]) % 1;
    const govde =
      `<defs>${gecisli("bg", "d", [[0, "#2A343F"], [1, "#151B21"]])}${gecisli("bl", "d", [[0, "#7C8894"], [1, "#56616D"]])}</defs><rect width="${W}" height="${H}" fill="url(#bg)"/><path d="M34 34Q34 22 46 22H314Q326 22 326 34V124L336 134V170Q336 180 326 180H34Q24 180 24 170V134L34 124Z" fill="url(#bl)"/>` +
      `<rect x="30" y="128" width="300" height="46" rx="8" fill="#1B2229"/>` + X.map((x) => `<rect x="${x - 27}" y="${KAFA}" width="54" height="86" fill="#1B2229"/><path d="M${x - 27} ${KAFA}V130M${x + 27} ${KAFA}V130" stroke="#DDE2E6" stroke-width="1.6"/><rect x="${x - 3}" y="14" width="6" height="26" rx="1.6" fill="#F4F6F8"/><rect x="${x - 5}" y="28" width="10" height="8" fill="#AEB6BE"/><path d="M${x} 40V48" stroke="#DDE2E6" stroke-width="3"/>`).join("") + `<path d="M44 30H316" stroke="#FFFFFF" stroke-opacity="0.18" stroke-width="3" stroke-linecap="round"/>`;
    const gaz = (i: number, renk: string, c: number): Katman => ({ ...parca(`<rect x="-26" y="0" width="52" height="60" fill="${renk}"/>`, -26, 0, 52, 60), x: X[i], y: KAFA, sy: (t) => Math.max(0.02, (pim(t, i) - 13 - KAFA) / 60), o: (t) => (Math.floor(z(t, i) * 4) === c ? 0.9 : 0) });
    return film({
      sureMs: 7200, zemin: govde,
      katmanlar: [
        parca(`<rect x="36" y="${CY - 6}" width="288" height="12" rx="4" fill="#8D969F"/>`, 34, CY - 8, 292, 16),
        ...X.flatMap((x, i): Katman[] => [
          gaz(i, "#7FC0EA", 0), gaz(i, "#7C7BE0", 1), gaz(i, "#F58A2E", 2), gaz(i, "#8B8F94", 3),
          { ...parca(`<path d="M-7 0L-5 -${R + 4}Q0 -${R + 10} 5 -${R + 4}L7 0Q20 4 17 16Q0 27 -17 16Q-20 4 -7 0Z" fill="#A3ADB7" stroke="#3C434B" stroke-width="1"/><circle r="6" fill="#DDE2E6"/>`, -22, -30, 44, 54), x, y: CY, a: (t) => (th(t, i) * 180) / Math.PI },
          { ...parca(`<path d="M-3.4 0L-4.6 ${Lb}H4.6L3.4 0Z" fill="#DDE2E6" stroke="#59636D" stroke-width="0.8"/><circle cy="${Lb}" r="6.6" fill="#DDE2E6" stroke="#59636D"/><circle cy="${Lb}" r="3" fill="#59636D"/>`, -8, -4, 16, Lb + 12), x, y: (t) => pim(t, i), a: (t) => (-Math.asin((R * Math.sin(th(t, i))) / Lb) * 180) / Math.PI },
          { ...parca(`<defs>${gecisli("p", "y", [[0, "#8D969F"], [0.3, "#F4F6F8"], [0.7, "#C2C9D0"], [1, "#7C858E"]])}</defs><path d="M-25.6 -13H25.6V10Q25.6 12 23 12H12Q8 4 0 4Q-8 4 -12 12H-23Q-25.6 12 -25.6 10Z" fill="url(#p)"/><path d="M-25.6 -8.6H25.6M-25.6 -4.6H25.6" stroke="#48515B" stroke-width="1.4"/><circle r="3" fill="#48515B"/>`, -26, -14, 52, 27), x, y: (t) => pim(t, i) },
          { ...parca(`<defs>${yuvarlakGecis("a", [[0, "#FFFFFF"], [0.35, "#FFE38A", 0.9], [1, "#F2652B", 0]])}</defs><circle r="24" fill="url(#a)"/>`, -24, -2, 48, 26), x, y: KAFA, o: (t) => sinirla(1 - Math.abs(z(t, i) - 0.53) / 0.06, 0, 1) },
        ]),
      ],
    });
  },
  "mt-yaglama-sogutma": () => {
    const sicak = [[196, 58], [104, 58], [104, 62]] as const;
    const soguk = [[104, 142], [104, 148], [196, 148]] as const;
    const borular = `<path d="M210 58H96" stroke="#8E2A24" stroke-width="15" stroke-linecap="round"/><path d="M210 58H96" stroke="#D8504A" stroke-width="10" stroke-linecap="round"/><path d="M210 148H96" stroke="#1D4E86" stroke-width="15" stroke-linecap="round"/><path d="M210 148H96" stroke="#3F8CD6" stroke-width="10" stroke-linecap="round"/>`;
    const radyator = `<defs>${gecisli("rd", "d", [[0, "#D8504A"], [0.5, "#8E6FB0"], [1, "#3F8CD6"]])}</defs><rect x="28" y="40" width="72" height="126" rx="6" fill="#2B3138"/><rect x="35" y="50" width="58" height="106" fill="url(#rd)"/>${Array.from({ length: 12 }, (_, i) => `<path d="M35 ${54 + i * 8.8}H93" stroke="#14181D" stroke-opacity="0.45" stroke-width="2"/>`).join("")}<rect x="54" y="32" width="20" height="10" rx="3" fill="#59636D"/>`;
    const motor = `<g transform="translate(258 104)"><path d="M-52 -58H40L52 -46V44L40 56H-52Q-60 56 -60 48V-50Q-60 -58 -52 -58Z" fill="#7C8894"/><path d="M-60 -34H52" stroke="#56616D" stroke-width="4"/><rect x="-48" y="-72" width="84" height="16" rx="5" fill="#D9601A"/><path d="M-40 -66H20" stroke="#FFFFFF" stroke-opacity="0.35" stroke-width="3" stroke-linecap="round"/>${[-38, -14, 10, 34].map((x) => `<rect x="${x - 9}" y="-26" width="18" height="44" rx="4" fill="#4A545E"/><rect x="${x - 6}" y="-23" width="12" height="38" rx="3" fill="#5AA9D6" opacity="0.5"/>`).join("")}<path d="M-50 28H46V50Q46 66 34 66H-38Q-50 66 -50 50Z" fill="#48515B"/><path d="M-44 44H40V50Q40 60 32 60H-36Q-44 60 -44 50Z" fill="#C98A1B"/></g>`;
    return film({
      sureMs: 7000, zemin: garaj(false, false) + golge(64, 170, 46) + golge(258, 173, 66) + `<path d="M138 103H200" stroke="#3C434B" stroke-width="9"/><path d="M138 101H200" stroke="#8D969F" stroke-width="3"/>` + borular + radyator + motor,
      katmanlar: [
{ x: 136, y: 103, sx: 0.42, alt: [{ ...parca([0, 60, 120, 180, 240, 300].map((a) => `<path d="M-5 -6Q-13 -24 -7 -37Q4 -41 11 -34Q10 -18 5 -6Z" fill="#DDE2E6" stroke="#59636D" stroke-width="1.4" transform="rotate(${a})"/>`).join("") + `<circle r="10" fill="#59636D"/><circle r="4" fill="#AEB6BE"/>`, -44, -44, 88, 88), a: (t) => t * 360 * 14 }] },
        ...[0, 0.33, 0.66].map((f) => akisNokta(sicak, "#FFC2B8", f, 5)), ...[0, 0.33, 0.66].map((f) => akisNokta(soguk, "#C9E8FA", f, 5)),
        ...[0, 1].map((i): Katman => ({ ...parca(`<path d="M0 -8Q5.4 -1 5.4 2.6A5.4 5.4 0 0 1 -5.4 2.6Q-5.4 -1 0 -8Z" fill="#E0A126"/>`, -7, -10, 14, 20), x: 236 + i * 44, y: (t) => 122 + 24 * ((t * 5 + i * 0.5) % 1) ** 2, o: (t) => sinirla(6 * (1 - ((t * 5 + i * 0.5) % 1)), 0, 1) })),
      ],
    });
  },
  "mt-yakit-atesleme": () => {
    const renkler: Array<[string, string]> = [["#0D0F12", "Siyah"], ["#5C8AD2", "Mavi"], ["#FFFFFF", "Beyaz"]];
    const puf = (r: number, i: number): Katman => {
      const u = (t: number) => (t * 12 + i / 5) % 1;
      const o = arada(r === 0 ? -1 : r / 3, r === 2 ? 2 : (r + 1) / 3, 0.03);
      return { ...parca(`<path d="M-16 6Q-24 4 -22 -4Q-21 -11 -13 -11Q-9 -20 1 -18Q10 -20 13 -11Q22 -11 22 -2Q22 6 14 8Q6 14 -2 11Q-10 14 -16 6Z" fill="${renkler[r][0]}"/>`, -25, -22, 50, 38), x: (t) => 96 - 86 * u(t), y: (t) => 158 - 44 * u(t) ** 1.4 + (i % 2) * 6, s: (t) => 0.3 + 1.15 * u(t), o: (t) => o(t) * 0.86 * (1 - u(t)) };
    };
    return film({
      sureMs: 9000, zemin: garaj() + golge(214, 176, 100),
      katmanlar: [
        ...[0, 1, 2].flatMap((r) => [0, 1, 2, 3, 4].map((i) => puf(r, i))),
        { ...parca(`<rect x="-16" y="-3" width="24" height="7" rx="3" fill="#8D969F"/><rect x="-18" y="-3" width="5" height="7" rx="2" fill="#22262B"/>`, -19, -4, 28, 9), x: 112, y: 162 },
        { ...yanTasit("otomobil", "#D8342B"), x: 206, y: (t) => 176 + 0.5 * Math.sin(t * 400), s: 1.62 },
        ...renkler.map(([c, ad], r): Katman => ({ ...hapParca(`${ad} duman`, r === 2 ? "#8A97A3" : c, 14), x: 190, y: 38, o: arada(r === 0 ? -1 : r / 3, r === 2 ? 2 : (r + 1) / 3, 0.03) })),
      ],
    });
  },
  "mt-aktarma": () => {
    const [r1, r2, r3] = [54, 34, 44];
    const [d1, d2, d3] = [24, 15, 20];
    const tur = 2;
    const [x1, y1] = [74, 112];
    const a12 = -24;
    const m = (r1 + r2 - 4) as number;
    const [x2, y2] = [x1 + Math.cos((a12 * Math.PI) / 180) * m, y1 + Math.sin((a12 * Math.PI) / 180) * m];
    const a23 = 28;
    const m2 = r2 + r3 - 4;
    const [x3, y3] = [x2 + Math.cos((a23 * Math.PI) / 180) * m2, y2 + Math.sin((a23 * Math.PI) / 180) * m2];
    // Dişler birbirinin boşluğuna girsin: ilk açılar temas doğrultusuna göre hesaplanır
    const b2 = a12 + 180 - 180 / d2 + (d1 / d2) * a12;
    const b3 = a23 + 180 - 180 / d3 + (d2 / d3) * (a23 - b2);
    // Topuz her geçişte boş konumdan döner: 1, 2, 3, 4
    const kolY = iz([[0.12, 48], [0.2, 76], [0.4, 76], [0.44, 60], [0.49, 60], [0.53, 48], [0.7, 48], [0.78, 76], [0.88, 76], [0.92, 60], [0.96, 60], [1, 48]]);
    const kolX = iz([[0.44, 284], [0.49, 306], [0.92, 306], [0.96, 284]]);
    return film({
      sureMs: 8000,
      zemin: `<defs>${gecisli("ab", "d", [[0, "#2A343F"], [1, "#151B21"]])}${yuvarlakGecis("ai", [[0, "#F0B323", 0.22], [1, "#F0B323", 0]])}</defs><rect width="${W}" height="${H}" fill="url(#ab)"/><circle cx="130" cy="96" r="130" fill="url(#ai)"/>` +
        `<g transform="translate(306 62)"><rect x="-40" y="-46" width="80" height="92" rx="14" fill="#0F1318" stroke="#4A545E" stroke-width="2"/><path d="M-22 -18V18M0 -18V18M22 -18V18M-22 0H22" stroke="#59636D" stroke-width="6" stroke-linecap="round"/>${[["1", -22, -29], ["3", 0, -29], ["5", 22, -29], ["2", -22, 38], ["4", 0, 38], ["R", 22, 38]].map(([s, x, y]) => yazi(x as number, y as number, s as string, 11, "#E8ECEF")).join("")}</g>`,
      katmanlar: [
        { ...disli(r1, d1, "#D9812B"), x: x1, y: y1, a: (t) => 360 * tur * t },
        { ...disli(r2, d2, "#8FA3B3", 4), x: x2, y: y2, a: (t) => b2 - 360 * tur * t * (d1 / d2) },
        { ...disli(r3, d3, "#4F86B8"), x: x3, y: y3, a: (t) => b3 + 360 * tur * t * (d1 / d3) },
        { ...parca(`<circle r="11" fill="#000000" opacity="0.4" cx="1.4" cy="2"/><circle r="10" fill="#F2652B"/><path d="M-5 -4Q-2 -7 2 -6.4" stroke="#FFFFFF" stroke-opacity="0.7" stroke-width="2" fill="none" stroke-linecap="round"/>`, -12, -12, 26, 28), x: kolX, y: kolY, s: 0.86 },
      ],
    });
  },
  "mt-fren": () => {
    const fren = iz([[0.3, 0], [0.38, 1], [0.8, 1], [0.86, 0]]);
    const hiz = iz([[0.32, 1], [0.7, 0], [0.86, 0], [1, 1]]);
    let top = 0;
    const N = 500;
    const yol = [0];
    for (let i = 1; i <= N; i++) yol.push((top += hiz(i / N)));
    const a = (t: number) => (yol[Math.min(N, Math.round(t * N))] / top) * 360 * 6;
    const delik = Array.from({ length: 24 }, (_, i) => `<circle cx="${n(Math.cos((i * Math.PI) / 12) * (i % 2 ? 56 : 46))}" cy="${n(Math.sin((i * Math.PI) / 12) * (i % 2 ? 56 : 46))}" r="3" fill="#48515B"/>`).join("");
    return film({
      sureMs: 8000,
      zemin: garaj(false, false) + golge(140, 182, 70),
      katmanlar: [
        { ...parca(`<defs>${yuvarlakGecis("ds", [[0.3, "#8D969F"], [0.6, "#DDE2E6"], [1, "#9AA4AE"]])}</defs><circle r="70" fill="url(#ds)" stroke="#59636D" stroke-width="2"/>${delik}<circle r="33" fill="#4A545E"/><circle r="30" fill="#7C8894"/>${[0, 72, 144, 216, 288].map((x) => `<circle cx="${n(Math.cos((x * Math.PI) / 180) * 20)}" cy="${n(Math.sin((x * Math.PI) / 180) * 20)}" r="4" fill="#2B3138"/>`).join("")}<circle r="9" fill="#2B3138"/>`, -72, -72, 144, 144), x: 140, y: 108, a },
        { ...parca(`<defs>${yuvarlakGecis("k", [[0.45, "#FF5A2B", 0], [0.72, "#FF5A2B", 0.8], [1, "#FF8A3B", 0.25]])}</defs><circle r="70" fill="url(#k)"/>`, -70, -70, 140, 140), x: 140, y: 108, o: (t) => 0.75 * iz([[0.36, 0], [0.66, 1], [0.84, 0.5], [1, 0]])(t) },
        { ...parca(`<path d="M-26 -44Q0 -62 26 -44L20 -22Q0 -34 -20 -22Z" fill="#D8342B"/><path d="M-20 -42Q0 -54 20 -42" stroke="#FFFFFF" stroke-opacity="0.45" stroke-width="3" fill="none" stroke-linecap="round"/>${yazi(0, -34, "FREN", 9, B)}`, -28, -60, 56, 42), x: 140, y: (t) => 83 + 3 * fren(t), s: 1.2 },
        ...[0, 1, 2, 3, 4, 5].map((i): Katman => { const u = (t: number) => (t * 16 + i / 6) % 1; return { ...parca(`<circle r="2" fill="#FFD23F"/>`, -3, -3, 6, 6), x: (t) => 172 + (20 + i * 7) * u(t), y: (t) => 50 - (14 - i * 5) * u(t) + 34 * u(t) ** 2, o: (t) => (fren(t) > 0.8 && hiz(t) > 0.1 ? 1 - u(t) : 0) }; }),
        { ...parca(`<path d="M-4 -86H8L12 -8H-8Z" fill="#59636D"/><rect x="-22" y="-14" width="44" height="26" rx="5" fill="#2B3138"/><path d="M-16 -8H16M-16 -1H16M-16 6H16" stroke="#7C8894" stroke-width="2.6" stroke-linecap="round"/>`, -24, -88, 48, 102), x: 290, y: 116, a: (t) => 14 - 26 * fren(t) },
        { ...parca(`<path d="M-52 -20L-120 -190H-60L-8 -20Z" fill="#2B4A78"/><path d="M-24 -26L-80 -176" stroke="#FFFFFF" stroke-opacity="0.16" stroke-width="5"/><path d="M-50 -20Q-50 -28 -42 -28H-4Q0 -10 26 -6Q42 -4 44 10H-50Z" fill="#7A4B2C"/><path d="M-50 6H44V14H-50Z" fill="#F4F1E8"/><path d="M-6 -22L6 -26M0 -14L12 -19" stroke="#F4F1E8" stroke-width="2.4" stroke-linecap="round"/>`, -122, -192, 170, 208), x: (t) => 316 - 18 * fren(t), y: (t) => 112 + 6 * fren(t), sx: -0.72, sy: 0.72, a: (t) => 24 - 16 * fren(t) },
      ],
    });
  },
  "mt-elektrik-aku": () => {
    const yanik = iz([[0.16, 0], [0.24, 1], [0.9, 1], [0.97, 0]]);
    const arti = [[92, 80], [92, 26], [324, 26], [324, 143], [292, 143]] as const;
    const eksi = [[276, 154], [276, 173], [230, 173], [230, 48], [160, 48], [160, 80]] as const;
    return film({
      sureMs: 8000,
      zemin: `<defs>${gecisli("eb", "d", [[0, "#2F3C49"], [1, "#171E25"]])}${gecisli("ak", "d", [[0, "#3E4B5C"], [1, "#222B35"]])}</defs><rect width="${W}" height="${H}" fill="url(#eb)"/><rect y="158" width="${W}" height="32" fill="#11161B"/>` + golge(126, 166, 78) +
        `<path d="M160 86V54Q160 48 166 48H224Q230 48 230 54V167Q230 173 236 173H270Q276 173 276 167V150" fill="none" stroke="#111417" stroke-width="7"/><path d="M160 86V54Q160 48 166 48H224Q230 48 230 54V167Q230 173 236 173H270Q276 173 276 167V150" fill="none" stroke="#3C434B" stroke-width="4"/>` +
        `<path d="M92 86V32Q92 26 98 26H318Q324 26 324 32V137Q324 143 318 143H288" fill="none" stroke="#8E1F1A" stroke-width="7"/><path d="M92 86V32Q92 26 98 26H318Q324 26 324 32V137Q324 143 318 143H288" fill="none" stroke="#E5443B" stroke-width="4"/>` +
        `<rect x="54" y="90" width="146" height="76" rx="7" fill="url(#ak)"/><rect x="50" y="86" width="154" height="16" rx="5" fill="#4E5D70"/><rect x="82" y="76" width="20" height="13" rx="3" fill="#D8342B"/><rect x="150" y="76" width="20" height="13" rx="3" fill="#7C8894"/>${yazi(92, 128, "+", 26, "#FF6A5C")}${yazi(160, 126, "–", 26, "#C4CDD5")}<rect x="100" y="132" width="52" height="24" rx="5" fill="#F0B323"/>${yazi(126, 149, "12 V", 14, KOYU)}` +
        `<rect x="262" y="134" width="28" height="18" rx="3" fill="#8D969F"/><path d="M262 140H290M262 146H290" stroke="#59636D" stroke-width="2"/><path d="M276 70A30 30 0 0 1 292 126L290 136H262L260 126A30 30 0 0 1 276 70Z" fill="#DCE9F0" opacity="0.35" stroke="#C4D3DB" stroke-width="1.6"/><path d="M268 134V108L272 102L276 108L280 102L284 108V134" fill="none" stroke="#8D969F" stroke-width="2"/>`,
      katmanlar: [
        { ...parca(`<defs>${yuvarlakGecis("i", [[0, "#FFF6CF", 0.95], [0.3, "#FFD76A", 0.6], [1, "#FFD76A", 0]])}</defs><circle r="72" fill="url(#i)"/><path d="M-8 34V8L-4 2L0 8L4 2L8 8V34" fill="none" stroke="#FFFFFF" stroke-width="2.8"/>`, -72, -72, 144, 144), x: 276, y: 100, o: yanik },
        ...[0, 0.2, 0.4, 0.6, 0.8].map((f): Katman => { const a = akisNokta(arti, "#FFD23F", f, 6, 4); const o = a.o as (t: number) => number; return { ...a, o: (t) => o(t) * yanik(t) }; }),
        ...[0, 0.17, 0.33, 0.5, 0.67, 0.83].map((f): Katman => { const a = akisNokta(eksi, "#7DD0F0", f, 5, 4); const o = a.o as (t: number) => number; return { ...a, o: (t) => o(t) * yanik(t) }; }),
      ],
    });
  },
  "mt-lastik-bakim": () => {
    const p = iz([[0.1, 0.12], [0.62, 0.55], [0.9, 0.55], [1, 0.12]]);
    const pomp = (t: number) => (t > 0.1 && t < 0.62 ? 0.5 - 0.5 * Math.cos(((t - 0.1) / 0.52) * Math.PI * 2 * 6) : 0);
    const kk = kukla({ ...KISI.usta, kisaKol: false }, (t) => { const u = pomp(t); return { kalca: [-7 - 2 * u, -46 + 3 * u], omuz: [6 + 2 * u, -72 + 6 * u], bas: 16, elOn: [20, -62 + 15 * u], elArka: [22, -62 + 15 * u], bilekOn: [-6, -4], bilekArka: [4, -4] }; });
    const lastik = `<circle r="58" fill="#17191D"/><circle r="55" fill="none" stroke="#2D3137" stroke-width="7" stroke-dasharray="7 4"/><circle r="38" fill="#8D969F"/><circle r="34" fill="#3C434B"/>${[0, 72, 144, 216, 288].map((a) => `<path d="M-4 -5L-7 -33H7L4 -5Z" fill="#E6EAED" transform="rotate(${a})"/>`).join("")}<circle r="8" fill="#AEB6BE"/><path d="M-44 -26A51 51 0 0 1 -18 -48" stroke="#FFFFFF" stroke-opacity="0.2" stroke-width="5" fill="none" stroke-linecap="round"/>`;
    return film({
      sureMs: 8000,
      zemin: garaj(true, false) + golge(216, 181, 50) + golge(80, 182, 32) + `<path d="M112 172Q140 186 158 176T186 160" fill="none" stroke="#14181D" stroke-width="5" stroke-linecap="round"/><path d="M96 180H128" stroke="#59636D" stroke-width="6" stroke-linecap="round"/><rect x="106" y="138" width="12" height="42" rx="3" fill="#D8342B"/><g transform="translate(314 126)">${kadran(38, ["0", "20", "40", "60"], 0.86)}${yazi(0, 25, "PSI", 8.4, "#9AA6B1")}</g>`,
      katmanlar: [
        { ...parca(lastik, -60, -60, 120, 120), x: 216, y: (t) => 122 + 2 * (0.55 - p(t)), sy: (t) => 0.955 + 0.045 * (p(t) / 0.55), sx: (t) => 1.02 - 0.02 * (p(t) / 0.55) },
        { ...ibre(38), x: 314, y: 126, a: (t) => ibreAci(p(t)) },
        { ...parca(`<path d="M0 0V40" stroke="#C9D0D6" stroke-width="4"/><path d="M-13 0H13" stroke="#22262B" stroke-width="6" stroke-linecap="round"/>`, -17, -4, 34, 46), x: 112, y: (t) => 104 + 19 * pomp(t) },
        { x: 84, y: 182, s: 1.28, alt: [...kk.arka, ...kk.govde, ...kk.on] },
      ],
    });
  },
  "mt-gosterge-guvenlik": () => {
    const sure = 9000;
    const lamba = (id: string, x: number, renk: string, bas: number, son: number): Katman => ({ ...parca(`<defs>${yuvarlakGecis("g", [[0, renk, 0.4], [1, renk, 0]])}</defs><circle r="26" fill="url(#g)"/><g transform="translate(-17 -17) scale(0.354)">${ikonYolu(id, renk)}</g>`, -27, -27, 54, 54), x, y: 152, o: arada(bas, son, 0.02) });
    const soluk = (id: string, x: number) => `<g transform="translate(${x - 17} 135) scale(0.354)" opacity="0.5">${ikonYolu(id, "#3A444E")}</g>`;
    const hiz = iz([[0, 0], [0.12, 1], [0.24, 0], [0.34, 0], [0.7, 0.46], [0.86, 0.5], [1, 0]]);
    const devir = iz([[0, 0], [0.12, 1], [0.24, 0], [0.32, 0.12], [0.46, 0.5], [0.5, 0.24], [0.66, 0.52], [0.7, 0.28], [0.86, 0.36], [1, 0]]);
    const idler: Array<[string, number, string, number, number]> = [["gs-yag", 96, "#FF4B40", 0, 0.34], ["gs-aku", 138, "#FF4B40", 0, 0.34], ["gs-fren", 180, "#FF4B40", 0, 0.42], ["gs-motor", 222, "#FFB52E", 0, 0.3], ["gs-kisa-far", 264, "#3BE07A", 0.44, 2]];
    return film({
      sureMs: sure, perde: true,
      zemin: `<defs>${gecisli("gp", "d", [[0, "#2B343E"], [1, "#11151A"]])}</defs><rect width="${W}" height="${H}" fill="url(#gp)"/><path d="M14 178Q6 20 96 14H264Q354 20 346 178Z" fill="#0A0D10" stroke="#3A444E" stroke-width="2.6"/><g transform="translate(100 78)">${kadran(52, ["0", "2", "4", "6", "8"], 0.8)}${yazi(0, 33, "x1000", 8.4, "#9AA6B1")}</g><g transform="translate(260 78)">${kadran(52, ["0", "50", "100", "150", "200"])}${yazi(0, 33, "km/s", 8.4, "#9AA6B1")}</g><rect x="160" y="54" width="40" height="52" rx="7" fill="#141B22" stroke="#2F3A45"/>${yazi(180, 80, "D", 21, "#7DD0F0")}${yazi(180, 97, "23 °C", 9, "#9AA6B1")}` + idler.map(([id, x]) => soluk(id, x)).join(""),
      katmanlar: [{ ...ibre(52), x: 100, y: 78, a: (t) => ibreAci(devir(t)) }, { ...ibre(52), x: 260, y: 78, a: (t) => ibreAci(hiz(t)) }, ...idler.map(([id, x, r, a, b]) => lamba(id, x, r, a === 0 ? -1 : a, b))],
    });
  },

  // ---------------- Trafik adabı ----------------
  "ad-temel-degerler": () => {
    const s = 0.9;
    const x = iz([[0, 400], [1, -50]], (u) => u);
    return film({
      sureMs: 12000,
      zemin: gecitZemini("aksam", 21) + koy(onArac("#2F6FD6"), 206, 146, 0.92),
      katmanlar: [
        { ...kalpP, x: 206, y: salinim(3, 46, 3), s: atis(12, 0.5) },
        yuruyen(KISI.yasli, x, 174, s, -1, { el: { elOn: [16, -48], elArka: [10, -52] } }),
        { ...parca(`<path d="M0 0L3 46" stroke="#7A5230" stroke-width="3.4" stroke-linecap="round"/><path d="M-6 0Q-5 -5 1 -3" fill="none" stroke="#7A5230" stroke-width="3.4" stroke-linecap="round"/>`, -9, -8, 18, 58), x: (t) => x(t) - 17 * s, y: (t) => 130 - 2 * Math.abs(Math.sin(t * 60)), a: (t) => 9 * Math.sin((x(t) / (ADIM_YOLU * s)) * Math.PI * 2) },
        yuruyen(KISI.kadin, (t) => x(t) + 30, 176, s, -1, { faz: 0.12, el: { elOn: [17, -58] } }),
      ],
    });
  },
  "ad-ofke-stres": () => {
    const nefes = (t: number) => 0.5 - 0.5 * Math.cos(t * Math.PI * 4);
    return film({
      sureMs: 9000,
      zemin:
        gokyuzu(W, 100, "aksam") + gunes(290, 36, 13, "aksam") + tepeler(W, 102, "aksam") + `<rect y="100" width="${W}" height="90" fill="#6B7A52"/><path d="M150 100H210L330 190H30Z" fill="#4B525B"/><path d="M180 104V112M180 122V136" stroke="${RENK.cizgi}" stroke-width="4"/>` +
        `<path d="M0 0H26Q58 60 40 190H0ZM${W} 0H${W - 26}Q${W - 58} 60 ${W - 40} 190H${W}Z" fill="#1B2026"/><rect width="${W}" height="13" fill="#1B2026"/><path d="M160 12H200V20Q200 34 186 34H174Q160 34 160 20Z" fill="#2B3138"/><path d="M164 16H196V20Q196 30 186 30H174Q164 30 164 20Z" fill="#7FA8C0"/><path d="M116 190V112Q116 92 138 92H222Q244 92 244 112V190Z" fill="#3E4B5C"/><rect x="157" y="58" width="46" height="40" rx="14" fill="#4E5D70"/>`,
      katmanlar: [
        { ...parca(egitmenBustu("deniz", "kapali"), -46, -58, 92, 106), x: 180, y: (t) => 142 - 1.6 * nefes(t), s: (t) => 1.16 + 0.02 * nefes(t) },
        { ...parca(`<path d="M0 0H22Q34 0 34 -10Q34 -18 26 -18Q20 -18 20 -12M0 9H40Q52 9 52 18Q52 26 44 26Q38 26 38 20" fill="none" stroke="#FFFFFF" stroke-width="5" stroke-linecap="round"/>`, -4, -22, 62, 52), x: (t) => 222 + 16 * ((t * 2 + 0.5) % 1), y: 116, o: (t) => { const u = (t * 2 + 0.5) % 1; return u < 0.5 ? Math.sin(Math.PI * u * 2) : 0; } },
        parca(`<circle cx="180" cy="220" r="62" fill="none" stroke="#14181D" stroke-width="13"/><path d="M118 214H242" stroke="#14181D" stroke-width="15"/><path d="M122 200A60 60 0 0 1 238 200" fill="none" stroke="#59636D" stroke-width="2"/>`, 108, 148, 144, 42),
      ],
    });
  },
  "ad-takip-mesafesi": () => {
    const don = 3;
    const sure = 9000;
    const [a, b] = [82, 284];
    return film({
      sureMs: sure,
      zemin: yanZemin("gunduz", false),
      katmanlar: [
        ...akanYol(don, "gunduz"),
        yanTasitKatmani("suv", "#2F6FD6", b, (t) => 176 + 0.5 * Math.sin(t * 100), yolFazi(don)),
        yanTasitKatmani("otomobil", "#F2652B", a, (t) => 176 + 0.5 * Math.sin(t * 94 + 1), yolFazi(don)),
        parca(`<path d="M146 152H220M146 144V160M220 144V160" stroke="#4FD88A" stroke-width="4" stroke-linecap="round"/>`, 142, 140, 82, 24),
        { ...hapParca("88", KOYU, 24), x: 183, y: 88, o: (t) => arada(0, 0.5, 0.06)((t * 2) % 1) * ((t * 2) % 1 < 0.06 ? ((t * 2) % 1) / 0.06 : 1) }, { ...hapParca("89", KOYU, 24), x: 183, y: 88, o: (t) => arada(0.5, 1.0001, 0.06)((t * 2) % 1) * ((t * 2) % 1 > 0.94 ? (1 - ((t * 2) % 1)) / 0.06 : 1) },
      ],
    });
  },
  "ad-alkol-yorgunluk": () => {
    const don = 5;
    const kapa = iz([[0, 0], [0.18, 0.3], [0.28, 0.05], [0.46, 0.72], [0.54, 0.3], [0.7, 1], [0.8, 1], [0.86, 0], [1, 0]]);
    const kay = (t: number) => 15 * Math.sin(t * Math.PI * 2) + 8 * Math.sin(t * Math.PI * 6);
    const cizgiler = [0, 1, 2, 3, 4].map((i): Katman => {
      const u = (t: number) => (t * don + i / 5) % 1;
      const d = (t: number) => 1 / (1 + (1 - u(t)) * 11);
      return { ...parca(`<rect x="-7" y="-14" width="14" height="28" fill="${RENK.cizgi}"/>`, -7, -14, 14, 28), x: (t) => 180 + kay(t), y: (t) => 94 + 88 * d(t), s: (t) => 1.1 * d(t), o: (t) => sinirla(u(t) * 8, 0, 1) };
    });
    return film({
      sureMs: 9000,
      zemin: gokyuzu(W, 94, "gece") + gunes(292, 30, 11, "gece") + tepeler(W, 96, "gece") + `<rect y="94" width="${W}" height="96" fill="#17281F"/><defs>${yuvarlakGecis("fh", [[0, "#FFF1B8", 0.28], [1, "#FFF1B8", 0]])}</defs><ellipse cx="180" cy="150" rx="150" ry="46" fill="url(#fh)"/>`,
      katmanlar: [
        { ...parca(`<path d="M172 94H188L440 198H-80Z" fill="#2A2F38"/><path d="M173 94L-62 198M187 94L422 198" stroke="${RENK.cizgi}" stroke-width="2.6" opacity="0.8"/><defs>${yuvarlakGecis("fi", [[0, "#FFF1B8", 0.26], [1, "#FFF1B8", 0]])}</defs><ellipse cx="180" cy="150" rx="150" ry="42" fill="url(#fi)"/>`, -80, 92, 520, 108), x: kay },
        ...cizgiler,
        { ...parca(`<path d="M-200 14Q-120 -16 0 -18Q120 -16 200 14V60H-200Z" fill="#11151A"/><path d="M-200 14Q-120 -16 0 -18Q120 -16 200 14" fill="none" stroke="#3A444E" stroke-width="2"/>`, -200, -20, 400, 80), x: 180, y: 172 },
        { ...parca(`<circle r="58" fill="none" stroke="#050709" stroke-width="14"/><circle r="58" fill="none" stroke="#2B3138" stroke-width="10"/><path d="M-54 -2H54M0 0V56" stroke="#2B3138" stroke-width="13"/><circle r="17" fill="#1B2026" stroke="#59636D" stroke-width="1.6"/>` + [-1, 1].map((y) => `<g transform="rotate(${y * 52})"><rect x="-9" y="-69" width="18" height="23" rx="8" fill="#D9A17A"/><path d="M-9 -61H8M-9 -54H8" stroke="#A8734E" stroke-width="1.6"/></g>`).join(""), -70, -72, 140, 140), x: 124, y: 204, a: (t) => 14 * Math.sin(t * Math.PI * 2 + 0.6) },
        // Kapanan göz kapakları
        { ...parca(`<path d="M-20 -140H380V-26Q180 40 -20 -26Z" fill="#07090C"/>`, -20, -140, 400, 170), x: 0, y: (t) => -14 + 104 * kapa(t) },
        { ...parca(`<path d="M-20 140H380V26Q180 -40 -20 26Z" fill="#07090C"/>`, -20, -10, 400, 150), x: 0, y: (t) => 214 - 100 * kapa(t) },
      ],
    });
  },
  "ad-kaza-davranis": () => {
    const sure = 9000;
    const x = (t: number) => 150 - 84 * iz([[0.05, 0], [0.45, 1]], YAVASLA)(t);
    const koydu = 0.5;
    return film({
      sureMs: sure, bekleMs: 700, perde: true,
      zemin: yanZemin("gunduz", true, 14, 190) + koy(yanTasit("otomobil", "#D8342B"), 236, 160, 0.86) + koy(yanTasit("suv", "#5B9BD0"), 330, 160, 0.86) + `<path d="M283 138L276 131M285 143L275 143M283 149L277 155" stroke="#FFD23F" stroke-width="2.6" stroke-linecap="round"/>`,
      katmanlar: [
        ...[186, 283, 283, 380].map((px): Katman => ({ ...cakarYan("#FFA62B", 13), x: px, y: 146, o: yanipSonme(sure) })),
        { ...duran(KISI.kadin, 200, 184, 0.9, -1, { elOn: [9, -86], elArka: [4, -50] }) },
        { ...parca(reflektor, -19, -32, 38, 34), x: 45, y: 184, s: 0.86, o: arada(koydu, 2, 0.02) },
        yuruyen(KISI.surucu, x, 184, 0.94, -1, { el: { elOn: [18, -52], elArka: [16, -54] }, dur: [0.4, 0.46] }),
        { ...parca(reflektor, -19, -32, 38, 34), x: (t) => x(t) - 21, y: (t) => 146 + 38 * iz([[0.45, 0], [koydu, 1]])(t), s: 0.86, o: (t) => (t < koydu ? 1 : 0) },
        { ...hapParca("112", K, 15), x: 214, y: 78, o: arada(0.3, 2, 0.03) },
      ],
    });
  },
};

export const KAPAK_FILM_IDS = Object.keys(SAHNELER);

export function kapakFilmi(konuId: string): Film | null {
  return SAHNELER[konuId]?.() ?? null;
}
