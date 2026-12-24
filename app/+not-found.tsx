import React from "react";
import { BulunamadiEkrani } from "@/components/BulunamadiEkrani";

/** Bilinmeyen bir bağlantı açılınca (ör. ehliyetustasi://olmayan) İngilizce varsayılan ekran yerine */
export default function BulunamadiScreen() {
  return <BulunamadiEkrani baslik="Sayfa bulunamadı" />;
}
