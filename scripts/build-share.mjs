/**
 * Builds a copy of the site that opens by double-clicking index.html (no server, no Node.js),
 * and zips it for sharing:   npm run share   →   share/monster-blog.zip
 *
 * What it changes compared to a normal build (only in the shared copy):
 *   - relative base ("./") so the files work from any folder,
 *   - JS inlined into index.html: browsers block <script src> modules on file:// pages,
 *   - absolute public paths ("/esports/x.webp") rewritten to relative ("./esports/x.webp"),
 *   - crossorigin attributes removed (they make file:// stylesheet requests fail).
 * The router switches to #/adres URLs by itself when it sees file:// (src/lib/router.tsx).
 */
import { execFileSync } from "node:child_process";
import fs from "node:fs";
import path from "node:path";

const root = path.resolve(import.meta.dirname, "..");
const shareDir = path.join(root, "share");
const outName = "monster-blog";
const outDir = path.join(shareDir, outName);
const zipPath = path.join(shareDir, `${outName}.zip`);

fs.rmSync(shareDir, { recursive: true, force: true });
fs.mkdirSync(shareDir, { recursive: true });

execFileSync(
  path.join(root, "node_modules/.bin/vite"),
  ["build", "--base", "./", "--outDir", outDir, "--emptyOutDir"],
  { cwd: root, stdio: "inherit" },
);

// Public folder entries (ads, brand, esports, gta-6-preorder.png…) referenced as "/name…",
// also inside srcset lists (", /ads/x@2x.webp 2x").
const publicEntries = fs
  .readdirSync(path.join(root, "public"))
  .filter((name) => !name.startsWith("."))
  .map((name) => name.replace(/[.*+?^${}()|[\]\\]/g, "\\$&"));
const absolutePublicPath = new RegExp(`(["'\`(]|,\\s)/(${publicEntries.join("|")})(?=[/"'\`)?#])`, "g");
const relativize = (code) => code.replace(absolutePublicPath, "$1./$2");

const indexPath = path.join(outDir, "index.html");
let html = fs.readFileSync(indexPath, "utf8");

html = html.replace(
  /<script type="module"[^>]*src="\.\/(assets\/[^"]+\.js)"[^>]*><\/script>/,
  (_, file) => {
    const jsPath = path.join(outDir, file);
    const js = relativize(fs.readFileSync(jsPath, "utf8")).replace(/<\/script/gi, "<\\/script");
    fs.rmSync(jsPath);
    return `<script type="module">\n${js}\n</script>`;
  },
);
html = relativize(html).replace(/\s+crossorigin(="[^"]*")?/g, "");
fs.writeFileSync(indexPath, html);

for (const file of fs.readdirSync(path.join(outDir, "assets"))) {
  if (!file.endsWith(".css")) continue;
  const cssPath = path.join(outDir, "assets", file);
  // CSS lives in assets/, so public files are one level up.
  const css = fs.readFileSync(cssPath, "utf8").replace(absolutePublicPath, "$1../$2");
  fs.writeFileSync(cssPath, css);
}
for (const file of fs.readdirSync(path.join(outDir, "assets"))) {
  if (file.endsWith(".js.map") || file.endsWith(".js")) fs.rmSync(path.join(outDir, "assets", file));
}

fs.writeFileSync(
  path.join(outDir, "BENİ OKU.txt"),
  [
    "Monster Blog — tasarım önizlemesi",
    "",
    "1. Zip dosyasını bir klasöre çıkarın (zip'in içinden doğrudan açmayın).",
    "2. index.html dosyasına çift tıklayın. Site varsayılan tarayıcınızda açılır.",
    "",
    "Kurulum, internet veya sunucu gerekmez (yazı tipi için internet varsa daha doğru görünür).",
    "Adresler #/haber/... biçimindedir; sayfalar arasında menüden gezinebilirsiniz.",
    "",
    "Örnek sayfalar:",
    "  #/                              Ana sayfa",
    "  #/haber                         Kategori listesi",
    "  #/haber/gta-6-on-siparis        Haber detayı",
    "  #/inceleme/the-witcher-3-karakterleri-ve-hikayeleri   İnceleme",
    "  #/rehber/bannerlord-hileleri    Rehber",
    "  #/video/pusat-business-pro-klavye   Video",
    "  #/e-spor                        E-Spor merkezi",
    "  #/arama?q=gta                   Arama sonuçları",
    "  #/yazar/deniz-aksoy             Yazar profili",
    "  #/oyunlar/gta-6                 Oyun sayfası",
    "  #/bulten                        Bülten",
    "  #/kvkk                          Yasal metin",
    "  #/medya-kiti                    Medya kiti",
    "  #/olmayan-sayfa                 404",
    "  #/onizleme/500                  500",
    "  #/onizleme/bakim                Bakım",
    "",
    "Tüm metin, rakam ve skorlar örnek içeriktir.",
    "",
  ].join("\n"),
);

execFileSync("zip", ["-qr", zipPath, outName, "-x", "*.DS_Store"], { cwd: shareDir });
const size = (fs.statSync(zipPath).size / 1024 / 1024).toFixed(1);
console.log(`\nHazır: share/${outName}.zip (${size} MB)`);
