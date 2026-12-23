import React, { useEffect, useMemo, useRef, useState } from "react";
import { Pressable, Text, View } from "react-native";
import { SvgXml } from "react-native-svg";
import Ionicons from "@expo/vector-icons/Ionicons";
import { useTheme } from "@/theme";
import { useEkranOnde } from "@/services/ekranOdagi";
import {
  EGITMENLER,
  KAPAK_GENISLIK,
  KAPAK_YUKSEKLIK,
  KONU_KAPAK_META,
  karakterAvatarSvg,
  konuKapakSvg,
} from "@/animations/konuKapakMotoru";
import type { EgitmenId } from "@/animations/konuKapakMotoru";

const KAPAK_SURE_MS = 4800;
const KAPAK_KARE_MS = 55;

/**
 * Her bir konu için benzersiz, çizgi film anlatıcılı canlı kapak sahnesi.
 * 32 konunun her biri kendi gerçek hayat sahnesine ve konuşma balonuna sahiptir.
 */
export function KonuKapakSahnesi({ konuId }: { konuId: string }) {
  const { colors, fontFamily, spacing, radius } = useTheme();
  const [oynuyor, setOynuyor] = useState(true);
  const [t, setT] = useState(0);
  const onde = useEkranOnde();
  const fazRef = useRef(0);

  useEffect(() => {
    fazRef.current = 0;
    setT(0);
    setOynuyor(true);
  }, [konuId]);

  useEffect(() => {
    if (!oynuyor || !onde) return;
    let son = Date.now();
    const id = setInterval(() => {
      const simdi = Date.now();
      const gecen = Math.min(simdi - son, 200);
      son = simdi;
      fazRef.current = (fazRef.current + gecen) % KAPAK_SURE_MS;
      setT(fazRef.current / KAPAK_SURE_MS);
    }, KAPAK_KARE_MS);
    return () => clearInterval(id);
  }, [oynuyor, onde]);

  const xml = useMemo(() => konuKapakSvg(konuId, t), [konuId, t]);
  const meta = KONU_KAPAK_META[konuId];
  const egitmen = meta ? EGITMENLER[meta.egitmen] : EGITMENLER.kemal;

  return (
    <View
      style={{
        backgroundColor: colors.surfaceAlt,
        borderRadius: radius.lg,
        borderWidth: 1,
        borderColor: colors.border,
        overflow: "hidden",
      }}
    >
      <Pressable
        onPress={() => setOynuyor((p) => !p)}
        accessibilityRole="button"
        accessibilityLabel={oynuyor ? "Kapak sahnesini duraklat" : "Kapak sahnesini oynat"}
        style={{ width: "100%", aspectRatio: KAPAK_GENISLIK / KAPAK_YUKSEKLIK }}
      >
        <SvgXml xml={xml} width="100%" height="100%" />
      </Pressable>

      <View
        style={{
          flexDirection: "row",
          alignItems: "center",
          justifyContent: "space-between",
          paddingHorizontal: spacing.md,
          paddingVertical: 8,
          gap: spacing.sm,
        }}
      >
        <View style={{ flexDirection: "row", alignItems: "center", gap: 6, flex: 1 }}>
          <View style={{ width: 7, height: 7, borderRadius: 3.5, backgroundColor: egitmen.renk }} />
          <Text
            style={{ color: colors.textMuted, fontSize: 11.5, fontFamily: fontFamily.bold, flex: 1 }}
            numberOfLines={1}
          >
            {egitmen.ad} · {egitmen.unvan}
          </Text>
        </View>
        <Pressable
          onPress={() => setOynuyor((p) => !p)}
          hitSlop={8}
          accessibilityRole="button"
          accessibilityLabel={oynuyor ? "Duraklat" : "Oynat"}
          style={{ flexDirection: "row", alignItems: "center", gap: 4 }}
        >
          <Ionicons name={oynuyor ? "pause-circle-outline" : "play-circle-outline"} size={17} color={colors.primary} />
          <Text style={{ color: colors.primary, fontSize: 11, fontFamily: fontFamily.extrabold }}>
            {oynuyor ? "Canlı" : "Durdu"}
          </Text>
        </Pressable>
      </View>
    </View>
  );
}

/** Eğitmen Notu kartları ve Ders Çalış başlıkları için keskin vektör karakter avatarı */
export function EgitmenAvatar({ id, boyut = 40 }: { id: EgitmenId; boyut?: number }) {
  const xml = useMemo(() => karakterAvatarSvg(id, boyut), [id, boyut]);
  return (
    <View style={{ width: boyut, height: boyut, borderRadius: boyut / 2, overflow: "hidden" }}>
      <SvgXml xml={xml} width={boyut} height={boyut} />
    </View>
  );
}
