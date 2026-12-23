import { useCallback, useEffect, useState } from "react";
import { AppState } from "react-native";
import { useFocusEffect } from "expo-router";

/**
 * Ekran önde ve uygulama açıkken true. Döngülü çizimler bununla durur: üstüne başka ekran
 * açılınca ya da uygulama arka plana gidince boşuna pil harcamazlar.
 */
export function useEkranOnde(): boolean {
  const [odakta, setOdakta] = useState(true);
  const [acik, setAcik] = useState(AppState.currentState !== "background");

  useFocusEffect(
    useCallback(() => {
      setOdakta(true);
      return () => setOdakta(false);
    }, []),
  );

  useEffect(() => {
    const abone = AppState.addEventListener("change", (durum) => setAcik(durum !== "background"));
    return () => abone.remove();
  }, []);

  return odakta && acik;
}
