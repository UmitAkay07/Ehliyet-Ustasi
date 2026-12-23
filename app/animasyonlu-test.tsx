import React, { useMemo } from "react";
import { QuizRunner } from "@/components/QuizRunner";
import { animasyonluSorular, karistir } from "@/data/sorular";

export default function AnimasyonluTestScreen() {
  const sorular = useMemo(() => karistir(animasyonluSorular()), []);

  return (
    <QuizRunner
      sorular={sorular}
      baslik="Animasyonlu Sorular"
      altBaslik={`${sorular.length} e-Sınav tarzı hareketli senaryo`}
    />
  );
}
