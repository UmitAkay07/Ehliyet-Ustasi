/**
 * Uzun metni sesli okuma için parçalar — saf mantık, hiçbir import yok.
 * Android'in konuşma motoru tek seferde en çok 4000 karakter alır; aşan metin hiç okunmuyordu.
 */
export const SES_PARCA_SINIRI = 3500;

export function metniBol(metin: string, sinir = SES_PARCA_SINIRI): string[] {
  const parcalar: string[] = [];
  let kalan = metin.trim();
  while (kalan.length > sinir) {
    const pencere = kalan.slice(0, sinir);
    // Önce cümle sonu, yoksa boşluk, o da yoksa sınırdan böl
    let kes = Math.max(pencere.lastIndexOf(". "), pencere.lastIndexOf("! "), pencere.lastIndexOf("? "));
    if (kes > 0) kes += 1;
    else kes = pencere.lastIndexOf(" ");
    if (kes <= 0) kes = sinir;
    parcalar.push(kalan.slice(0, kes).trim());
    kalan = kalan.slice(kes).trim();
  }
  if (kalan) parcalar.push(kalan);
  return parcalar;
}
