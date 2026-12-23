/**
 * Güne göre soru sırası — saf mantık, hiçbir import yok.
 * Eski hesapta art arda günler art arda sorulara düşüyordu (9 gün üst üste motor sorusu).
 * Adım, soru sayısıyla aralarında asal ve ~0,618 katıdır: komşu günler havuzun uzak yerlerinden gelir ve
 * bütün havuz bitmeden aynı soru tekrar etmez.
 */
function obeb(a: number, b: number): number {
  return b === 0 ? a : obeb(b, a % b);
}

/** "YYYY-MM-DD" → 1970'ten bu yana gün sayısı */
export function gunNumarasi(gunAnahtari: string): number {
  const [y, a, g] = gunAnahtari.split("-").map(Number);
  return Math.floor(Date.UTC(y, a - 1, g) / 86400000);
}

export function gunIndeksi(gunAnahtari: string, adet: number): number {
  if (adet <= 1) return 0;
  let adim = Math.max(1, Math.round(adet * 0.618));
  while (obeb(adim, adet) !== 1) adim += 1;
  const n = gunNumarasi(gunAnahtari) % adet;
  return (((n * adim) % adet) + adet) % adet;
}
