import { useWindowDimensions } from "react-native";
import { ekranDuzeni } from "@/utils/ekranDuzeni";
import type { EkranDuzeni } from "@/utils/ekranDuzeni";

/** Tablet ve yan çevrilmiş geniş ekran bilgisi; ekran dönünce yenilenir */
export function useEkranDuzeni(): EkranDuzeni {
  const { width, height } = useWindowDimensions();
  return ekranDuzeni(width, height);
}
