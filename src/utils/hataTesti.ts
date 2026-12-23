/** Hata defterinden tek testte sorulacaklar (saf mantık; çalışma zamanında hiçbir şey import etmez). */

/** Bugünkü tekrar oturumuyla aynı sınır (tekrar.ts → OTURUM_LIMITI) */
export const HATA_TESTI_LIMITI = 20;

/**
 * En uzun süredir denenmeyen hatalar önce gelir. Doğru bilinen defterden çıkar, yine yanlış yapılanın deneme
 * zamanı yenilenip sona geçer; böylece arka arkaya çözülen testler defterin tamamını dolaşır.
 */
export function hataTestiSec<T>(hatalar: readonly T[], sonDeneme: (hata: T) => number, limit = HATA_TESTI_LIMITI): T[] {
  return [...hatalar].sort((a, b) => sonDeneme(a) - sonDeneme(b)).slice(0, limit);
}
