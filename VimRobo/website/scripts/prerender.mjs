// Turns dist/index.html into a page that shows itself before any script has arrived:
//  - the first view's markup is rendered at build time and React attaches to it later;
//  - the critical styles are inlined, so no request stands between the HTML and the first paint;
//  - a tiny inline script places the hero poster exactly where the 3D scene will appear;
//  - the same script requests the scene's preview data, see src/boot.ts.
// Usage (from website/, after the client and the server build): node scripts/prerender.mjs
import { readFileSync, rmSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";
import { build } from "vite";

process.env.NODE_ENV = "production";
const website = dirname(dirname(fileURLToPath(import.meta.url)));
const dist = join(website, "dist"), server = join(website, "dist-server");
const { render } = await import(pathToFileURL(join(server, "prerender.js")).href);

let html = readFileSync(join(dist, "index.html"), "utf8");
const replaceOnce = (from, to) => {
  if (!html.includes(from)) throw new Error("prerender: index.html no longer contains " + from.slice(0, 80));
  html = html.replace(from, () => to);
};

// React repeats the poster's preload; the page already has it in <head>.
const markup = render().replace(/<link rel="preload"[^>]*>/g, "").replace(/ (src|poster)="\//g, ' $1="./');
if (!markup.includes("hero-title") || !markup.includes("scene-poster")) throw new Error("prerender: the first view is missing");

// The boot script shares heroFraming with the live scene.
const boot = await build({
  configFile: false, root: website, logLevel: "error",
  build: { write: false, minify: "esbuild", target: "es2020", lib: { entry: join(website, "src/boot.ts"), formats: ["iife"], name: "boot" }, rollupOptions: { output: { extend: false } } },
});
const bootCode = (Array.isArray(boot) ? boot[0] : boot).output[0].code.trim().replace(/^var boot\s*=\s*/, "").replace(/<\/script/gi, "<\\/script");
replaceOnce('<div id="root"></div>', `<div id="root">${markup}</div>\n    <script>${bootCode}</script>`);

// Inline the entry's styles; every url() in them is already a data: URL.
const sheets = [...html.matchAll(/^\s*<link rel="stylesheet"[^>]*href="\.\/(assets\/[^"]+\.css)"[^>]*>\n?/gm)];
if (!sheets.length) throw new Error("prerender: no stylesheet to inline");
for (const [tag, file] of sheets) {
  const css = readFileSync(join(dist, file), "utf8").trim();
  for (const [, url] of css.matchAll(/url\(\s*["']?([^"')]+)/g)) if (!/^(data:|%23|#)/.test(url)) throw new Error(`prerender: ${file} refers to ${url}; inline styles need absolute or data URLs`);
  replaceOnce(tag, `    <style>${css}</style>\n`);
}

// React attaches as soon as the entry and its static imports are there: none of the 3D code may be among them.
const entry = html.match(/<script type="module"[^>]*src="\.\/(assets\/[^"]+\.js)"/)?.[1];
if (!entry) throw new Error("prerender: the entry script is missing");
const imported = new Set([entry]);
for (const file of imported) for (const [, name] of readFileSync(join(dist, file), "utf8").matchAll(/(?:^|[;}\s])(?:import|export)\s*(?:[\w$*{][^"';]*?from\s*)?["']\.\/([^"']+\.js)["']/g)) imported.add("assets/" + name);
if ([...imported].some(file => !/\/(index|react-runtime)-/.test(file))) throw new Error("prerender: the entry waits for " + [...imported].join(", "));

// The arrival of React's chunk is the signal for the preview data (src/boot.ts).
const marked = html.match(/<link rel="modulepreload"[^>]*href="\.\/assets\/react-runtime-[^"]+"/);
if (!marked) throw new Error("prerender: the react-runtime preload is missing");
replaceOnce(marked[0], marked[0].replace("<link ", "<link data-early "));

writeFileSync(join(dist, "index.html"), html);
rmSync(server, { recursive: true });
console.log(`Pre-rendered dist/index.html: ${(html.length / 1024).toFixed(1)} KB (markup ${(markup.length / 1024).toFixed(1)}, boot ${bootCode.length} B)`);
