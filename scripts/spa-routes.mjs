/** Client-side routes to pre-create for GitHub Pages deep links (see gh-pages.mjs --routes).
 *  Project slugs are read from src/data/projects.ts (TypeScript), so they're extracted by pattern. */
import { readFileSync } from "node:fs";
const src = readFileSync(new URL("../src/data/projects.ts", import.meta.url), "utf8");
const slugs = [...src.matchAll(/\{\s*slug:\s*"([^"]+)"/g)].map((m) => m[1]);
export default ["work", "about", "contact", ...slugs.map((s) => `work/${s}`)];
