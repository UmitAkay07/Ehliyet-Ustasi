import React, { memo, useEffect, useMemo, useState } from "react";
import { View } from "react-native";
import type { StyleProp, ViewStyle } from "react-native";
import Animated, { measure, useAnimatedRef, useAnimatedStyle, useFrameCallback, useSharedValue } from "react-native-reanimated";
import type { SharedValue } from "react-native-reanimated";
import { SvgXml } from "react-native-svg";
import { useWindowDimensions } from "react-native";
import { filmDerle, parcaSvg } from "./cizim/film.ts";
import type { DerliKatman, Film } from "./cizim/film.ts";

/** Eşit aralıklı örneklerden ara değer */
function oku(dizi: number[] | undefined, sabit: number, f: number): number {
  "worklet";
  if (dizi === undefined) return sabit;
  const son = dizi.length - 1;
  const p = Math.max(0, Math.min(1, f)) * son;
  const i = Math.min(son - 1, Math.floor(p));
  return dizi[i] + (dizi[i + 1] - dizi[i]) * (p - i);
}

type Donusum = [{ translateX: number }, { translateY: number }, { rotate: string }, { scaleX: number }, { scaleY: number }];
interface SonDonusum {
  x: number;
  y: number;
  a: number;
  sx: number;
  sy: number;
  k: number;
  donusum: Donusum | null;
}

/** Tek katman ve alt katmanları; `k`: birim başına piksel */
export const FilmKatmani = memo(function FilmKatmani({ katman, k, faz }: { katman: DerliKatman; k: number; faz: SharedValue<number> }) {
  const [kx, ky, kw, kh] = katman.kutu;
  const xml = useMemo(() => (katman.svg ? parcaSvg({ svg: katman.svg, kutu: katman.kutu }) : null), [katman]);
  const { sabit, iz } = katman;
  const hareketli = Object.keys(iz).length > 0;
  // Yerinde duran, yalnızca yanıp sönen katman (lamba, sinyal): konum her karede yeniden yazılmaz
  const yalnizOpaklik = hareketli && Object.keys(iz).every((ad) => ad === "o");
  const sabitDonusum = {
    transform: [
      { translateX: sabit.x * k },
      { translateY: sabit.y * k },
      { rotate: `${sabit.a}deg` },
      { scaleX: sabit.sx },
      { scaleY: sabit.sy },
    ],
  };
  // Son yazılan dönüşüm (yalnızca arayüz iş parçacığında, `.value` yeniden atanmadan içi değiştirilir)
  const son = useSharedValue<SonDonusum>({ x: 0, y: 0, a: 0, sx: 0, sy: 0, k: 0, donusum: null });
  const stil = useAnimatedStyle(() => {
    const f = faz.value;
    if (yalnizOpaklik) return { opacity: oku(iz.o, sabit.o, f) };
    const x = oku(iz.x, sabit.x, f);
    const y = oku(iz.y, sabit.y, f);
    const a = oku(iz.a, sabit.a, f);
    const sx = oku(iz.sx, sabit.sx, f);
    const sy = oku(iz.sy, sabit.sy, f);
    const s = son.value;
    // Kıpırdamayan katman aynı diziyi geri verir: Reanimated değişiklik görmez, o karede ekrana yazmaz
    if (s.donusum === null || s.x !== x || s.y !== y || s.a !== a || s.sx !== sx || s.sy !== sy || s.k !== k) {
      s.x = x;
      s.y = y;
      s.a = a;
      s.sx = sx;
      s.sy = sy;
      s.k = k;
      s.donusum = [{ translateX: x * k }, { translateY: y * k }, { rotate: `${a}deg` }, { scaleX: sx }, { scaleY: sy }];
    }
    return { opacity: oku(iz.o, sabit.o, f), transform: s.donusum };
  }, [iz, sabit, k, yalnizOpaklik]);
  const taban: ViewStyle = {
    position: "absolute",
    left: kx * k,
    top: ky * k,
    width: kw * k,
    height: kh * k,
    transformOrigin: [-kx * k, -ky * k, 0],
  };
  const ic = (
    <>
      {xml ? <SvgXml xml={xml} width={kw * k} height={kh * k} /> : null}
      {katman.alt.length > 0 ? (
        <View style={{ position: "absolute", left: -kx * k, top: -ky * k }}>
          {katman.alt.map((c, i) => (
            <FilmKatmani key={i} katman={c} k={k} faz={faz} />
          ))}
        </View>
      ) : null}
    </>
  );
  if (!hareketli) return <View style={[taban, sabitDonusum, { opacity: sabit.o }]}>{ic}</View>;
  if (yalnizOpaklik) return <Animated.View style={[taban, sabitDonusum, stil]}>{ic}</Animated.View>;
  return <Animated.View style={[taban, stil]}>{ic}</Animated.View>;
});

/** Filmi çizer; hangi anda olduğu dışarıdan `faz` (0..1) ile verilir */
export const FilmSahnesi = memo(function FilmSahnesi({ film, faz, stil }: { film: Film; faz: SharedValue<number>; stil?: StyleProp<ViewStyle> }) {
  const derli = useMemo(() => filmDerle(film), [film]);
  const [genislik, setGenislik] = useState(0);
  const k = genislik / derli.w;
  return (
    <View
      pointerEvents="none"
      onLayout={(e) => setGenislik(e.nativeEvent.layout.width)}
      style={[{ width: "100%", aspectRatio: derli.w / derli.h, overflow: "hidden" }, stil]}
    >
      {genislik > 0 ? (
        <>
          <SvgXml xml={derli.zemin} width={genislik} height={derli.h * k} />
          <View style={{ position: "absolute", left: 0, top: 0, width: genislik, height: derli.h * k }}>
            {derli.katmanlar.map((katman, i) => (
              <FilmKatmani key={i} katman={katman} k={k} faz={faz} />
            ))}
          </View>
        </>
      ) : null}
    </View>
  );
});

/** Görünürlük bu kadar karede bir ölçülür */
const OLCUM_ARALIGI = 12;

/**
 * Film saati: oynat/duraklat, hız, başa sarma. Saat arayüz iş parçacığında ilerler ve sahne ekran dışına
 * kaydırıldığında durur (aynı sayfada birden çok animasyon olabiliyor).
 */
export function useFilmSaati({ film, oynuyor, hiz = 1 }: { film: Film; oynuyor: boolean; hiz?: number }) {
  const ref = useAnimatedRef<Animated.View>();
  const { height: pencere } = useWindowDimensions();
  const ms = useSharedValue(0);
  const faz = useSharedValue(0);
  const perde = useSharedValue(0);
  const tur = useSharedValue(0);
  const sayac = useSharedValue(0);
  const gorunur = useSharedValue(true);
  const hizD = useSharedValue(hiz);
  const sure = film.sureMs;
  const dongu = sure + (film.bekleMs ?? 0);
  const perdeli = film.perde ?? false;

  const kare = useFrameCallback((bilgi) => {
    "worklet";
    sayac.value += 1;
    if (sayac.value % OLCUM_ARALIGI === 1) {
      const o = measure(ref);
      gorunur.value = o === null || (o.pageY + o.height > 0 && o.pageY < pencere);
    }
    if (!gorunur.value) return;
    const gecen = Math.min(bilgi.timeSincePreviousFrame ?? 16, 100) * hizD.value;
    let yeni = ms.value + gecen;
    if (yeni >= dongu) {
      yeni %= dongu;
      tur.value += 1;
    }
    ms.value = yeni;
    faz.value = Math.min(1, yeni / sure);
    if (perdeli) {
      const cikis = Math.max(0, 1 - (dongu - yeni) / 260);
      const giris = tur.value > 0 ? Math.max(0, 1 - yeni / 260) : 0;
      perde.value = Math.max(cikis, giris);
    }
  }, false);

  useEffect(() => {
    hizD.value = hiz;
  }, [hiz, hizD]);

  useEffect(() => {
    kare.setActive(oynuyor);
    return () => kare.setActive(false);
  }, [oynuyor, kare]);

  const basaSar = () => {
    ms.value = 0;
    faz.value = 0;
    perde.value = 0;
    tur.value = 0;
  };

  return { ref, faz, ms, perde, basaSar };
}
