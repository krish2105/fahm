/** Lists the pictures the team has added to public/images, so pages show them and never request a missing file. */
import { readdirSync, writeFileSync, copyFileSync } from "node:fs";
const dir = new URL("../public/images/", import.meta.url);
const map = Object.fromEntries(readdirSync(dir).filter((f) => /\.(png|jpe?g|webp)$/i.test(f)).map((f) => [f.replace(/\.\w+$/, ""), `/images/${f}`]));
writeFileSync(new URL("../src/lib/images.json", import.meta.url), JSON.stringify(map, null, 2));
copyFileSync(new URL("../node_modules/pdfjs-dist/build/pdf.worker.min.mjs", import.meta.url), new URL("../public/pdf.worker.min.mjs", import.meta.url));
console.log(`${Object.keys(map).length} pictures found`);
