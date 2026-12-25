# GTA 6 Leonida Data

Open data about Leonida, the state of Grand Theft Auto VI: every place on the [GTA6Help interactive map](https://gta6help.com/map/), the clothing and shoe stores, and a fact list of weapons. Plain JSON and CSV, built for community tools, Discord bots, map mods, spreadsheets and research.

Maintained by GTA6Help (https://gta6help.com/map/data/). The same map data is documented and served live at [gta6help.com/map/data/](https://gta6help.com/map/data/). This repository is a versioned snapshot of it.

## What is in it

| Count | What |
| ---: | --- |
| 10,777 | places on the map, in 109 categories |
| 5,237 | of those from GTAVIMap (collectibles, activities, crime, shops, travel and more) |
| 5,044 | of those from GTA VI Landmarks Data (buildings, airports, marinas, safehouses, sights) |
| 393 | of those from Open GTA 6 Map (loot boxes, hidden packages, helipads, garages, rentals and more) |
| 103 | of those from GTA6Help (84 clothing and shoe stores, 7 car meets, 12 other places) |
| 2,018 | buildings with the latitude and longitude of the real place they are based on |
| 782 | places with a linked in-game screenshot of that exact spot (`photoUrl`) |
| 84 | clothing and shoe stores, also as their own file |
| 185 | weapons |

Map data last updated 2026-12-14 (the `updated` field in every JSON header). Weapons 2026-12-21.

## Files

All paths are relative to `data/`.

| File | Rows | What | On gta6help.com |
| --- | ---: | --- | --- |
| [`map/places.csv`](data/map/places.csv) | 10,777 | Every place on the map, one row each | [/map/](https://gta6help.com/map/), [/map/data/](https://gta6help.com/map/data/) |
| [`map/categories/<slug>.json`](data/map/categories/) | 109 files | One category per file, with a header that names its source and licence | [/map/data/](https://gta6help.com/map/data/) |
| [`map/summary.json`](data/map/summary.json) | 1 | Total, count per category, per source and per `verification` level, the `photoCount` of the whole map and of each category, with the `lastChecked` date of each category | [/map/data/](https://gta6help.com/map/data/) |
| [`stores.json`](data/stores.json), [`stores.csv`](data/stores.csv) | 84 | Clothing and shoe stores: name, kind, district, county, x, y | [/map/](https://gta6help.com/map/), [/clothing/](https://gta6help.com/clothing/) |
| [`weapons.json`](data/weapons.json), [`weapons.csv`](data/weapons.csv) | 185 | Weapon names, classes, unique variants, confidence and the outlets that name each weapon | [/weapons/](https://gta6help.com/weapons/) |

There is no cheats file. The cheat list on [/cheats/gta-6-cheats/](https://gta6help.com/cheats/gta-6-cheats/) is used there with permission from its source, and that permission does not cover republishing it here.

### Fields of a place

`places.csv` and every `items` row in `map/categories/*.json` share these fields:

| Field | Meaning |
| --- | --- |
| `key` | Stable id. The same key opens the place on the map: `https://gta6help.com/map/?place=<key>` |
| `name` | Name as the source gives it. Many collectibles share a generic name, such as Safe |
| `category`, `categoryName`, `group` | Category slug, its display name and the sidebar group on the map |
| `x`, `y` | Game metres, see below |
| `area` | District as the source names it. Empty when the source has none |
| `near` | District of the closest GTA VI Landmarks building within 400 m, worked out by GTA6Help. A pointer, not an official boundary |
| `note` | Short note, such as the code of a safe |
| `realPlace`, `realLat`, `realLng` | The real-world place a building is based on, and its WGS 84 position. Landmarks only |
| `mapUrl` | Opens the interactive map with this place selected |
| `pageUrl` | The row for this place on its category page on gta6help.com, or empty |
| `source` | `gtavimap`, `gtadb`, `openmap` or `gta6help`. See the licence table |
| `verification` | Where the position comes from and how it was checked: `game_files`, `external_dataset`, `screenshot_derived`, `description_derived` or `verified_in_game`. See below |
| `photoUrl` | URL of an in-game screenshot of this exact place, hosted on gta6help.com, or empty. See below |
| `lastChecked` | Date (YYYY-MM-DD) this part of the data was last compared with its source or changed by GTA6Help. The date of the part, not of the single place |

### Where a position comes from: `verification`

| Value | Places | Meaning |
| --- | ---: | --- |
| `game_files` | 5,147 | From the game files, through GTAVIMap (`source` = `gtavimap`) |
| `external_dataset` | 5,527 | Taken over from a community dataset and not checked by GTA6Help: 5,044 from GTA VI Landmarks (`gtadb`), 393 from Open GTA 6 Map (`openmap`) and 90 from GTAVIMap (`gtavimap`: kitty litter labs, Kirk effigies, Kenton relics and some easter eggs). The gtadb.org mappers tag some buildings "unconfirmed" or "may not exist" |
| `screenshot_derived` | 91 | Placed by GTA6Help by matching a published in-game map screenshot to the map. About a city block. A roaming animal is placed in the centre of its search area |
| `description_derived` | 12 | Placed by GTA6Help from a written description only, so approximate |
| `verified_in_game` | 0 | Reserved for what GTA6Help has checked in the game itself. No place has this value yet |

No position is confirmed against the final game files by GTA6Help. For 782 places GTA6Help has linked an in-game screenshot of the exact spot (`photoUrl`), which is a visual check and not a verification level. `lastChecked` says when a part of the data was last compared with its source: GTAVIMap 2026-12-14, Open GTA 6 Map 2026-12-13, GTA VI Landmarks 2026-12-01, stores 2026-11-30, car meets 2026-12-01, other GTA6Help places 2026-12-07. These dates come from the history of the source files, not from a new check.

Every JSON header has `updated` (newest check of the whole dataset), `lastChecked` (newest check of the rows in that file) and `verificationLevels`. `map/summary.json` and the live [categories.json](https://gta6help.com/map/data/categories.json) list `verification`, `verificationCounts` and `lastChecked` per category. To keep only positions from the game files, filter on `verification == "game_files"`. An [OpenAPI 3.1 description](https://gta6help.com/map/data/openapi.json) of the files on gta6help.com is live.

### Screenshots of a place: `photoUrl`

For 782 specific places GTA6Help has linked a checked in-game screenshot of that exact location. `photoUrl` points to it (`https://gta6help.com/images/map/places/<id>.webp`) so you can check the spot visually. It is empty for every other place. `photoCount` in `map/summary.json` is the number of places with a `photoUrl`, in total and per category.

This is a visual check of the place. It is separate from `verification`, which only says where the **coordinates** come from, and it does not change that value. It is also separate from the example photos that gta6help.com shows for a kind of place.

**The images behind `photoUrl` are in-game footage under the copyright of Rockstar Games. They are not covered by CC BY 4.0.** Only the data fields are. The images are not part of this repository.

### Fields of weapons and stores

- **weapons:** `slug`, `name`, `class`, `className`, `unique`, `variantOf`, `confidence` (`confirmed` by Rockstar, or `reported` by at least two independent outlets), `sources` (the outlets that name the weapon; `sourceUrls` in the CSV), `url`. The files are the same as https://gta6help.com/weapons/data/.
- **stores:** `key`, `name`, `label`, `kind`, `kindName`, `area`, `county`, `x`, `y`, `ultimateEdition`, `mapUrl`, `map`.

Weapons carry no prices, stats, manufacturers, inventory slots, kinds or editions. Those are left out on purpose, see [ATTRIBUTION.md](ATTRIBUTION.md).

## Coordinates

`x` and `y` are **game metres**, not latitude and longitude.

- `x` grows to the east, `y` grows to the north.
- `(0, 0)` is the centre of the 32,768 by 32,768 metre world grid. The same system is used by [map.gtadb.org](https://map.gtadb.org) and GTAVIMap. Positions from Open GTA 6 Map are converted to it by GTA6Help, so all sources line up.
- Distance between two places in metres: `hypot(x2 - x1, y2 - y1)`.
- Values are whole metres. Store positions are accurate to about a city block; car meets are placed by hand from written descriptions and are approximate. The `verification` field says this per place.

`realLat` and `realLng` are something else. They exist only for GTA VI Landmarks buildings and give the position of the **real-world place** a building is based on (for example a hotel in Miami Beach), in WGS 84. They are not a position in the game and cannot be converted to `x` and `y`. Use them to put the real counterparts on a real-world map, or to compare Leonida with South Florida.

## Examples

Replace `main` with a tag or commit hash if you want a fixed version.

### JavaScript

```js
const BASE = "https://raw.githubusercontent.com/clientswebynite-blip/gta6-leonida-data/main/data";

// One category, with its header
const safes = await fetch(`${BASE}/map/categories/safes.json`).then((r) => r.json());
console.log(safes.count, safes.sources[0].attribution);
for (const safe of safes.items.filter((s) => s.note)) {
  console.log(`${safe.note} at ${safe.x}, ${safe.y}: ${safe.mapUrl}`);
}

// Closest clothing store to a point
const stores = await fetch(`${BASE}/stores.json`).then((r) => r.json());
const here = { x: -800, y: 0 };
const closest = stores.items
  .map((s) => ({ ...s, metres: Math.hypot(s.x - here.x, s.y - here.y) }))
  .sort((a, b) => a.metres - b.metres)[0];
console.log(`${closest.label}: ${Math.round(closest.metres)} m`);
```

### Python

```python
import pandas as pd
import requests

BASE = "https://raw.githubusercontent.com/clientswebynite-blip/gta6-leonida-data/main/data"

# Every place, as a DataFrame
places = pd.read_csv(f"{BASE}/map/places.csv")
print(places.groupby("group").size().sort_values(ascending=False))

# Buildings with a real-world counterpart
real = places.dropna(subset=["realLat", "realLng"])
print(real[["name", "realPlace", "realLat", "realLng"]].head())

# Summary and one category with requests
summary = requests.get(f"{BASE}/map/summary.json", timeout=30).json()
print(summary["total"], [(s["id"], s["count"]) for s in summary["perSource"]])
```

## Licences

[LICENSE](LICENSE) is the full legal code of [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). It covers the data compiled by GTA6Help, not the rows from other sources: those keep their own terms. [ATTRIBUTION.md](ATTRIBUTION.md#licence-scope) lists exactly which files and fields are ours.

Each place row says where it comes from in its `source` field. Credit that source when you reuse the row.

| Source | What | Rows | Licence or terms |
| --- | --- | ---: | --- |
| [GTAVIMap](https://jeanropke.github.io/GTAVIMap/) by jeanropke (`gtavimap`) | Names, categories, positions and short notes (safe codes) of collectibles, activities, crime, food and drink, shops and services, cars and travel | 5,237 | "You may reuse the data collected by GTAVIMap, subject to the rights of the game's owners." |
| [GTA VI Landmarks Data](https://map.gtadb.org), map.gtadb.org (`gtadb`) | Buildings, districts, the real places they are based on, airports, marinas, public services, safehouses, sights | 5,044 | [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/) |
| [Open GTA 6 Map](https://github.com/fbritoferreira/gta6) by fbritoferreira (`openmap`) | Community reports for bottles, clothing pickups, loot boxes, hidden packages, vehicle rentals, parking garages and helipads | 393 | [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/) |
| [GTA6Help](https://gta6help.com/map/data/) (`gta6help`) | Clothing and shoe store positions, car meet positions, twelve other places (unique weapons, rare animals, vehicles, easter eggs), the `near` field, categories and keys, and the weapon and store files | 103 places, 84 stores, 185 weapons | [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/), see [LICENSE](LICENSE) |

Grand Theft Auto, Leonida, and every name and place in the game belong to Rockstar Games and Take-Two Interactive. This is an unofficial fan project, not endorsed by them. Full credits: [ATTRIBUTION.md](ATTRIBUTION.md).

## How to cite / link back

If you use this data, please link to **https://gta6help.com/map/data/** and credit the source of the rows you use. GitHub shows a "Cite this repository" button from [CITATION.cff](CITATION.cff). For example:

> Map data: GTA6Help (https://gta6help.com/map/data/), with GTAVIMap by jeanropke, GTA VI Landmarks Data (CC BY 4.0, https://map.gtadb.org) and Open GTA 6 Map by fbritoferreira (CC BY 4.0, https://github.com/fbritoferreira/gta6).

For a Discord bot or a small tool, a single line is enough:

> Data: GTA6Help, https://gta6help.com/map/data/

Ready to copy, for a web page (HTML):

```html
<a href="https://gta6help.com/map/data/">GTA6Help</a>
```

and for a README or a forum post (Markdown):

```md
[GTA6Help](https://gta6help.com/map/data/)
```

The JSON headers carry a ready-made `attribution` string for every source.

## Rebuilding

`scripts/export.mjs` builds every file in `data/` from the gta6help.com source:

```sh
node scripts/export.mjs /path/to/extracted/gta6help
```

Corrections and missing places are welcome as issues. The data on gta6help.com is the source of truth, so fixes land there first and reach this repository with the next export.
