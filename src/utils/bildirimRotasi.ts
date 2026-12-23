/**
 * Bildirime dokununca açılacak ekran (saf mantık; çalışma zamanında hiçbir şey import etmez).
 * Rota bildirimin `data` alanında DEĞİL kimliğinde taşınır: yayın derlemesinde R8, expo-notifications'ın veriyi
 * saklayan yöntemini siliyor ve `data` verilen her bildirimin kurulumu "org.json.JSONObject" hatasıyla düşüyor.
 */

export const BILDIRIM_ROTALARI = {
  tekrar: "/tekrar",
  testler: "/(tabs)/testler",
  prova: "/prova",
  ana: "/(tabs)",
} as const;
export type BildirimHedefi = keyof typeof BILDIRIM_ROTALARI;
export type BildirimRotasi = (typeof BILDIRIM_ROTALARI)[BildirimHedefi];

/**
 * Her kurulumda farklı kimlik: önce yeniler kurulup eskiler kimliğiyle silindiği için aynı kimlik yeniyi de silerdi.
 */
export function bildirimKimligi(hedef: BildirimHedefi, zaman: number, kurulumAni: number): string {
  return `${hedef}_${zaman}_${kurulumAni}`;
}

/** Kimlikten rota; eski sürümün rastgele kimlikli bildiriminde null (uygulama olduğu gibi açılır) */
export function bildirimRotasi(kimlik: string): BildirimRotasi | null {
  const eslesme = /^([a-z]+)_\d+_\d+$/.exec(kimlik);
  if (!eslesme || !Object.hasOwn(BILDIRIM_ROTALARI, eslesme[1])) return null;
  return BILDIRIM_ROTALARI[eslesme[1] as BildirimHedefi];
}

/** Sınav sürerken bildirime dokunmak sınavın üstüne başka ekran açmasın; zaten açık olan ekran da ikinci kez açılmasın */
export function rotaAcilmali(rota: BildirimRotasi, acikYol: string): boolean {
  if (acikYol === "/prova") return false;
  return rota.replace("/(tabs)", "") !== acikYol.replace(/^\/$/, "");
}
