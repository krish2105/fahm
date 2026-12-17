import { readdirSync, readFileSync } from "node:fs";
import { resolve } from "node:path";
import react from "@vitejs/plugin-react";
import { viteSingleFile } from "vite-plugin-singlefile";
import { defineConfig, type Plugin } from "vite";
const here = import.meta.dirname, pics = resolve(here, "../public/images");
/** Puts the team's pictures inside the HTML file, so it works offline and can be shared as one file */
const images = (): Plugin => ({ name: "fahm-images", resolveId: (id) => (id === "virtual:fahm-images" ? "\0fahm-images" : null), load: (id) => id === "\0fahm-images" ? `export default ${JSON.stringify(Object.fromEntries(readdirSync(pics).filter((f) => /\.(png|jpe?g|webp)$/i.test(f)).map((f) => [f.replace(/\.\w+$/, ""), `data:image/${f.split(".").pop()!.replace("jpg", "jpeg")};base64,${readFileSync(resolve(pics, f)).toString("base64")}`])))}` : null });
export default defineConfig({ root: here, publicDir: false, plugins: [react(), images(), viteSingleFile()], build: { outDir: resolve(here, "../dist-html"), emptyOutDir: true, assetsInlineLimit: 1e8, chunkSizeWarningLimit: 9000 } });
