/**
 * 60 Saniyede Levha ve Gösterge Avı — Saf Oyun Mantığı (sıfır runtime import).
 * Node testleriyle doğrudan doğrulanır (scripts/test-av-oyunu.mjs).
 */

import type { GostergeLambasi } from "@/data/gostergeler";
import type { IsaretKategori, TrafikIsareti } from "@/types";

export type AvModu = "karma" | "levha" | "gosterge";

export const AV_SURE_SN = 60;
export const AV_BASLANGIC_CAN = 3;
export const AV_BONUS_SERI = 5;
export const AV_BONUS_SURE_SN = 3;

/** Av'a giren levhalar: sınav önceliğine göre ilk 96 */
export const AV_LEVHA_SAYISI = 96;

/**
 * Oyunda sorulabilecek levhalar. Resmi olmayan levha asla sorulmaz: eskiden bunların yerine genel bir
 * levha çiziliyor ve görsel, doğru şıkla uyuşmuyordu.
 */
export function avLevhaHavuzu(
  levhalar: readonly TrafikIsareti[],
  gorseliVar: (id: string) => boolean
): TrafikIsareti[] {
  return levhalar.slice(0, AV_LEVHA_SAYISI).filter((l) => gorseliVar(l.id));
}

export interface AvSorusu {
  tur: "levha" | "gosterge";
  id: string;
  hedefAd: string;
  anlam: string;
  secenekler: string[];
  dogruIndex: number;
  /** Levha ise kategori, gösterge ise renk */
  altBilgi: string;
  kategori?: IsaretKategori;
  gostergeRenk?: GostergeLambasi["renk"];
}

export interface AvPuanSonucu {
  kazanilanPuan: number;
  carpan: number;
  bonusSureSn: number;
}

/** Üst üste doğru sayısına göre kombo çarpanı (1x, 2x, 3x, 4x) */
export function komboCarpani(seri: number): number {
  if (seri >= 10) return 4;
  if (seri >= 6) return 3;
  if (seri >= 3) return 2;
  return 1;
}

/** Yeni seri sayısına göre (1'den başlar) puan ve bonus süre hesaplar */
export function puanHesapla(yeniSeri: number): AvPuanSonucu {
  const s = Math.max(1, Math.floor(yeniSeri));
  const carpan = komboCarpani(s);
  const kazanilanPuan = 10 * carpan;
  const bonusSureSn = s % AV_BONUS_SERI === 0 ? AV_BONUS_SURE_SN : 0;
  return { kazanilanPuan, carpan, bonusSureSn };
}

export interface AvDerece {
  unvan: string;
  mesaj: string;
}

export function avDereceHesapla(skor: number, dogru: number): AvDerece {
  if (skor >= 260 || dogru >= 16) {
    return { unvan: "Efsane Sürücü", mesaj: "Reflekslerin ve levha bilgin sınav seviyesinin çok üstünde!" };
  }
  if (skor >= 150 || dogru >= 10) {
    return { unvan: "Keskin Göz", mesaj: "Levhaları ve göstergeleri saniyeler içinde tanıyorsun." };
  }
  if (skor >= 70 || dogru >= 5) {
    return { unvan: "İyi Yoldasın", mesaj: "Birkaç tur daha oynarsan tüm göstergeler ezberine yerleşir." };
  }
  return { unvan: "Isınma Turu", mesaj: "Aşağıdaki kaçırdığın işaretlere göz atıp yeni bir tura başla!" };
}

function karistir<T>(dizi: readonly T[], rng: () => number): T[] {
  const k = [...dizi];
  for (let i = k.length - 1; i > 0; i--) {
    const j = Math.floor(rng() * (i + 1));
    [k[i], k[j]] = [k[j], k[i]];
  }
  return k;
}

/** İki levha aynı soruda şık olamayacak kadar yakın mı? */
export function ayniAnlamda(a: TrafikIsareti, b: TrafikIsareti): boolean {
  return a.ad === b.ad || (a.grup !== undefined && a.grup === b.grup);
}

/**
 * Verilen mod için benzersiz 4 şıklı yeni bir av sorusu üretir.
 * Aynı kategorideki/renkteki öğeleri öncelikli çeldirici seçerek oyunu gerçekçi kılar.
 */
export function avSorusuUret(
  mod: AvModu,
  levhalar: readonly TrafikIsareti[],
  gostergeler: readonly GostergeLambasi[],
  sonGorulenler: readonly string[] = [],
  rng: () => number = Math.random
): AvSorusu {
  const levhaHavuzu = levhalar;
  const secilenTur: "levha" | "gosterge" =
    mod === "levha"
      ? "levha"
      : mod === "gosterge"
      ? "gosterge"
      : rng() < 0.55
      ? "levha"
      : "gosterge";

  const sonSet = new Set(sonGorulenler.slice(-14));

  if (secilenTur === "gosterge" && gostergeler.length >= 4) {
    const taze = gostergeler.filter((g) => !sonSet.has(g.id));
    const adayHavuz = taze.length > 0 ? taze : gostergeler;
    const hedef = adayHavuz[Math.floor(rng() * adayHavuz.length)];

    const celdiriciRenk = hedef.renk === "mavi" ? "yesil" : hedef.renk;
    // Önce aynı renkten akıllı çeldiriciler, yetmezse diğer renklerden (mavi tek lamba: yeşil bilgi lambaları)
    const ayniRenk = karistir(
      gostergeler.filter((g) => g.id !== hedef.id && g.renk === celdiriciRenk),
      rng
    );
    const digerRenk = karistir(
      gostergeler.filter((g) => g.id !== hedef.id && g.renk !== celdiriciRenk),
      rng
    );
    const celdiriciler = [...ayniRenk, ...digerRenk]
      .filter((g) => g.ad !== hedef.ad)
      .slice(0, 3)
      .map((g) => g.ad);

    const secenekler = karistir([hedef.ad, ...celdiriciler], rng);
    const renkEtiket =
      hedef.renk === "kirmizi"
        ? "Kırmızı İkaz · Önemli"
        : hedef.renk === "sari"
        ? "Sarı İkaz · Uyarı"
        : hedef.renk === "mavi"
        ? "Mavi İkaz · Bilgi"
        : "Yeşil İkaz · Bilgi";

    return {
      tur: "gosterge",
      id: hedef.id,
      hedefAd: hedef.ad,
      anlam: hedef.anlam,
      secenekler,
      dogruIndex: secenekler.indexOf(hedef.ad),
      altBilgi: renkEtiket,
      gostergeRenk: hedef.renk,
    };
  }

  // Levha sorusu
  const taze = levhaHavuzu.filter((l) => !sonSet.has(l.id));
  const adayHavuz = taze.length > 0 ? taze : levhaHavuzu;
  const hedef = adayHavuz[Math.floor(rng() * adayHavuz.length)];

  const adaylar = levhaHavuzu.filter((l) => l.id !== hedef.id);
  const sirali = [
    ...karistir(adaylar.filter((l) => l.kategori === hedef.kategori), rng),
    ...karistir(adaylar.filter((l) => l.kategori !== hedef.kategori), rng),
  ];

  // Anlamı örtüşen levhalar (ör. "Park yeri" ile "Kapalı park yeri") birlikte şık olmaz; iki doğru cevap çıkardı
  const secilenler: TrafikIsareti[] = [hedef];
  for (const l of sirali) {
    if (secilenler.length >= 4) break;
    if (!secilenler.some((s) => ayniAnlamda(s, l))) secilenler.push(l);
  }
  const celdiriciSet = secilenler.slice(1).map((l) => l.ad);
  const secenekler = karistir([hedef.ad, ...celdiriciSet], rng);

  const katAd: Record<IsaretKategori, string> = {
    tehlike: "Tehlike Uyarı Levhası",
    yasak: "Yasaklama / Öncelik",
    mecburiyet: "Mecburiyet Levhası",
    bilgi: "Bilgi Levhası",
    durakPark: "Durma · Park Levhası",
    isikDurum: "Işıklı İşaret",
  };

  return {
    tur: "levha",
    id: hedef.id,
    hedefAd: hedef.ad,
    anlam: hedef.anlam,
    secenekler,
    dogruIndex: secenekler.indexOf(hedef.ad),
    altBilgi: katAd[hedef.kategori],
    kategori: hedef.kategori,
  };
}
