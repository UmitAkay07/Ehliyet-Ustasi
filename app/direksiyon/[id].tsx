import React from "react";
import { Text, View } from "react-native";
import { useLocalSearchParams } from "expo-router";
import Ionicons from "@expo/vector-icons/Ionicons";
import { Screen, ScreenHeader, Card } from "@/components/ui";
import { BulunamadiEkrani } from "@/components/BulunamadiEkrani";
import { DireksiyonVideoOynatici } from "@/components/DireksiyonVideoOynatici";
import { useTheme } from "@/theme";
import { direksiyonBul } from "@/data/direksiyon";
import type { HataKriteri } from "@/types";

const hataRenkleri = {
  kirmizi: { renk: "#EF4444", ad: "Kırmızı Hata", aciklama: "Tek seferde sınavdan kalma sebebi" },
  sari: { renk: "#F59E0B", ad: "Sarı Hata", aciklama: "2 tanesi başarısızlık getirir" },
  mavi: { renk: "#3B82F6", ad: "Mavi Hata", aciklama: "5 tanesi başarısızlık getirir" },
};

export default function DireksiyonDetayScreen() {
  const { colors, fontSize, fontFamily, spacing } = useTheme();
  const { id } = useLocalSearchParams<{ id: string }>();
  const ders = direksiyonBul(id);

  if (!ders) {
    return (
      <BulunamadiEkrani baslik="Ders bulunamadı" />
    );
  }

  const gruplananHatalar = ders.hatalar.reduce<Record<string, HataKriteri[]>>((acc, h) => {
    (acc[h.seviye] ||= []).push(h);
    return acc;
  }, {});

  return (
    <Screen>
      <ScreenHeader title={ders.baslik} subtitle="Direksiyon dersi" />

      <Card padded={false} style={{ padding: spacing.sm, backgroundColor: colors.surface }}>
        <DireksiyonVideoOynatici dersId={ders.id} animasyon={ders.animasyon} baslik={ders.baslik} />
      </Card>

      <Text style={{ fontFamily: fontFamily.regular, color: colors.textMuted, fontSize: fontSize.md, lineHeight: 22 }}>{ders.ozet}</Text>

      {/* Adımlar */}
      <Text style={{ color: colors.text, fontSize: fontSize.lg, fontFamily: fontFamily.bold }}>
        Adım Adım Uygulama
      </Text>
      <View style={{ gap: spacing.md }}>
        {ders.adimlar.map((adim, i) => (
          <View key={i} style={{ flexDirection: "row", gap: spacing.md }}>
            <View
              style={{
                width: 30,
                height: 30,
                borderRadius: 15,
                backgroundColor: colors.primary,
                alignItems: "center",
                justifyContent: "center",
              }}
            >
              <Text style={{ color: colors.onPrimary, fontFamily: fontFamily.bold }}>{i + 1}</Text>
            </View>
            <View style={{ flex: 1, gap: 2 }}>
              <Text style={{ color: colors.text, fontSize: fontSize.md, fontFamily: fontFamily.semibold }}>
                {adim.baslik}
              </Text>
              <Text style={{ fontFamily: fontFamily.regular, color: colors.textMuted, fontSize: fontSize.sm, lineHeight: 21 }}>
                {adim.aciklama}
              </Text>
            </View>
          </View>
        ))}
      </View>

      {/* İpuçları */}
      <View style={{ borderTopWidth: 1, borderTopColor: colors.border, paddingTop: spacing.lg, gap: spacing.md }}>
        <View style={{ flexDirection: "row", alignItems: "center", gap: spacing.sm }}>
          <Ionicons name="bulb" size={18} color={colors.warning} />
          <Text style={{ color: colors.text, fontSize: fontSize.lg, fontFamily: fontFamily.extrabold }}>
            İpuçları
          </Text>
        </View>
        <View style={{ gap: spacing.sm }}>
          {ders.ipuclari.map((ipucu, i) => (
            <View key={i} style={{ flexDirection: "row", gap: spacing.sm }}>
              <Ionicons name="star" size={15} color={colors.success} style={{ marginTop: 3 }} />
              <Text style={{ fontFamily: fontFamily.regular, color: colors.text, fontSize: fontSize.sm, lineHeight: 21, flex: 1 }}>
                {ipucu}
              </Text>
            </View>
          ))}
        </View>
      </View>

      {/* Hata kriterleri */}
      <Text style={{ color: colors.text, fontSize: fontSize.lg, fontFamily: fontFamily.bold }}>
        Sınavda Dikkat Edilecek Hatalar
      </Text>
      <View>
        {(["kirmizi", "sari", "mavi"] as const).map((seviye, gi) => {
          const grup = gruplananHatalar[seviye];
          if (!grup || grup.length === 0) return null;
          const meta = hataRenkleri[seviye];
          return (
            <View
              key={seviye}
              style={{
                gap: spacing.sm,
                paddingVertical: spacing.md,
                borderTopWidth: gi === 0 ? 1 : 0,
                borderBottomWidth: 1,
                borderColor: colors.border,
              }}
            >
              <View style={{ flexDirection: "row", alignItems: "center", gap: spacing.sm }}>
                <View style={{ width: 8, height: 8, borderRadius: 4, backgroundColor: meta.renk }} />
                <Text style={{ color: colors.text, fontSize: fontSize.md, fontFamily: fontFamily.extrabold }}>
                  {meta.ad}
                </Text>
                <Text style={{ fontFamily: fontFamily.regular, color: colors.textFaint, fontSize: fontSize.xs }}>· {meta.aciklama}</Text>
              </View>
              <View style={{ gap: 6 }}>
                {grup.map((h, i) => (
                  <View key={i} style={{ flexDirection: "row", gap: spacing.sm }}>
                    <Ionicons name="alert-circle-outline" size={15} color={meta.renk} style={{ marginTop: 2 }} />
                    <Text style={{ fontFamily: fontFamily.regular, color: colors.text, fontSize: fontSize.sm, lineHeight: 20, flex: 1 }}>
                      {h.metin}
                    </Text>
                  </View>
                ))}
              </View>
            </View>
          );
        })}
      </View>
    </Screen>
  );
}
