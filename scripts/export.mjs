// Builds every file in data/ from the GTA6Help website source.
//
//   node scripts/export.mjs <path to an extracted copy of the gta6help repo>
//
// The source is read, never written. TypeScript is loaded with jiti from the
// website's node_modules (override with JITI=/path/to/jiti/lib/jiti.mjs).
//
// What goes in, field by field, is decided here and documented in README.md
// and ATTRIBUTION.md. Anything not listed below is left out on purpose:
// prose, prices, stat bars, cheats, clothing catalog data, images. photoUrl is
// only a link to a screenshot hosted on gta6help.com, never the image itself.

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
// CC BY 4.0, the same licence /map/data/ on the website states.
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
  // From the places themselves, as /map/data/ does: a game-file category can
  // also hold places of GTA6Help (easter-eggs, standout-vehicles).
  const found = new Set(placesIn(slugs).map((place) => place.source));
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
      ...header({ title: `GTA 6 map: ${category.name}`, count: items.length, sources: sourcesOf([category.slug]), lastChecked: category.lastChecked }),
      category: { slug: category.slug, name: category.name, group: category.group },
      items: items.map(datasetPlace),
    }),
  );
}

const perSource = {};
const perVerification = {};
for (const place of places) {
  perSource[place.source] = (perSource[place.source] ?? 0) + 1;
  perVerification[place.verification] = (perVerification[place.verification] ?? 0) + 1;
}

write(
  "map/summary.json",
  json({
    title: "GTA 6 map data: summary",
    documentation: DATA_DOC,
    map: `${SITE_URL}/map/`,
    updated: MAP_DATA_UPDATED,
    lastChecked: MAP_DATA_UPDATED,
    total: places.length,
    categoryCount: categories.length,
    // Places with a linked in-game screenshot (photoUrl). A visual check of the
    // spot, not a verification level. The images are Rockstar Games footage and
    // are not covered by CC BY 4.0, see README.md and ATTRIBUTION.md.
    photoCount: map.MAP_PHOTO_PLACE_COUNT,
    perSource: Object.keys(MAP_SOURCES).map((id) => ({
      id,
      name: MAP_SOURCES[id].name,
      count: perSource[id] ?? 0,
      licence: id === "gta6help" ? OWN_LICENCE.licence : MAP_SOURCES[id].licence,
    })),
    // Where the positions come from, see verificationLevels in every JSON header.
    verificationLevels: map.VERIFICATION_LEVELS,
    perVerification: map.VERIFICATION_LEVELS.map((level) => ({ id: level.id, count: perVerification[level.id] ?? 0 })),
    perCategory: categories.map((c) => ({
      slug: c.slug,
      name: c.name,
      group: c.group,
      source: c.source,
      count: c.count,
      verification: c.verification,
      verificationCounts: c.verificationCounts,
      lastChecked: c.lastChecked,
      photoCount: c.photoCount,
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
/* Weapons: the same files as gta6help.com/weapons/data/               */
/* ------------------------------------------------------------------ */

// The website decides what may be passed on (lib/weapons-data.ts): a weapon
// is exported only when Rockstar names it or at least two independent outlets
// do, without counting GTA Town, NiaDB or Game8, and only fields that are
// GTA6Help's own. This script does not repeat that logic. It calls the same
// functions the website uses, so these files stay byte-identical to
// https://gta6help.com/weapons/data/weapons.json and weapons.csv. Do not add
// fields here by hand: manufacturer, slot, kind and edition are not ours to
// redistribute.
const weaponsData = await load("lib/weapons-data.ts");
const weaponsDataset = weaponsData.weaponsDataset();
const weapons = weaponsDataset.records;

write("weapons.json", json(weaponsDataset));
write("weapons.csv", weaponsData.weaponsCsv());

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
      perVerification,
      stores: stores.length,
      weapons: weapons.length,
    },
    null,
    1,
  ),
);

await import("./build-page.mjs");
