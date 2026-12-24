import React, { useMemo } from "react";
import { Image, View } from "react-native";
import Svg, { Rect, SvgXml, Text as SvgText } from "react-native-svg";
import { ISARET_IMAGES } from "@/data/isaretImageMap";
import { isaretCizimSvg } from "@/animations/cizim/isaretCizimleri";

/**
 * Görseli olmayan levhanın yeri. Gerçek bir levhaya benzememeli: eskiden türüne göre genel bir levha
 * çiziliyordu ve "Park yeri" sorusunda "Park etmek yasaktır" levhası görünüyordu.
 */
function GorselYok() {
  return (
    <>
      <Rect x={5} y={5} width={38} height={38} rx={6} fill="none" stroke="#94A3B8" strokeWidth={2} strokeDasharray="4 3" />
      <SvgText x={24} y={22} fill="#94A3B8" fontSize={7} fontWeight="bold" textAnchor="middle">
        Görsel
      </SvgText>
      <SvgText x={24} y={32} fill="#94A3B8" fontSize={7} fontWeight="bold" textAnchor="middle">
        yok
      </SvgText>
    </>
  );
}

export function IsaretGorseli({
  isaretId,
  boyut = 48,
  etiket = "Trafik işareti görseli",
}: {
  isaretId?: string;
  boyut?: number;
  /** Ekran okuyucu metni; soruda cevabı söylememek için varsayılan geneldir, katalogda levhanın adı verilir */
  etiket?: string;
}) {
  const resmi = isaretId ? ISARET_IMAGES[isaretId] : undefined;
  const cizim = useMemo(() => (isaretId && !resmi ? isaretCizimSvg(isaretId) : null), [isaretId, resmi]);
  if (resmi) {
    return (
      <Image
        source={resmi}
        style={{ width: boyut, height: boyut, resizeMode: "contain" }}
        accessibilityLabel={etiket}
      />
    );
  }

  if (cizim) {
    return (
      <View accessible accessibilityLabel={etiket} style={{ width: boyut, height: boyut }}>
        <SvgXml xml={cizim} width={boyut} height={boyut} />
      </View>
    );
  }

  return (
    <Svg width={boyut} height={boyut} viewBox="0 0 48 48" accessibilityLabel={etiket}>
      <GorselYok />
    </Svg>
  );
}
