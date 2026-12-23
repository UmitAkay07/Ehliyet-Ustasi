/** Yarım kalan prova kaydı — saf mantık, hiçbir import yok. */
export interface YarimProva {
  soruIdler: string[];
  cevaplar: (number | null)[];
  isaretli: boolean[];
  index: number;
  /** Sınavın bitiş anı (gerçek saat, ms) */
  bitis: number;
  /** Şık sırası tohumu: devam edince şıklar aynı yerde kalsın */
  tohum: number;
}

/** Biçimi düzgün ve süresi dolmamış mı (bozuk kayıt ekranı çökertmesin) */
export function yarimProvaGecerliMi(kayit: unknown, simdi: number): kayit is YarimProva {
  if (!kayit || typeof kayit !== "object") return false;
  const k = kayit as Partial<YarimProva>;
  if (!Array.isArray(k.soruIdler) || !Array.isArray(k.cevaplar) || !Array.isArray(k.isaretli)) return false;
  const n = k.soruIdler.length;
  return (
    n > 0 &&
    k.cevaplar.length === n &&
    k.isaretli.length === n &&
    k.soruIdler.every((id) => typeof id === "string") &&
    k.cevaplar.every((c) => c === null || (Number.isInteger(c) && (c as number) >= 0 && (c as number) < 4)) &&
    Number.isInteger(k.index) &&
    (k.index as number) >= 0 &&
    (k.index as number) < n &&
    typeof k.tohum === "number" &&
    typeof k.bitis === "number" &&
    k.bitis > simdi
  );
}
