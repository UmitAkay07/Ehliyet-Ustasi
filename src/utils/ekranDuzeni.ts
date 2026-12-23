/** Soru ekranlarının tablet düzeni (saf mantık; çalışma zamanında hiçbir şey import etmez). */

/** Kısa kenarı bundan geniş ekran tablet sayılır (Android'in sw600dp sınırı) */
export const TABLET_EN_AZ_DP = 600;
/** Bu genişlikten sonra soru solda, şıklar sağda durur */
export const IKI_SUTUN_EN_AZ_DP = 900;
export const SORU_TEK_SUTUN_GENISLIK = 720;
export const SORU_IKI_SUTUN_GENISLIK = 1120;

export interface EkranDuzeni {
  tablet: boolean;
  ikiSutun: boolean;
  /** Soru ekranının ortalanan içerik genişliği */
  soruGenisligi: number;
}

export function ekranDuzeni(genislik: number, yukseklik: number): EkranDuzeni {
  const tablet = Math.min(genislik, yukseklik) >= TABLET_EN_AZ_DP;
  const ikiSutun = tablet && genislik >= IKI_SUTUN_EN_AZ_DP;
  return { tablet, ikiSutun, soruGenisligi: ikiSutun ? SORU_IKI_SUTUN_GENISLIK : SORU_TEK_SUTUN_GENISLIK };
}
