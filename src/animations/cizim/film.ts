/**
 * Katmanlı film motoru (saf mantık; yalnızca bu klasördeki saf dosyaları içe aktarır).
 *
 * Bir sahne = hiç değişmeyen zemin + üstünde hareket eden katmanlar. Her katmanın çizimi bir kez üretilir;
 * oynarken yalnızca konumu, açısı, ölçeği ve görünürlüğü değişir. Uygulamada katmanlar arayüz iş parçacığında
 * hareket ettirilir (FilmSahnesi.tsx), bilgisayarda aynı film `filmSvg` ile tek kare olarak çizilir.
 */

/** t (0..1) anındaki değer ya da sabit */
export type Deger = number | ((t: number) => number);
/** Çizimin kapladığı alan: [x, y, genişlik, yükseklik]; (0, 0) katmanın dönme noktasıdır */
export type Kutu = readonly [number, number, number, number];

/** Kendi koordinatında çizilmiş parça. `kutu` dışına taşan çizim kesilir. */
export interface Parca {
  svg: string;
  kutu: Kutu;
}

export interface Katman extends Partial<Parca> {
  x?: Deger;
  y?: Deger;
  /** Derece, saat yönünde */
  a?: Deger;
  /** Ölçek (en ve boy) */
  s?: Deger;
  sx?: Deger;
  sy?: Deger;
  /** Görünürlük 0..1. Alt katmanı olan katmanda `kutu` alt katmanları da kapsamalıdır. */
  o?: Deger;
  /** Bu katmanla birlikte hareket eden alt katmanlar */
  alt?: Katman[];
}

export interface Film {
  w: number;
  h: number;
  /** Zemin: <svg> içine konacak içerik */
  zemin: string;
  katmanlar: Katman[];
  sureMs: number;
  /** Son karede bekleme */
  bekleMs?: number;
  /** Başa sararken kısa kararma (başı ve sonu birbirine bağlanmayan filmler) */
  perde?: boolean;
}

export const KARE_MS = 33;
/** Çizimlerde kullanılan yazı tipi (uygulamada yüklü) */
export const YAZI = "Nunito_800ExtraBold";

export const n = (v: number): string => {
  const r = Math.round(v * 100) / 100;
  return String(r === 0 ? 0 : r);
};

export const sinirla = (v: number, alt: number, ust: number): number => Math.max(alt, Math.min(ust, v));
export const karistir = (a: number, b: number, u: number): number => a + (b - a) * u;

export const degerAl = (d: Deger | undefined, t: number, bos: number): number =>
  d === undefined ? bos : typeof d === "number" ? d : d(t);

// ---------------- Zamanlama ----------------

export type Egri = (u: number) => number;
export const DOGRUSAL: Egri = (u) => u;
/** Yumuşak başla, yumuşak dur */
export const YUMUSAK: Egri = (u) => u * u * u * (u * (u * 6 - 15) + 10);
/** Hızlı başla, yumuşak dur */
export const YAVASLA: Egri = (u) => 1 - (1 - u) ** 3;
/** Yumuşak başla, hızlan */
export const HIZLAN: Egri = (u) => u ** 2.4;
/** Hedefi hafif aşıp geri oturur */
export const YAYLAN: Egri = (u) => 1 + 2.2 * (u - 1) ** 3 + 1.2 * (u - 1) ** 2;

/** Anahtarlar arasında verilen eğriyle geçiş: iz([[0, 10], [0.4, 50], [1, 50]]) */
export function iz(anahtar: ReadonlyArray<readonly [number, number]>, egri: Egri = YUMUSAK): (t: number) => number {
  return (t) => {
    const son = anahtar.length - 1;
    if (t <= anahtar[0][0]) return anahtar[0][1];
    if (t >= anahtar[son][0]) return anahtar[son][1];
    let i = 0;
    while (i < son - 1 && t >= anahtar[i + 1][0]) i++;
    const [t0, v0] = anahtar[i];
    const [t1, v1] = anahtar[i + 1];
    return t1 - t0 < 1e-9 ? v1 : v0 + (v1 - v0) * egri((t - t0) / (t1 - t0));
  };
}

/** [bas, son] aralığında görünür; giriş ve çıkış `gecis` süresinde yumuşar */
export function arada(bas: number, son: number, gecis = 0.02): (t: number) => number {
  return (t) => {
    const g = bas <= 0 ? 1 : sinirla((t - bas) / gecis, 0, 1);
    const c = son >= 1 ? 1 : sinirla((son - t) / gecis, 0, 1);
    return Math.min(g, c);
  };
}

/** Film boyunca `tur` kez salınan sinüs (döngüde baş ve son birleşir) */
export const salinim = (tur: number, orta = 0, genlik = 1, faz = 0) => (t: number): number =>
  orta + genlik * Math.sin((t * tur + faz) * Math.PI * 2);

/** Yanıp sönen ışık: gerçek sinyal gibi ~1,4 Hz; lamba ısınıp söner */
export function yanipSonme(sureMs: number, bas = 0, son = 1, turMs = 700): (t: number) => number {
  return (t) => {
    if (t < bas || t > son) return 0;
    const f = (((t - bas) * sureMs) / turMs) % 1;
    return f < 0.08 ? f / 0.08 : f < 0.5 ? 1 : f < 0.62 ? 1 - (f - 0.5) / 0.12 : 0;
  };
}

// ---------------- Derleme ----------------

export type IzAdi = "x" | "y" | "a" | "sx" | "sy" | "o";
export interface DerliKatman {
  svg?: string;
  kutu: Kutu;
  sabit: Record<IzAdi, number>;
  /** Değişen değerlerin eşit aralıklı örnekleri */
  iz: Partial<Record<IzAdi, number[]>>;
  alt: DerliKatman[];
}
export interface DerliFilm {
  w: number;
  h: number;
  zemin: string;
  katmanlar: DerliKatman[];
  sureMs: number;
  bekleMs: number;
  perde: boolean;
}

const BOS: Record<IzAdi, number> = { x: 0, y: 0, a: 0, sx: 1, sy: 1, o: 1 };

function katmanDerle(k: Katman, adet: number): DerliKatman {
  const carp = (d: Deger | undefined): Deger | undefined => {
    if (k.s === undefined) return d;
    if (d === undefined) return k.s;
    const s = k.s;
    return (t) => degerAl(s, t, 1) * degerAl(d, t, 1);
  };
  const kaynak: Record<IzAdi, Deger | undefined> = { x: k.x, y: k.y, a: k.a, sx: carp(k.sx), sy: carp(k.sy), o: k.o };
  const sabit = { ...BOS };
  const izler: DerliKatman["iz"] = {};
  for (const ad of Object.keys(BOS) as IzAdi[]) {
    const d = kaynak[ad];
    if (d === undefined) continue;
    if (typeof d === "number") {
      sabit[ad] = d;
      continue;
    }
    const dizi: number[] = [];
    let degisti = false;
    for (let i = 0; i <= adet; i++) {
      const v = Math.round(d(i / adet) * 1000) / 1000;
      dizi.push(v);
      if (v !== dizi[0]) degisti = true;
    }
    if (degisti) izler[ad] = dizi;
    else sabit[ad] = dizi[0];
  }
  return { svg: k.svg, kutu: k.kutu ?? [0, 0, 0, 0], sabit, iz: izler, alt: (k.alt ?? []).map((c) => katmanDerle(c, adet)) };
}

export function filmDerle(f: Film): DerliFilm {
  const adet = Math.max(2, Math.ceil(f.sureMs / KARE_MS));
  return {
    w: f.w,
    h: f.h,
    zemin: parcaSvg({ svg: f.zemin, kutu: [0, 0, f.w, f.h] }),
    katmanlar: f.katmanlar.map((k) => katmanDerle(k, adet)),
    sureMs: f.sureMs,
    bekleMs: f.bekleMs ?? 0,
    perde: f.perde ?? false,
  };
}

/** Parçayı tek başına çizilebilir SVG belgesine çevirir */
export function parcaSvg(p: Parca): string {
  const [x, y, w, h] = p.kutu;
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="${n(x)} ${n(y)} ${n(w)} ${n(h)}">${p.svg}</svg>`;
}

// ---------------- Tek kare (önizleme ve testler) ----------------

function kimlikAyir(svg: string, on: string): string {
  return svg.replace(/\bid="([^"]+)"/g, `id="${on}$1"`).replace(/url\(#([^)]+)\)/g, `url(#${on}$1)`);
}

function katmanCiz(k: Katman, t: number, sayac: { i: number }): string {
  const o = degerAl(k.o, t, 1);
  const on = `k${sayac.i++}_`;
  const alt = (k.alt ?? []).map((c) => katmanCiz(c, t, sayac)).join("");
  if (o <= 0.004) return "";
  const s = degerAl(k.s, t, 1);
  const [kx, ky, kw, kh] = k.kutu ?? [0, 0, 0, 0];
  const ic = k.svg
    ? `<svg x="${n(kx)}" y="${n(ky)}" width="${n(kw)}" height="${n(kh)}" viewBox="${n(kx)} ${n(ky)} ${n(kw)} ${n(kh)}">${kimlikAyir(k.svg, on)}</svg>`
    : "";
  return (
    `<g transform="translate(${n(degerAl(k.x, t, 0))} ${n(degerAl(k.y, t, 0))}) rotate(${n(degerAl(k.a, t, 0))}) ` +
    `scale(${(s * degerAl(k.sx, t, 1)).toFixed(4)} ${(s * degerAl(k.sy, t, 1)).toFixed(4)})"${o < 0.996 ? ` opacity="${n(o)}"` : ""}>${ic}${alt}</g>`
  );
}

/** Filmin t anındaki karesi, tek SVG belgesi olarak */
export function filmSvg(f: Film, t: number, olcek = 1): string {
  const sayac = { i: 0 };
  return (
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${f.w} ${f.h}" width="${n(f.w * olcek)}" height="${n(f.h * olcek)}">` +
    f.zemin +
    f.katmanlar.map((k) => katmanCiz(k, t, sayac)).join("") +
    `</svg>`
  );
}

// ---------------- Çizim yardımcıları ----------------

export function rastgele(tohum: number): () => number {
  let a = tohum >>> 0;
  return () => {
    a = (a + 0x6d2b79f5) >>> 0;
    let t = a;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

/** Doğrusal renk geçişi; duraklar: [konum, renk, opaklık?] */
export function gecisli(id: string, yon: "d" | "y" | "c", duraklar: ReadonlyArray<readonly [number, string, number?]>): string {
  const [x2, y2] = yon === "d" ? [0, 1] : yon === "y" ? [1, 0] : [1, 1];
  return (
    `<linearGradient id="${id}" x1="0" y1="0" x2="${x2}" y2="${y2}">` +
    duraklar.map(([o, r, op]) => `<stop offset="${o}" stop-color="${r}"${op === undefined ? "" : ` stop-opacity="${op}"`}/>`).join("") +
    `</linearGradient>`
  );
}

export function yuvarlakGecis(id: string, duraklar: ReadonlyArray<readonly [number, string, number?]>, cx = 0.5, cy = 0.5, r = 0.5): string {
  return (
    `<radialGradient id="${id}" cx="${cx}" cy="${cy}" r="${r}">` +
    duraklar.map(([o, renk, op]) => `<stop offset="${o}" stop-color="${renk}"${op === undefined ? "" : ` stop-opacity="${op}"`}/>`).join("") +
    `</radialGradient>`
  );
}

export function yazi(x: number, y: number, s: string, boyut: number, renk: string, hiza: "start" | "middle" | "end" = "middle"): string {
  return `<text x="${n(x)}" y="${n(y)}" font-size="${n(boyut)}" fill="${renk}" text-anchor="${hiza}" font-family="${YAZI}">${s}</text>`;
}

/** Hex rengi koyult (k < 0) ya da aç (k > 0); k: -1..1 */
export function ton(hex: string, k: number): string {
  const v = parseInt(hex.slice(1), 16);
  const kanal = (c: number) => Math.round(k < 0 ? c * (1 + k) : c + (255 - c) * k);
  const [r, g, b] = [kanal((v >> 16) & 255), kanal((v >> 8) & 255), kanal(v & 255)];
  return `#${((1 << 24) | (r << 16) | (g << 8) | b).toString(16).slice(1)}`;
}

// ---------------- Hareket: anahtar noktalardan fiziksel sürüş ----------------

/** Zaman anahtarı: [t (0..1), x, y] */
export type KF = [number, number, number];

/** Taşma yapmayan yumuşak ara değer (monoton kübik). Dururken hız sıfırdır; kalkış ve duruş kendiliğinden yumuşar. */
export function yumusakIz(ts: readonly number[], vs: readonly number[]): (t: number) => number {
  const N = ts.length;
  if (N === 0) return () => 0;
  if (N === 1) return () => vs[0];
  const h: number[] = [];
  const e: number[] = [];
  for (let i = 0; i < N - 1; i++) {
    h.push(Math.max(1e-6, ts[i + 1] - ts[i]));
    e.push((vs[i + 1] - vs[i]) / h[i]);
  }
  const m: number[] = new Array(N).fill(0);
  m[0] = e[0];
  m[N - 1] = e[N - 2];
  for (let i = 1; i < N - 1; i++) {
    if (e[i - 1] * e[i] <= 0) continue;
    const w1 = 2 * h[i] + h[i - 1];
    const w2 = h[i] + 2 * h[i - 1];
    m[i] = (w1 + w2) / (w1 / e[i - 1] + w2 / e[i]);
  }
  return (t) => {
    if (t <= ts[0]) return vs[0];
    if (t >= ts[N - 1]) return vs[N - 1];
    let i = 0;
    while (i < N - 2 && t > ts[i + 1]) i++;
    const u = (t - ts[i]) / h[i];
    const u2 = u * u;
    const u3 = u2 * u;
    return (
      (2 * u3 - 3 * u2 + 1) * vs[i] + (u3 - 2 * u2 + u) * h[i] * m[i] + (-2 * u3 + 3 * u2) * vs[i + 1] + (u3 - u2) * h[i] * m[i + 1]
    );
  };
}

export interface Surus {
  x: (t: number) => number;
  y: (t: number) => number;
  /** Derece; 0 = sağa (doğu) */
  a: (t: number) => number;
  /** Ön tekerlek açısı, derece (+ sağa) */
  teker: (t: number) => number;
  /** Birim / t cinsinden hız */
  hiz: (t: number) => number;
}

const SURUS_ADIM = 480;

/**
 * Aracın merkezi verilen noktalardan geçer; arka aks merkezin peşinden sürüklenir. Yön bundan çıktığı için
 * araba yana kaymaz, dönüşe burnuyla girer ve direksiyonu toplayarak çıkar.
 */
export function surusHazirla(kareler: readonly KF[], arkaAks: number): Surus {
  const ts = kareler.map((k) => k[0]);
  const x = yumusakIz(ts, kareler.map((k) => k[1]));
  const y = yumusakIz(ts, kareler.map((k) => k[2]));
  // Başlangıç yönü: ilk gerçek hareket
  let yon = 0;
  for (let i = 1; i <= SURUS_ADIM; i++) {
    const dx = x(i / SURUS_ADIM) - x(0);
    const dy = y(i / SURUS_ADIM) - y(0);
    if (Math.hypot(dx, dy) > 0.4) {
      yon = Math.atan2(dy, dx);
      break;
    }
  }
  const aci: number[] = [];
  const hiz: number[] = [];
  const teker: number[] = [];
  let rx = x(0) - arkaAks * Math.cos(yon);
  let ry = y(0) - arkaAks * Math.sin(yon);
  let onceki = yon;
  let px = x(0);
  let py = y(0);
  for (let i = 0; i <= SURUS_ADIM; i++) {
    const cx = x(i / SURUS_ADIM);
    const cy = y(i / SURUS_ADIM);
    let a = Math.atan2(cy - ry, cx - rx);
    while (a - onceki > Math.PI) a -= Math.PI * 2;
    while (a - onceki < -Math.PI) a += Math.PI * 2;
    rx = cx - arkaAks * Math.cos(a);
    ry = cy - arkaAks * Math.sin(a);
    const yol = Math.hypot(cx - px, cy - py);
    aci.push((a * 180) / Math.PI);
    hiz.push(yol * SURUS_ADIM);
    const kirma = yol > 1e-4 ? (Math.atan(((a - onceki) / yol) * arkaAks * 2) * 180) / Math.PI : (teker[i - 1] ?? 0);
    teker.push(sinirla(kirma, -32, 32));
    onceki = a;
    px = cx;
    py = cy;
  }
  hiz[0] = hiz[1];
  const oku = (d: number[]) => (t: number) => {
    const f = sinirla(t, 0, 1) * SURUS_ADIM;
    const i = Math.min(SURUS_ADIM - 1, Math.floor(f));
    return d[i] + (d[i + 1] - d[i]) * (f - i);
  };
  return { x, y, a: oku(aci), teker: oku(teker), hiz: oku(hiz) };
}
