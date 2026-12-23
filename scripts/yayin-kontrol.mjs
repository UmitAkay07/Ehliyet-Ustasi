/** Bütün kullanıcılara giden OTA'dan önce: main dalı, temiz çalışma ağacı, tip kontrolü ve testler. */
import { execSync } from "node:child_process";

const oku = (k) => execSync(k, { encoding: "utf8" }).trim();
const dur = (neden) => {
  console.error(`\nYAYIN DURDURULDU: ${neden}`);
  process.exit(1);
};

const dal = oku("git branch --show-current");
if (dal !== "main") dur(`"${dal}" dalındasın; yayın yalnız main dalından yapılır.`);
if (oku("git status --porcelain")) dur("kaydedilmemiş değişiklik var.");
try {
  execSync("npx tsc --noEmit", { stdio: "inherit" });
  execSync("npm test", { stdio: "inherit" });
} catch {
  dur("tip kontrolü ya da testler başarısız.");
}
console.log("\nKontroller tamam, yayın başlıyor.");
