import React, { useMemo } from "react";
import { useLocalSearchParams } from "expo-router";
import { QuizRunner } from "@/components/QuizRunner";
import { sorularByKonu, testSorulariSec } from "@/data/sorular";
import { konuBul } from "@/data/konular";
import { useAppStore } from "@/store/useAppStore";

/** Konu testi üst sınırı — işaretler gibi büyük havuzlarda tek oturumda bitirilebilir kalsın */
const KONU_TEST_SORU_ADEDI = 20;

export default function KonuTestScreen() {
  const { konuId } = useLocalSearchParams<{ konuId: string }>();
  const konu = konuBul(konuId);
  const sorular = useMemo(
    () => testSorulariSec(sorularByKonu(konuId), KONU_TEST_SORU_ADEDI, useAppStore.getState().cozulenSorular),
    [konuId]
  );

  return (
    <QuizRunner
      sorular={sorular}
      baslik={konu?.baslik ?? "Konu Testi"}
      altBaslik={`${sorular.length} soruluk konu testi`}
    />
  );
}
