import React, { memo, useState } from "react";
import { Text, View } from "react-native";
import { SvgXml } from "react-native-svg";
import { useTheme } from "@/theme";
import { KonuAnimasyonu, konuAnimasyonluMu } from "@/animations/KonuAnimasyonu";
import { KONU_BILGILERI } from "@/animations/konuBilgileri";
import type { BilgiBolumu, BilgiOgesi } from "@/animations/konuBilgileri";
import { KONU_GORSEL_IDS, KONU_GORSEL_META } from "@/animations/konuGorselMotoru";

export { KONU_GORSEL_IDS };

const svg = (w: number, h: number, ic: string) => `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}">${ic}</svg>`;

/** Bölüm içi görsel: hareketli sahne ya da resimli bilgi kartı */
export function KonuGorseli({ id }: { id: string }) {
  if (konuAnimasyonluMu(id)) return <KonuAnimasyonu id={id} />;
  if (!KONU_GORSEL_META[id] || !KONU_BILGILERI[id]) return null;
  return <BilgiKarti id={id} />;
}

const Cizim = memo(function Cizim({ oge }: { oge: BilgiOgesi }) {
  const { radius } = useTheme();
  return (
    <View style={{ width: "100%", aspectRatio: 192 / 144, borderRadius: radius.md, overflow: "hidden" }}>
      <SvgXml xml={svg(192, 144, oge.cizim)} width="100%" height="100%" />
    </View>
  );
});

function Bolum({ bolum }: { bolum: BilgiBolumu }) {
  const { colors, fontSize, fontFamily, spacing } = useTheme();
  const { sutun, ogeler } = bolum;
  const baslik = (o: BilgiOgesi, boyut: number) => (
    <Text style={{ color: colors.text, fontSize: boyut, lineHeight: boyut * 1.35, fontFamily: fontFamily.extrabold }}>{o.baslik}</Text>
  );
  const metin = (o: BilgiOgesi, boyut: number) => (
    <Text style={{ color: colors.textMuted, fontSize: boyut, lineHeight: boyut * 1.45, fontFamily: fontFamily.semibold }}>{o.metin}</Text>
  );

  if (sutun === 1)
    return (
      <View style={{ gap: spacing.md }}>
        {ogeler.map((o) => (
          <View key={o.baslik} style={{ flexDirection: "row", alignItems: "center", gap: spacing.md }}>
            <View style={{ width: "38%", maxWidth: 210 }}>
              <Cizim oge={o} />
            </View>
            <View style={{ flex: 1, gap: 2 }}>
              {baslik(o, fontSize.md)}
              {metin(o, fontSize.sm)}
            </View>
          </View>
        ))}
      </View>
    );

  const satirlar: BilgiOgesi[][] = [];
  for (let i = 0; i < ogeler.length; i += sutun) satirlar.push(ogeler.slice(i, i + sutun));
  return (
    <View style={{ gap: spacing.md }}>
      {satirlar.map((satir) => (
        <View key={satir[0].baslik} style={{ flexDirection: "row", gap: spacing.sm + 2 }}>
          {satir.map((o) => (
            <View key={o.baslik} style={{ flex: 1, gap: 4 }}>
              <Cizim oge={o} />
              <View style={{ paddingHorizontal: 2, gap: 1 }}>
                {baslik(o, sutun === 3 ? fontSize.sm : fontSize.md)}
                {metin(o, sutun === 3 ? fontSize.xs : fontSize.sm)}
              </View>
            </View>
          ))}
        </View>
      ))}
    </View>
  );
}

function BilgiKarti({ id }: { id: string }) {
  const { colors, fontSize, fontFamily, spacing, radius } = useTheme();
  const meta = KONU_GORSEL_META[id];
  const { bolumler, sahne, not } = KONU_BILGILERI[id];
  // Büyük çizim ölçüldükten sonra piksel boyutuyla çizilir (tablette keskin kalsın)
  const [genislik, setGenislik] = useState(0);

  return (
    <View style={{ backgroundColor: colors.surfaceAlt, borderRadius: radius.lg, borderWidth: 1, borderColor: colors.border, overflow: "hidden" }}>
      <View style={{ paddingHorizontal: spacing.md, paddingTop: spacing.sm + 2, paddingBottom: spacing.sm }}>
        <Text style={{ color: colors.text, fontSize: fontSize.md, fontFamily: fontFamily.extrabold }}>{meta.baslik}</Text>
        <Text style={{ color: colors.textMuted, fontSize: fontSize.xs, lineHeight: 17, fontFamily: fontFamily.semibold }}>{meta.altBaslik}</Text>
      </View>
      {sahne ? (
        <View onLayout={(e) => setGenislik(e.nativeEvent.layout.width)} style={{ width: "100%", aspectRatio: sahne.w / sahne.h }}>
          {genislik > 0 ? <SvgXml xml={svg(sahne.w, sahne.h, sahne.cizim)} width={genislik} height={(genislik * sahne.h) / sahne.w} /> : null}
        </View>
      ) : null}
      {bolumler.length > 0 || not ? (
        <View style={{ paddingHorizontal: spacing.md, paddingTop: sahne ? spacing.md : 2, paddingBottom: spacing.md, gap: spacing.md }}>
          {bolumler.map((b) => (
            <Bolum key={b.ogeler[0].baslik} bolum={b} />
          ))}
          {not ? <Text style={{ color: colors.textMuted, fontSize: fontSize.sm, lineHeight: 20, fontFamily: fontFamily.semibold }}>{not}</Text> : null}
        </View>
      ) : null}
    </View>
  );
}
