import * as Speech from "expo-speech";
import { metniBol } from "@/utils/metinBol";

let hazirlik: Promise<void> | null = null;

/**
 * Seslendirme motorunu önceden uyandırır. Android'de motor ilk konuşma isteğinde bağlanır ve bu
 * birkaç saniye sürdüğü için anlatım geç başlıyordu. Ekran açılırken çağrılır; ikinci çağrı aynı
 * sözü döndürür.
 */
export function seslendirmeHazirla(): Promise<void> {
  if (!hazirlik) {
    hazirlik = Speech.getAvailableVoicesAsync()
      .then(() => undefined)
      .catch((e) => {
        console.warn("[seslendirme] motor hazırlanamadı:", String(e));
        hazirlik = null;
      });
  }
  return hazirlik;
}

/**
 * Türkçe metni cihazın varsayılan Türkçe sesiyle okur. Belirli bir ses seçilmez: listede görünen
 * bir ses cihazda yüklü olmayabiliyor ve o zaman motor hiç konuşmuyordu (emülatörde görüldü).
 */
export function seslendir(metin: string, secenekler: Speech.SpeechOptions = {}): void {
  // Android tek seferde en çok 4000 karakter okur; uzun metin sıraya parça parça verilir
  const parcalar = metniBol(metin);
  const { onStart, onDone, ...ortak } = secenekler;
  parcalar.forEach((parca, i) => {
    Speech.speak(parca, {
      language: "tr",
      ...ortak,
      ...(i === 0 && onStart ? { onStart } : {}),
      ...(i === parcalar.length - 1 && onDone ? { onDone } : {}),
    });
  });
}
