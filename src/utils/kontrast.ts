/**
 * Dolu renkli zeminde okunur yazı rengi seçer (WCAG parlaklık hesabı). Saf: hiçbir şey import etmez.
 */
const ACIK_YAZI = "#FFFFFF";
const KOYU_YAZI = "#141414";

/** Yalnız "#RRGGBB" kabul eder */
function parlaklik(hex: string): number {
  const kanal = [1, 3, 5].map((i) => {
    const v = parseInt(hex.slice(i, i + 2), 16) / 255;
    return v <= 0.03928 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4;
  });
  return 0.2126 * kanal[0] + 0.7152 * kanal[1] + 0.0722 * kanal[2];
}

export function kontrastOrani(a: string, b: string): number {
  const x = parlaklik(a);
  const y = parlaklik(b);
  return (Math.max(x, y) + 0.05) / (Math.min(x, y) + 0.05);
}

/** Beyaz yeterince okunuyorsa beyaz, yoksa koyu yazı */
export function okunurYazi(zemin: string): string {
  if (!/^#[0-9a-f]{6}$/i.test(zemin)) return ACIK_YAZI;
  if (kontrastOrani(ACIK_YAZI, zemin) >= 4.5) return ACIK_YAZI;
  return kontrastOrani(KOYU_YAZI, zemin) > kontrastOrani(ACIK_YAZI, zemin) ? KOYU_YAZI : ACIK_YAZI;
}
