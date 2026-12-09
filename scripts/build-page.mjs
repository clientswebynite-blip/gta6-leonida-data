// Writes docs/index.html, the GitHub Pages page, from the files in data/.
//
//   node scripts/build-page.mjs
//
// export.mjs runs this at the end, so the counts on the page always match
// the data.

import { readFileSync, readdirSync, writeFileSync, mkdirSync } from "node:fs";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const root = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const data = join(root, "data");
const REPO = "clientswebynite-blip/gta6-leonida-data";
const RAW = `https://raw.githubusercontent.com/${REPO}/main/data`;
const PAGES_URL = "https://clientswebynite-blip.github.io/gta6-leonida-data/";
const SITE = "https://gta6help.com";

const read = (path) => JSON.parse(readFileSync(join(data, path), "utf8"));
const csvRows = (path) => readFileSync(join(data, path), "utf8").trimEnd().split("\n").length - 1;
const esc = (text) => String(text).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
const n = (value) => value.toLocaleString("en-US");

const summary = read("map/summary.json");
const stores = read("stores.json");
const weapons = read("weapons.json");
const placeRows = csvRows("map/places.csv");
const categoryFiles = readdirSync(join(data, "map/categories")).filter((f) => f.endsWith(".json"));

const link = (path, label = path) => `<a href="${RAW}/${path}"><code>${esc(label)}</code></a>`;

const files = [
  [link("map/places.csv"), n(placeRows), "Every place on the map", `<a href="${SITE}/map/">Map</a>`],
  [link("map/summary.json"), "1", "Totals per category and per source", `<a href="${SITE}/map/data/">Map data</a>`],
  [`${link("stores.json")} ${link("stores.csv")}`, n(stores.count), "Clothing and shoe stores", `<a href="${SITE}/clothing/">Clothing</a>`],
  [`${link("weapons.json")} ${link("weapons.csv")}`, n(weapons.count), "Weapons, classes and sources", `<a href="${SITE}/weapons/">Weapons</a>`],
];

const groups = new Map();
for (const category of summary.perCategory) {
  if (!groups.has(category.group)) groups.set(category.group, []);
  groups.get(category.group).push(category);
}

const categoryList = [...groups.entries()]
  .map(
    ([group, list]) => `<h3>${esc(group)}</h3>
<ul class="cats">
${list.map((c) => `<li>${link(`map/categories/${c.slug}.json`, `${c.slug}.json`)} <span>${esc(c.name)}, ${n(c.count)}</span></li>`).join("\n")}
</ul>`,
  )
  .join("\n");

const sourceRows = summary.perSource
  .map((s) => `<tr><td>${esc(s.name)}</td><td class="num">${n(s.count)}</td><td>${esc(s.licence)}</td></tr>`)
  .join("\n");

const html = `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<meta name="google-site-verification" content="mJqGGNCY_8NfQZRU6leL-gg_mO8TugDu-gJ94wwJXjs" />
<title>GTA 6 Leonida Data</title>
<meta name="description" content="Open JSON and CSV data for GTA 6: ${n(summary.total)} places on the map of Leonida, clothing stores and weapons.">
<link rel="canonical" href="${PAGES_URL}">
<style>
:root { --bg: #fbfbfc; --fg: #16171d; --muted: #5d6070; --line: #e2e4ea; --accent: #c2185b; --code: #f0f1f5; }
@media (prefers-color-scheme: dark) { :root { --bg: #111218; --fg: #e9eaf0; --muted: #9a9db0; --line: #2a2c38; --accent: #ff6fa8; --code: #1c1e28; } }
* { box-sizing: border-box; }
body { margin: 0; background: var(--bg); color: var(--fg); font: 16px/1.55 system-ui, -apple-system, "Segoe UI", sans-serif; }
main { max-width: 860px; margin: 0 auto; padding: 32px 16px 64px; }
h1 { font-size: 2rem; margin: 0 0 8px; }
h2 { margin-top: 40px; border-bottom: 1px solid var(--line); padding-bottom: 6px; }
h3 { margin: 24px 0 8px; font-size: 1rem; color: var(--muted); }
a { color: var(--accent); }
code { background: var(--code); padding: 1px 5px; border-radius: 4px; font-size: 0.9em; }
.lead { color: var(--muted); font-size: 1.1rem; }
.stats { display: grid; grid-template-columns: repeat(auto-fit, minmax(150px, 1fr)); gap: 12px; margin: 24px 0; }
.stats div { border: 1px solid var(--line); border-radius: 8px; padding: 12px; }
.stats b { display: block; font-size: 1.5rem; }
.stats span { color: var(--muted); font-size: 0.9rem; }
.table { overflow-x: auto; }
table { border-collapse: collapse; width: 100%; }
th, td { text-align: left; padding: 8px; border-bottom: 1px solid var(--line); vertical-align: top; }
td.num, th.num { text-align: right; white-space: nowrap; }
ul.cats { list-style: none; padding: 0; margin: 0; columns: 2 260px; }
ul.cats li { break-inside: avoid; padding: 2px 0; }
ul.cats span { color: var(--muted); font-size: 0.9rem; }
.cta { display: inline-block; margin-top: 8px; padding: 10px 16px; border: 1px solid var(--accent); border-radius: 8px; text-decoration: none; }
footer { margin-top: 48px; color: var(--muted); font-size: 0.9rem; }
</style>
</head>
<body>
<main>
<h1>GTA 6 Leonida Data</h1>
<p class="lead">Open JSON and CSV data about Leonida, the state of Grand Theft Auto VI. Built for community tools, Discord bots and research.</p>
<a class="cta" href="${SITE}/map/data/">Documentation on gta6help.com/map/data/</a>
<a class="cta" href="${SITE}/map/">Interactive Leonida Map on gta6help.com/map/</a>

<div class="stats">
<div><b>${n(summary.total)}</b><span>places on the map</span></div>
<div><b>${n(summary.categoryCount)}</b><span>map categories</span></div>
<div><b>${n(summary.photoCount)}</b><span>places with a linked in-game screenshot</span></div>
<div><b>${n(stores.count)}</b><span>clothing and shoe stores</span></div>
<div><b>${n(weapons.count)}</b><span>weapons</span></div>
</div>

<h2>Files</h2>
<div class="table"><table>
<thead><tr><th>File</th><th class="num">Rows</th><th>What</th><th>On gta6help.com</th></tr></thead>
<tbody>
${files.map((row) => `<tr><td>${row[0]}</td><td class="num">${row[1]}</td><td>${row[2]}</td><td>${row[3]}</td></tr>`).join("\n")}
</tbody>
</table></div>

<h2>Map categories</h2>
<p>${categoryFiles.length} files in <code>data/map/categories/</code>, one per category. Each has a header with its source, licence and the coordinate system.</p>
${categoryList}

<h2>Coordinates</h2>
<p><code>x</code> and <code>y</code> are game metres: <code>x</code> to the east, <code>y</code> to the north, <code>(0, 0)</code> at the centre of the 32,768 by 32,768 metre world grid, the same system as map.gtadb.org. They are not latitude and longitude. <code>realLat</code> and <code>realLng</code> exist only for landmark buildings and give the position of the real-world place a building is based on.</p>

<h2>Screenshots: <code>photoUrl</code></h2>
<p>${n(summary.photoCount)} places have a <code>photoUrl</code>: a link to an in-game screenshot of that exact spot, hosted on gta6help.com, so you can check the place visually. <code>summary.json</code> and every category line count them as <code>photoCount</code>. It is empty for all other places. A screenshot is a visual check of the place. It does not change <code>verification</code>, which only says where the coordinates come from.</p>
<p><strong>The images behind <code>photoUrl</code> are in-game footage under the copyright of Rockstar Games. They are not covered by CC BY 4.0.</strong> Only the data fields are. The images are not part of this repository.</p>

<h2>Sources and licences</h2>
<div class="table"><table>
<thead><tr><th>Source</th><th class="num">Places</th><th>Licence or terms</th></tr></thead>
<tbody>
${sourceRows}
</tbody>
</table></div>
<p>Weapons and stores are GTA6Help data under CC BY 4.0. The screenshots behind <code>photoUrl</code> are not: they belong to Rockstar Games. Full credits and the exact licence scope in <a href="https://github.com/${REPO}/blob/main/ATTRIBUTION.md">ATTRIBUTION.md</a>, the full CC BY 4.0 legal code in <a href="https://github.com/${REPO}/blob/main/LICENSE">LICENSE</a>. Rows from GTAVIMap and map.gtadb.org keep their own terms.</p>

<h2>How to cite / link back</h2>
<p>Link to <a href="${SITE}/map/data/">${SITE}/map/data/</a> and credit the source of the rows you use. Ready to copy, as HTML:</p>
<pre><code>${esc('<a href="https://gta6help.com/map/data/">GTA6Help</a>')}</code></pre>
<p>and as Markdown:</p>
<pre><code>${esc("[GTA6Help](https://gta6help.com/map/data/)")}</code></pre>
<p>Other pages: <a href="${SITE}/map/">interactive map</a>, <a href="${SITE}/vehicles/">vehicles</a>, <a href="${SITE}/weapons/">weapons</a>, <a href="${SITE}/cheats/gta-6-cheats/">cheats</a>, <a href="${SITE}/clothing/">clothing</a>.</p>

<footer>Map data updated ${esc(summary.updated)}. Unofficial fan project, not affiliated with Rockstar Games or Take-Two Interactive. <a href="https://github.com/${REPO}">Source on GitHub</a>.</footer>
</main>
</body>
</html>
`;

mkdirSync(join(root, "docs"), { recursive: true });
writeFileSync(join(root, "docs/index.html"), html);
console.log(`docs/index.html: ${categoryFiles.length} category files, ${n(summary.total)} places`);
