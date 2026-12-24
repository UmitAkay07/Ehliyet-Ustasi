/**
 * Dokuz manevranın sürüşü. Konumlar elle yazılmaz: araç modeli (manevraSurusu.ts) gaz, fren ve direksiyonla
 * sürülür, kareler ondan çıkar. Ölçüler simGorsel.ts'teki sahne sayılarıyla aynıdır.
 */
import type { ManevraTipi } from "@/types";
import { ADIM_MS, sHareketi, sur } from "./manevraSurusu.ts";
import type { Bekleme, Hamle, KeyFrame } from "./manevraSurusu.ts";
import { DUR_CIZGISI_Y, L_CEBI, PARK_CEBI, RAMPA_CIZGISI_Y, YOL } from "./simGorsel.ts";

export type { KeyFrame };

export interface ManevraTanim {
  keyframes: KeyFrame[];
  yoyo: boolean;
  sureMs: number;
}

export const DESIGN_W = 300;
export const DESIGN_H = 220;

type Program = ReadonlyArray<readonly [number, number]>;
const uzunluk = (p: Program) => p[p.length - 1][0];
/** Aynı izi ters yönde sürmek için direksiyon programı */
const tersten = (p: Program): Program => [...p].reverse().map(([s, d]) => [uzunluk(p) - s, d] as const);
const ekle = (p: Program, once: number, sonra: number): Program => [
  [0, 0],
  ...p.map(([s, d]) => [s + once, d] as const),
  [uzunluk(p) + once + sonra, 0],
];
/** Ardışık parçalar: [ek yol, o parçanın sonundaki direksiyon] */
function program(parcalar: ReadonlyArray<readonly [number, number]>): Program {
  let s = 0;
  return [[0, 0], ...parcalar.map(([ek, d]) => [(s += ek), d] as const)];
}

function tanim(bas: { x: number; y: number; a: number }, adimlar: ReadonlyArray<Hamle | Bekleme>): ManevraTanim {
  const keyframes = sur(bas, adimlar);
  return { keyframes, yoyo: false, sureMs: (keyframes.length - 1) * ADIM_MS };
}

// Paralel park: sağa tam kır, 45 derecede düz gel, sola tam kır (34 derece direksiyon). 49 birim sağa kayar.
const PARALEL = program([[12, 34], [20, 34], [12, 0], [23.89, 0], [12, -34], [20, -34], [12, 0]]);
const PARALEL_YOL = uzunluk(PARALEL);
const PARALEL_BOY = 87.9;
const PARALEL_X = (PARK_CEBI.x0 + PARK_CEBI.x1) / 2;
const PARALEL_Y = PARK_CEBI.y0 + 57;

// L park: geri giderken 90 derece dönüş
const L_DONUS = program([[14, 32], [53.41, 32], [14, 0]]);
const L_X = (L_CEBI.x0 + L_CEBI.x1) / 2;
const L_BAS = { x: L_X + 64, y: 73 };
const L_DUZ = 170 - (L_BAS.y + 35.6);

// U dönüşü: 30 derece direksiyonla 92 birim çaplı yarım daire
const U_DONUS = program([[16, -30], [128.97, -30], [16, 0]]);

const S_KALKIS = sHareketi(-45, 9);
const S_YANAS = sHareketi(45, 9);
const S_SERIT = sHareketi(-46, 7);

const SAG = YOL.sag;
const DUR_Y = DUR_CIZGISI_Y + 32;
const RAMPA_Y = RAMPA_CIZGISI_Y + 32;

export const MANEVRALAR: Record<ManevraTipi, ManevraTanim> = {
  // Yol kenarından kalkış: sol sinyal, yoldan geçen aracı bekle, yola katıl
  temelKumanda: tanim({ x: 198, y: 176, a: 0 }, [
    { bekle: 2300, sinyal: "sol" },
    {
      yol: 250,
      hiz: 95,
      gaz: 46,
      sonHiz: 95,
      direksiyon: S_KALKIS,
      sinyal: [[0, "sol"], [uzunluk(S_KALKIS) * 0.8, "yok"]],
    },
  ]),

  paralelPark: tanim({ x: PARALEL_X - 49, y: 246, a: 0 }, [
    { yol: 246 - (PARALEL_Y - PARALEL_BOY), hiz: 95, basHiz: 95, fren: 60, sinyal: "sag" },
    { bekle: 900, sinyal: "sag" },
    { yol: -PARALEL_YOL, hiz: 34, gaz: 40, fren: 50, direksiyon: PARALEL, sinyal: "sag" },
    { bekle: 1500 },
    { bekle: 1000, sinyal: "sol" },
    {
      yol: PARALEL_YOL + 90,
      hiz: 52,
      gaz: 40,
      sonHiz: 52,
      direksiyon: ekle(tersten(PARALEL), 0, 90),
      sinyal: [[0, "sol"], [PARALEL_YOL * 0.85, "yok"]],
    },
  ]),

  lPark: tanim({ x: -28, y: L_BAS.y, a: 90 }, [
    { yol: L_BAS.x + 28, hiz: 110, basHiz: 110, fren: 70, sinyal: [[0, "yok"], [70, "sag"]] },
    { bekle: 900, sinyal: "sag" },
    { yol: -(uzunluk(L_DONUS) + L_DUZ), hiz: 36, gaz: 40, fren: 50, direksiyon: ekle(L_DONUS, 0, L_DUZ), sinyal: "sag" },
    { bekle: 1500 },
    { bekle: 800, sinyal: "sag" },
    {
      yol: uzunluk(L_DONUS) + L_DUZ + 90,
      hiz: 60,
      gaz: 45,
      sonHiz: 60,
      direksiyon: ekle(tersten(L_DONUS), L_DUZ, 90),
      sinyal: [[0, "sag"], [L_DUZ + uzunluk(L_DONUS) * 0.8, "yok"]],
    },
  ]),

  // Yokuşta dur, sol sinyalle kalk; yarım debriyajda bir karış geri kayar, sonra çıkar
  rampaKalkis: tanim({ x: SAG, y: 246, a: 0 }, [
    { yol: 246 - RAMPA_Y, hiz: 90, basHiz: 90, fren: 60, sinyal: "sag" },
    { bekle: 1100, sinyal: "sag" },
    { bekle: 1100, sinyal: "sol" },
    { yol: -4, hiz: 9, gaz: 30, fren: 30, sinyal: "sol" },
    { yol: RAMPA_Y + 4 + 30, hiz: 80, gaz: 30, sonHiz: 80, sinyal: [[0, "sol"], [90, "yok"]] },
  ]),

  // Hızlı giriş, sert fren, kontrollü duruş, sol sinyalle kalkış
  aniFren: tanim({ x: SAG, y: 250, a: 0 }, [
    { yol: 250 - DUR_Y, hiz: 210, basHiz: 210, fren: 300, sinyal: "sag" },
    { bekle: 1500, sinyal: "sag" },
    { bekle: 1200, sinyal: "sol" },
    { yol: DUR_Y + 30, hiz: 95, gaz: 50, sonHiz: 95, sinyal: [[0, "sol"], [80, "yok"]] },
  ]),

  uDonusu: tanim({ x: 196, y: 250, a: 0 }, [
    { yol: 110, hiz: 80, basHiz: 80, fren: 60, sinyal: "sol" },
    { bekle: 900, sinyal: "sol" },
    { yol: uzunluk(U_DONUS) + 130, hiz: 48, gaz: 40, sonHiz: 48, direksiyon: ekle(U_DONUS, 0, 130), sinyal: [[0, "sol"], [uzunluk(U_DONUS) * 0.9, "yok"]] },
  ]),

  // Sinyal ver, soldan geçen aracı bekle, yumuşak geçiş yap
  seritDegistirme: tanim({ x: 196, y: 196, a: 0 }, [
    { yol: 18, hiz: 9, basHiz: 9, sonHiz: 9, sinyal: [[0, "yok"], [3, "sol"]] },
    {
      yol: uzunluk(S_SERIT) + 30,
      hiz: 88,
      basHiz: 9,
      gaz: 38,
      sonHiz: 88,
      direksiyon: S_SERIT,
      sinyal: [[0, "sol"], [uzunluk(S_SERIT) * 0.82, "yok"]],
    },
  ]),

  // Sağa yanaşma: sinyal, yavaşla, yol kenarına düz otur
  sinyal: tanim({ x: 153, y: 246, a: 0 }, [
    { yol: uzunluk(S_YANAS) + 4, hiz: 90, basHiz: 90, fren: 45, direksiyon: S_YANAS, sinyal: "sag" },
    { bekle: 1400, sinyal: "sag" },
  ]),

  geriManevra: tanim({ x: SAG, y: 250, a: 0 }, [
    { yol: 250 - 58, hiz: 100, basHiz: 100, fren: 60, sinyal: "sag" },
    { bekle: 1000, sinyal: "sag" },
    { yol: -126, hiz: 30, gaz: 25, fren: 35, sinyal: "sag" },
    { bekle: 1200, sinyal: "sag" },
    { bekle: 800, sinyal: "sol" },
    { yol: 214, hiz: 95, gaz: 45, sonHiz: 95, sinyal: [[0, "sol"], [90, "yok"]] },
  ]),
};
