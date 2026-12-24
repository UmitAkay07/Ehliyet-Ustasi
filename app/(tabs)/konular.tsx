import React, { useMemo, useState } from "react";
import { Pressable, ScrollView, Text, View } from "react-native";
import { useRouter, useLocalSearchParams } from "expo-router";
import Ionicons from "@expo/vector-icons/Ionicons";
import { SafeAreaView } from "react-native-safe-area-context";
import { useTheme, ICERIK_MAX_GENISLIK } from "@/theme";
import { useAppStore } from "@/store/useAppStore";
import { DERSLER } from "@/data/dersler";
import { KONULAR, konularByDers } from "@/data/konular";
import { sorularByKonu } from "@/data/sorular";
import { EgitmenAvatar } from "@/components/KonuKapakSahnesi";
import { dersEgitmeni } from "@/animations/konuKapakMotoru";
import { konuAnimasyonluMu } from "@/animations/KonuAnimasyonu";
import { CEP_KARTLARI } from "@/data/cepKartlari";
import { yaziRengi } from "@/utils/kontrast";

export default function KonularScreen() {
  const { colors, fontSize, fontFamily, spacing, radius } = useTheme();
  const router = useRouter();
  const params = useLocalSearchParams<{ ders?: string }>();
  const [openId, setOpenId] = useState<string | null>(params.ders || "trafik");

  const okunanKonular = useAppStore((s) => s.okunanKonular);

  React.useEffect(() => {
    if (params.ders) {
      setOpenId(params.ders);
    }
  }, [params.ders]);

  const toplamKonu = KONULAR.length;
  const okunanSayisi = useMemo(
    () => KONULAR.filter((k) => okunanKonular[k.id]).length,
    [okunanKonular]
  );
  const yuzde = toplamKonu > 0 ? Math.round((okunanSayisi / toplamKonu) * 100) : 0;

  return (
    <SafeAreaView
      edges={["top"]}
      style={{
        flex: 1,
        width: "100%",
        maxWidth: ICERIK_MAX_GENISLIK,
        alignSelf: "center",
        backgroundColor: colors.background,
      }}
    >
      <ScrollView
        contentContainerStyle={{ padding: spacing.lg, paddingBottom: spacing.xxxl * 2, gap: spacing.lg }}
        showsVerticalScrollIndicator={false}
      >
        {/* Başlık ve Genel İlerleme Özeti */}
        <View style={{ gap: spacing.md }}>
          <View>
            <Text style={{ color: colors.text, fontSize: fontSize.xxl, fontFamily: fontFamily.extrabold }}>
              Sürücü Kursu Dersleri
            </Text>
            <Text
              style={{
                color: colors.textMuted,
                fontSize: fontSize.sm,
                fontFamily: fontFamily.semibold,
                marginTop: 4,
              }}
            >
              Sınav konularına uygun, animasyonlu ve resimli konu anlatımları
            </Text>
          </View>

          <View
            style={{
              backgroundColor: colors.surfaceAlt,
              borderRadius: radius.lg,
              borderWidth: 1,
              borderColor: colors.border,
              padding: spacing.md,
              gap: spacing.sm,
            }}
          >
            <View style={{ flexDirection: "row", alignItems: "center", justifyContent: "space-between" }}>
              <View style={{ flexDirection: "row", alignItems: "center", gap: 6 }}>
                <Ionicons name="school" size={16} color={colors.primary} />
                <Text style={{ color: colors.text, fontSize: fontSize.sm, fontFamily: fontFamily.extrabold }}>
                  Genel Ders İlerlemesi
                </Text>
              </View>
              <Text style={{ color: colors.primary, fontSize: fontSize.sm, fontFamily: fontFamily.extrabold }}>
                {okunanSayisi}/{toplamKonu} konu · %{yuzde}
              </Text>
            </View>
            <View
              style={{
                height: 7,
                borderRadius: 4,
                backgroundColor: colors.border,
                overflow: "hidden",
              }}
            >
              <View
                style={{
                  height: 7,
                  borderRadius: 4,
                  width: `${yuzde}%`,
                  backgroundColor: colors.primary,
                }}
              />
            </View>
          </View>

          {/* Hızlı Tekrar Cep Kartları giriş bannerı */}
          <Pressable
            onPress={() => router.push("/cep-kartlari")}
            accessibilityRole="button"
            style={({ pressed }) => ({
              flexDirection: "row",
              alignItems: "center",
              gap: spacing.md,
              padding: spacing.md,
              borderRadius: radius.lg,
              backgroundColor: colors.primarySoft,
              borderWidth: 1.5,
              borderColor: colors.primary,
              opacity: pressed ? 0.8 : 1,
            })}
          >
            <View
              style={{
                width: 42,
                height: 42,
                borderRadius: 12,
                backgroundColor: colors.primary,
                alignItems: "center",
                justifyContent: "center",
              }}
            >
              <Ionicons name="albums" size={21} color={colors.onPrimary} />
            </View>
            <View style={{ flex: 1, gap: 2 }}>
              <Text style={{ color: colors.text, fontSize: fontSize.md, fontFamily: fontFamily.extrabold }}>
                Hızlı Tekrar Cep Kartları
              </Text>
              <Text style={{ color: colors.textMuted, fontSize: 12, fontFamily: fontFamily.semibold }} numberOfLines={1}>
                {CEP_KARTLARI.length} bilgi kartı · Günde 2 dk hızlı tekrar
              </Text>
            </View>
            <Ionicons name="chevron-forward" size={18} color={colors.primary} />
          </Pressable>
        </View>

        {/* 4 Ders Kategorisi Kartları */}
        <View style={{ gap: spacing.md }}>
          {DERSLER.map((ders) => {
            const isOpen = openId === ders.id;
            const konular = konularByDers(ders.id);
            const tamamlanan = konular.filter((k) => okunanKonular[k.id]).length;
            const toplam = konular.length;
            const dersYuzde = toplam > 0 ? Math.round((tamamlanan / toplam) * 100) : 0;
            const egitmen = dersEgitmeni(ders.id);

            return (
              <View
                key={ders.id}
                style={{
                  backgroundColor: colors.surfaceAlt,
                  borderRadius: radius.lg,
                  borderWidth: 1,
                  borderColor: isOpen ? ders.renk : colors.border,
                  overflow: "hidden",
                }}
              >
                <Pressable
                  onPress={() => setOpenId(isOpen ? null : ders.id)}
                  style={({ pressed }) => ({
                    padding: spacing.md,
                    gap: spacing.sm,
                    opacity: pressed ? 0.78 : 1,
                  })}
                >
                  <View style={{ flexDirection: "row", alignItems: "center", gap: spacing.md }}>
                    <EgitmenAvatar id={egitmen.id} boyut={44} />
                    <View style={{ flex: 1 }}>
                      <View style={{ flexDirection: "row", alignItems: "center", gap: 6, flexWrap: "wrap" }}>
                        <Text
                          style={{
                            color: colors.text,
                            fontSize: fontSize.md,
                            fontFamily: fontFamily.extrabold,
                            flexShrink: 1,
                          }}
                          numberOfLines={1}
                        >
                          {ders.ad}
                        </Text>
                      </View>
                      <Text
                        style={{
                          color: colors.textMuted,
                          fontSize: 12,
                          fontFamily: fontFamily.semibold,
                          marginTop: 2,
                        }}
                        numberOfLines={1}
                      >
                        {egitmen.ad} · Sınavda {ders.sinavSoruSayisi} soru
                      </Text>
                    </View>
                    <Ionicons
                      name={isOpen ? "chevron-up" : "chevron-down"}
                      size={20}
                      color={isOpen ? ders.renk : colors.textFaint}
                    />
                  </View>

                  {/* Ders içi ilerleme çubuğu */}
                  <View style={{ flexDirection: "row", alignItems: "center", gap: spacing.sm }}>
                    <View
                      style={{
                        flex: 1,
                        height: 5,
                        borderRadius: 3,
                        backgroundColor: colors.border,
                        overflow: "hidden",
                      }}
                    >
                      <View
                        style={{
                          height: 5,
                          borderRadius: 3,
                          width: `${dersYuzde}%`,
                          backgroundColor: ders.renk,
                        }}
                      />
                    </View>
                    <Text
                      style={{
                        color: colors.textFaint,
                        fontSize: 11,
                        fontFamily: fontFamily.extrabold,
                      }}
                    >
                      {tamamlanan}/{toplam}
                    </Text>
                  </View>
                </Pressable>

                {isOpen && (
                  <View
                    style={{
                      borderTopWidth: 1,
                      borderTopColor: colors.border,
                      backgroundColor: colors.surface,
                    }}
                  >
                    {konular.map((konu, idx) => {
                      const okundu = Boolean(okunanKonular[konu.id]);
                      const soruSayisi = sorularByKonu(konu.id).length;
                      const animVar = konu.bolumler.some(
                        (b) => b.gorsel && konuAnimasyonluMu(b.gorsel)
                      );

                      return (
                        <Pressable
                          key={konu.id}
                          onPress={() => router.push(`/konu/${konu.id}`)}
                          style={({ pressed }) => ({
                            flexDirection: "row",
                            alignItems: "center",
                            gap: spacing.md,
                            paddingHorizontal: spacing.md,
                            paddingVertical: 13,
                            borderTopWidth: idx === 0 ? 0 : 1,
                            borderTopColor: colors.border,
                            opacity: pressed ? 0.65 : 1,
                          })}
                        >
                          <View
                            style={{
                              width: 28,
                              height: 28,
                              borderRadius: 14,
                              alignItems: "center",
                              justifyContent: "center",
                              backgroundColor: okundu ? colors.successSoft : colors.surfaceAlt,
                              borderWidth: 1,
                              borderColor: okundu ? colors.success : colors.border,
                            }}
                          >
                            {okundu ? (
                              <Ionicons name="checkmark" size={16} color={colors.success} />
                            ) : (
                              <Text
                                style={{
                                  color: yaziRengi(ders.renk, colors.surfaceAlt),
                                  fontSize: 11.5,
                                  fontFamily: fontFamily.extrabold,
                                }}
                              >
                                {idx + 1}
                              </Text>
                            )}
                          </View>

                          <View style={{ flex: 1, gap: 3 }}>
                            <Text
                              style={{
                                color: okundu ? colors.textMuted : colors.text,
                                fontSize: fontSize.sm,
                                fontFamily: fontFamily.extrabold,
                              }}
                              numberOfLines={2}
                            >
                              {konu.baslik}
                            </Text>
                            <Text
                              style={{
                                color: colors.textFaint,
                                fontSize: 11.5,
                                fontFamily: fontFamily.semibold,
                                lineHeight: 16,
                              }}
                              numberOfLines={2}
                            >
                              {konu.ozet}
                            </Text>
                            <View style={{ flexDirection: "row", alignItems: "center", gap: 8, marginTop: 2, flexWrap: "wrap" }}>
                              <View style={{ flexDirection: "row", alignItems: "center", gap: 3 }}>
                                <Ionicons name="time-outline" size={12} color={colors.textFaint} />
                                <Text style={{ color: colors.textFaint, fontSize: 11, fontFamily: fontFamily.bold }}>
                                  {konu.okumaSuresiDk} dk
                                </Text>
                              </View>
                              {animVar ? (
                                <View
                                  style={{
                                    flexDirection: "row",
                                    alignItems: "center",
                                    gap: 3,
                                    paddingHorizontal: 6,
                                    paddingVertical: 1.5,
                                    borderRadius: radius.pill,
                                    backgroundColor: colors.primarySoft,
                                  }}
                                >
                                  <Ionicons name="play-circle" size={11} color={colors.primary} />
                                  <Text style={{ color: colors.primary, fontSize: 11, fontFamily: fontFamily.extrabold }}>
                                    Animasyonlu
                                  </Text>
                                </View>
                              ) : null}
                              {soruSayisi > 0 ? (
                                <Text style={{ color: colors.textFaint, fontSize: 11, fontFamily: fontFamily.bold }}>
                                  · {soruSayisi} soru
                                </Text>
                              ) : null}
                            </View>
                          </View>

                          <Ionicons name="chevron-forward" size={16} color={colors.textFaint} />
                        </Pressable>
                      );
                    })}
                  </View>
                )}
              </View>
            );
          })}
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}
