// Usage: node build-bundle.mjs <projectDir> <outFile>
// Inlines CSS/JS and embeds each photo ONCE (operators reference photos via a lookup table).
import { readFileSync, writeFileSync } from "node:fs";
import { join, extname } from "node:path";

const [dir, out] = process.argv.slice(2);
const read = (f) => readFileSync(join(dir, f), "utf8");
const mime = { ".jpg": "image/jpeg", ".png": "image/png", ".svg": "image/svg+xml" };
const dataUri = (rel) => `data:${mime[extname(rel)]};base64,${readFileSync(join(dir, rel)).toString("base64")}`;

let html = read("index.html");
const css = read("styles.css");
let data = read("data.js");
const app = read("app.js");

// Collect every photo referenced anywhere in the source, embed once.
const refs = new Set([...(data + app + html).matchAll(/img\/[A-Za-z0-9_-]+\.jpg/g)].map((m) => m[0]));
const table = Object.fromEntries([...refs].map((r) => [r, dataUri(r)]));

// data.js: quoted image paths become lookups into the embedded table.
data = data.replace(/"(img\/[A-Za-z0-9_-]+\.jpg)"/g, (_, p) => `window.SINGGAH_IMGS[${JSON.stringify(p)}]`);
// app.js / index.html: inline directly (used once each).
const appInlined = app.replace(/img\/[A-Za-z0-9_-]+\.jpg/g, (m) => table[m]);
html = html.replace(/img\/[A-Za-z0-9_-]+\.jpg/g, (m) => table[m]);

html = html.replace('<link rel="stylesheet" href="styles.css" />', () => `<style>\n${css}\n</style>`);
html = html.replace('<script src="data.js"></script>', () =>
  `<script>window.SINGGAH_IMGS = ${JSON.stringify(table)};</script>\n<script>\n${data}\n</script>`);
html = html.replace('<script src="app.js"></script>', () => `<script>\n${appInlined}\n</script>`);

writeFileSync(out, html);
console.log("wrote", out, html.length, "photos:", refs.size);
