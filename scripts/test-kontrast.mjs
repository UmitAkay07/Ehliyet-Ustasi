// Yazı okunurluğu testleri (WCAG 4,5).  Çalıştır: node --test scripts/test-kontrast.mjs
import test from "node:test";
import assert from "node:assert/strict";
import { darkPalette, lightPalette, dersColors } from "../src/theme/colors.ts";
import { kontrastOrani, okunurYazi, yaziRengi } from "../src/utils/kontrast.ts";

for (const [ad, p] of [["koyu", darkPalette], ["açık", lightPalette]]) {
  test(`${ad} temada yazı renkleri zeminde okunur`, () => {
    for (const yazi of ["text", "textMuted", "textFaint"])
      for (const zemin of ["background", "surfaceAlt", "surfaceElevated"])
        assert.ok(kontrastOrani(p[yazi], p[zemin]) >= 4.5, `${yazi} / ${zemin}: ${kontrastOrani(p[yazi], p[zemin])}`);
    for (const renk of ["primary", "success", "warning"])
      assert.ok(kontrastOrani(p[renk], p.background) >= 4.5, `${renk}: ${kontrastOrani(p[renk], p.background)}`);
    assert.ok(kontrastOrani(p.onPrimary, p.primary) >= 4.5);
  });

  test(`${ad} temada ders renkleri yazı olarak okunur`, () => {
    for (const renk of Object.values(dersColors)) {
      const y = yaziRengi(renk, p.surfaceAlt);
      for (const zemin of ["background", "surfaceAlt"])
        assert.ok(kontrastOrani(y, p[zemin]) >= 4.4, `${renk} -> ${y} / ${zemin}: ${kontrastOrani(y, p[zemin])}`);
    }
  });

  test(`${ad} temada dolu kutuların yazısı okunur`, () => {
    for (const renk of [p.primary, p.success, p.warning, p.danger, ...Object.values(dersColors)])
      assert.ok(kontrastOrani(okunurYazi(renk), renk) >= 4.5, `${renk}: ${kontrastOrani(okunurYazi(renk), renk)}`);
  });
}
