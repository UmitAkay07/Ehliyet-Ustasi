import React, { useState } from "react";
import { Pressable, Text, View, ScrollView, useWindowDimensions } from "react-native";
import { useRouter } from "expo-router";
import Ionicons from "@expo/vector-icons/Ionicons";
import { SafeAreaView } from "react-native-safe-area-context";
import { useTheme, useEkranDuzeni, ICERIK_MAX_GENISLIK } from "@/theme";
import { useAppStore } from "@/store/useAppStore";
import { DERSLER } from "@/data/dersler";
import { animasyonluSorular, sorularByDers, zorSorular } from "@/data/sorular";
import type { IconName } from "@/types";

/** Bu yüksekliğin altındaki ekranlarda daha sıkı boşluklar kullanılır */
const KISA_EKRAN_DP = 760;
/** Liste satırı bundan kısaysa alt yazı gizlenir (7 satırın tamamı kaydırmadan sığar) */
const ALT_YAZI_ICIN_MIN_SATIR = 48;
const SATIR_MIN = 40;
const SATIR_MIN_KISA = 36;
const SATIR_MAX = 64;
/** Tablette satırlar uzar ki ekranın altı boş kalmasın */
const SATIR_MAX_TABLET = 116;
const SATIR_SAYISI = DERSLER.length + 3;

function TestSatiri({
  ikon,
  ikonRenk,
  baslik,
  altYazi,
  altYaziGoster,
  kisa,
  ilk,
  onPress,
  onYukseklik,
}: {
  ikon: IconName;
  ikonRenk: string;
  baslik: string;
  altYazi: string;
  altYaziGoster: boolean;
  kisa: boolean;
  ilk: boolean;
  onPress: () => void;
  onYukseklik?: (h: number) => void;
}) {
  const { colors, fontSize, fontFamily, spacing } = useTheme();
  const { tablet } = useEkranDuzeni();
  return (
    <Pressable
      onPress={onPress}
      accessibilityRole="button"
      accessibilityLabel={`${baslik}. ${altYazi}`}
      onLayout={onYukseklik ? (e) => onYukseklik(e.nativeEvent.layout.height) : undefined}
      style={({ pressed }) => ({
        flex: 1,
        minHeight: kisa ? SATIR_MIN_KISA : SATIR_MIN,
        flexDirection: "row",
        alignItems: "center",
        gap: spacing.md,
        borderTopWidth: ilk ? 1 : 0,
        borderBottomWidth: 1,
        borderColor: colors.border,
        opacity: pressed ? 0.65 : 1,
      })}
    >
      <Ionicons name={ikon} size={tablet ? 28 : kisa ? 19 : 21} color={ikonRenk} />
      <View style={{ flex: 1 }}>
        <Text
          numberOfLines={1}
          style={{ color: colors.text, fontSize: tablet ? fontSize.lg + 1 : kisa ? fontSize.sm : fontSize.md - 0.5, fontFamily: fontFamily.extrabold }}
        >
          {baslik}
        </Text>
        {altYaziGoster && (
          <Text
            numberOfLines={1}
            style={{ color: colors.textFaint, fontSize: tablet ? fontSize.sm + 1 : 11.5, fontFamily: fontFamily.semibold, marginTop: 1 }}
          >
            {altYazi}
          </Text>
        )}
      </View>
      <Ionicons name="chevron-forward" size={16} color={colors.textFaint} />
    </Pressable>
  );
}

/**
 * Testler sekmesi. Üstteki Sınav Provası kartı kompakt yatay düzende,
 * alttaki 7 satır ise kalan ekran yüksekliğini eşit paylaşacak şekilde tasarlanmıştır;
 * böylece tüm telefon boyutlarında kaydırmadan tek bakışta sığar.
 */
export default function TestlerScreen() {
  const { colors, fontSize, fontFamily, spacing } = useTheme();
  const router = useRouter();
  const { height: ekranH } = useWindowDimensions();
  const { tablet } = useEkranDuzeni();
  const kisa = ekranH < KISA_EKRAN_DP;
  const araBosluk = kisa ? 6 : 10;
  const cokKisa = ekranH < 670;
  const provaGecmisi = useAppStore((s) => s.provaGecmisi);
  const favoriSayisi = useAppStore((s) => Object.keys(s.favoriler ?? {}).length);
  const avRekorSkor = useAppStore((s) => s.avRekor?.enYuksekSkor ?? 0);
  const zorSayisi = React.useMemo(() => zorSorular().length, []);
  const sonProva = provaGecmisi[0];
  const [satirH, setSatirH] = useState(SATIR_MAX);
  const altYaziGoster = !cokKisa && satirH >= ALT_YAZI_ICIN_MIN_SATIR;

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
        contentContainerStyle={{
          flexGrow: 1,
          paddingHorizontal: kisa ? spacing.md : spacing.lg,
          paddingTop: kisa ? spacing.sm : spacing.md,
          paddingBottom: spacing.xs,
        }}
        showsVerticalScrollIndicator={false}
      >
        {/* Kompakt Başlık */}
        <View
          style={{
            flexDirection: "row",
            alignItems: "baseline",
            justifyContent: "space-between",
            marginBottom: kisa ? spacing.xs + 2 : spacing.sm + 2,
          }}
        >
          <Text style={{ color: colors.text, fontSize: kisa ? fontSize.xl : fontSize.xxl - 2, fontFamily: fontFamily.extrabold }}>
            Test Çöz
          </Text>
          {!cokKisa && (
            <Text style={{ color: colors.textMuted, fontSize: 12, fontFamily: fontFamily.semibold }}>
              Pratik yap, kendini dene
            </Text>
          )}
        </View>

        {/* Kompakt Hero: Sınav Provası — tek bakışta sığan modern kart */}
        <Pressable
          onPress={() => router.push("/prova")}
          accessibilityRole="button"
          accessibilityLabel="Sınav Provası, 50 soru, 45 dakika. Başla"
          style={({ pressed }) => ({
            backgroundColor: colors.primary,
            borderRadius: 18,
            paddingHorizontal: kisa ? spacing.md : spacing.lg,
            paddingVertical: kisa ? 11 : 14,
            marginBottom: kisa ? spacing.sm : spacing.md,
            gap: kisa ? 6 : 8,
            transform: [{ scale: pressed ? 0.985 : 1 }],
            opacity: pressed ? 0.94 : 1,
          })}
        >
          <View style={{ flexDirection: "row", alignItems: "center", gap: spacing.sm }}>
            <Text style={{ color: colors.onPrimary, fontSize: 11, fontFamily: fontFamily.extrabold, opacity: 0.85, letterSpacing: 0.4 }}>
              50 SORU · 45 DAKİKA
            </Text>
            <View style={{ flex: 1 }} />
            {sonProva && (
              <View
                accessibilityLabel={`Son sonucun ${sonProva.puan} puan, ${sonProva.gecti ? "geçtin" : "kaldın"}`}
                style={{
                  flexDirection: "row",
                  alignItems: "center",
                  gap: 4,
                  paddingHorizontal: 8,
                  paddingVertical: 2.5,
                  borderRadius: 999,
                  backgroundColor: "rgba(0,0,0,0.16)",
                }}
              >
                <Ionicons name={sonProva.gecti ? "trophy" : "trophy-outline"} size={11} color={colors.onPrimary} />
                <Text style={{ color: colors.onPrimary, fontSize: 10.5, fontFamily: fontFamily.extrabold }}>
                  Son: {sonProva.puan} · {sonProva.gecti ? "Geçtin" : "Kaldın"}
                </Text>
              </View>
            )}
          </View>

          <View style={{ flexDirection: "row", alignItems: "center", gap: spacing.sm }}>
            <View style={{ flex: 1 }}>
              <Text
                numberOfLines={1}
                style={{
                  color: colors.onPrimary,
                  fontSize: kisa ? 19 : 21,
                  fontFamily: fontFamily.extrabold,
                  letterSpacing: -0.3,
                }}
              >
                Sınav Provası
              </Text>
              {!cokKisa && (
                <Text
                  numberOfLines={1}
                  style={{
                    color: colors.onPrimary,
                    fontSize: 12,
                    fontFamily: fontFamily.semibold,
                    opacity: 0.85,
                    marginTop: 1,
                  }}
                >
                  70 puan ve üzeri geçer
                </Text>
              )}
            </View>
            <View
              style={{
                flexDirection: "row",
                alignItems: "center",
                gap: 6,
                backgroundColor: "rgba(0,0,0,0.18)",
                paddingHorizontal: kisa ? 14 : 16,
                paddingVertical: kisa ? 8 : 10,
                borderRadius: 999,
              }}
            >
              <Ionicons name="play" size={14} color={colors.onPrimary} />
              <Text style={{ color: colors.onPrimary, fontSize: fontSize.sm, fontFamily: fontFamily.extrabold }}>
                Başla
              </Text>
            </View>
          </View>
        </Pressable>

        {/* 2'li Hızlı Pratik Kartları: 10 Soruluk Hızlı Karma + Zor Sorular */}
        <View style={{ flexDirection: "row", gap: spacing.sm, marginBottom: kisa ? spacing.sm : spacing.md }}>
          <Pressable
            onPress={() => router.push("/hizli-test")}
            accessibilityRole="button"
            accessibilityLabel="Hızlı Test, 10 karma soru"
            style={({ pressed }) => ({
              flex: 1,
              flexDirection: "row",
              alignItems: "center",
              gap: spacing.sm,
              paddingHorizontal: spacing.md - 2,
              paddingVertical: kisa ? 8 : 10,
              borderRadius: 14,
              backgroundColor: colors.surfaceAlt,
              borderWidth: 1,
              borderColor: colors.border,
              transform: [{ scale: pressed ? 0.97 : 1 }],
              opacity: pressed ? 0.85 : 1,
            })}
          >
            <View
              style={{
                width: 32,
                height: 32,
                borderRadius: 10,
                backgroundColor: colors.primarySoft,
                alignItems: "center",
                justifyContent: "center",
              }}
            >
              <Ionicons name="flash" size={17} color={colors.primary} />
            </View>
            <View style={{ flex: 1 }}>
              <Text numberOfLines={1} style={{ color: colors.text, fontSize: fontSize.sm, fontFamily: fontFamily.extrabold }}>
                Hızlı Test
              </Text>
              <Text numberOfLines={1} style={{ color: colors.textFaint, fontSize: 11, fontFamily: fontFamily.bold }}>
                10 karma · 5 dk
              </Text>
            </View>
          </Pressable>

          <Pressable
            onPress={() => router.push("/zor-sorular")}
            accessibilityRole="button"
            accessibilityLabel={`Zor Sorular, ${zorSayisi} soru`}
            style={({ pressed }) => ({
              flex: 1,
              flexDirection: "row",
              alignItems: "center",
              gap: spacing.sm,
              paddingHorizontal: spacing.md - 2,
              paddingVertical: kisa ? 8 : 10,
              borderRadius: 14,
              backgroundColor: colors.surfaceAlt,
              borderWidth: 1,
              borderColor: colors.border,
              transform: [{ scale: pressed ? 0.97 : 1 }],
              opacity: pressed ? 0.85 : 1,
            })}
          >
            <View
              style={{
                width: 32,
                height: 32,
                borderRadius: 10,
                backgroundColor: colors.dangerSoft,
                alignItems: "center",
                justifyContent: "center",
              }}
            >
              <Ionicons name="flame" size={17} color={colors.danger} />
            </View>
            <View style={{ flex: 1 }}>
              <Text numberOfLines={1} style={{ color: colors.text, fontSize: fontSize.sm, fontFamily: fontFamily.extrabold }}>
                Zor Sorular
              </Text>
              <Text numberOfLines={1} style={{ color: colors.textFaint, fontSize: 11, fontFamily: fontFamily.bold }}>
                {zorSayisi} zor soru
              </Text>
            </View>
          </Pressable>
        </View>

        <Text style={{ color: colors.textMuted, fontSize: 12.5, fontFamily: fontFamily.bold, marginBottom: 4 }}>
          Konu Testleri
        </Text>
        {/* Konu testleri + özel modlar: 7 satır kalan alanı eşit paylaşır. Üst sınır satırlarda değil listede durur:
            satırlarda olunca, alan sınıra denk gelen ekranlarda bütün satırlar en küçük boya düşüyordu */}
        <View style={{ flex: 1, maxHeight: SATIR_SAYISI * (tablet ? SATIR_MAX_TABLET : SATIR_MAX) + araBosluk }}>
          {DERSLER.map((ders, i) => (
            <TestSatiri
              key={ders.id}
              ikon={ders.ikon}
              ikonRenk={ders.renk}
              baslik={ders.ad}
              altYazi={`${sorularByDers(ders.id).length} soru havuzundan rastgele`}
              altYaziGoster={altYaziGoster}
              kisa={kisa}
              ilk={i === 0}
              onPress={() => router.push(`/ders-test/${ders.id}`)}
              onYukseklik={i === 0 ? setSatirH : undefined}
            />
          ))}

          <View style={{ height: araBosluk }} />
          <TestSatiri
            ikon="videocam"
            ikonRenk={colors.primary}
            baslik="Animasyonlu Sorular"
            altYazi={`${animasyonluSorular().length} hareketli trafik senaryosu`}
            altYaziGoster={altYaziGoster}
            kisa={kisa}
            ilk
            onPress={() => router.push("/animasyonlu-test")}
          />
          <TestSatiri
            ikon="game-controller"
            ikonRenk={colors.success}
            baslik="Levha ve Gösterge Avı"
            altYazi={
              avRekorSkor > 0
                ? `60 sn hızlı oyun · Rekor: ${avRekorSkor} puan`
                : "60 sn hızlı levha ve gösterge oyunu"
            }
            altYaziGoster={altYaziGoster}
            kisa={kisa}
            ilk={false}
            onPress={() => router.push("/levha-avi")}
          />
          <TestSatiri
            ikon="star"
            ikonRenk={colors.warning}
            baslik="Favori Sorularım"
            altYazi={favoriSayisi > 0 ? `${favoriSayisi} soru` : "Yıldızladığın sorular burada toplanır"}
            altYaziGoster={altYaziGoster}
            kisa={kisa}
            ilk={false}
            onPress={() => router.push("/favoriler")}
          />
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}
