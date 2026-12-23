/**
 * Şık sırası — saf mantık, hiçbir import yok.
 * Eskiden şıklar soru kimliğine göre sabit kaydırılıyordu: aynı soruda doğru cevap hep aynı harfteydi ve
 * kullanıcı bilgiyi değil yeri ezberliyordu. Artık her oturumda (tohum) yeniden karıştırılır; aynı tohum
 * aynı sırayı verir, bu yüzden provada soruya geri dönünce şıklar yer değiştirmez.
 */

/** Tohumlu sözde rastgele sayı üreteci (mulberry32) */
function uretec(tohum: number): () => number {
  let a = tohum >>> 0;
  return () => {
    a = (a + 0x6d2b79f5) >>> 0;
    let t = a;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function metinOzeti(metin: string): number {
  let h = 2166136261;
  for (let i = 0; i < metin.length; i++) h = Math.imul(h ^ metin.charCodeAt(i), 16777619);
  return h >>> 0;
}

/** "Yalnız I", "I ve II", "I, II ve III" gibi öncüllü şıklar gerçek sınavda hep aynı düzende yazılır */
const ONCULLU = /^(yalnız\s+)?(I|II|III|IV|V)((\s*,\s*|\s+ve\s+|\s*-\s*)(I|II|III|IV|V))*\.?$/i;

/** Dört şık da tek sayı + aynı birimse ("50", "3 metre") sayısal değerleri, değilse null */
function sayisalDegerler(secenekler: readonly string[]): number[] | null {
  const parcalar = secenekler.map((s) => s.trim().match(/^%?\s*(\d+(?:[.,]\d+)?)\s*(\D*)$/));
  if (parcalar.some((p) => !p)) return null;
  const birimler = new Set(parcalar.map((p) => p![2].trim()));
  if (birimler.size > 1) return null;
  return parcalar.map((p) => Number(p![1].replace(",", ".")));
}

/** Oturum başına tohum */
export function yeniTohum(rng: () => number = Math.random): number {
  return Math.floor(rng() * 4294967296) >>> 0;
}

/**
 * Ekrandaki sıra: dönen dizinin i. elemanı, ekranda i. sırada gösterilecek şıkkın özgün indeksidir.
 * Öncüllü şıklar yazıldığı gibi kalır, salt sayılar küçükten büyüğe dizilir, geri kalanı karıştırılır.
 */
export function sikSirasi(soruId: string, secenekler: readonly string[], tohum: number): number[] {
  const sira = secenekler.map((_, i) => i);
  if (secenekler.every((s) => ONCULLU.test(s.trim()))) return sira;
  const sayilar = sayisalDegerler(secenekler);
  if (sayilar) return sira.sort((a, b) => sayilar[a] - sayilar[b]);
  const rng = uretec(metinOzeti(soruId) ^ tohum);
  for (let i = sira.length - 1; i > 0; i--) {
    const j = Math.floor(rng() * (i + 1));
    [sira[i], sira[j]] = [sira[j], sira[i]];
  }
  return sira;
}
