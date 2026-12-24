import React, { useRef, useState } from "react";
import { Text, View } from "react-native";
import { Screen, ScreenHeader, Button } from "@/components/ui";
import { SoruBileseni } from "@/components/SoruBileseni";
import { useTheme, useEkranDuzeni } from "@/theme";
import { useAppStore, bugunAnahtar } from "@/store/useAppStore";
import { gununSorusunuAl } from "@/utils/gununSorusu";
import { soruBul } from "@/data/sorular";
import { usePuanIstegiTetikle } from "@/store/usePuanIstegi";

export default function GununSorusuScreen() {
  const { colors, fontSize, fontFamily, spacing } = useTheme();
  const { tablet, soruGenisligi } = useEkranDuzeni();
  // Gün, ekran açılırken sabitlenir: gece yarısını geçince cevap yanlış güne yazılmasın
  const [gun] = useState(() => bugunAnahtar());
  const [ilk] = useState(() => {
    const { gununSorusuCevap, gununSorusuSecim, cozulenSorular } = useAppStore.getState();
    // Bugün cevaplanmışsa o soru gösterilir (güncellemede soru sayısı değişse bile)
    const kayitli = gununSorusuCevap[gun] ? soruBul(gununSorusuCevap[gun]) : undefined;
    const soru = kayitli ?? gununSorusunuAl();
    const secim = kayitli ? gununSorusuSecim[gun] ?? null : null;
    const dogru = !kayitli
      ? null
      : secim !== null
      ? secim === soru.dogruIndex
      : cozulenSorular[soru.id]?.dogru ?? null;
    return { soru, secim, dogru, cevapli: kayitli !== undefined };
  });
  const soru = ilk.soru;
  const soruCevapla = useAppStore((s) => s.soruCevapla);
  const gununSorusuIsaretle = useAppStore((s) => s.gununSorusuIsaretle);

  const [secilen, setSecilen] = useState<number | null>(ilk.secim);
  const [cevaplandi, setCevaplandi] = useState(ilk.cevapli);
  const [dogruMu, setDogruMu] = useState<boolean | null>(ilk.dogru);

  // Sayfa zaten cevaplanmış açıldıysa değil, bu açılışta doğru cevap verilince tetikle
  const baslangictaCevapli = useRef(ilk.cevapli);
  usePuanIstegiTetikle(cevaplandi && dogruMu === true && !baslangictaCevapli.current);

  const cevapla = () => {
    if (secilen == null || cevaplandi) return;
    const dogru = soruCevapla(soru, secilen);
    gununSorusuIsaretle(gun, soru.id, secilen);
    setDogruMu(dogru);
    setCevaplandi(true);
  };

  return (
    <Screen kaydirmaIpucu maxGenislik={soruGenisligi} ekraniDoldur={tablet}>
      <ScreenHeader title="Günün Sorusu" subtitle="Her gün bir yeni soru" />

      <Text style={{ fontFamily: fontFamily.regular, color: colors.textMuted, fontSize: fontSize.sm, lineHeight: 20 }}>
        Aynı gün içinde soru değişmez. Cevabın ilerlemene ve hata defterine işlenir.
      </Text>

      <View style={{ gap: spacing.lg, flexGrow: tablet ? 1 : undefined, justifyContent: "center" }}>
        <SoruBileseni
          tamEkran
          soru={soru}
          secilenIndex={secilen}
          cevaplandi={cevaplandi}
          geriBildirimGoster={cevaplandi}
          onSecim={(i) => {
            if (!cevaplandi) setSecilen(i);
          }}
        />

        {!cevaplandi ? (
          <Button label="Cevabı Kontrol Et" onPress={cevapla} disabled={secilen == null} icon="checkmark-circle" />
        ) : (
          <View style={{ gap: spacing.sm, paddingTop: spacing.lg, borderTopWidth: 1, borderTopColor: colors.border }}>
            <Text
              style={{
                color: dogruMu === null ? colors.text : dogruMu ? colors.success : colors.danger,
                fontSize: fontSize.lg,
                fontFamily: fontFamily.extrabold,
              }}
            >
              {dogruMu === null ? "Bugünün sorusunu cevapladın" : dogruMu ? "Doğru!" : "Yanlış"}
            </Text>
            <Text style={{ fontFamily: fontFamily.regular, color: colors.textFaint, fontSize: fontSize.xs }}>
              Yarın yeni bir günün sorusu seni bekliyor.
            </Text>
          </View>
        )}
      </View>
    </Screen>
  );
}
