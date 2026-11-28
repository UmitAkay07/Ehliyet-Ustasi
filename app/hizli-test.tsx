import React, { useMemo } from "react";
import { QuizRunner } from "@/components/QuizRunner";
import { hizliKarmaSorular } from "@/data/sorular";

export default function HizliTestScreen() {
  const sorular = useMemo(() => hizliKarmaSorular(), []);

  return (
    <QuizRunner
      sorular={sorular}
      baslik="5 Dakikalık Hızlı Test"
      altBaslik="10 karma MEB sorusu · animasyonlu + görselli"
    />
  );
}
