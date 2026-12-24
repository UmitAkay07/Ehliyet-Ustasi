/**
 * Manevraların sürüş hesabı (saf mantık). Araba, arka aksı yana kaymayan gerçek araç modeliyle sürülür:
 * yalnızca gaz, fren ve direksiyon vardır; konum ve açı bunlardan çıkar. Birim: araba 28 x 50.
 */

export interface KeyFrame {
  x: number;
  y: number;
  /** Derece, 0 = burun yukarı, saat yönünde artar */
  a: number;
  signalLeft: number;
  signalRight: number;
  brake: number;
}

export type Sinyal = "sol" | "sag" | "yok";

/** Ön-arka aks arası ve araba merkezinin arka aksa uzaklığı */
export const AKS = 26.5;
export const ARKA = 13.5;
/** Kareler bu aralıkla üretilir */
export const ADIM_MS = 40;

/** Durmadan yapılan tek hareket */
export interface Hamle {
  /** Kat edilecek yol; eksi: geri */
  yol: number;
  /** En yüksek hız (birim/sn) */
  hiz: number;
  /** Hızlanma ve yavaşlama ivmesi (birim/sn²) */
  gaz?: number;
  fren?: number;
  /** Başlangıç ve bitiş hızı; verilmezse duruştan kalkar ve durur */
  basHiz?: number;
  sonHiz?: number;
  /** Yol boyunca direksiyon: [yol, ön tekerlek derecesi (+ sağa)]; aralar doğrusal */
  direksiyon?: ReadonlyArray<readonly [number, number]>;
  /** Yol boyunca sinyal: [yol, sinyal] */
  sinyal?: Sinyal | ReadonlyArray<readonly [number, Sinyal]>;
}
export interface Bekleme {
  bekle: number;
  sinyal?: Sinyal;
  /** Dururken frene basılı mı (varsayılan evet) */
  fren?: boolean;
}

function dogrusal(d: ReadonlyArray<readonly [number, number]> | undefined, s: number): number {
  if (!d || d.length === 0) return 0;
  if (s <= d[0][0]) return d[0][1];
  for (let i = 0; i < d.length - 1; i++) {
    if (s <= d[i + 1][0]) return d[i][1] + ((d[i + 1][1] - d[i][1]) * (s - d[i][0])) / Math.max(1e-6, d[i + 1][0] - d[i][0]);
  }
  return d[d.length - 1][1];
}

function sinyalAl(s: Hamle["sinyal"], yol: number): Sinyal {
  if (s === undefined) return "yok";
  if (typeof s === "string") return s;
  let son: Sinyal = "yok";
  for (const [y, v] of s) if (yol >= y) son = v;
  return son;
}

/** Verilen konumdan (araba merkezi) başlayarak hareketleri sırayla sürer; eşit zaman aralıklı kareler döndürür */
export function sur(bas: { x: number; y: number; a: number }, adimlar: ReadonlyArray<Hamle | Bekleme>): KeyFrame[] {
  let yon = (bas.a * Math.PI) / 180;
  // Arka aksın konumu
  let rx = bas.x - ARKA * Math.sin(yon);
  let ry = bas.y + ARKA * Math.cos(yon);
  const kareler: KeyFrame[] = [];
  let birikim = 0;
  const ALT = 8;
  const dt = ADIM_MS / 1000 / ALT;
  const yaz = (sinyal: Sinyal, fren: boolean) => {
    if (birikim++ % ALT !== 0) return;
    const yuvarla = (v: number) => Math.round(v * 100) / 100;
    kareler.push({
      x: yuvarla(rx + ARKA * Math.sin(yon)),
      y: yuvarla(ry - ARKA * Math.cos(yon)),
      a: yuvarla((yon * 180) / Math.PI),
      signalLeft: sinyal === "sol" ? 1 : 0,
      signalRight: sinyal === "sag" ? 1 : 0,
      brake: fren ? 1 : 0,
    });
  };
  for (const adim of adimlar) {
    if ("bekle" in adim) {
      const adet = Math.round((adim.bekle / ADIM_MS) * ALT);
      for (let i = 0; i < adet; i++) yaz(adim.sinyal ?? "yok", adim.fren ?? true);
      continue;
    }
    const L = Math.abs(adim.yol);
    const isaret = adim.yol < 0 ? -1 : 1;
    const gaz = adim.gaz ?? 70;
    const frenIvme = adim.fren ?? 80;
    const sonHiz = adim.sonHiz ?? 0;
    let v = adim.basHiz ?? 0;
    let s = 0;
    while (s < L - 0.02) {
      // Kalan yolda durabilmek için izin verilen hız
      const izin = Math.sqrt(sonHiz * sonHiz + 2 * frenIvme * (L - s));
      const hedef = Math.min(adim.hiz, izin);
      const frende = izin < adim.hiz && v >= izin - 1;
      v = v < hedef ? Math.min(hedef, v + gaz * dt) : Math.max(hedef, v - frenIvme * dt * 1.6);
      v = Math.max(v, 2);
      const ds = Math.min(v * dt, L - s);
      const teker = (dogrusal(adim.direksiyon, s) * Math.PI) / 180;
      const donus = (Math.tan(teker) / AKS) * ds * isaret;
      const orta = yon + donus / 2;
      rx += Math.sin(orta) * ds * isaret;
      ry -= Math.cos(orta) * ds * isaret;
      yon += donus;
      s += ds;
      yaz(sinyalAl(adim.sinyal, s), frende);
    }
    // Hareketin tam bittiği konum her zaman bir karedir
    birikim = 0;
    yaz(sinyalAl(adim.sinyal, L), sonHiz === 0);
    birikim = 0;
  }
  return kareler;
}

/** İleri S hareketi: aracı `kayma` kadar yana (+ sağa) alıp yeniden düzelten direksiyon programı */
export function sHareketi(kayma: number, derece: number, baslangic = 0): Array<readonly [number, number]> {
  const yon = Math.sign(kayma) || 1;
  const hedef = Math.abs(kayma);
  const program = (tut: number): Array<readonly [number, number]> => {
    const r = 16;
    const d = derece * yon;
    const p: Array<readonly [number, number]> = [[baslangic, 0]];
    let s = baslangic;
    for (const [ek, v] of [[r, d], [tut, d], [2 * r, -d], [tut, -d], [r, 0]] as const) p.push([(s += ek), v]);
    return p;
  };
  const olc = (tut: number) => {
    const p = program(tut);
    const k = sur({ x: 0, y: 0, a: 0 }, [{ yol: p[p.length - 1][0], hiz: 200, basHiz: 200, sonHiz: 200, direksiyon: p }]);
    return Math.abs(k[k.length - 1].x);
  };
  let alt = 0;
  let ust = 160;
  for (let i = 0; i < 30; i++) {
    const orta = (alt + ust) / 2;
    if (olc(orta) < hedef) alt = orta;
    else ust = orta;
  }
  return program((alt + ust) / 2);
}
