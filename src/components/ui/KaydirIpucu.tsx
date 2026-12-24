import React, { useCallback, useEffect, useRef, useState } from "react";
import { Animated, Easing, LayoutChangeEvent, NativeScrollEvent, NativeSyntheticEvent, Pressable, ScrollView, Text, View } from "react-native";
import Ionicons from "@expo/vector-icons/Ionicons";
import { useTheme } from "@/theme";

/** Altta bu kadar dp'den az içerik kaldıysa ipucu kaybolur */
const ESIK_DP = 72;
/** Sayfanın sonuna bu kadar kala "sona gelindi" sayılır (en altta yalnızca geçiş düğmeleri var) */
const SON_ESIK_DP = 200;

/**
 * Dikey ScrollView'in altında henüz görünmeyen içerik varsa "aşağı kaydır" ipucu gösterir.
 * Kullanım: scrollProps ve ref'i ScrollView'a ver, ipucu'yu ScrollView'in kardeşi (göreli kapsayıcı içinde) olarak çiz.
 * altBosluk: sayfa gezinme çubuğunun altına uzanıyorsa çubuğun yüksekliği (ipucu altında kalmasın).
 */
export function useKaydirIpucu(onSonaGelindi?: () => void, altBosluk = 0) {
  const ref = useRef<ScrollView>(null);
  const olcu = useRef({ icerik: 0, gorunum: 0, konum: 0 });
  const [altaVar, setAltaVar] = useState(false);
  const sonaGelindi = useRef(onSonaGelindi);
  sonaGelindi.current = onSonaGelindi;

  const guncelle = useCallback(() => {
    const { icerik, gorunum, konum } = olcu.current;
    const var_ = gorunum > 0 && icerik - gorunum - konum > ESIK_DP;
    setAltaVar((onceki) => (onceki === var_ ? onceki : var_));
    if (gorunum > 0 && icerik > 0 && icerik - gorunum - konum <= SON_ESIK_DP) sonaGelindi.current?.();
  }, []);

  const scrollProps = {
    onLayout: (e: LayoutChangeEvent) => {
      olcu.current.gorunum = e.nativeEvent.layout.height;
      guncelle();
    },
    onContentSizeChange: (_w: number, h: number) => {
      olcu.current.icerik = h;
      guncelle();
    },
    onScroll: (e: NativeSyntheticEvent<NativeScrollEvent>) => {
      olcu.current.konum = e.nativeEvent.contentOffset.y;
      guncelle();
    },
    scrollEventThrottle: 32,
  };

  const ipucu = altaVar ? <KaydirIpucu altBosluk={altBosluk} onPress={() => ref.current?.scrollToEnd({ animated: true })} /> : null;
  return { ref, scrollProps, ipucu };
}

export function KaydirIpucu({ onPress, altBosluk = 0 }: { onPress: () => void; altBosluk?: number }) {
  const { colors, fontSize, fontFamily } = useTheme();
  const zipla = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    const dongu = Animated.loop(
      Animated.sequence([
        Animated.timing(zipla, { toValue: 1, duration: 650, easing: Easing.inOut(Easing.quad), useNativeDriver: true }),
        Animated.timing(zipla, { toValue: 0, duration: 650, easing: Easing.inOut(Easing.quad), useNativeDriver: true }),
      ])
    );
    dongu.start();
    return () => dongu.stop();
  }, [zipla]);

  return (
    <View pointerEvents="box-none" style={{ position: "absolute", left: 0, right: 0, bottom: 12 + altBosluk, alignItems: "center" }}>
      <Pressable
        onPress={onPress}
        accessibilityRole="button"
        accessibilityLabel="Aşağı kaydır, devamı var"
        hitSlop={8}
        style={{
          flexDirection: "row",
          alignItems: "center",
          gap: 6,
          paddingVertical: 8,
          paddingLeft: 14,
          paddingRight: 10,
          borderRadius: 999,
          backgroundColor: colors.primary,
          shadowColor: "#000",
          shadowOpacity: 0.3,
          shadowRadius: 6,
          shadowOffset: { width: 0, height: 3 },
          elevation: 6,
        }}
      >
        <Text style={{ color: colors.onPrimary, fontSize: fontSize.xs, fontFamily: fontFamily.extrabold }}>Aşağı kaydır</Text>
        <Animated.View style={{ transform: [{ translateY: zipla.interpolate({ inputRange: [0, 1], outputRange: [-2, 3] }) }] }}>
          <Ionicons name="chevron-down" size={18} color={colors.onPrimary} />
        </Animated.View>
      </Pressable>
    </View>
  );
}
