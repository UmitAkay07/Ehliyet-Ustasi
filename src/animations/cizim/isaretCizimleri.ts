/** Resmî görsel dosyası olmayan 5 işaretin çizimi (saf): dört trafik ışığı hâli ve engelli park yeri. Alan 48×48. */
import { gecisli, ton, yuvarlakGecis } from "./film.ts";

const LAMBA = ["#FF3B30", "#FFC42E", "#2FD068"];

function isik(yanan: number, yanipSoner = false): string {
  const lambalar = LAMBA.map((r, i) => {
    const y = 10.4 + i * 13.6;
    const acik = i === yanan;
    return (
      `<circle cx="24" cy="${y}" r="5.6" fill="${acik ? `url(#l${i})` : ton(r, -0.74)}"/>` + (acik ? `<ellipse cx="22.4" cy="${y - 2}" rx="2.2" ry="1.4" fill="#FFFFFF" opacity="0.75"/>` : "") + `<path d="M17.6 ${y - 0.4}A6.4 6.4 0 0 1 30.4 ${y - 0.4}" fill="none" stroke="#0A0C0F" stroke-width="1.8"/>`
    );
  }).join("");
  // Yanıp sönme: lambanın iki yanında yayılan ışık çizgileri
  const y = 10.4 + yanan * 13.6;
  const isinlar = yanipSoner ? [-1, 1].map((s) => `<path d="M${24 + s * 13.6} ${y}H${24 + s * 20}M${24 + s * 13} ${y - 4.6}L${24 + s * 18.4} ${y - 7.4}M${24 + s * 13} ${y + 4.6}L${24 + s * 18.4} ${y + 7.4}" stroke="${LAMBA[yanan]}" stroke-width="2.4" stroke-linecap="round"/>`).join("") : "";
  return (
    `<defs>${gecisli("g", "y", [[0, "#3A434D"], [0.5, "#252C34"], [1, "#171C22"]])}${yuvarlakGecis(`l${yanan}`, [[0, ton(LAMBA[yanan], 0.45)], [0.6, LAMBA[yanan]], [1, ton(LAMBA[yanan], -0.12)]])}</defs>` +
    isinlar + `<rect x="13.8" y="1.4" width="20.4" height="45.2" rx="6" fill="url(#g)" stroke="#5B6672" stroke-width="1"/>${lambalar}`
  );
}

const engelliPark =
  `<rect x="8.4" y="0.6" width="31.2" height="31.2" rx="3" fill="#FFFFFF"/><rect x="9.4" y="1.6" width="29.2" height="29.2" rx="2.2" fill="#1F5FBF"/><path d="M18.6 26.4V6.6H25.4Q32 6.6 32 12.8Q32 19 25.4 19H18.6" fill="none" stroke="#FFFFFF" stroke-width="4.4" stroke-linejoin="round"/>` +
  `<rect x="8.4" y="33" width="31.2" height="14.4" rx="2" fill="#FFFFFF" stroke="#22262B" stroke-width="0.9"/><circle cx="22.4" cy="35.8" r="1.5" fill="#22262B"/><path d="M22.5 38.2V41.4H26.6L28.4 44.8H30" fill="none" stroke="#22262B" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/><path d="M22.6 39.4H25.8" stroke="#22262B" stroke-width="1.2" stroke-linecap="round"/><path d="M21 40.2A3.1 3.1 0 1 0 25.9 43.6" fill="none" stroke="#22262B" stroke-width="1.2" stroke-linecap="round"/>`;

const CIZIMLER: Record<string, string> = { "is-28": isik(0), "is-29": isik(1), "is-30": isik(2), "is-50": isik(0, true), "is-46": engelliPark };
export const CIZILEN_ISARET_IDS = Object.keys(CIZIMLER);

export function isaretCizimSvg(id: string): string | null {
  const c = CIZIMLER[id];
  return c ? `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 48 48" width="48" height="48">${c}</svg>` : null;
}
