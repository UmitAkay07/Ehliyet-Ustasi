/** İlk yardım animasyonları (saf): eklemli figürlerle temel yaşam desteği, Heimlich, şok ve koma pozisyonu. */
import { YAVASLA, YUMUSAK, arada, gecisli, iz, n, sinirla, yazi } from "./cizim/film.ts";
import type { Film, Katman } from "./cizim/film.ts";
import { KISI, insanOn, kukla, pozKaristir } from "./cizim/insan.ts";
import type { KuklaPoz } from "./cizim/insan.ts";

export interface TydZaman {
  sureMs: number;
  basiBas: number;
  basiSon: number;
  nefes: readonly [number, number];
}

const W = 340;

/** Sade iç mekân: duvar, süpürgelik, zemin, ilk yardım çantası */
export function oda(w: number, h: number, yer: number, karanlik: boolean, canta: number | null = 34): string {
  const [d1, d2, z1, z2, s] = karanlik ? ["#26323E", "#34434F", "#5D4C40", "#4A3C33", "#46545F"] : ["#CFE3EA", "#E6F0F1", "#D9B994", "#C6A17A", "#F6F8F8"];
  let tahta = "";
  for (let i = 0; i < 4; i++) tahta += `M0 ${n(yer + 5 + (h - yer - 5) * (i / 3.4) ** 1.4)}H${w}`;
  const pencere = (x: number) =>
    `<rect x="${x}" y="22" width="62" height="56" rx="3" fill="${s}"/><rect x="${x + 4}" y="26" width="25.5" height="48" fill="${karanlik ? "#1B2A45" : "#9CD3EE"}"/><rect x="${x + 32.5}" y="26" width="25.5" height="48" fill="${karanlik ? "#1B2A45" : "#9CD3EE"}"/><path d="M${x + 4} 66Q${x + 16} 56 ${x + 29.5} 64V74H${x + 4}ZM${x + 32.5} 62Q${x + 46} 58 ${x + 58} 66V74H${x + 32.5}Z" fill="${karanlik ? "#16302E" : "#7FB27A"}"/><path d="M${x + 8} 48L${x + 20} 28M${x + 38} 50L${x + 51} 28" stroke="#FFFFFF" stroke-opacity="${karanlik ? 0.08 : 0.4}" stroke-width="3"/><rect x="${x - 3}" y="77" width="68" height="4" rx="1.4" fill="${s}"/>`;
  return (
    `<defs>${gecisli("dv", "d", [[0, d1], [1, d2]])}${gecisli("zm", "d", [[0, z1], [1, z2]])}</defs><rect width="${w}" height="${yer}" fill="url(#dv)"/>` + pencere(w - 88) +
    `<rect y="${yer - 6}" width="${w}" height="6" fill="${s}"/><rect y="${yer}" width="${w}" height="${h - yer}" fill="url(#zm)"/><path d="${tahta}" stroke="#000000" stroke-opacity="0.13" stroke-width="1"/><rect y="${yer}" width="${w}" height="4" fill="#000000" opacity="0.12"/>` +
    (canta === null ? "" : `<g transform="translate(${canta} ${yer + 11})"><ellipse cx="0" cy="0" rx="24" ry="3.4" fill="#000000" opacity="0.25"/><path d="M-7 -28Q-7 -34 0 -34Q7 -34 7 -28" fill="none" stroke="#8E1F1A" stroke-width="3"/><rect x="-20" y="-28" width="40" height="28" rx="5" fill="#D8403A"/><path d="M-20 -13H20" stroke="#A92B26" stroke-width="1.4"/><path d="M-15 -25H4" stroke="#FFFFFF" stroke-opacity="0.35" stroke-width="2" stroke-linecap="round"/><circle cy="-14" r="8" fill="#FFFFFF"/><path d="M-1.7 -19.6H1.7V-15.7H5.6V-12.3H1.7V-8.4H-1.7V-12.3H-5.6V-15.7H-1.7Z" fill="#2FA36B"/></g>`)
  );
}

/** Sırtüstü yatan figür: ayaklar x noktasında, baş solda; sırtı `yer` çizgisinde */
const yatan = (x: number, yer: number, s: number, alt: Katman[]): Katman => ({ x, y: yer - 8.4 * s, a: -90, s, alt });
const golge = (x: number, yer: number, w: number): string => `<ellipse cx="${x}" cy="${yer}" rx="${w}" ry="5" fill="#000000" opacity="0.24"/>`;
const YATIS: KuklaPoz = { kalca: [0, -47], omuz: [0, -77], bas: 0, elOn: [-3, -48], elArka: [-3, -49], bilekOn: [-2, -4], bilekArka: [-1, -4], ayakOn: 8, ayakArka: 14 };

function tyd(z: TydZaman, karanlik: boolean): Film {
  const h = 194;
  const yer = 166;
  const S = 1.5;
  const X0 = 268;
  const basi = (t: number) => (t < z.basiBas || t > z.basiSon ? 0 : 0.5 - 0.5 * Math.cos(((t - z.basiBas) / (z.basiSon - z.basiBas)) * 30 * Math.PI * 2));
  const egil = iz([[z.basiSon, 0], [z.basiSon + 0.028, 1], [0.955, 1], [0.99, 0]]);
  const ver = (t: number) => Math.max(...z.nefes.map((b) => Math.sin(Math.PI * sinirla((t - b + 0.012) / 0.05, 0, 1))));
  const BASI: KuklaPoz = { kalca: [-19, -24], omuz: [0, -47.6], bas: 24, elOn: [0, -18], elArka: [1.6, -18.6], bilekOn: [-33, -8.6], bilekArka: [-31, -8.6], ayakOn: 62, ayakArka: 62 };
  const NEFES: KuklaPoz = { ...BASI, kalca: [-15, -22], omuz: [12.4, -31], bas: 84, elOn: [18, -17], elArka: [30, -17] };
  const kurtaran = kukla(KISI.ilkYardimci, (t) => {
    const d = 3 * basi(t);
    const p = pozKaristir(BASI, NEFES, egil(t));
    const u = ver(t) * 2.4;
    return { ...p, kalca: [p.kalca[0], p.kalca[1] + d * 0.4], omuz: [p.omuz[0], p.omuz[1] + d + u], elOn: [p.elOn[0], p.elOn[1] + d], elArka: [p.elArka[0], p.elArka[1] + d] };
  }, { dirsek: -1 });
  const hasta = kukla(KISI.hasta, (t) => ({ ...YATIS, bas: -14 * egil(t) }), { goz: "kapali", gogus: (t) => 1 - 0.19 * basi(t) + 0.13 * ver(t) });
  const yardimci = (alt: Katman[]): Katman => ({ x: X0 - 64 * S, y: yer - 2, sx: -S, sy: S, alt });
  return {
    w: W,
    h,
    zemin:
      oda(W, h, 146, karanlik) + golge(190, yer + 1, 92) +
      `<g transform="translate(44 40)"><rect x="-30" y="-15" width="76" height="44" rx="10" fill="#14181D" opacity="0.86"/>${yazi(8, 7, "30 : 2", 19, "#FFFFFF")}${yazi(8, 21.4, "bası : nefes", 10, "#9BD8F2")}</g>`,
    sureMs: z.sureMs,
    katmanlar: [
      yardimci([...kurtaran.arka, ...kurtaran.govde]),
      yatan(X0, yer, S, [...hasta.arka, ...hasta.govde, ...hasta.on]),
      yardimci(kurtaran.on),
    ],
  };
}

function heimlich(karanlik: boolean): Film {
  const h = 226;
  const yer = 210;
  const S = 1.72;
  const X = 176;
  const vur = (t: number) => {
    if (t < 0.28 || t > 0.8) return 0;
    const u = (((t - 0.28) / 0.52) * 5) % 1;
    return u < 0.24 ? YAVASLA(u / 0.24) : u < 0.42 ? 1 : 1 - YUMUSAK(sinirla((u - 0.42) / 0.34, 0, 1));
  };
  const cikti = iz([[0.735, 0], [0.8, 1]]);
  const kavra = iz([[0.05, 0], [0.22, 1]]);
  const hasta = kukla(KISI.hasta, (t) => {
    const v = vur(t);
    const eg = 1 - cikti(t);
    const bogaz: readonly [number, number] = [8 + 2.4 * eg, -76 - 2.6 * eg];
    return {
      kalca: [-1 - v * 1.4, -47 - v * 0.9], omuz: [2 + 4.6 * eg - v * 1.2, -76.6 + 0.9 * eg - v * 1.6], bas: 14 * eg - 7 * v,
      elOn: [bogaz[0] + (4 - bogaz[0]) * cikti(t), bogaz[1] + (-49 - bogaz[1]) * cikti(t)], elArka: [bogaz[0] + 1.4 + (7 - bogaz[0]) * cikti(t), bogaz[1] + 1 + (-50 - bogaz[1]) * cikti(t)],
      bilekOn: [-3, -4 - v * 0.5], bilekArka: [6, -4 - v * 0.5],
    };
  });
  const kurtaran = kukla(KISI.ilkYardimci, (t) => {
    const v = vur(t);
    const g = kavra(t);
    const x = -30 + 13 * g;
    return {
      kalca: [x - 4 + v * 1.4, -45], omuz: [x + v * 0.8, -74.6 + v * 0.4], bas: 4,
      elOn: [x + 4 + 20.6 * g - 5 * v, -50 - 7 * g - 4.6 * v], elArka: [x + 6 + 19 * g - 5 * v, -50 - 7.4 * g - 4.6 * v],
      bilekOn: [x - 11, -4], bilekArka: [x + 4, -4],
    };
  }, { dirsek: 1 });
  const sar = (alt: Katman[]): Katman => ({ x: X, y: yer, s: S, alt });
  const u = (t: number) => sinirla((t - 0.735) / 0.1, 0, 1);
  return {
    w: W,
    h,
    zemin: oda(W, h, 186, karanlik, 46) + golge(X - 12, yer + 3, 46),
    sureMs: 9000,
    bekleMs: 900,
    perde: true,
    katmanlar: [
      sar([...kurtaran.arka, ...kurtaran.govde]),
      sar([...hasta.arka, ...hasta.govde]),
      sar(kurtaran.on),
      // Ön kol hastanın boğazında: yardım edenin kolundan sonra çizilir
      sar(hasta.on),
      {
        svg: `<path d="M0 14V-9M-8 -1L0 -10L8 -1" fill="none" stroke="#FFFFFF" stroke-width="8" stroke-linecap="round" stroke-linejoin="round"/><path d="M0 14V-9M-8 -1L0 -10L8 -1" fill="none" stroke="#D8342B" stroke-width="4.4" stroke-linecap="round" stroke-linejoin="round"/>`,
        kutu: [-13, -15, 26, 34], x: X + 40, y: (t) => yer - 57 * S - 9 * vur(t), a: -24, o: arada(0.24, 0.8, 0.03),
      },
      { svg: `<path d="M-4.6 0Q-4 -4.4 0.6 -4.2Q5 -3.8 4.6 0.6Q3.6 4.6 -0.8 4.2Q-5 3.6 -4.6 0Z" fill="#B5532C" stroke="#7A3014" stroke-width="0.9"/><circle cx="-1" cy="-1.4" r="1" fill="#E9A06F"/>`, kutu: [-6, -6, 12, 12], x: (t) => X + 24 + 92 * u(t), y: (t) => yer - 86 * S - 14 * u(t) + 128 * u(t) ** 2, a: (t) => 420 * u(t), o: (t) => (t > 0.737 ? 1 : 0) },
    ],
  };
}

function sok(karanlik: boolean): Film {
  const h = 194;
  const yer = 168;
  const S = 1.5;
  const X0 = 252;
  const kaldir = iz([[0.1, 0], [0.32, 1]]);
  const ort = iz([[0.52, 0], [0.76, 1]]);
  const soluk = (t: number) => 1 + 0.035 * Math.sin(t * Math.PI * 2 * 4);
  const yuk = (t: number) => 19 * kaldir(t);
  const hasta = kukla(KISI.hasta, (t) => {
    const r = yuk(t);
    const dy = 43 - Math.sqrt(43 * 43 - r * r);
    return { ...YATIS, bilekOn: [-2 + r, -4 - dy], bilekArka: [-1 + r, -4 - dy], ayakOn: 8 + 26 * kaldir(t), ayakArka: 12 + 26 * kaldir(t) };
  }, { goz: "kapali", gogus: soluk });
  // Yardım eden sola bakar; yerel x ileri = ekranda sola
  const RX = 262;
  const yerel = (ekranX: number) => (RX - ekranX) / S;
  const ortuUcu = (t: number) => X0 - 4 - 104 * ort(t);
  const kurtaran = kukla(KISI.ilkYardimci, (t) => {
    const o = iz([[0.42, 0], [0.52, 1]])(t);
    const son = iz([[0.76, 0], [0.88, 1]])(t);
    const bilek: [number, number] = [yerel(X0 - 8), -10 - yuk(t)];
    const uc: [number, number] = [yerel(ortuUcu(t)), -19];
    const din: [number, number] = [18, -22];
    const kar = (a: number, b: number, c: number) => a + (b - a) * c;
    const ex = kar(kar(bilek[0], uc[0], o), din[0], son);
    const ey = kar(kar(bilek[1], uc[1], o), din[1], son);
    const ileri = sinirla((ex - 22) / 34, 0, 1.4) * (1 - son);
    const kx = 26 * ort(t);
    return { kalca: [kx - 12 + 6 * ileri, -25], omuz: [kx + 3 + 15 * ileri, -51 + 7 * ileri], bas: 16 + 14 * ileri, elOn: [ex, ey], elArka: [ex + 3, ey - 0.6], bilekOn: [kx - 26, -8.6], bilekArka: [kx - 24, -8.6], ayakOn: 62, ayakArka: 62 };
  }, { dirsek: 1 });
  const yardimci = (alt: Katman[]): Katman => ({ x: RX, y: yer - 3, sx: -S, sy: S, alt });
  const TUM = 104;
  return {
    w: W,
    h,
    zemin: oda(W, h, 146, karanlik) + golge(172, yer + 1, 96),
    sureMs: 11000,
    bekleMs: 1200,
    perde: true,
    katmanlar: [
      yardimci([...kurtaran.arka, ...kurtaran.govde]),
      // Ayakların altına konan çanta
      { svg: `<path d="M-8 -24Q-8 -30 0 -30Q8 -30 8 -24" fill="none" stroke="#1D3B57" stroke-width="3"/><rect x="-21" y="-25" width="42" height="25" rx="6" fill="#2F6490"/><rect x="-21" y="-25" width="42" height="8" rx="4" fill="#4A86B8"/><rect x="-12" y="-13" width="24" height="9" rx="2" fill="#24507A"/>`, kutu: [-22, -32, 44, 33], x: iz([[0.24, 330], [0.36, X0 - 5]]), y: yer + 1, o: arada(0.22, 2, 0.02) },
      yatan(X0, yer, S, [...hasta.arka, ...hasta.govde, ...hasta.on]),
      // Battaniye: ayaktan göğse doğru çekilir
      {
        svg: `<defs>${gecisli("bt", "d", [[0, "#F0B65A"], [1, "#C7822A"]])}</defs><path d="M0 -44Q-8 -48 -24 -42Q-56 -27 -76 -25Q-94 -27 -${TUM} -23V1H-6Q4 -2 4 -18Q4 -36 0 -44Z" fill="url(#bt)"/><path d="M-${TUM} -23V1H-${TUM - 8}V-24Z" fill="#FBE3B4"/><path d="M-14 -40Q-20 -20 -16 0M-38 -33Q-44 -16 -40 0M-62 -26Q-66 -12 -62 0" stroke="#A8691D" stroke-opacity="0.6" stroke-width="1.4" fill="none"/>`,
        kutu: [-TUM - 1, -49, TUM + 6, 51], x: X0 - 1, y: yer, sx: (t) => Math.max(0.03, ort(t)), o: arada(0.51, 2, 0.01),
      },
      yardimci(kurtaran.on),
      {
        svg: `<path d="M0 0V-29M-5 0H5M-5 -29H5" stroke="${karanlik ? "#F4F6F8" : "#14181D"}" stroke-width="2" stroke-linecap="round"/><rect x="7" y="-24" width="46" height="19" rx="9.5" fill="#14181D"/>${yazi(30, -10.4, "30 cm", 11.5, "#FFFFFF")}`,
        kutu: [-7, -32, 62, 35], x: 280, y: yer, o: arada(0.36, 0.52, 0.02),
      },
    ],
  };
}

function koma(karanlik: boolean): Film {
  const h = 206;
  const S = 1.72;
  const Y = 110;
  const [z1, z2] = karanlik ? ["#4A3C33", "#5D4C40"] : ["#CFAC85", "#DBBC98"];
  let tahta = "";
  for (let y = 0; y < h; y += 26) tahta += `<rect y="${y}" width="${W}" height="26" fill="${(y / 26) % 2 ? z1 : z2}"/><path d="M0 ${y}H${W}M${((y * 7) % 170) + 60} ${y}v26M${((y * 7) % 170) + 200} ${y}v26" stroke="#000000" stroke-opacity="0.12"/>`;
  // Dönüş: önden görünüş incelip yandan görünüşe açılır
  const don = iz([[0.32, 0], [0.56, 1]]);
  const bukul = iz([[0.5, 0], [0.7, 1]]);
  const once = (t: number) => Math.max(0.3, Math.cos(don(t) * Math.PI * 0.5) ** 0.8);
  const soluk = (t: number) => 1 + 0.03 * Math.sin(t * Math.PI * 2 * 4);
  const DUZ: KuklaPoz = { ...YATIS, elOn: [6, -49], elArka: [8, -50], bilekOn: [0, -4], bilekArka: [1, -4], ayakOn: 10, ayakArka: 10 };
  const KOMA: KuklaPoz = { kalca: [0, -47], omuz: [1, -77], bas: -13, elOn: [10, -89], elArka: [25, -73], bilekOn: [6, -24], bilekArka: [0, -4], ayakOn: 26, ayakArka: 10 };
  const yan = kukla(KISI.hasta, (t) => {
    const p = pozKaristir(DUZ, KOMA, bukul(t));
    return p;
  }, { goz: "kapali", gogus: soluk });
  const X0 = 258;
  const ok = `<path d="M-34 6Q-30 -22 0 -24Q24 -24 32 -4" fill="none" stroke="#FFFFFF" stroke-width="9" stroke-linecap="round"/><path d="M-34 6Q-30 -22 0 -24Q24 -24 32 -4M21 -8L33 -2L38 -14" fill="none" stroke="#2F9FD0" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/>`;
  return {
    w: W,
    h,
    zemin:
      tahta + `<rect x="42" y="60" width="256" height="112" rx="10" fill="#000000" opacity="0.18"/><rect x="38" y="54" width="256" height="112" rx="10" fill="${karanlik ? "#3F6F8F" : "#6FA9C8"}"/><rect x="44" y="60" width="244" height="100" rx="7" fill="none" stroke="#FFFFFF" stroke-opacity="0.4" stroke-width="1.6" stroke-dasharray="7 5"/>`,
    sureMs: 10000,
    bekleMs: 1200,
    perde: true,
    katmanlar: [
      { svg: insanOn(KISI.hasta, { goz: "kapali", agiz: "ciddi" }), kutu: [-26, -104, 52, 106], x: X0, y: (t) => Y - 2 + 8 * don(t), a: -90, s: S, sx: (t) => once(t) * soluk(t), o: (t) => 1 - sinirla((don(t) - 0.42) / 0.16, 0, 1) },
      { x: X0, y: (t) => Y - 10 + 10 * don(t), a: -90, sx: (t) => -S * Math.max(0.3, Math.sin(don(t) * Math.PI * 0.5) ** 0.8), sy: S, kutu: [-40, -110, 80, 120], o: (t) => sinirla((don(t) - 0.42) / 0.16, 0, 1), alt: [...yan.arka, ...yan.govde, ...yan.on] },
      { svg: ok, kutu: [-40, -30, 84, 44], x: 172, y: 50, o: arada(0.3, 0.6, 0.03) },
      { svg: `<rect x="-31" y="-15" width="62" height="30" rx="15" fill="#D8342B"/><path d="M-20 -6q2 -2 3.6 0l1.8 2.6q0.8 1.4 -0.6 2.6q1.6 3 4.6 4.6q1.2 -1.4 2.6 -0.6l2.6 1.8q2 1.6 0 3.6q-3 2.6 -8.6 -1.8q-7 -6 -6 -12.8z" fill="#FFFFFF"/>${yazi(12, 6, "112", 16, "#FFFFFF")}`, kutu: [-32, -16, 64, 32], x: 292, y: 28, o: arada(0.6, 2, 0.03), s: iz([[0.6, 0.6], [0.68, 1]]) },
    ],
  };
}

export function ilkYardimFilmi(id: string, z: TydZaman, karanlik = true): Film {
  if (id === "tyd-30-2") return tyd(z, karanlik);
  if (id === "heimlich") return heimlich(karanlik);
  if (id === "sok-pozisyonu") return sok(karanlik);
  if (id === "koma-pozisyonu") return koma(karanlik);
  throw new Error(`Konu animasyonu yok: ${id}`);
}
