import React, { useCallback, useEffect, useRef, useState } from "react";
import { Pressable, Text, View } from "react-native";
import { useFocusEffect, useLocalSearchParams, useRouter } from "expo-router";
import Ionicons from "@expo/vector-icons/Ionicons";
import * as Speech from "expo-speech";
import { seslendir, seslendirmeHazirla } from "@/services/seslendirme";
import { Screen, ScreenHeader, Button } from "@/components/ui";
import { BulunamadiEkrani } from "@/components/BulunamadiEkrani";
import { KonuGorseli } from "@/components/KonuGorseli";
import { EgitmenAvatar, KonuKapakSahnesi } from "@/components/KonuKapakSahnesi";
import { dersEgitmeni } from "@/animations/konuKapakMotoru";
import { useTheme } from "@/theme";
import { useAppStore } from "@/store/useAppStore";
import { konuBul, konularByDers } from "@/data/konular";
import { dersBul } from "@/data/dersler";
import { sorularByKonu } from "@/data/sorular";
import { kalanOkumaMs } from "@/utils/konuOkuma";
import { yaziRengi } from "@/utils/kontrast";
import type { KonuTablo } from "@/types";

function KonuTabloKarti({ tablo, vurgu }: { tablo: KonuTablo; vurgu: string }) {
  const { colors, fontSize, fontFamily, spacing, radius } = useTheme();
  return (
    <View
      style={{
        backgroundColor: colors.surfaceAlt,
        borderRadius: radius.md,
        borderWidth: 1,
        borderColor: colors.border,
        overflow: "hidden",
      }}
    >
      {tablo.baslik ? (
        <View
          style={{
            paddingHorizontal: spacing.md,
            paddingVertical: 8,
            borderBottomWidth: 1,
            borderBottomColor: colors.border,
            flexDirection: "row",
            alignItems: "center",
            gap: 6,
          }}
        >
          <Ionicons name="grid-outline" size={14} color={vurgu} />
          <Text style={{ color: colors.text, fontSize: 12.5, fontFamily: fontFamily.extrabold }}>
            {tablo.baslik}
          </Text>
        </View>
      ) : null}

      {/* Kolon başlıkları */}
      <View
        style={{
          flexDirection: "row",
          backgroundColor: colors.surface,
          borderBottomWidth: 1,
          borderBottomColor: colors.border,
          paddingVertical: 7,
          paddingHorizontal: spacing.sm,
        }}
      >
        {tablo.kolonlar.map((k, idx) => (
          <Text
            key={k}
            style={{
              flex: idx === 0 ? 1.3 : 1,
              color: yaziRengi(vurgu, colors.surfaceAlt),
              fontSize: 11,
              fontFamily: fontFamily.extrabold,
              paddingHorizontal: 4,
            }}
          >
            {k}
          </Text>
        ))}
      </View>

      {/* Satırlar */}
      {tablo.satirlar.map((satir, sIdx) => (
        <View
          key={sIdx}
          style={{
            flexDirection: "row",
            paddingVertical: 8,
            paddingHorizontal: spacing.sm,
            borderTopWidth: sIdx === 0 ? 0 : 1,
            borderTopColor: colors.border,
            backgroundColor: sIdx % 2 === 1 ? colors.surface : colors.surfaceAlt,
          }}
        >
          {satir.map((hucre, hIdx) => (
            <Text
              key={hIdx}
              style={{
                flex: hIdx === 0 ? 1.3 : 1,
                color: hIdx === 0 ? colors.text : colors.textMuted,
                fontSize: fontSize.xs,
                fontFamily: hIdx === 0 ? fontFamily.bold : fontFamily.semibold,
                lineHeight: 17,
                paddingHorizontal: 4,
              }}
            >
              {hucre}
            </Text>
          ))}
        </View>
      ))}
    </View>
  );
}

export default function KonuDetayScreen() {
  const { colors, fontSize, fontFamily, spacing, radius } = useTheme();
  const router = useRouter();
  const { id } = useLocalSearchParams<{ id: string }>();
  const konu = konuBul(id);
  const konuOkundu = useAppStore((s) => s.konuOkundu);
  const okunmus = useAppStore((s) => Boolean(konu && s.okunanKonular[konu.id]));
  const [sesli, setSesli] = useState(false);
  const [sonaGelinenKonu, setSonaGelinenKonu] = useState<string | null>(null);
  const acilisZamani = useRef(Date.now());

  useEffect(() => {
    acilisZamani.current = Date.now();
    Speech.stop();
    setSesli(false);
  }, [konu?.id]);

  // Açılır açılmaz değil, sonuna kadar inilip okumaya yetecek süre geçince "okundu" sayılır
  useEffect(() => {
    if (!konu || sonaGelinenKonu !== konu.id) return;
    const t = setTimeout(
      () => konuOkundu(konu.id),
      kalanOkumaMs(konu.okumaSuresiDk, Date.now() - acilisZamani.current)
    );
    return () => clearTimeout(t);
  }, [konu, sonaGelinenKonu, konuOkundu]);

  useEffect(() => {
    seslendirmeHazirla();
  }, []);

  // Ekrandan ayrılınca (geri ya da teste geçiş) okuma durur; yoksa test çözülürken cevaplar okunuyordu
  useFocusEffect(
    useCallback(
      () => () => {
        Speech.stop();
        setSesli(false);
      },
      []
    )
  );

  if (!konu) {
    return (
      <BulunamadiEkrani baslik="Konu bulunamadı" />
    );
  }

  const ders = dersBul(konu.dersId)!;
  const egitmen = dersEgitmeni(konu.dersId);
  const soruSayisi = sorularByKonu(konu.id).length;
  const ayniDersKonular = konularByDers(konu.dersId);
  const konuSirasi = ayniDersKonular.findIndex((k) => k.id === konu.id);
  const oncekiKonu = konuSirasi > 0 ? ayniDersKonular[konuSirasi - 1] : null;
  const sonrakiKonu =
    konuSirasi >= 0 && konuSirasi < ayniDersKonular.length - 1
      ? ayniDersKonular[konuSirasi + 1]
      : null;

  const sesMetni = [
    konu.baslik,
    konu.ozet,
    ...konu.bolumler.map((b) =>
      [
        b.baslik ? `${b.baslik}.` : "",
        b.metin,
        b.egitmenNotu ? `Eğitmen notu: ${b.egitmenNotu}` : "",
        b.sinavTuzagi ? `Sınav uyarısı: ${b.sinavTuzagi}` : "",
      ]
        .filter(Boolean)
        .join(" ")
    ),
    "Anahtar noktalar.",
    ...konu.anahtarNoktalar,
  ].join(" ");

  const sesToggle = () => {
    if (sesli) {
      Speech.stop();
      setSesli(false);
      return;
    }
    setSesli(true);
    try {
      seslendir(sesMetni, {
        rate: 0.92,
        onDone: () => {
          setSesli(false);
          konuOkundu(konu.id); // sonuna kadar dinlemek de okumaktır
        },
        onStopped: () => setSesli(false),
        onError: () => setSesli(false),
      });
    } catch (e) {
      console.warn("[konu] sesli okuma başlatılamadı:", String(e));
      setSesli(false);
    }
  };

  return (
    <Screen
      onSonaGelindi={() => setSonaGelinenKonu(konu.id)}
      footer={
        soruSayisi > 0 ? (
          <View
            style={{
              padding: spacing.lg,
              paddingTop: spacing.md,
              backgroundColor: colors.background,
              borderTopWidth: 1,
              borderTopColor: colors.border,
            }}
          >
            <Button
              label={`Bu Konudan Test Çöz (${soruSayisi} soru)`}
              icon="clipboard"
              onPress={() => router.push(`/test/${konu.id}`)}
            />
          </View>
        ) : undefined
      }
    >
      <ScreenHeader
        title={ders.kisaAd}
        subtitle={`Konu ${konuSirasi + 1}/${ayniDersKonular.length} · ${konu.okumaSuresiDk} dk${okunmus ? " · Okundu" : ""}`}
        right={
          <Button
            label={sesli ? "Durdur" : "Dinle"}
            icon={sesli ? "stop" : "volume-high"}
            variant={sesli ? "danger" : "secondary"}
            size="sm"
            fullWidth={false}
            onPress={sesToggle}
          />
        }
      />

      {/* Konu Başlığı ve Özet */}
      <View style={{ gap: spacing.sm }}>
        <View style={{ flexDirection: "row", alignItems: "center", gap: 6 }}>
          <View style={{ width: 7, height: 7, borderRadius: 3.5, backgroundColor: ders.renk }} />
          <Text style={{ color: yaziRengi(ders.renk, colors.surfaceAlt), fontSize: fontSize.xs, fontFamily: fontFamily.extrabold, letterSpacing: 0.4 }}>
            {ders.ad.toLocaleUpperCase("tr-TR")}
          </Text>
        </View>
        <Text style={{ color: colors.text, fontSize: fontSize.xxl, fontFamily: fontFamily.extrabold, lineHeight: 32 }}>
          {konu.baslik}
        </Text>
        <Text style={{ fontFamily: fontFamily.regular, color: colors.textMuted, fontSize: fontSize.md, lineHeight: 22 }}>
          {konu.ozet}
        </Text>
        {konu.dersId === "ilkyardim" ? (
          <View
            accessibilityRole="text"
            style={{
              marginTop: spacing.xs,
              paddingVertical: spacing.sm,
              paddingHorizontal: spacing.md,
              borderRadius: radius.md,
              borderWidth: 1,
              borderColor: colors.border,
              backgroundColor: colors.surfaceAlt,
            }}
          >
            <Text style={{ color: colors.textMuted, fontSize: fontSize.xs, fontFamily: fontFamily.semibold, lineHeight: 18 }}>
              Bu bilgiler sınava hazırlık içindir, tıbbi tavsiye değildir. Gerçek bir acil durumda önce 112'yi ara;
              uygulamayı öğrenmek için ilk yardım eğitimi al.
            </Text>
          </View>
        ) : null}
      </View>

      {/* Benzersiz Çizgi Film Kapak Sahnesi */}
      <KonuKapakSahnesi konuId={konu.id} />

      {/* Konu Bölümleri */}
      <View style={{ gap: spacing.xl }}>
        {konu.bolumler.map((bolum, i) => (
          <View key={i} style={{ gap: spacing.md }}>
            {bolum.baslik ? (
              <View style={{ flexDirection: "row", alignItems: "center", gap: spacing.sm }}>
                <View
                  style={{
                    minWidth: 26,
                    height: 26,
                    borderRadius: 8,
                    paddingHorizontal: 6,
                    alignItems: "center",
                    justifyContent: "center",
                    backgroundColor: colors.surfaceAlt,
                    borderWidth: 1,
                    borderColor: ders.renk,
                  }}
                >
                  <Text style={{ color: yaziRengi(ders.renk, colors.surfaceAlt), fontSize: 12, fontFamily: fontFamily.extrabold }}>
                    {String(i + 1).padStart(2, "0")}
                  </Text>
                </View>
                <Text
                  style={{
                    color: colors.text,
                    fontSize: fontSize.lg,
                    fontFamily: fontFamily.extrabold,
                    flex: 1,
                    lineHeight: 24,
                  }}
                >
                  {bolum.baslik}
                </Text>
              </View>
            ) : null}

            {bolum.gorsel ? <KonuGorseli id={bolum.gorsel} /> : null}

            <Text style={{ fontFamily: fontFamily.regular, color: colors.text, fontSize: fontSize.md, lineHeight: 25 }}>
              {bolum.metin}
            </Text>

            {bolum.tablo ? <KonuTabloKarti tablo={bolum.tablo} vurgu={ders.renk} /> : null}

            {/* Çizgi Film Eğitmen Notu Kutusu */}
            {bolum.egitmenNotu ? (
              <View
                style={{
                  flexDirection: "row",
                  gap: spacing.sm,
                  padding: spacing.md,
                  borderRadius: radius.md,
                  backgroundColor: colors.primarySoft,
                  borderWidth: 1,
                  borderColor: colors.primary,
                }}
              >
                <EgitmenAvatar id={egitmen.id} boyut={38} />
                <View style={{ flex: 1, gap: 2 }}>
                  <Text style={{ color: colors.primary, fontSize: 11.5, fontFamily: fontFamily.extrabold }}>
                    {egitmen.adEkli} İpucu
                  </Text>
                  <Text style={{ color: colors.text, fontSize: fontSize.sm, lineHeight: 20, fontFamily: fontFamily.semibold }}>
                    {bolum.egitmenNotu}
                  </Text>
                </View>
              </View>
            ) : null}

            {/* Sınav Tuzağı / Kritik Uyarı Kutusu */}
            {bolum.sinavTuzagi ? (
              <View
                style={{
                  flexDirection: "row",
                  gap: spacing.sm,
                  padding: spacing.md,
                  borderRadius: radius.md,
                  backgroundColor: colors.warningSoft,
                  borderWidth: 1,
                  borderColor: colors.warning,
                }}
              >
                <Ionicons name="warning" size={20} color={colors.warning} style={{ marginTop: 2 }} />
                <View style={{ flex: 1, gap: 2 }}>
                  <Text style={{ color: colors.warning, fontSize: 11.5, fontFamily: fontFamily.extrabold }}>
                    Sınav Tuzağı
                  </Text>
                  <Text style={{ color: colors.text, fontSize: fontSize.sm, lineHeight: 20, fontFamily: fontFamily.semibold }}>
                    {bolum.sinavTuzagi}
                  </Text>
                </View>
              </View>
            ) : null}
          </View>
        ))}
      </View>

      {/* Anahtar Noktalar (Sınav Özeti) Kartı */}
      <View
        style={{
          backgroundColor: colors.surfaceAlt,
          borderRadius: radius.lg,
          borderWidth: 1,
          borderColor: colors.border,
          padding: spacing.lg,
          gap: spacing.md,
        }}
      >
        <View style={{ flexDirection: "row", alignItems: "center", gap: spacing.sm }}>
          <Ionicons name="key" size={18} color={ders.renk} />
          <Text style={{ color: colors.text, fontSize: fontSize.lg, fontFamily: fontFamily.extrabold }}>
            Sınav Öncesi Anahtar Noktalar
          </Text>
        </View>
        <View style={{ gap: spacing.sm }}>
          {konu.anahtarNoktalar.map((nokta, i) => (
            <View key={i} style={{ flexDirection: "row", gap: spacing.sm }}>
              <Ionicons name="checkmark-circle" size={17} color={ders.renk} style={{ marginTop: 2 }} />
              <Text style={{ color: colors.text, fontSize: fontSize.sm, lineHeight: 21, flex: 1, fontFamily: fontFamily.semibold }}>
                {nokta}
              </Text>
            </View>
          ))}
        </View>
      </View>

      {/* Önceki / Sonraki Konu Hızlı Geçişi */}
      {oncekiKonu || sonrakiKonu ? (
        <View style={{ flexDirection: "row", gap: spacing.sm }}>
          {oncekiKonu ? (
            <Pressable
              onPress={() => router.replace(`/konu/${oncekiKonu.id}`)}
              style={({ pressed }) => ({
                flex: 1,
                padding: spacing.md,
                borderRadius: radius.md,
                backgroundColor: colors.surfaceAlt,
                borderWidth: 1,
                borderColor: colors.border,
                gap: 4,
                opacity: pressed ? 0.7 : 1,
              })}
            >
              <View style={{ flexDirection: "row", alignItems: "center", gap: 4 }}>
                <Ionicons name="arrow-back" size={13} color={colors.textFaint} />
                <Text style={{ color: colors.textFaint, fontSize: 11, fontFamily: fontFamily.bold }}>
                  Önceki Konu
                </Text>
              </View>
              <Text style={{ color: colors.text, fontSize: 12.5, fontFamily: fontFamily.extrabold }} numberOfLines={2}>
                {oncekiKonu.baslik}
              </Text>
            </Pressable>
          ) : null}

          {sonrakiKonu ? (
            <Pressable
              onPress={() => router.replace(`/konu/${sonrakiKonu.id}`)}
              style={({ pressed }) => ({
                flex: 1,
                padding: spacing.md,
                borderRadius: radius.md,
                backgroundColor: colors.surfaceAlt,
                borderWidth: 1,
                borderColor: colors.border,
                alignItems: "flex-end",
                gap: 4,
                opacity: pressed ? 0.7 : 1,
              })}
            >
              <View style={{ flexDirection: "row", alignItems: "center", gap: 4 }}>
                <Text style={{ color: colors.primary, fontSize: 11, fontFamily: fontFamily.bold }}>
                  Sonraki Konu
                </Text>
                <Ionicons name="arrow-forward" size={13} color={colors.primary} />
              </View>
              <Text
                style={{ color: colors.text, fontSize: 12.5, fontFamily: fontFamily.extrabold, textAlign: "right" }}
                numberOfLines={2}
              >
                {sonrakiKonu.baslik}
              </Text>
            </Pressable>
          ) : null}
        </View>
      ) : null}
    </Screen>
  );
}
