import React, { useMemo, useState } from "react";
import { Pressable, Text, View } from "react-native";
import Animated, { useAnimatedStyle } from "react-native-reanimated";
import Ionicons from "@expo/vector-icons/Ionicons";
import { useTheme } from "@/theme";
import { useEkranOnde } from "@/services/ekranOdagi";
import { FilmSahnesi, useFilmSaati } from "./FilmSahnesi";
import { SAHNE_GENISLIK, SAHNE_YUKSEKLIK, sahneFilmi } from "./sahne";
import type { Sahne } from "./sahne";

/**
 * Soru üstünde gösterilen animasyonlu trafik sahnesi.
 * Zemin bir kez çizilir; araçlar, yayalar ve ışıklar arayüz iş parçacığında kayan katmanlardır (ekranın kendi hızında akar).
 * Dokununca durur/oynar; yavaş mod (0,5x) ve baştan sarma vardır. Yeni soruda `key` ile baştan kurulur.
 */
export function SenaryoSahnesi({ sahne, otomatikOynat = true }: { sahne: Sahne; otomatikOynat?: boolean }) {
  const { colors, fontSize, fontFamily, spacing, radius } = useTheme();
  const film = useMemo(() => sahneFilmi(sahne), [sahne]);
  const [oynuyor, setOynuyor] = useState(otomatikOynat);
  const [basladi, setBasladi] = useState(otomatikOynat);
  const [yavasMod, setYavasMod] = useState(false);
  const onde = useEkranOnde();
  const saat = useFilmSaati({ film, oynuyor: oynuyor && onde, hiz: yavasMod ? 0.5 : 1 });
  const { faz, perde } = saat;

  const cubukStili = useAnimatedStyle(() => ({ transform: [{ scaleX: faz.value }] }));
  const perdeStili = useAnimatedStyle(() => ({ opacity: perde.value }));

  const oynatDuraklat = () => {
    setBasladi(true);
    setOynuyor((o) => !o);
  };
  const basaSar = () => {
    saat.basaSar();
    setBasladi(true);
    setOynuyor(true);
  };

  return (
    <View
      style={{
        backgroundColor: colors.surfaceAlt,
        borderRadius: radius.md,
        borderWidth: 1,
        borderColor: colors.border,
        overflow: "hidden",
      }}
    >
      <Pressable
        onPress={oynatDuraklat}
        accessibilityRole="button"
        accessibilityLabel={oynuyor ? "Animasyonu duraklat" : "Animasyonu oynat"}
      >
        <Animated.View
          ref={saat.ref}
          collapsable={false}
          style={{ aspectRatio: SAHNE_GENISLIK / SAHNE_YUKSEKLIK, width: "100%", backgroundColor: colors.surfaceAlt }}
        >
          <FilmSahnesi film={film} faz={faz} />
          <Animated.View
            pointerEvents="none"
            style={[{ position: "absolute", top: 0, right: 0, bottom: 0, left: 0, backgroundColor: colors.surfaceAlt }, perdeStili]}
          />
          {!basladi ? (
            <View
              pointerEvents="none"
              style={{ position: "absolute", top: 0, right: 0, bottom: 0, left: 0, alignItems: "center", justifyContent: "center" }}
            >
              <View
                style={{
                  flexDirection: "row",
                  alignItems: "center",
                  gap: 6,
                  paddingVertical: 9,
                  paddingHorizontal: 16,
                  borderRadius: radius.pill,
                  backgroundColor: colors.primary,
                }}
              >
                <Ionicons name="play" size={16} color={colors.onPrimary} />
                <Text style={{ color: colors.onPrimary, fontSize: fontSize.sm, fontFamily: fontFamily.bold }}>Sahneyi oynat</Text>
              </View>
            </View>
          ) : null}
        </Animated.View>
      </Pressable>

      {/* İlerleme çubuğu */}
      <View style={{ height: 3, width: "100%", backgroundColor: colors.border }}>
        <Animated.View style={[{ height: 3, width: "100%", backgroundColor: colors.primary, transformOrigin: "left" }, cubukStili]} />
      </View>

      {/* Açıklama + oynatıcı düğmeleri */}
      <View
        style={{
          flexDirection: "row",
          alignItems: "center",
          gap: spacing.sm,
          paddingHorizontal: spacing.md,
          paddingVertical: spacing.sm,
        }}
      >
        <View style={{ flex: 1, gap: 2 }}>
          {sahne.lejant.map((satir) => (
            <Text
              key={satir}
              style={{ color: colors.textMuted, fontSize: fontSize.xs, fontFamily: fontFamily.semibold, lineHeight: 16 }}
            >
              {satir}
            </Text>
          ))}
        </View>

        <Pressable
          onPress={() => setYavasMod((v) => !v)}
          hitSlop={8}
          accessibilityRole="button"
          accessibilityLabel={yavasMod ? "Normal hıza geç" : "Yavaş oynat"}
          style={{
            paddingHorizontal: 7,
            paddingVertical: 4,
            borderRadius: radius.sm,
            borderWidth: 1,
            borderColor: yavasMod ? colors.primary : colors.border,
            backgroundColor: yavasMod ? colors.primarySoft : colors.surface,
          }}
        >
          <Text
            style={{
              color: yavasMod ? colors.primary : colors.textMuted,
              fontSize: 11,
              fontFamily: fontFamily.extrabold,
              fontVariant: ["tabular-nums"],
            }}
          >
            {yavasMod ? "0.5×" : "1×"}
          </Text>
        </Pressable>

        <Pressable
          onPress={oynatDuraklat}
          hitSlop={8}
          accessibilityRole="button"
          accessibilityLabel={oynuyor ? "Duraklat" : "Oynat"}
        >
          <Ionicons name={oynuyor ? "pause-circle" : "play-circle"} size={28} color={colors.primary} />
        </Pressable>

        <Pressable onPress={basaSar} hitSlop={8} accessibilityRole="button" accessibilityLabel="Baştan oynat">
          <Ionicons name="refresh-circle" size={28} color={colors.primary} />
        </Pressable>
      </View>
    </View>
  );
}
