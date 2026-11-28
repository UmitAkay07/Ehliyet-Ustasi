import React, { useMemo } from "react";
import { QuizRunner } from "@/components/QuizRunner";
import { zorSorular } from "@/data/sorular";

export default function ZorSorularScreen() {
  const sorular = useMemo(() => zorSorular(15), []);

  return (
    <QuizRunner
      sorular={sorular}
      baslik="Zor MEB Soruları Kampı"
      altBaslik={`${sorular.length} çeldiricili zor soru · sınav elemeleri`}
    />
  );
}
