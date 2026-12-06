// Builds every file in data/ from the GTA6Help website source.
//
//   node scripts/export.mjs <path to an extracted copy of the gta6help repo>
//
// The source is read, never written. TypeScript is loaded with jiti from the
// website's node_modules (override with JITI=/path/to/jiti/lib/jiti.mjs).
//
// What goes in, field by field, is decided here and documented in README.md
// and ATTRIBUTION.md. Anything not listed below is left out on purpose:
// prose, prices, stat bars, cheats, clothing catalog data, images.

import { mkdirSync, rmSync, writeFileSync, existsSync } from "node:fs";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const src = process.argv[2] ? resolve(process.argv[2]) : null;
if (!src || !existsSync(join(src, "lib/map-places.ts"))) {
  console.error("Usage: node scripts/export.mjs <extracted gta6help source>");
  process.exit(1);
}

const root = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const out = join(root, "data");
const jitiPath = process.env.JITI ?? resolve(root, "../gta6help/node_modules/jiti/lib/jiti.mjs");
const { createJiti } = await import(jitiPath);
const jiti = createJiti(import.meta.url, { alias: { "@": src }, fsCache: false });
const load = (path) => jiti.import(join(src, path));

const SITE_URL = "https://gta6help.com";
const DATA_DOC = `${SITE_URL}/map/data/`;

/* ------------------------------------------------------------------ */
/* Helpers                                                             */
/* ------------------------------------------------------------------ */

function write(path, text) {
  const full = join(out, path);
  mkdirSync(dirname(full), { recursive: true });
  writeFileSync(full, text);
}

const json = (value) => JSON.stringify(value, null, 1) + "\n";

function csvCell(value) {
  if (value === null || value === undefined) return "";
  const text = String(value);
  return /[",\n\r]/.test(text) ? `"${text.replace(/"/g, '""')}"` : text;
}

function toCsv(rows, columns) {
  return [columns.join(","), ...rows.map((row) => columns.map((c) => csvCell(row[c])).join(","))].join("\n") + "\n";
}

/** Drops undefined fields so JSON rows stay small; CSV keeps every column. */
const clean = (row) => Object.fromEntries(Object.entries(row).filter(([, v]) => v !== undefined));

/* ------------------------------------------------------------------ */
/* Map places                                                          */
/* ------------------------------------------------------------------ */

const map = await load("lib/map-places.ts");
const {
  allPlaces,
  placeCategories,
  datasetPlace,
  datasetHeader,
  placesCsv,
  placesIn,
  sortPlaces,
  MAP_SOURCES,
  MAP_DATA_UPDATED,
} = map;

// GTA6Help's own map data (stores, car meets) is published here under
// CC BY 4.0. The website's source table words it as "free to reuse with
// credit"; this dataset states the licence explicitly.
const OWN_LICENCE = {
  licence: "CC BY 4.0",
  licenceUrl: "https://creativecommons.org/licenses/by/4.0/",
};

function header(scope) {
  const base = datasetHeader(scope);
  return {
    ...base,
    sources: base.sources.map((source) => (source.id === "gta6help" ? { ...source, ...OWN_LICENCE } : source)),
  };
}

function sourcesOf(slugs) {
  const found = new Set(slugs.map((slug) => placeCategories().find((c) => c.slug === slug)?.source).filter(Boolean));
  return Object.keys(MAP_SOURCES).filter((id) => found.has(id));
}

rmSync(out, { recursive: true, force: true });

const places = allPlaces();
const categories = placeCategories();

write("map/places.csv", placesCsv(places));

for (const category of categories) {
  const items = sortPlaces(placesIn([category.slug]));
  write(
    `map/categories/${category.slug}.json`,
    json({
      ...header({ title: `GTA 6 map: ${category.name}`, count: items.length, sources: sourcesOf([category.slug]) }),
      category: { slug: category.slug, name: category.name, group: category.group },
      items: items.map(datasetPlace),
    }),
  );
}

const perSource = {};
for (const place of places) perSource[place.source] = (perSource[place.source] ?? 0) + 1;

write(
  "map/summary.json",
  json({
    title: "GTA 6 map data: summary",
    documentation: DATA_DOC,
    map: `${SITE_URL}/map/`,
    updated: MAP_DATA_UPDATED,
    total: places.length,
    categoryCount: categories.length,
    perSource: Object.keys(MAP_SOURCES).map((id) => ({
      id,
      name: MAP_SOURCES[id].name,
      count: perSource[id] ?? 0,
      licence: id === "gta6help" ? OWN_LICENCE.licence : MAP_SOURCES[id].licence,
    })),
    perCategory: categories.map((c) => ({
      slug: c.slug,
      name: c.name,
      group: c.group,
      source: c.source,
      count: c.count,
      file: `map/categories/${c.slug}.json`,
    })),
  }),
);

/* ------------------------------------------------------------------ */
/* Stores (GTA6Help, CC BY 4.0)                                        */
/* ------------------------------------------------------------------ */

const { STORES, storeKindName, storeLabel } = await load("content/stores.ts");

const STORE_COLUMNS = ["key", "name", "label", "kind", "kindName", "area", "county", "x", "y", "ultimateEdition", "mapUrl", "map"];
const stores = STORES.map((store) => {
  const key = `${store.kind}:${storeLabel(store)}`;
  return {
    key,
    name: store.name,
    label: storeLabel(store),
    kind: store.kind,
    kindName: storeKindName(store.kind),
    area: store.area ?? null,
    county: store.county,
    x: store.map[0],
    y: store.map[1],
    ultimateEdition: Boolean(store.ultimateEdition),
    mapUrl: `${SITE_URL}/map/?place=${encodeURIComponent(key)}`,
    map: `${SITE_URL}/map/`,
  };
});

const ownHeader = (title, count, extra = {}) => ({
  title,
  documentation: DATA_DOC,
  source: "GTA6Help",
  licence: OWN_LICENCE.licence,
  licenceUrl: OWN_LICENCE.licenceUrl,
  attribution: `GTA6Help (${DATA_DOC})`,
  count,
  ...extra,
});

write(
  "stores.json",
  json({
    ...ownHeader("GTA 6 clothing and shoe stores", stores.length, {
      coordinates: "Game world metres, x east and y north, the same system as data/map. Accurate to about a city block.",
    }),
    items: stores,
  }),
);
write("stores.csv", toCsv(stores, STORE_COLUMNS));

/* ------------------------------------------------------------------ */
/* Vehicles: facts only                                                */
/* ------------------------------------------------------------------ */

// No prices or stat bars: GTA6Help publishes none of its own, and the stat
// bars on the website come from GTA Town, whose data terms do not allow
// re-hosting the data as a dataset. No real-life model, sightings or notes.
const { VEHICLES, VEHICLES_UPDATED } = await load("content/vehicles.ts");
const { VEHICLE_CLASSES } = await load("lib/vehicles.ts");
const vehicleClass = new Map(VEHICLE_CLASSES.map((c) => [c.slug, c]));

const VEHICLE_COLUMNS = ["slug", "name", "year", "manufacturer", "class", "className", "status", "variantOf", "unnamed", "confidence", "url", "classUrl"];
const vehicles = VEHICLE_CLASSES.flatMap((c) => VEHICLES.filter((v) => v.class === c.slug)).map((v) => ({
  slug: v.slug,
  name: v.name,
  year: v.year ?? null,
  manufacturer: v.manufacturer ?? null,
  class: v.class,
  className: vehicleClass.get(v.class)?.name ?? v.class,
  status: v.status,
  variantOf: v.variantOf ?? null,
  unnamed: Boolean(v.unnamed),
  confidence: v.confidence,
  url: `${SITE_URL}/vehicles/${v.slug}/`,
  classUrl: `${SITE_URL}/vehicles/${v.class}/`,
}));

write(
  "vehicles.json",
  json({
    ...ownHeader("GTA 6 vehicles", vehicles.length, {
      updated: VEHICLES_UPDATED,
      note: "Facts only: names, model years, manufacturers and classes as they appear in the game. No prices or stats. status is new (first appearance in GTA 6) or returning.",
    }),
    items: vehicles,
  }),
);
write("vehicles.csv", toCsv(vehicles, VEHICLE_COLUMNS));

/* ------------------------------------------------------------------ */
/* Weapons: facts only                                                 */
/* ------------------------------------------------------------------ */

// No prices, stats, how-to-get text or notes. A weapon backed only by
// sources this dataset may not redistribute (NiaDB, Game8, GTA Town) is left
// out entirely.
const { WEAPONS, WEAPONS_UPDATED } = await load("content/weapons.ts");
const { WEAPON_CLASSES } = await load("lib/weapons.ts");
const weaponClass = new Map(WEAPON_CLASSES.map((c) => [c.slug, c]));
const RESTRICTED = new Set(["niadb", "game8", "gta-town"]);

const kept = WEAPONS.filter((w) => w.sources.some((s) => !RESTRICTED.has(s)));
const dropped = WEAPONS.filter((w) => !kept.includes(w));

const WEAPON_COLUMNS = ["slug", "name", "manufacturer", "class", "className", "kind", "slot", "unique", "variantOf", "edition", "confidence", "url", "classUrl"];
const weapons = WEAPON_CLASSES.flatMap((c) => kept.filter((w) => w.class === c.slug)).map((w) => ({
  slug: w.slug,
  name: w.name,
  manufacturer: w.manufacturer ?? null,
  class: w.class,
  className: weaponClass.get(w.class)?.name ?? w.class,
  kind: w.kind ?? null,
  slot: w.slot ?? null,
  unique: Boolean(w.unique),
  variantOf: w.variantOf && kept.some((k) => k.slug === w.variantOf) ? w.variantOf : null,
  edition: w.edition ?? null,
  confidence: w.confidence,
  url: w.page?.startsWith("weapons/") ? `${SITE_URL}/${w.page}/` : `${SITE_URL}/weapons/${w.slug}/`,
  classUrl: `${SITE_URL}/weapons/${w.class}/`,
}));

write(
  "weapons.json",
  json({
    ...ownHeader("GTA 6 weapons", weapons.length, {
      updated: WEAPONS_UPDATED,
      note: "Facts only: names, manufacturers, classes and inventory slots. No prices or stats. confidence is confirmed (Rockstar) or reported (at least two independent outlets).",
    }),
    items: weapons,
  }),
);
write("weapons.csv", toCsv(weapons, WEAPON_COLUMNS));

/* ------------------------------------------------------------------ */
/* Cheats: not exported                                                */
/* ------------------------------------------------------------------ */

// The cheat list on gta6help.com comes from GTA VI Explorer (six.mics.dev)
// with permission for the website only. None of the rows is GTA6Help's own
// data, so there is no data/cheats.json. See README.md.

console.log(
  JSON.stringify(
    {
      places: places.length,
      categories: categories.length,
      perSource,
      stores: stores.length,
      vehicles: vehicles.length,
      weapons: weapons.length,
      weaponsLeftOut: dropped.map((w) => `${w.slug} (${w.sources.join(", ")})`),
    },
    null,
    1,
  ),
);

await import("./build-page.mjs");
