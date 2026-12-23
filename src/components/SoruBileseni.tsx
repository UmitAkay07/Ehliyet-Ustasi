import React, { useMemo, useRef } from "react";
import { Pressable, Text, View } from "react-native";
import Ionicons from "@expo/vector-icons/Ionicons";
import { useTheme, useEkranDuzeni } from "@/theme";
import type { Soru } from "@/types";
import { TRAFIK_ISARETLERI } from "@/data/isaretler";
import { IsaretGorseli } from "@/components/IsaretGorseli";
import { SenaryoSahnesi } from "@/animations/SenaryoSahnesi";
import { SENARYO_SAHNELERI } from "@/data/senaryolar";
import type { Sahne } from "@/animations/sahne";
import { gorunenNot } from "@/data/tuzakNotlari";
import { sikSirasi, yeniTohum } from "@/utils/sikSirasi";


interface SoruBileseniProps {
  soru: Soru;
  secilenIndex: number | null;
  cevaplandi: boolean;
  geriBildirimGoster: boolean;
  onSecim: (index: number) => void;
  siraNo?: number;
  toplam?: number;
  /** Senaryo sahnesi kendiliğinden oynasın mı (uzun listelerde kapalı: dokununca oynar) */
  sahneOtomatik?: boolean;
  /** Şık sırası tohumu; verilmezse her açılışta yenisi üretilir (prova, sonuç ekranında aynı sırayı göstermek için verir) */
  tohum?: number;
  /** Soru ekranı: tablette yazı ve levha büyür, geniş ekranda soru solda şıklar sağda durur (listelerde kapalı) */
  tamEkran?: boolean;
}

const SIKLAR = ["A", "B", "C", "D", "E"];

export function SoruBileseni({
  soru,
  secilenIndex,
  cevaplandi,
  geriBildirimGoster,
  onSecim,
  siraNo,
  toplam,
  sahneOtomatik = true,
  tohum,
  tamEkran = false,
}: SoruBileseniProps) {
  const { colors, fontSize, fontWeight, fontFamily, spacing, radius } = useTheme();
  const duzen = useEkranDuzeni();
  const buyuk = tamEkran && duzen.tablet;
  const ikiSutun = tamEkran && duzen.ikiSutun;
  const gorselIsaret = soru.gorselIsaretId
    ? TRAFIK_ISARETLERI.find((i) => i.id === soru.gorselIsaretId)
    : undefined;
  // Senaryo sorularında (sen-xx) soru metninin anlattığı durumu gösteren animasyonlu sahne
  const sahne: Sahne | undefined = SENARYO_SAHNELERI[soru.id];
  // Yalnızca onaylı (doğrulanmış) tuzak notları gösterilir
  const tuzak = gorunenNot(soru.id);
  const yanlisNedeni =
    tuzak && secilenIndex != null && secilenIndex !== soru.dogruIndex ? tuzak.yanlis?.[secilenIndex] : undefined;

  // Şıklar her açılışta yeniden karışır; aynı ekranda soruya geri dönünce sıra değişmez
  const kendiTohumu = useRef(tohum ?? yeniTohum()).current;
  const kullanilanTohum = tohum ?? kendiTohumu;
  const sira = useMemo(
    () => sikSirasi(soru.id, soru.secenekler, kullanilanTohum),
    [soru.id, soru.secenekler, kullanilanTohum]
  );

  const soruKarti = (
    <View
      style={{
        backgroundColor: colors.surface,
        borderRadius: radius.lg,
        borderWidth: 1,
        borderColor: colors.border,
        padding: spacing.lg,
        gap: spacing.md,
      }}
    >
      {gorselIsaret && (
        <View
          style={{
            alignItems: "center",
            justifyContent: "center",
            backgroundColor: colors.surfaceAlt,
            borderRadius: radius.md,
            paddingVertical: spacing.lg,
            gap: spacing.sm,
          }}
        >
          <IsaretGorseli isaretId={gorselIsaret.id} boyut={buyuk ? 168 : 88} />
          <Text style={{ fontFamily: fontFamily.regular, color: colors.textFaint, fontSize: fontSize.xs }}>Trafik işareti</Text>
        </View>
      )}

      {sahne ? <SenaryoSahnesi key={soru.id} sahne={sahne} otomatikOynat={sahneOtomatik} /> : null}

      <Text style={{ color: colors.text, fontSize: buyuk ? fontSize.xl + 1 : fontSize.lg, fontFamily: fontFamily.semibold, lineHeight: buyuk ? 32 : 26 }}>
        {soru.metin}
      </Text>
    </View>
  );

  const siklar = (
    <View style={{ gap: spacing.md }}>
      {sira.map((ozgunIndex, i) => {
        const secenek = soru.secenekler[ozgunIndex];
        const secili = secilenIndex === ozgunIndex;
        const dogruSik = ozgunIndex === soru.dogruIndex;

        let arkaPlan = colors.surface;
        let kenar = colors.border;
        let metinRengi = colors.text;
        let ikon: { ad: any; renk: string } | null = null;

        if (cevaplandi && geriBildirimGoster) {
          if (dogruSik) {
            arkaPlan = colors.successSoft;
            kenar = colors.success;
            metinRengi = colors.text;
            ikon = { ad: "checkmark-circle", renk: colors.success };
          } else if (secili && !dogruSik) {
            arkaPlan = colors.dangerSoft;
            kenar = colors.danger;
            ikon = { ad: "close-circle", renk: colors.danger };
          }
        } else if (secili) {
          arkaPlan = colors.primarySoft;
          kenar = colors.primary;
        }

        return (
          <Pressable
            key={ozgunIndex}
            disabled={cevaplandi && geriBildirimGoster}
            onPress={() => onSecim(ozgunIndex)}
            accessibilityRole="radio"
            accessibilityState={{ checked: secili, disabled: cevaplandi && geriBildirimGoster }}
            accessibilityLabel={`${SIKLAR[i]} şıkkı: ${secenek}${
              cevaplandi && geriBildirimGoster
                ? dogruSik
                  ? secili ? ". Senin cevabın, doğru" : ". Doğru cevap"
                  : secili ? ". Senin cevabın, yanlış" : ""
                : ""
            }`}
            style={{
              flexDirection: "row",
              alignItems: "center",
              gap: spacing.md,
              backgroundColor: arkaPlan,
              borderColor: kenar,
              borderWidth: 1.5,
              borderRadius: radius.md,
              padding: buyuk ? spacing.lg + 2 : spacing.md,
            }}
          >
            <View
              style={{
                width: 30,
                height: 30,
                borderRadius: 15,
                backgroundColor: secili ? colors.primary : colors.surfaceAlt,
                alignItems: "center",
                justifyContent: "center",
              }}
            >
              <Text
                style={{
                  color: secili ? colors.onPrimary : colors.textMuted,
                  fontFamily: fontFamily.bold,
                  fontSize: fontSize.sm,
                }}
              >
                {SIKLAR[i]}
              </Text>
            </View>
            <Text style={{ fontFamily: fontFamily.regular, color: metinRengi, fontSize: buyuk ? fontSize.lg + 1 : fontSize.md, flex: 1, lineHeight: buyuk ? 26 : 22 }}>
              {secenek}
            </Text>
            {ikon && <Ionicons name={ikon.ad} size={22} color={ikon.renk} />}
          </Pressable>
        );
      })}
    </View>
  );

  const geriBildirim = (
    <>
      {cevaplandi && geriBildirimGoster && (
        <View
          style={{
            backgroundColor: colors.infoSoft,
            borderRadius: radius.md,
            borderWidth: 1,
            borderColor: colors.info + "55",
            padding: spacing.md,
            flexDirection: "row",
            gap: spacing.sm,
          }}
        >
          <Ionicons name="bulb" size={20} color={colors.info} style={{ marginTop: 2 }} />
          <View style={{ flex: 1 }}>
            <Text style={{ color: colors.text, fontFamily: fontFamily.bold, marginBottom: 4 }}>
              Açıklama
            </Text>
            <Text style={{ fontFamily: fontFamily.regular, color: colors.text, fontSize: buyuk ? fontSize.md + 1 : fontSize.sm, lineHeight: buyuk ? 25 : 21 }}>
              {soru.aciklama}
            </Text>
            {soru.dersId === "ilkyardim" ? (
              <Text style={{ fontFamily: fontFamily.regular, color: colors.textMuted, fontSize: fontSize.xs, lineHeight: 17, marginTop: 6 }}>
                Sınav bilgisidir, tıbbi tavsiye değildir. Acil durumda 112'yi ara.
              </Text>
            ) : null}
          </View>
        </View>
      )}

      {cevaplandi && geriBildirimGoster && yanlisNedeni ? (
        <View
          style={{
            backgroundColor: colors.dangerSoft,
            borderRadius: radius.md,
            borderWidth: 1,
            borderColor: colors.danger + "55",
            padding: spacing.md,
            flexDirection: "row",
            gap: spacing.sm,
          }}
        >
          <Ionicons name="alert-circle" size={20} color={colors.danger} style={{ marginTop: 2 }} />
          <View style={{ flex: 1 }}>
            <Text style={{ color: colors.text, fontFamily: fontFamily.bold, marginBottom: 4 }}>
              Seçtiğin şık neden yanlış?
            </Text>
            <Text style={{ fontFamily: fontFamily.regular, color: colors.text, fontSize: buyuk ? fontSize.md + 1 : fontSize.sm, lineHeight: buyuk ? 25 : 21 }}>{yanlisNedeni}</Text>
          </View>
        </View>
      ) : null}

      {cevaplandi && geriBildirimGoster && tuzak?.ipucu ? (
        <View
          style={{
            backgroundColor: colors.warningSoft,
            borderRadius: radius.md,
            borderWidth: 1,
            borderColor: colors.warning + "55",
            padding: spacing.md,
            flexDirection: "row",
            gap: spacing.sm,
          }}
        >
          <Ionicons name="key" size={20} color={colors.warning} style={{ marginTop: 2 }} />
          <View style={{ flex: 1 }}>
            <Text style={{ color: colors.text, fontFamily: fontFamily.bold, marginBottom: 4 }}>Akılda kalsın</Text>
            <Text style={{ fontFamily: fontFamily.regular, color: colors.text, fontSize: buyuk ? fontSize.md + 1 : fontSize.sm, lineHeight: buyuk ? 25 : 21 }}>{tuzak.ipucu}</Text>
          </View>
        </View>
      ) : null}
    </>
  );

  return (
    <View style={{ gap: spacing.lg }}>
      {siraNo != null && toplam != null && (
        <Text style={{ color: colors.textMuted, fontSize: fontSize.sm, fontFamily: fontFamily.semibold }}>
          Soru {siraNo} / {toplam}
        </Text>
      )}

      {ikiSutun ? (
        <View style={{ flexDirection: "row", alignItems: "flex-start", gap: spacing.xl }}>
          <View style={{ flex: 1, gap: spacing.lg }}>
            {soruKarti}
            {geriBildirim}
          </View>
          <View style={{ flex: 1 }}>{siklar}</View>
        </View>
      ) : (
        <>
          {soruKarti}
          {siklar}
          {geriBildirim}
        </>
      )}
    </View>
  );
}
