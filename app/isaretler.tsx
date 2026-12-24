import React, { useMemo, useState } from "react";
import { FlatList, Pressable, ScrollView, Text, TextInput, View } from "react-native";
import { useRouter } from "expo-router";
import { Button, Screen, ScreenHeader } from "@/components/ui";
import { IsaretGorseli } from "@/components/IsaretGorseli";
import { useTheme } from "@/theme";
import { okunurYazi } from "@/utils/kontrast";
import { ISARET_KATEGORILERI, TRAFIK_ISARETLERI } from "@/data/isaretler";
import { ISARET_IMAGE_ATTRIBUTION } from "@/data/isaretImageMap";
import { normalize } from "@/utils/arama";
import type { IsaretKategori, TrafikIsareti } from "@/types";

export default function IsaretlerScreen() {
  const { colors, fontSize, fontFamily, spacing, radius } = useTheme();
  const router = useRouter();
  const [aktif, setAktif] = useState<IsaretKategori | "hepsi">("hepsi");
  const [arama, setArama] = useState("");

  const liste = useMemo(() => {
    const q = normalize(arama);
    return TRAFIK_ISARETLERI.filter((i) => {
      if (aktif !== "hepsi" && i.kategori !== aktif) return false;
      if (!q) return true;
      return (
        normalize(i.ad).includes(q) ||
        normalize(i.anlam).includes(q) ||
        i.id.toLowerCase().includes(q)
      );
    });
  }, [aktif, arama]);

  const chip = (id: IsaretKategori | "hepsi", ad: string, renk: string) => {
    const secili = aktif === id;
    return (
      <Pressable
        key={id}
        onPress={() => setAktif(id)}
        accessibilityRole="button"
        accessibilityState={{ selected: secili }}
        style={{
          backgroundColor: secili ? renk : colors.surface,
          borderColor: secili ? renk : colors.border,
          borderWidth: 1,
          paddingHorizontal: spacing.md,
          minHeight: 40,
          justifyContent: "center",
          borderRadius: radius.pill,
        }}
      >
        <Text
          style={{
            color: secili ? okunurYazi(renk) : colors.text,
            fontSize: fontSize.sm,
            fontFamily: fontFamily.semibold,
          }}
        >
          {ad}
        </Text>
      </Pressable>
    );
  };

  const renderItem = ({ item: isaret }: { item: TrafikIsareti }) => (
    <View style={{ flexDirection: "row", gap: spacing.md, alignItems: "center", paddingVertical: spacing.sm }}>
      <View
        style={{
          width: 52,
          height: 52,
          borderRadius: radius.md,
          backgroundColor: colors.surfaceAlt,
          alignItems: "center",
          justifyContent: "center",
        }}
      >
        <IsaretGorseli isaretId={isaret.id} boyut={40} etiket={isaret.ad} />
      </View>
      <View style={{ flex: 1, gap: 2 }}>
        <Text style={{ color: colors.text, fontSize: fontSize.md, fontFamily: fontFamily.bold }}>
          {isaret.ad}
        </Text>
        <Text style={{ fontFamily: fontFamily.regular, color: colors.textMuted, fontSize: fontSize.sm, lineHeight: 20 }}>
          {isaret.anlam}
        </Text>
      </View>
    </View>
  );

  return (
    <Screen scroll={false} padded={false}>
      <View style={{ padding: spacing.lg, paddingBottom: spacing.sm, gap: spacing.md }}>
        <ScreenHeader
          title="Trafik İşaretleri"
          subtitle={`${TRAFIK_ISARETLERI.length} levha · sınav önceliğine göre sıralı`}
          right={
            <Button
              label="Av Oyunu"
              icon="game-controller"
              size="sm"
              fullWidth={false}
              onPress={() => router.push("/levha-avi")}
            />
          }
        />
        <TextInput
          value={arama}
          onChangeText={setArama}
          accessibilityLabel="Levha ara"
          placeholder="Levha ara (ör. yol ver, park, yaya)..."
          placeholderTextColor={colors.textFaint}
          style={{
            backgroundColor: colors.surface,
            borderColor: colors.border,
            borderWidth: 1,
            borderRadius: radius.md,
            paddingHorizontal: spacing.md,
            paddingVertical: spacing.sm,
            color: colors.text,
            fontSize: fontSize.md,
            fontFamily: fontFamily.regular,
          }}
        />
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={{ gap: spacing.sm, paddingRight: spacing.lg }}
        >
          {chip("hepsi", "Tümü", colors.primary)}
          {ISARET_KATEGORILERI.map((k) => chip(k.id, k.ad, k.renk))}
        </ScrollView>
      </View>

      <FlatList
        data={liste}
        keyExtractor={(item) => item.id}
        renderItem={renderItem}
        contentContainerStyle={{
          padding: spacing.lg,
          paddingTop: spacing.sm,
          paddingBottom: 48,
        }}
        ItemSeparatorComponent={() => <View style={{ height: 1, backgroundColor: colors.border }} />}
        ListEmptyComponent={
          <Text style={{ fontFamily: fontFamily.regular, color: colors.textMuted, textAlign: "center", marginTop: spacing.xl }}>
            Sonuç bulunamadı.
          </Text>
        }
        ListFooterComponent={
          <Text style={{ fontFamily: fontFamily.regular, color: colors.textFaint, fontSize: fontSize.xs, lineHeight: 18, marginTop: spacing.md }}>
            {ISARET_IMAGE_ATTRIBUTION}
          </Text>
        }
        showsVerticalScrollIndicator={false}
        initialNumToRender={12}
        maxToRenderPerBatch={16}
        windowSize={8}
      />
    </Screen>
  );
}
