/**
 * Aynı bilgiyi soran sorular. Aynı test ya da provada bir gruptan yalnızca bir soru çıkar;
 * soru havuzundan silinmezler (kullanıcı kayıtları kimliklere bağlı).
 * Saf: hiçbir şey import etmez (test: scripts/test-sorular.mjs).
 */
export const BENZER_GRUPLAR: string[][] = [
  // Trafik
  ["tr-002", "sen-23"],
  ["tr-010", "sen-21"],
  ["tr-013", "sen-26"],
  ["tr-016", "sen-14"],
  ["tr-019", "sen-36"],
  ["tr-021", "sen-08"],
  ["ek-yi02", "sen-02"],
  ["ek-ii01", "sen-37"],
  ["ek-ii07", "sen-25"],
  ["ek-gu02", "sen-22"],
  ["ek-yg07", "sen-04"],
  ["ek-sl07", "sen-20"],
  ["ek-hk03", "meb-tr-15"],
  ["ek-tk03", "ek-tk11"],
  ["ek-yg06", "sen-17"],
  ["tr-003", "sen-31"],
  ["tr-023", "sen-24", "ek-ii05", "meb-tr-22"],
  ["tr-008", "sen-29", "sen-30", "ek-as01", "ek-as06"],
  ["tr-009", "ek-bc03"],
  ["tr-012", "ek-bc06", "meb-tr-01"],
  ["tr-015", "meb-tr-25"],
  ["tr-017", "meb-tr-18"],
  ["tr-018", "ek-bc01"],
  ["tr-025", "ek-hk11"],
  ["tr-001", "ek-hk01", "ek-hk02", "ek-hk10"],
  ["tr-006", "meb-tr-10", "ek-sl03"],
  ["tr-007", "ek-yi01", "sen-15"],
  ["ek-ii06", "sen-12"],
  ["ek-ii02", "ek-ii09", "ek-yi10"],
  ["ek-gu01", "sen-09", "sen-19"],
  ["ek-yg04", "sen-28"],
  ["ek-as05", "meb-tr-12"],
  ["ek-as08", "sen-13"],
  ["ek-cg09", "meb-tr-23"],
  // İlk yardım
  ["iy-tyd06", "iy-bt01"],
  ["iy-oy04", "iy-oy10", "iy-bt04", "iy-oy12"],
  ["iy-t09", "iy-oy01"],
  ["iy-ks05", "iy-ks12"],
  ["iy-ks02", "iy-ks13"],
  ["iy-tk05", "iy-tk14"],
  ["iy-tk07", "iy-tk13"],
  ["iy-t02", "iy-t10", "iy-t11", "iy-oy06"],
  ["iy-t15", "iy-oy07"],
  ["iy-t06", "iy-oy15"],
  ["iy-oy09", "iy-bt15"],
  ["iy-ks03", "iy-ks09", "meb-iy-12"],
  ["iy-oy02", "iy-oy11"],
  ["iy-ky08", "iy-ky09"],
  ["iy-tyd10", "meb-iy-09"],
  // Motor
  ["mt-009", "mt-013", "meb-mt-06"],
];

const GRUP_NO = new Map<string, number>();
BENZER_GRUPLAR.forEach((grup, no) => grup.forEach((id) => GRUP_NO.set(id, no)));

/**
 * Listeden sırayla en fazla `adet` soru seçer; benzer grubundan biri zaten seçildiyse diğerlerini atlar.
 * Yeterince farklı soru yoksa eksik kalanı atlananlarla tamamlar. `kullanilan` çağrılar arasında paylaşılabilir.
 */
export function benzersizSec<T extends { id: string }>(
  liste: T[],
  adet: number,
  kullanilan: Set<number> = new Set(),
): T[] {
  const secilen: T[] = [];
  const atlanan: T[] = [];
  for (const soru of liste) {
    if (secilen.length >= adet) break;
    const grup = GRUP_NO.get(soru.id);
    if (grup !== undefined && kullanilan.has(grup)) {
      atlanan.push(soru);
      continue;
    }
    if (grup !== undefined) kullanilan.add(grup);
    secilen.push(soru);
  }
  return [...secilen, ...atlanan.slice(0, adet - secilen.length)];
}
