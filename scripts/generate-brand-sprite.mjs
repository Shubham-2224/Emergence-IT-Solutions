// Builds public/icons/brands.svg (an SVG sprite) from data/brand-logos.ts so
// technology logos are downloaded once and cached instead of being inlined in
// every page. Runs automatically before `npm run build` and `npm run dev`.
import { readFileSync, writeFileSync, mkdirSync } from "node:fs";

const source = readFileSync(new URL("../data/brand-logos.ts", import.meta.url), "utf8");
const entries = [...source.matchAll(/^\s{2}(\w+): \{ hex: "(#[0-9A-Fa-f]{6})", path: "([^"]+)" \}/gm)];
if (!entries.length) throw new Error("No logos found in data/brand-logos.ts");

const symbols = entries
  .map(([, key, , path]) => `<symbol id="${key}" viewBox="0 0 24 24"><path fill="currentColor" d="${path}"/></symbol>`)
  .join("");
mkdirSync(new URL("../public/icons/", import.meta.url), { recursive: true });
writeFileSync(
  new URL("../public/icons/brands.svg", import.meta.url),
  `<svg xmlns="http://www.w3.org/2000/svg" style="display:none">${symbols}</svg>\n`,
);
console.log(`Brand sprite: ${entries.length} logos written to public/icons/brands.svg`);
