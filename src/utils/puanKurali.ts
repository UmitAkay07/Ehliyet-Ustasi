/** Puan isteğinin en fazla kaç kez gösterileceği (kullanıcı puan vermezse) */
export const PUAN_ISTEGI_MAKS = 3;
/** İki istek arasındaki en kısa süre: aynı oturumda art arda sorulmaz */
export const PUAN_ISTEGI_ARALIK_MS = 24 * 60 * 60 * 1000;

/** Sınavın geçme barajıyla aynı */
const IYI_SONUC_ORANI = 0.7;

/** Puan yalnızca iyi biten bir testten sonra istenir; başarısız sonucun üstüne pencere açılmaz */
export function iyiSonucMu(dogru: number, toplam: number): boolean {
  return toplam > 0 && dogru / toplam >= IYI_SONUC_ORANI;
}

export interface PuanDurumu {
  /** Daha önce kaç kez gösterildi (eski kayıtlarda yok: gosterildi=true ise 1 sayılır) */
  sayi?: number;
  /** Eski sürümdeki "gösterildi" bayrağı */
  gosterildi: boolean;
  /** Son gösterim zamanı (ms) */
  son?: number;
  /** "Puan ver" düğmesine dokunuldu mu */
  verdi?: boolean;
}

export function puanIstegiSayisi(d: Pick<PuanDurumu, "sayi" | "gosterildi">): number {
  return Math.max(d.sayi ?? 0, d.gosterildi ? 1 : 0);
}

/**
 * Puan isteği şimdi açılmalı mı?
 * Hayır: puan verdiyse, 3 kez gösterildiyse, son istekten 24 saat geçmediyse ya da 1.0.x'te Google'ın eski penceresi görüldüyse.
 * Evet: diğer durumlarda (ilk kez, ya da puan vermemiş ve yeterince zaman geçmiş).
 */
export function puanIstegiAcilmali(d: PuanDurumu, simdi: number, eskiIstekGorulduMu: boolean): boolean {
  if (d.verdi || eskiIstekGorulduMu) return false;
  const sayi = puanIstegiSayisi(d);
  if (sayi >= PUAN_ISTEGI_MAKS) return false;
  if (sayi > 0 && d.son !== undefined && simdi - d.son < PUAN_ISTEGI_ARALIK_MS) return false;
  return true;
}
