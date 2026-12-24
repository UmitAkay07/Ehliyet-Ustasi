import React, { useMemo, useState } from "react";
import { Pressable, Text, View } from "react-native";
import Animated, { useAnimatedStyle } from "react-native-reanimated";
import type { SharedValue } from "react-native-reanimated";
import { SvgXml } from "react-native-svg";
import Ionicons from "@expo/vector-icons/Ionicons";
import { useTheme } from "@/theme";
import { useEkranOnde } from "@/services/ekranOdagi";
import { FilmSahnesi, useFilmSaati } from "@/animations/FilmSahnesi";
import { kapakFilmi } from "@/animations/kapakFilmleri";
import { EGITMENLER, KONU_KAPAK_META, karakterAvatarSvg } from "@/animations/konuKapakMotoru";
import type { EgitmenId, KonuKapakMeta } from "@/animations/konuKapakMotoru";
import type { Film } from "@/animations/cizim/film";

/**
 * Konunun kapak sahnesi: o konuya özel film, altında eğitmenin portresi ve konuşma balonu.
 * Sahneye dokununca durur/oynar.
 */
export function KonuKapakSahnesi({ konuId }: { konuId: string }) {
  const film = useMemo(() => kapakFilmi(konuId), [konuId]);
  const meta = KONU_KAPAK_META[konuId];
  if (!film || !meta) return null;
  return <Kapak key={konuId} film={film} meta={meta} />;
}

function Kapak({ film, meta }: { film: Film; meta: KonuKapakMeta }) {
  const { colors, fontFamily, fontSize, spacing, radius } = useTheme();
  const [oynuyor, setOynuyor] = useState(true);
  const onde = useEkranOnde();
  const saat = useFilmSaati({ film, oynuyor: oynuyor && onde });
  const { faz, perde } = saat;
  const perdeStili = useAnimatedStyle(() => ({ opacity: perde.value }));
  const egitmen = EGITMENLER[meta.egitmen];

  return (
    <View style={{ backgroundColor: colors.surfaceAlt, borderRadius: radius.lg, borderWidth: 1, borderColor: colors.border, overflow: "hidden" }}>
      <Pressable
        onPress={() => setOynuyor((p) => !p)}
        accessibilityRole="button"
        accessibilityLabel={oynuyor ? "Kapak sahnesini duraklat" : "Kapak sahnesini oynat"}
      >
        <Animated.View ref={saat.ref} collapsable={false} style={{ width: "100%", aspectRatio: film.w / film.h }}>
          <FilmSahnesi film={film} faz={faz} />
          <Animated.View
            pointerEvents="none"
            style={[{ position: "absolute", top: 0, right: 0, bottom: 0, left: 0, backgroundColor: colors.surfaceAlt }, perdeStili]}
          />
        </Animated.View>
      </Pressable>

      <View style={{ flexDirection: "row", alignItems: "center", gap: spacing.md, padding: spacing.md }}>
        <View style={{ borderRadius: 30, borderWidth: 2, borderColor: egitmen.renk, padding: 2 }}>
          <CanliAvatar id={meta.egitmen} boyut={52} faz={faz} />
        </View>
        <View style={{ flex: 1 }}>
          <Text style={{ color: colors.textMuted, fontSize: fontSize.xs, fontFamily: fontFamily.bold, marginBottom: 4 }}>
            {egitmen.ad} · {egitmen.unvan}
          </Text>
          <View>
            {/* Balonun portreye bakan ucu */}
            <View
              style={{
                position: "absolute",
                left: -5,
                top: 13,
                width: 12,
                height: 12,
                backgroundColor: colors.surface,
                borderLeftWidth: 1,
                borderBottomWidth: 1,
                borderColor: colors.border,
                transform: [{ rotate: "45deg" }],
                zIndex: 1,
              }}
            />
            <View style={{ backgroundColor: colors.surface, borderRadius: radius.md, borderWidth: 1, borderColor: colors.border, paddingHorizontal: spacing.md, paddingVertical: spacing.sm }}>
              <Text style={{ color: colors.text, fontSize: fontSize.md, lineHeight: 21, fontFamily: fontFamily.extrabold }}>{meta.balon1}</Text>
              <Text style={{ color: colors.textMuted, fontSize: fontSize.sm, lineHeight: 19, fontFamily: fontFamily.semibold }}>{meta.balon2}</Text>
            </View>
          </View>
        </View>
        <Pressable onPress={() => setOynuyor((p) => !p)} hitSlop={10} accessibilityRole="button" accessibilityLabel={oynuyor ? "Duraklat" : "Oynat"}>
          <Ionicons name={oynuyor ? "pause-circle" : "play-circle"} size={28} color={colors.primary} />
        </Pressable>
      </View>
    </View>
  );
}

/** Göz kırpan portre */
function CanliAvatar({ id, boyut, faz }: { id: EgitmenId; boyut: number; faz: SharedValue<number> }) {
  const kapali = useMemo(() => karakterAvatarSvg(id, boyut, "kapali"), [id, boyut]);
  const stil = useAnimatedStyle(() => {
    const f = faz.value;
    return { opacity: (f > 0.3 && f < 0.317) || (f > 0.72 && f < 0.737) || (f > 0.752 && f < 0.767) ? 1 : 0 };
  });
  return (
    <View style={{ width: boyut, height: boyut, borderRadius: boyut / 2, overflow: "hidden" }}>
      <EgitmenAvatar id={id} boyut={boyut} />
      <Animated.View style={[{ position: "absolute", left: 0, top: 0 }, stil]}>
        <SvgXml xml={kapali} width={boyut} height={boyut} />
      </Animated.View>
    </View>
  );
}

/** Eğitmen Notu kartları ve Ders Çalış başlıkları için eğitmen portresi */
export function EgitmenAvatar({ id, boyut = 40 }: { id: EgitmenId; boyut?: number }) {
  const xml = useMemo(() => karakterAvatarSvg(id, boyut), [id, boyut]);
  return (
    <View style={{ width: boyut, height: boyut, borderRadius: boyut / 2, overflow: "hidden" }}>
      <SvgXml xml={xml} width={boyut} height={boyut} />
    </View>
  );
}
