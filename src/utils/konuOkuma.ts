/**
 * Konunun ne zaman "okundu" sayılacağı (saf mantık; çalışma zamanında hiçbir şey import etmez).
 * Sayfanın sonuna inmek yetmez, hızlıca sona kaydıran okumuş sayılmaz: en az tahmini sürenin beşte biri geçmeli.
 */
export const EN_AZ_OKUMA_MS = 10_000;
export const EN_COK_OKUMA_MS = 45_000;

export function gerekenOkumaMs(okumaSuresiDk: number): number {
  const beste = Math.max(0, okumaSuresiDk) * 60_000 * 0.2;
  return Math.min(EN_COK_OKUMA_MS, Math.max(EN_AZ_OKUMA_MS, beste));
}

/** Sayfanın sonuna gelindiğinde "okundu" demek için daha ne kadar beklenmeli */
export function kalanOkumaMs(okumaSuresiDk: number, gecenMs: number): number {
  return Math.max(0, gerekenOkumaMs(okumaSuresiDk) - Math.max(0, gecenMs));
}
