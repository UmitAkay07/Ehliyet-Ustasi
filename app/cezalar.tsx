import React, { useMemo, useState } from "react";
import { Pressable, Text, TextInput, View } from "react-native";
import { Screen, ScreenHeader } from "@/components/ui";
import { useTheme } from "@/theme";
import { CEZA_KATEGORILERI, CEZALAR_SON_KONTROL, TRAFIK_CEZALARI } from "@/data/cezalar";
import type { TrafikCezasi } from "@/data/cezalar";

export default function CezalarScreen() {
  const { colors, fontSize, fontFamily, spacing, radius } = useTheme();
  const [arama, setArama] = useState("");
  const [kategori, setKategori] = useState<string | "hepsi">("hepsi");

  const liste = useMemo(() => {
    const q = arama.trim().toLocaleLowerCase("tr");
    return TRAFIK_CEZALARI.filter((c) => {
      if (kategori !== "hepsi" && c.kategori !== kategori) return false;
      if (!q) return true;
      return (
        c.ihlal.toLocaleLowerCase("tr").includes(q) ||
        c.aciklama.toLocaleLowerCase("tr").includes(q)
      );
    });
  }, [arama, kategori]);

  return (
    <Screen>
      <ScreenHeader title="Trafik Cezaları" subtitle="Bilgilendirme rehberi" />

      <Text style={{ fontFamily: fontFamily.regular, color: colors.textMuted, fontSize: fontSize.sm, lineHeight: 20 }}>
        Tutarlar 2026 yılı içindir ve her yıl ocak ayında artar. Son kontrol: {CEZALAR_SON_KONTROL}. Bu liste
        eğitim amaçlıdır; kesin bilgi için resmî kurum duyurularına bak.
      </Text>

      <TextInput
        value={arama}
        onChangeText={setArama}
        accessibilityLabel="İhlal ara"
        placeholder="İhlal ara…"
        placeholderTextColor={colors.textFaint}
        style={{
          backgroundColor: colors.surface,
          borderWidth: 1,
          borderColor: colors.border,
          borderRadius: radius.lg,
          paddingHorizontal: spacing.lg,
          paddingVertical: spacing.md,
          color: colors.text,
          fontSize: fontSize.md,
          fontFamily: fontFamily.regular,
        }}
      />

      <View style={{ flexDirection: "row", flexWrap: "wrap", gap: spacing.sm }}>
        <KategoriChip
          label="Tümü"
          aktif={kategori === "hepsi"}
          renk={colors.primary}
          onPress={() => setKategori("hepsi")}
        />
        {CEZA_KATEGORILERI.map((k) => (
          <KategoriChip
            key={k.id}
            label={k.ad}
            aktif={kategori === k.id}
            renk={k.renk}
            onPress={() => setKategori(k.id)}
          />
        ))}
      </View>

      <Text style={{ color: colors.textMuted, fontSize: fontSize.sm, fontFamily: fontFamily.bold }}>
        {liste.length} ihlal
      </Text>
      <View>
        {liste.map((c, i) => (
          <CezaKart key={c.id} ceza={c} first={i === 0} />
        ))}
      </View>
    </Screen>
  );
}

function KategoriChip({
  label,
  aktif,
  renk,
  onPress,
}: {
  label: string;
  aktif: boolean;
  renk: string;
  onPress: () => void;
}) {
  const { colors, fontSize, fontFamily, spacing, radius } = useTheme();
  return (
    <Pressable
      onPress={onPress}
      accessibilityRole="button"
      accessibilityState={{ selected: aktif }}
      style={{
        paddingHorizontal: spacing.md,
        minHeight: 40,
        justifyContent: "center",
        borderRadius: 999,
        backgroundColor: aktif ? renk + "22" : colors.surfaceAlt,
        borderWidth: 1,
        borderColor: aktif ? renk : colors.border,
      }}
    >
      <Text style={{ color: aktif ? colors.text : colors.textMuted, fontSize: fontSize.xs, fontFamily: fontFamily.semibold }}>
        {label}
      </Text>
    </Pressable>
  );
}

function CezaKart({ ceza, first }: { ceza: TrafikCezasi; first?: boolean }) {
  const { colors, fontSize, fontFamily, spacing } = useTheme();
  const kat = CEZA_KATEGORILERI.find((k) => k.id === ceza.kategori);
  return (
    <View
      style={{
        gap: spacing.sm,
        paddingVertical: spacing.md,
        borderTopWidth: first ? 1 : 0,
        borderBottomWidth: 1,
        borderColor: colors.border,
      }}
    >
      <View style={{ flexDirection: "row", alignItems: "center", gap: spacing.sm }}>
        <View style={{ width: 8, height: 8, borderRadius: 4, backgroundColor: kat?.renk ?? colors.primary }} />
        <Text style={{ fontFamily: fontFamily.regular, color: colors.textFaint, fontSize: fontSize.xs }}>{kat?.ad}</Text>
      </View>
      <Text style={{ color: colors.text, fontSize: fontSize.md, fontFamily: fontFamily.bold }}>{ceza.ihlal}</Text>
      <Text style={{ fontFamily: fontFamily.regular, color: colors.textMuted, fontSize: fontSize.sm, lineHeight: 20 }}>{ceza.aciklama}</Text>
      <Text style={{ color: colors.text, fontSize: fontSize.sm, fontFamily: fontFamily.semibold }}>
        Tipik sonuç: {ceza.tipikSonuc}
      </Text>
      {ceza.cezaPuani ? (
        <Text style={{ fontFamily: fontFamily.regular, color: colors.warning, fontSize: fontSize.xs }}>Puan: {ceza.cezaPuani}</Text>
      ) : null}
    </View>
  );
}
