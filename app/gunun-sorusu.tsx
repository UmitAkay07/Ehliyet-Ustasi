import React, { useMemo, useRef, useState } from "react";
import { Text, View } from "react-native";
import { Screen, ScreenHeader, Button } from "@/components/ui";
import { SoruBileseni } from "@/components/SoruBileseni";
import { useTheme } from "@/theme";
import { useAppStore, bugunAnahtar } from "@/store/useAppStore";
import { gununSorusunuAl } from "@/utils/gununSorusu";
import { usePuanIstegiTetikle } from "@/store/usePuanIstegi";

export default function GununSorusuScreen() {
  const { colors, fontSize, fontFamily, spacing } = useTheme();
  const soru = useMemo(() => gununSorusunuAl(), []);
  const gun = bugunAnahtar();
  const oncekiCevapId = useAppStore((s) => s.gununSorusuCevap[gun]);
  const oncekiDogru = useAppStore((s) => s.cozulenSorular[soru.id]?.dogru);
  const soruCevapla = useAppStore((s) => s.soruCevapla);
  const gununSorusuIsaretle = useAppStore((s) => s.gununSorusuIsaretle);

  const [secilen, setSecilen] = useState<number | null>(null);
  const [cevaplandi, setCevaplandi] = useState(Boolean(oncekiCevapId));
  const [dogruMu, setDogruMu] = useState<boolean | null>(
    oncekiCevapId ? oncekiDogru ?? null : null
  );

  // Sayfa zaten cevaplanmış açıldıysa değil, bu açılışta cevap verilince tetikle
  const baslangictaCevapli = useRef(Boolean(oncekiCevapId));
  usePuanIstegiTetikle(cevaplandi && !baslangictaCevapli.current);

  const cevapla = () => {
    if (secilen == null || cevaplandi) return;
    const dogru = soruCevapla(soru, secilen);
    gununSorusuIsaretle(gun, soru.id);
    setDogruMu(dogru);
    setCevaplandi(true);
  };

  return (
    <Screen kaydirmaIpucu>
      <ScreenHeader title="Günün Sorusu" subtitle="Her gün bir yeni soru" />

      <Text style={{ color: colors.textMuted, fontSize: fontSize.sm, lineHeight: 20 }}>
        Aynı gün içinde soru değişmez. Cevabın ilerlemene ve hata defterine işlenir.
      </Text>

      <SoruBileseni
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
              color: dogruMu ? colors.success : colors.danger,
              fontSize: fontSize.lg,
              fontFamily: fontFamily.extrabold,
            }}
          >
            {dogruMu ? "Doğru!" : "Yanlış"}
          </Text>
          {soru.aciklama ? (
            <Text style={{ color: colors.text, fontSize: fontSize.sm, lineHeight: 20 }}>{soru.aciklama}</Text>
          ) : null}
          <Text style={{ color: colors.textFaint, fontSize: fontSize.xs }}>
            Yarın yeni bir günün sorusu seni bekliyor.
          </Text>
        </View>
      )}
    </Screen>
  );
}
