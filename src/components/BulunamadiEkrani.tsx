import React from "react";
import { Text, View } from "react-native";
import { useRouter } from "expo-router";
import Ionicons from "@expo/vector-icons/Ionicons";
import { Button, Screen, ScreenHeader } from "@/components/ui";
import { useTheme } from "@/theme";

interface Props {
  /** Üst başlık (ör. "Konu bulunamadı") */
  baslik: string;
  /** Büyük yazı */
  mesaj?: string;
  aciklama?: string;
}

/**
 * Bozuk ya da eski bir bağlantıyla açılan sayfaların ortak ekranı. Düğme hep ana sayfaya götürür:
 * uygulama doğrudan bağlantıyla açıldığında geri gidilecek bir sayfa yoktur.
 */
export function BulunamadiEkrani({
  baslik,
  mesaj = "Aradığın sayfa burada değil",
  aciklama = "Bağlantı eski ya da hatalı olabilir.",
}: Props) {
  const { colors, fontSize, fontFamily, spacing } = useTheme();
  const router = useRouter();
  return (
    <Screen>
      <ScreenHeader title={baslik} />
      <View style={{ alignItems: "center", gap: spacing.md, paddingTop: spacing.xxl }}>
        <Ionicons name="compass-outline" size={48} color={colors.textMuted} />
        <Text style={{ color: colors.text, fontSize: fontSize.lg, fontFamily: fontFamily.bold, textAlign: "center" }}>{mesaj}</Text>
        <Text style={{ color: colors.textMuted, fontSize: fontSize.md, fontFamily: fontFamily.semibold, textAlign: "center" }}>
          {aciklama}
        </Text>
        <View style={{ alignSelf: "stretch", marginTop: spacing.md }}>
          <Button label="Ana sayfaya dön" icon="home" onPress={() => router.replace("/(tabs)")} />
        </View>
      </View>
    </Screen>
  );
}
