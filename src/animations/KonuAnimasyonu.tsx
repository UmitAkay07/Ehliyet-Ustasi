import React, { useMemo, useState } from "react";
import { Pressable, Text, View } from "react-native";
import Animated, { useAnimatedReaction, useAnimatedStyle } from "react-native-reanimated";
import { scheduleOnRN } from "react-native-worklets";
import Ionicons from "@expo/vector-icons/Ionicons";
import { useTheme } from "@/theme";
import { useEkranOnde } from "@/services/ekranOdagi";
import { FilmSahnesi, useFilmSaati } from "./FilmSahnesi";
import { KONU_FILM_ADIMLARI, konuFilmi } from "./konuFilmleri";
import { KONU_ANIM_IDS, KONU_GORSEL_META } from "./konuGorselMotoru";

export { KONU_ANIM_IDS };

export function konuAnimasyonluMu(id: string): boolean {
  return KONU_ANIM_IDS.has(id);
}

/**
 * Konu anlatımlarındaki hareketli sahne: film + altında filmle birlikte değişen açıklama.
 * Dokunarak oynat/duraklat, yavaş mod (0,5x) ve baştan başlatma vardır.
 */
export function KonuAnimasyonu({ id }: { id: string }) {
  if (!KONU_GORSEL_META[id] || !konuAnimasyonluMu(id)) return null;
  return <Oynatici key={id} id={id} />;
}

function Oynatici({ id }: { id: string }) {
  const { scheme, colors, fontSize, fontFamily, spacing, radius } = useTheme();
  const karanlik = scheme === "dark";
  const meta = KONU_GORSEL_META[id];
  const film = useMemo(() => konuFilmi(id, karanlik), [id, karanlik]);
  const adimlar = KONU_FILM_ADIMLARI[id];
  const zamanlar = useMemo(() => adimlar.map((a) => a.t), [adimlar]);
  /** Açıklama alanı en uzun metne göre yer tutar; adım değişince sayfa oynamaz */
  const enUzun = useMemo(() => adimlar.reduce((a, b) => (b.metin.length > a.metin.length ? b : a)), [adimlar]);

  const [oynuyor, setOynuyor] = useState(true);
  const [yavas, setYavas] = useState(false);
  const [sira, setSira] = useState(0);
  const onde = useEkranOnde();
  const saat = useFilmSaati({ film, oynuyor: oynuyor && onde, hiz: yavas ? 0.5 : 1 });
  const { faz, perde } = saat;

  useAnimatedReaction(
    () => {
      let i = 0;
      while (i < zamanlar.length - 1 && faz.value >= zamanlar[i + 1]) i++;
      return i;
    },
    (yeni, eski) => {
      if (yeni !== eski) scheduleOnRN(setSira, yeni);
    },
    [zamanlar]
  );

  const cubukStili = useAnimatedStyle(() => ({ transform: [{ scaleX: faz.value }] }));
  const perdeStili = useAnimatedStyle(() => ({ opacity: perde.value }));

  const adim = adimlar[Math.min(sira, adimlar.length - 1)];
  const durumRengi = adim.durum === "iyi" ? colors.success : adim.durum === "kotu" ? colors.danger : adim.durum === "dikkat" ? colors.warning : colors.primary;
  const durumIkonu = adim.durum === "iyi" ? "checkmark-circle" : adim.durum === "kotu" ? "close-circle" : adim.durum === "dikkat" ? "alert-circle" : "information-circle";

  const basaSar = () => {
    saat.basaSar();
    setOynuyor(true);
  };

  const aciklama = (a: typeof adim) => (
    <>
      <Text style={{ color: colors.text, fontSize: fontSize.sm, lineHeight: 20, fontFamily: fontFamily.extrabold, fontVariant: ["tabular-nums"] }}>{a.baslik}</Text>
      <Text style={{ color: colors.textMuted, fontSize: fontSize.sm, lineHeight: 20, fontFamily: fontFamily.semibold }}>{a.metin}</Text>
    </>
  );

  return (
    <View style={{ backgroundColor: colors.surfaceAlt, borderRadius: radius.lg, borderWidth: 1, borderColor: colors.border, overflow: "hidden" }}>
      <View style={{ paddingHorizontal: spacing.md, paddingTop: spacing.sm + 2, paddingBottom: spacing.sm }}>
        <Text style={{ color: colors.text, fontSize: fontSize.md, fontFamily: fontFamily.extrabold }}>{meta.baslik}</Text>
        <Text style={{ color: colors.textMuted, fontSize: fontSize.xs, lineHeight: 17, fontFamily: fontFamily.semibold }}>{meta.altBaslik}</Text>
      </View>

      <Pressable
        onPress={() => setOynuyor((p) => !p)}
        accessibilityRole="button"
        accessibilityLabel={oynuyor ? "Animasyonu duraklat" : "Animasyonu oynat"}
      >
        <Animated.View ref={saat.ref} collapsable={false} style={{ width: "100%", aspectRatio: film.w / film.h }}>
          <FilmSahnesi film={film} faz={faz} />
          <Animated.View
            pointerEvents="none"
            style={[{ position: "absolute", top: 0, right: 0, bottom: 0, left: 0, backgroundColor: colors.surfaceAlt }, perdeStili]}
          />
        </Animated.View>
      </Pressable>

      <View style={{ height: 3, width: "100%", backgroundColor: colors.border }}>
        <Animated.View style={[{ height: 3, width: "100%", backgroundColor: colors.primary, transformOrigin: "left" }, cubukStili]} />
      </View>

      <View style={{ flexDirection: "row", gap: spacing.sm, paddingHorizontal: spacing.md, paddingTop: spacing.sm + 2 }}>
        <Ionicons name={durumIkonu} size={20} color={durumRengi} />
        <View style={{ flex: 1 }}>
          <View style={{ opacity: 0 }} accessibilityElementsHidden importantForAccessibility="no-hide-descendants">
            {aciklama(enUzun)}
          </View>
          <View style={{ position: "absolute", left: 0, right: 0, top: 0 }}>{aciklama(adim)}</View>
        </View>
      </View>

      <View style={{ flexDirection: "row", alignItems: "center", justifyContent: "flex-end", gap: spacing.sm, paddingHorizontal: spacing.md, paddingBottom: spacing.sm }}>
        <Pressable
          onPress={() => setYavas((v) => !v)}
          hitSlop={8}
          accessibilityRole="button"
          accessibilityLabel={yavas ? "Normal hıza geç" : "Yavaş oynat"}
          style={{
            paddingHorizontal: 7,
            paddingVertical: 4,
            borderRadius: radius.sm,
            borderWidth: 1,
            borderColor: yavas ? colors.primary : colors.border,
            backgroundColor: yavas ? colors.primarySoft : colors.surface,
          }}
        >
          <Text style={{ color: yavas ? colors.primary : colors.textMuted, fontSize: 11, fontFamily: fontFamily.extrabold, fontVariant: ["tabular-nums"] }}>
            {yavas ? "0.5×" : "1×"}
          </Text>
        </Pressable>
        <Pressable onPress={() => setOynuyor((p) => !p)} hitSlop={8} accessibilityRole="button" accessibilityLabel={oynuyor ? "Duraklat" : "Oynat"}>
          <Ionicons name={oynuyor ? "pause-circle" : "play-circle"} size={28} color={colors.primary} />
        </Pressable>
        <Pressable onPress={basaSar} hitSlop={8} accessibilityRole="button" accessibilityLabel="Baştan oynat">
          <Ionicons name="refresh-circle" size={28} color={colors.primary} />
        </Pressable>
      </View>
    </View>
  );
}
