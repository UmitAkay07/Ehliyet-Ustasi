import React, { useMemo, useState } from "react";
import { Pressable, ScrollView, Text, View, type StyleProp, type ViewStyle } from "react-native";
import { useRouter } from "expo-router";
import Ionicons from "@expo/vector-icons/Ionicons";
import Animated, { useAnimatedStyle, useSharedValue, withSpring } from "react-native-reanimated";
import { Screen, ScreenHeader } from "@/components/ui";
import { EgitmenAvatar } from "@/components/KonuKapakSahnesi";
import { dersEgitmeni } from "@/animations/konuKapakMotoru";
import { CEP_KARTLARI } from "@/data/cepKartlari";
import type { CepKarti } from "@/data/cepKartlari";
import { DERSLER, dersBul } from "@/data/dersler";
import { useTheme } from "@/theme";
import { okunurYazi, yaziRengi } from "@/utils/kontrast";
import type { DersId } from "@/types";

type Filtre = "hepsi" | DersId;
type Gorunum = "kart" | "liste";

const AnimatedPressable = Animated.createAnimatedComponent(Pressable);

/** Yaylı basma efektli modern dokunmatik buton kapsayıcısı */
function EfektliButon({
  onPress,
  scaleTo = 0.94,
  style,
  accessibilityLabel,
  children,
}: {
  onPress: () => void;
  scaleTo?: number;
  style?: StyleProp<ViewStyle>;
  accessibilityLabel?: string;
  children: React.ReactNode;
}) {
  const olcek = useSharedValue(1);
  const animStil = useAnimatedStyle(() => ({
    transform: [{ scale: olcek.value }],
  }));

  return (
    <AnimatedPressable
      onPress={onPress}
      onPressIn={() => {
        olcek.value = withSpring(scaleTo, { damping: 16, stiffness: 380, mass: 0.6 });
      }}
      onPressOut={() => {
        olcek.value = withSpring(1, { damping: 14, stiffness: 320, mass: 0.6 });
      }}
      accessibilityRole="button"
      accessibilityLabel={accessibilityLabel}
      style={[style, animStil]}
    >
      {children}
    </AnimatedPressable>
  );
}

export default function CepKartlariScreen() {
  const { colors, fontSize, fontFamily, spacing, radius, scheme } = useTheme();
  const router = useRouter();
  const karanlik = scheme === "dark";

  const [filtre, setFiltre] = useState<Filtre>("hepsi");
  const [gorunum, setGorunum] = useState<Gorunum>("kart");
  const [index, setIndex] = useState(0);
  const [acik, setAcik] = useState(false);

  const liste = useMemo(() => {
    if (filtre === "hepsi") return CEP_KARTLARI;
    return CEP_KARTLARI.filter((k) => k.dersId === filtre);
  }, [filtre]);

  const guvenliIdx = liste.length > 0 ? Math.min(index, liste.length - 1) : 0;
  const aktifKart: CepKarti | undefined = liste[guvenliIdx];

  const filtreDegistir = (yeni: Filtre) => {
    setFiltre(yeni);
    setIndex(0);
    setAcik(false);
  };

  const git = (delta: number) => {
    if (liste.length === 0) return;
    setIndex((i) => (i + delta + liste.length) % liste.length);
    setAcik(false);
  };

  const konuyaGit = (konuId: string) => {
    router.push(`/konu/${konuId}`);
  };

  const filtreler: { id: Filtre; ad: string; renk: string }[] = [
    { id: "hepsi", ad: `Tümü (${CEP_KARTLARI.length})`, renk: colors.primary },
    ...DERSLER.map((d) => ({ id: d.id as Filtre, ad: d.kisaAd, renk: d.renk })),
  ];

  const golgeStili: ViewStyle = karanlik
    ? {
        shadowColor: "#000000",
        shadowOffset: { width: 0, height: 6 },
        shadowOpacity: 0.35,
        shadowRadius: 12,
        elevation: 6,
      }
    : {
        shadowColor: "#0F172A",
        shadowOffset: { width: 0, height: 5 },
        shadowOpacity: 0.1,
        shadowRadius: 12,
        elevation: 4,
      };

  return (
    <Screen>
      <ScreenHeader
        title="Hızlı Tekrar Cep Kartları"
        subtitle="Her gün 2 dakikada sınav özeti"
        right={
          <EfektliButon
            onPress={() => setGorunum((g) => (g === "kart" ? "liste" : "kart"))}
            scaleTo={0.92}
            accessibilityLabel={gorunum === "kart" ? "Liste görünümüne geç" : "Kart görünümüne geç"}
            style={{
              flexDirection: "row",
              alignItems: "center",
              gap: 6,
              paddingHorizontal: 13,
              paddingVertical: 7,
              borderRadius: radius.pill,
              backgroundColor: colors.surfaceAlt,
              borderWidth: 1,
              borderColor: colors.border,
            }}
          >
            <Ionicons name={gorunum === "kart" ? "list" : "albums"} size={15} color={colors.primary} />
            <Text style={{ color: colors.text, fontSize: 12, fontFamily: fontFamily.extrabold }}>
              {gorunum === "kart" ? "Liste" : "Kart"}
            </Text>
          </EfektliButon>
        }
      />

      {/* Yatay ders filtreleri */}
      <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={{ gap: 8, paddingVertical: 2 }}>
        {filtreler.map((f) => {
          const secili = filtre === f.id;
          return (
            <EfektliButon
              key={f.id}
              onPress={() => filtreDegistir(f.id)}
              scaleTo={0.93}
              style={{
                paddingHorizontal: 14,
                paddingVertical: 10,
                borderRadius: radius.pill,
                backgroundColor: secili ? f.renk : colors.surfaceAlt,
                borderWidth: 1,
                borderColor: secili ? f.renk : colors.border,
              }}
            >
              <Text
                style={{
                  color: secili ? okunurYazi(f.renk) : colors.textMuted,
                  fontSize: 12,
                  fontFamily: fontFamily.extrabold,
                }}
              >
                {f.ad}
              </Text>
            </EfektliButon>
          );
        })}
      </ScrollView>

      {gorunum === "kart" && aktifKart ? (
        // ══════════════════ KART (ÇEVİR) MODU ══════════════════
        (() => {
          const ders = dersBul(aktifKart.dersId)!;
          const egitmen = dersEgitmeni(aktifKart.dersId);
          const konumYuzde = Math.round(((guvenliIdx + 1) / liste.length) * 100);

          return (
            <View style={{ gap: spacing.md }}>
              {/* Konum çubuğu */}
              <View style={{ gap: 6 }}>
                <View style={{ flexDirection: "row", alignItems: "center", justifyContent: "space-between" }}>
                  <Text style={{ color: colors.textMuted, fontSize: 12.5, fontFamily: fontFamily.extrabold }}>
                    Kart {guvenliIdx + 1} / {liste.length}
                  </Text>
                  <Text style={{ color: yaziRengi(ders.renk, colors.surfaceAlt), fontSize: 12, fontFamily: fontFamily.extrabold }}>
                    {ders.kisaAd}
                  </Text>
                </View>
                <View style={{ height: 5, borderRadius: 3, backgroundColor: colors.border, overflow: "hidden" }}>
                  <View
                    style={{
                      height: 5,
                      borderRadius: 3,
                      width: `${konumYuzde}%`,
                      backgroundColor: ders.renk,
                    }}
                  />
                </View>
              </View>

              {/* İnteraktif Yaylı Dokun-Çevir Cep Kartı */}
              <EfektliButon
                onPress={() => setAcik((a) => !a)}
                scaleTo={0.98}
                accessibilityLabel={acik ? "Kartın ön yüzünü göster" : "Cevabı görmek için karta dokun"}
                style={[
                  {
                    backgroundColor: colors.surfaceAlt,
                    borderRadius: 24,
                    borderWidth: 1.5,
                    borderColor: acik ? ders.renk : colors.border,
                    overflow: "hidden",
                    minHeight: 300,
                  },
                  golgeStili,
                ]}
              >
                {/* Üst ince renkli şerit */}
                <View style={{ height: 4, width: "100%", backgroundColor: ders.renk }} />

                <View style={{ padding: spacing.lg, flex: 1, justifyContent: "space-between", gap: spacing.md }}>
                  {/* Üst şerit: Eğitmen + Ders & Etiket */}
                  <View style={{ flexDirection: "row", alignItems: "center", gap: spacing.sm }}>
                    <EgitmenAvatar id={egitmen.id} boyut={40} />
                    <View style={{ flex: 1 }}>
                      <Text style={{ color: yaziRengi(ders.renk, colors.surfaceAlt), fontSize: 11, fontFamily: fontFamily.extrabold, letterSpacing: 0.5 }}>
                        {ders.kisaAd.toLocaleUpperCase("tr-TR")} · {aktifKart.etiket}
                      </Text>
                      <Text style={{ color: colors.textFaint, fontSize: 11.5, fontFamily: fontFamily.semibold }}>
                        {egitmen.ad}
                      </Text>
                    </View>
                    <View
                      style={{
                        paddingHorizontal: 10,
                        paddingVertical: 4,
                        borderRadius: radius.pill,
                        backgroundColor: acik ? ders.renk : colors.surface,
                        borderWidth: 1,
                        borderColor: acik ? ders.renk : colors.border,
                      }}
                    >
                      <Text
                        style={{
                          color: acik ? okunurYazi(ders.renk) : colors.textMuted,
                          fontSize: 11.5,
                          fontFamily: fontFamily.extrabold,
                        }}
                      >
                        {acik ? "CEVAP" : "SORU"}
                      </Text>
                    </View>
                  </View>

                  {!acik ? (
                    // ÖN YÜZ
                    <View style={{ gap: spacing.lg, paddingVertical: spacing.md }}>
                      <Text
                        style={{
                          color: colors.text,
                          fontSize: fontSize.xl,
                          fontFamily: fontFamily.extrabold,
                          lineHeight: 30,
                        }}
                      >
                        {aktifKart.onYuz}
                      </Text>
                      <View
                        style={{
                          flexDirection: "row",
                          alignItems: "center",
                          justifyContent: "center",
                          gap: 8,
                          paddingVertical: 11,
                          paddingHorizontal: spacing.md,
                          borderRadius: radius.pill,
                          backgroundColor: ders.renk + "18",
                          borderWidth: 1,
                          borderColor: ders.renk + "55",
                        }}
                      >
                        <Ionicons name="sync" size={16} color={ders.renk} />
                        <Text style={{ color: yaziRengi(ders.renk, colors.surfaceAlt), fontSize: fontSize.sm, fontFamily: fontFamily.extrabold }}>
                          Cevabı görmek için karta dokun
                        </Text>
                      </View>
                    </View>
                  ) : (
                    // ARKA YÜZ
                    <View style={{ gap: spacing.md }}>
                      <View
                        style={{
                          paddingVertical: 11,
                          paddingHorizontal: spacing.md,
                          borderRadius: radius.lg,
                          backgroundColor: ders.renk + "1E",
                          borderWidth: 1.5,
                          borderColor: ders.renk,
                          alignItems: "center",
                        }}
                      >
                        <Text
                          style={{
                            color: colors.text,
                            fontSize: fontSize.md,
                            fontFamily: fontFamily.extrabold,
                            textAlign: "center",
                          }}
                        >
                          {aktifKart.vurguluDeger}
                        </Text>
                      </View>

                      <Text style={{ color: colors.text, fontSize: fontSize.md, lineHeight: 23, fontFamily: fontFamily.semibold }}>
                        {aktifKart.arkaYuz}
                      </Text>
                      {aktifKart.dersId === "ilkyardim" ? (
                        <Text style={{ fontFamily: fontFamily.regular, color: colors.textMuted, fontSize: fontSize.xs, lineHeight: 17 }}>
                          Sınav bilgisidir, tıbbi tavsiye değildir. Acil durumda 112'yi ara.
                        </Text>
                      ) : null}

                      <View
                        style={{
                          flexDirection: "row",
                          gap: 8,
                          padding: spacing.sm + 3,
                          borderRadius: radius.lg,
                          backgroundColor: colors.warningSoft,
                          borderWidth: 1,
                          borderColor: colors.warning,
                        }}
                      >
                        <Ionicons name="bulb" size={16} color={colors.warning} style={{ marginTop: 2 }} />
                        <Text style={{ color: colors.text, fontSize: 12.5, lineHeight: 18, fontFamily: fontFamily.bold, flex: 1 }}>
                          {aktifKart.ipucu}
                        </Text>
                      </View>
                    </View>
                  )}
                </View>
              </EfektliButon>

              {/* Modern Yaylı Kontrol Çubuğu: [ ‹ ]  [ 📖 Tekrar Et ]  [ › ] */}
              <View style={{ flexDirection: "row", alignItems: "center", gap: 12, paddingTop: 4 }}>
                <EfektliButon
                  onPress={() => git(-1)}
                  scaleTo={0.88}
                  accessibilityLabel="Önceki kart"
                  style={[
                    {
                      width: 54,
                      height: 54,
                      borderRadius: 27,
                      backgroundColor: colors.surfaceAlt,
                      borderWidth: 1.5,
                      borderColor: colors.border,
                      alignItems: "center",
                      justifyContent: "center",
                    },
                    golgeStili,
                  ]}
                >
                  <Ionicons name="chevron-back" size={24} color={colors.text} />
                </EfektliButon>

                <EfektliButon
                  onPress={() => konuyaGit(aktifKart.konuId)}
                  scaleTo={0.95}
                  accessibilityLabel="Bu kartın konu anlatımını tekrar et"
                  style={[
                    {
                      flex: 1,
                      height: 54,
                      borderRadius: 27,
                      backgroundColor: ders.renk,
                      flexDirection: "row",
                      alignItems: "center",
                      justifyContent: "center",
                      gap: 10,
                      paddingHorizontal: 18,
                      shadowColor: ders.renk,
                      shadowOffset: { width: 0, height: 6 },
                      shadowOpacity: karanlik ? 0.42 : 0.28,
                      shadowRadius: 12,
                      elevation: 6,
                    },
                  ]}
                >
                  <View
                    style={{
                      width: 30,
                      height: 30,
                      borderRadius: 15,
                      backgroundColor: "rgba(255,255,255,0.22)",
                      alignItems: "center",
                      justifyContent: "center",
                    }}
                  >
                    <Ionicons name="book-outline" size={16} color={okunurYazi(ders.renk)} />
                  </View>
                  <View>
                    <Text style={{ color: okunurYazi(ders.renk), fontSize: fontSize.md, fontFamily: fontFamily.extrabold, lineHeight: 19 }}>
                      Tekrar Et
                    </Text>
                    <Text style={{ color: okunurYazi(ders.renk), opacity: 0.9, fontSize: 11.5, fontFamily: fontFamily.bold, lineHeight: 15 }}>
                      Konu anlatımına git
                    </Text>
                  </View>
                  <Ionicons name="arrow-forward" size={18} color={okunurYazi(ders.renk)} style={{ marginLeft: 2 }} />
                </EfektliButon>

                <EfektliButon
                  onPress={() => git(1)}
                  scaleTo={0.88}
                  accessibilityLabel="Sonraki kart"
                  style={[
                    {
                      width: 54,
                      height: 54,
                      borderRadius: 27,
                      backgroundColor: colors.surfaceAlt,
                      borderWidth: 1.5,
                      borderColor: colors.border,
                      alignItems: "center",
                      justifyContent: "center",
                    },
                    golgeStili,
                  ]}
                >
                  <Ionicons name="chevron-forward" size={24} color={colors.text} />
                </EfektliButon>
              </View>
            </View>
          );
        })()
      ) : (
        // ══════════════════ HIZLI LİSTE MODU ══════════════════
        <View style={{ gap: spacing.sm }}>
          {liste.map((k) => {
            const ders = dersBul(k.dersId)!;
            return (
              <EfektliButon
                key={k.id}
                onPress={() => konuyaGit(k.konuId)}
                scaleTo={0.98}
                accessibilityLabel={`${k.etiket}. Konuyu tekrar et`}
                style={{
                  backgroundColor: colors.surfaceAlt,
                  borderRadius: radius.lg,
                  borderWidth: 1,
                  borderColor: colors.border,
                  padding: spacing.md,
                  gap: 6,
                }}
              >
                <View style={{ flexDirection: "row", alignItems: "center", justifyContent: "space-between", gap: 8 }}>
                  <View style={{ flexDirection: "row", alignItems: "center", gap: 6, flex: 1 }}>
                    <View style={{ width: 7, height: 7, borderRadius: 3.5, backgroundColor: ders.renk }} />
                    <Text style={{ color: yaziRengi(ders.renk, colors.surfaceAlt), fontSize: 11, fontFamily: fontFamily.extrabold }}>
                      {k.etiket}
                    </Text>
                  </View>
                  <View
                    style={{
                      flexDirection: "row",
                      alignItems: "center",
                      gap: 4,
                      paddingHorizontal: 10,
                      paddingVertical: 4,
                      borderRadius: radius.pill,
                      backgroundColor: ders.renk + "1F",
                    }}
                  >
                    <Ionicons name="book-outline" size={12} color={ders.renk} />
                    <Text style={{ color: yaziRengi(ders.renk, colors.surfaceAlt), fontSize: 11, fontFamily: fontFamily.extrabold }}>
                      Tekrar Et
                    </Text>
                  </View>
                </View>
                <Text style={{ color: colors.text, fontSize: fontSize.sm, fontFamily: fontFamily.extrabold }}>
                  {k.vurguluDeger}
                </Text>
                <Text style={{ color: colors.textMuted, fontSize: 12.5, lineHeight: 18, fontFamily: fontFamily.semibold }}>
                  {k.arkaYuz}
                </Text>
              </EfektliButon>
            );
          })}
        </View>
      )}
    </Screen>
  );
}
