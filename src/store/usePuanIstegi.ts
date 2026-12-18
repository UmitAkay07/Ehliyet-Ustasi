import { useEffect } from "react";
import { Platform } from "react-native";
import * as StoreReview from "expo-store-review";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { create } from "zustand";
import { useAppStore } from "@/store/useAppStore";
import { puanIstegiAcilmali } from "@/utils/puanKurali";

/** Sonuç ekranı önce görünsün, istek ardından açılsın */
const GECIKME_MS = 1200;
/** 1.0.x sürümlerindeki puan isteğinin (yalnızca prova geçilince, Google'ın penceresi) kaydı; görmüş olana yenisi gösterilmez */
const ESKI_ISTEK_ANAHTARI = "ehliyet-ustasi-puan-istegi-v1";

async function eskiIstekGosterildiMi(): Promise<boolean> {
  try {
    return (await AsyncStorage.getItem(ESKI_ISTEK_ANAHTARI)) !== null;
  } catch {
    return false;
  }
}

interface PuanPenceresi {
  acik: boolean;
  kapat: () => void;
}

/** Puan isteği penceresinin açık olup olmadığı (kalıcı değil) */
export const usePuanPenceresi = create<PuanPenceresi>()((set) => ({
  acik: false,
  kapat: () => set({ acik: false }),
}));

/**
 * `tamamlandi` true olunca (test ya da prova iyi sonuçla bitti, simülasyon bitti, günün sorusu doğru çözüldü) puan isteğini açar.
 * Kullanıcı puan vermezse en fazla 3 kez, en az 24 saat arayla tekrar sorulur; "Puan ver"e dokunan bir daha görmez
 * (kurallar: utils/puanKurali.ts). Açıldığı anda gösterim kaydedilir.
 * Kullanıcı gecikme dolmadan ekrandan çıkarsa açılmaz; bir sonraki tamamlamada açılır.
 */
export function usePuanIstegiTetikle(tamamlandi: boolean): void {
  useEffect(() => {
    if (!tamamlandi) return;
    const uygunMu = (eskiGorüldü: boolean) => {
      const m = useAppStore.getState();
      return puanIstegiAcilmali(
        { sayi: m.puanIstegiSayisi, gosterildi: m.puanIstegiGosterildi, son: m.puanIstegiSon, verdi: m.puanVerildi },
        Date.now(),
        eskiGorüldü
      );
    };
    if (!uygunMu(false)) return;
    let iptal = false;
    const zamanlayici = setTimeout(async () => {
      const eskisiGosterildi = await eskiIstekGosterildiMi();
      if (iptal || usePuanPenceresi.getState().acik || !uygunMu(eskisiGosterildi)) return;
      useAppStore.getState().puanIstegiGosterildiIsaretle();
      if (Platform.OS === "ios") {
        // Apple özel puan penceresine izin vermez (5.6.1): sistemin penceresi istenir. Apple yılda en fazla
        // 3 kez gösterir ve gösterip göstermediğini bildirmez; bu yüzden "puan verdi" işaretlenmez.
        StoreReview.requestReview().catch(() => {});
        return;
      }
      usePuanPenceresi.setState({ acik: true });
    }, GECIKME_MS);
    return () => {
      iptal = true;
      clearTimeout(zamanlayici);
    };
  }, [tamamlandi]);
}
