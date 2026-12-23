import AsyncStorage from "@react-native-async-storage/async-storage";
import { yarimProvaGecerliMi } from "@/utils/yarimProvaKurali";
import type { YarimProva } from "@/utils/yarimProvaKurali";

export const YARIM_PROVA_ANAHTARI = "ehliyet-ustasi-yarim-prova-v1";

/** Yazmalar sıraya girer: arka arkaya cevaplarda eski kayıt yeninin üstüne binmesin, silme en son uygulansın */
let sira: Promise<void> = Promise.resolve();

function siraya(is: () => Promise<void>): void {
  sira = sira.then(is).catch((e) => console.warn("[prova] yarım prova kaydı güncellenemedi:", String(e)));
}

export function yarimProvaKaydet(kayit: YarimProva): void {
  siraya(() => AsyncStorage.setItem(YARIM_PROVA_ANAHTARI, JSON.stringify(kayit)));
}

export function yarimProvaSil(): void {
  siraya(() => AsyncStorage.removeItem(YARIM_PROVA_ANAHTARI));
}

/** Süresi bitmemiş, biçimi düzgün kayıt varsa döner; değilse null */
export async function yarimProvaOku(): Promise<YarimProva | null> {
  try {
    await sira;
    const ham = await AsyncStorage.getItem(YARIM_PROVA_ANAHTARI);
    if (!ham) return null;
    const kayit: unknown = JSON.parse(ham);
    if (yarimProvaGecerliMi(kayit, Date.now())) return kayit;
    yarimProvaSil();
  } catch (e) {
    console.warn("[prova] yarım prova okunamadı:", String(e));
  }
  return null;
}
