/** Manevra sahnelerindeki eşlik eden hareketler: trafikteki diğer araçlar, fren izi, mesafe göstergesi (saf). */
import type { ManevraTipi } from "@/types";
import { tasit, tasitIsigi } from "./cizim/araclar.ts";
import { arada, n, sinirla } from "./cizim/film.ts";
import type { Katman } from "./cizim/film.ts";
import type { KeyFrame } from "./manevraSurusu.ts";
import { YOL } from "./simGorsel.ts";

export interface ManevraEkleri {
  /** Arabanın altında kalan katmanlar */
  alt: Katman[];
  /** Arabanın üstünde kalan katmanlar */
  ust: Katman[];
}

/** Yukarı (a = -90) ya da aşağı (a = 90) düz giden trafik aracı */
function trafikAraci(renk: string, x: number, y0: number, y1: number, t0: number, t1: number, fren = false): Katman {
  const parca = tasit("otomobil", renk, 50, 28);
  return {
    kutu: parca.kutu,
    x,
    y: (t) => y0 + (y1 - y0) * sinirla((t - t0) / (t1 - t0), 0, 1),
    a: y1 < y0 ? -90 : 90,
    o: (t) => (t >= t0 && t <= t1 ? 1 : 0),
    alt: [parca, ...(fren ? [tasitIsigi("otomobil", "fren", 50, 28)] : [])],
  };
}

export function manevraEkleri(tip: ManevraTipi, kareler: readonly KeyFrame[], sureMs: number): ManevraEkleri {
  const alt: Katman[] = [];
  const ust: Katman[] = [];
  const son = kareler.length - 1;
  const kareAl = (t: number) => kareler[Math.round(sinirla(t, 0, 1) * son)];

  if (tip === "temelKumanda") {
    alt.push(trafikAraci("#2F6FD6", 153, 262, -44, 0.02, 0.37), trafikAraci("#E9ECEF", 99, -44, 262, 0.5, 0.98));
  } else if (tip === "seritDegistirme") {
    alt.push(trafikAraci("#2F6FD6", 150, 262, -44, 0, 0.4), trafikAraci("#E9ECEF", 104, 262, -44, 0.3, 0.86));
  } else if (tip === "aniFren") {
    const i0 = kareler.findIndex((k) => k.brake === 1);
    const i1 = kareler.findIndex((k, i) => i > i0 && Math.abs(k.y - kareler[i - 1].y) < 0.05);
    const y0 = kareler[i0].y + 13.5;
    const boy = y0 - (kareler[i1].y + 13.5);
    const iz = (x: number) => `<rect x="${n(x - 2)}" y="${n(-boy)}" width="4" height="${n(boy)}" fill="#0C0E11" opacity="0.55"/>`;
    alt.push({
      svg: iz(-13) + iz(13),
      kutu: [-18, -boy, 36, boy],
      x: YOL.sag,
      y: y0,
      sy: (t) => sinirla((y0 - (kareAl(t).y + 13.5)) / boy, 0.01, 1),
      o: arada(i0 / son, 0.96, 0.03),
    });
    // Komut: fren anında yanan uyarı
    ust.push({
      svg: `<circle cy="1.2" r="14" fill="#000000" opacity="0.3"/><circle r="13" fill="#D8342B"/><circle r="11" fill="none" stroke="#FFFFFF" stroke-width="1.6"/><rect x="-1.7" y="-7" width="3.4" height="8.4" rx="1.6" fill="#FFFFFF"/><circle cy="5" r="2" fill="#FFFFFF"/>`,
      kutu: [-16, -15, 32, 32],
      x: 240,
      y: 104,
      o: arada((i0 - 3) / son, (i1 + 34) / son, 0.02),
      s: (t) => 1 + 0.12 * Math.abs(Math.sin(t * sureMs * 0.006)),
    });
  } else if (tip === "geriManevra") {
    ust.push({
      svg: `<path d="M0 0L-10 -5.5V5.5Z" fill="#F2652B" stroke="#FFFFFF" stroke-width="1.4" stroke-linejoin="round"/>`,
      kutu: [-12, -8, 14, 16],
      x: 230,
      y: (t) => 52 + (sinirla(kareAl(t).y, 58, 184) - 58) * (134 / 126),
      o: arada(0.08, 0.86, 0.03),
    });
  }
  return { alt, ust };
}
