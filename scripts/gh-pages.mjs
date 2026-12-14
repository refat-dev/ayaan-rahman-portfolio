/**
 * Post-build step for GitHub Pages.
 * usage: node scripts/gh-pages.mjs <outDir> </base> [--spa]
 *  - copies gh-shim.js into the output and loads it first on every page
 *  - prefixes root-relative href/src/action URLs in HTML (and url() in CSS) with the base path
 *  - --spa: copies index.html to 404.html so unknown client-side routes still boot the app
 *  - --routes <module>: (SPAs) also writes index.html to <route>/index.html for every
 *    path the module's default export lists, so deep links return HTTP 200
 *  - adds .nojekyll so folders like _next/ and _app/ are served
 */
import { readFileSync, writeFileSync, readdirSync, statSync, copyFileSync, existsSync, mkdirSync } from "node:fs";
import { join, dirname, resolve } from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";

const [out, base, ...flags] = process.argv.slice(2);
const flag = flags.includes("--spa") ? "--spa" : "";
const routesMod = flags.includes("--routes") ? flags[flags.indexOf("--routes") + 1] : "";
if (!out || !base) { console.error("usage: gh-pages.mjs <outDir> </base> [--spa]"); process.exit(1); }
const here = dirname(fileURLToPath(import.meta.url));
const walk = (d) => readdirSync(d).flatMap((f) => (statSync(join(d, f)).isDirectory() ? walk(join(d, f)) : [join(d, f)]));
const pre = (u) => (u.startsWith(base + "/") || u === base ? u : base + u);

copyFileSync(join(here, "gh-shim.js"), join(out, "gh-shim.js"));
let n = 0;
for (const f of walk(out)) {
  if (f.endsWith(".html")) {
    let h = readFileSync(f, "utf8");
    h = h.replace(/\s(href|src|action|poster)=(["'])(\/(?!\/)[^"']*)\2/g, (_, a, q, u) => ` ${a}=${q}${pre(u)}${q}`);
    h = h.replace(/srcset=(["'])([^"']+)\1/g, (_, q, v) => `srcset=${q}${v.replace(/(^|,\s*)(\/(?!\/))/g, (m, s) => s + base + "/")}${q}`);
    if (!h.includes("gh-shim.js")) h = h.replace(/<head([^>]*)>/i, `<head$1><script src="${base}/gh-shim.js" data-base="${base}"></script>`);
    writeFileSync(f, h); n++;
  } else if (f.endsWith(".css")) {
    const c = readFileSync(f, "utf8").replace(/url\((["']?)(\/(?!\/)[^)"']*)\1\)/g, (_, q, u) => `url(${q}${pre(u)}${q})`);
    writeFileSync(f, c);
  }
}
if (flag === "--spa" && existsSync(join(out, "index.html"))) copyFileSync(join(out, "index.html"), join(out, "404.html"));
if (routesMod) {
  const routes = (await import(pathToFileURL(resolve(routesMod)).href)).default;
  for (const r of routes) { const d = join(out, r); mkdirSync(d, { recursive: true }); copyFileSync(join(out, "index.html"), join(d, "index.html")); }
  console.log(`SPA deep links: ${routes.length} routes`);
}
writeFileSync(join(out, ".nojekyll"), "");
console.log(`GitHub Pages output ready: ${n} HTML files rewritten for base ${base}`);
