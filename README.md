# GTA 6 Leonida Data

Open data about Leonida, the state of Grand Theft Auto VI: every place on the [GTA6Help interactive map](https://gta6help.com/map/), the clothing and shoe stores, and fact lists of vehicles and weapons. Plain JSON and CSV, built for community tools, Discord bots, map mods, spreadsheets and research.

The same map data is documented and served live at [gta6help.com/map/data/](https://gta6help.com/map/data/). This repository is a versioned snapshot of it.

## What is in it

| Count | What |
| ---: | --- |
| 10,247 | places on the map, in 97 categories |
| 5,112 | of those from GTAVIMap (collectibles, activities, crime, shops, travel and more) |
| 5,044 | of those from GTA VI Landmarks Data (buildings, airports, marinas, safehouses, sights) |
| 91 | of those from GTA6Help (84 clothing and shoe stores, 7 car meets) |
| 2,018 | buildings with the latitude and longitude of the real place they are based on |
| 84 | clothing and shoe stores, also as their own file |
| 330 | vehicles (137 new in GTA 6, 193 returning) |
| 174 | weapons |

Map data last updated 2026-11-30. Vehicles 2026-12-01, weapons 2026-12-04.

## Files

All paths are relative to `data/`.

| File | Rows | What | On gta6help.com |
| --- | ---: | --- | --- |
| [`map/places.csv`](data/map/places.csv) | 10,247 | Every place on the map, one row each | [/map/](https://gta6help.com/map/), [/map/data/](https://gta6help.com/map/data/) |
| [`map/categories/<slug>.json`](data/map/categories/) | 97 files | One category per file, with a header that names its source and licence | [/map/data/](https://gta6help.com/map/data/) |
| [`map/summary.json`](data/map/summary.json) | 1 | Total, count per category and count per source | [/map/data/](https://gta6help.com/map/data/) |
| [`stores.json`](data/stores.json), [`stores.csv`](data/stores.csv) | 84 | Clothing and shoe stores: name, kind, district, county, x, y | [/map/](https://gta6help.com/map/), [/clothing/](https://gta6help.com/clothing/) |
| [`vehicles.json`](data/vehicles.json), [`vehicles.csv`](data/vehicles.csv) | 330 | Vehicle names, model years, manufacturers, classes, new or returning | [/vehicles/](https://gta6help.com/vehicles/) |
| [`weapons.json`](data/weapons.json), [`weapons.csv`](data/weapons.csv) | 174 | Weapon names, manufacturers, classes, inventory slots | [/weapons/](https://gta6help.com/weapons/) |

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
| `source` | `gtavimap`, `gtadb` or `gta6help`. See the licence table |

### Fields of vehicles, weapons and stores

- **vehicles:** `slug`, `name`, `year`, `manufacturer`, `class`, `className`, `status` (`new` or `returning`), `variantOf`, `unnamed` (shown in the game without a name; the name is descriptive), `confidence`, `url`, `classUrl`.
- **weapons:** `slug`, `name`, `manufacturer`, `class`, `className`, `kind`, `slot`, `unique`, `variantOf`, `edition`, `confidence` (`confirmed` by Rockstar, or `reported` by at least two independent outlets), `url`, `classUrl`.
- **stores:** `key`, `name`, `label`, `kind`, `kindName`, `area`, `county`, `x`, `y`, `ultimateEdition`, `mapUrl`, `map`.

Vehicles and weapons carry no prices and no stats. Those are left out on purpose, see [ATTRIBUTION.md](ATTRIBUTION.md).

## Coordinates

`x` and `y` are **game metres**, not latitude and longitude.

- `x` grows to the east, `y` grows to the north.
- `(0, 0)` is the centre of the 32,768 by 32,768 metre world grid. The same system is used by [map.gtadb.org](https://map.gtadb.org) and GTAVIMap, so the three sources line up without conversion.
- Distance between two places in metres: `hypot(x2 - x1, y2 - y1)`.
- Values are whole metres. Store positions are accurate to about a city block; car meets are placed by hand from written descriptions and are approximate.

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

vehicles = pd.DataFrame(requests.get(f"{BASE}/vehicles.json", timeout=30).json()["items"])
print(vehicles.groupby("className").size())
```

## Licences

Each place row says where it comes from in its `source` field. Credit that source when you reuse the row.

| Source | What | Rows | Licence or terms |
| --- | --- | ---: | --- |
| [GTAVIMap](https://jeanropke.github.io/GTAVIMap/) by jeanropke (`gtavimap`) | Names, categories, positions and short notes (safe codes) of collectibles, activities, crime, food and drink, shops and services, cars and travel | 5,112 | "You may reuse the data collected by GTAVIMap, subject to the rights of the game's owners." |
| [GTA VI Landmarks Data](https://map.gtadb.org), map.gtadb.org (`gtadb`) | Buildings, districts, the real places they are based on, airports, marinas, public services, safehouses, sights | 5,044 | [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/) |
| [GTA6Help](https://gta6help.com/map/data/) (`gta6help`) | Clothing and shoe store positions, car meet positions, the `near` field, categories and keys, and the vehicle, weapon and store files | 91 places, 84 stores, 330 vehicles, 174 weapons | [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/), see [LICENSE](LICENSE) |

Grand Theft Auto, Leonida, and every name and place in the game belong to Rockstar Games and Take-Two Interactive. This is an unofficial fan project, not endorsed by them. Full credits: [ATTRIBUTION.md](ATTRIBUTION.md).

## How to cite / link back

If you use this data, please link to **https://gta6help.com/map/data/** and credit the source of the rows you use. For example:

> Map data: GTA6Help (https://gta6help.com/map/data/), with GTAVIMap by jeanropke and GTA VI Landmarks Data (CC BY 4.0, https://map.gtadb.org).

For a Discord bot or a small tool, a single line is enough:

> Data: GTA6Help, https://gta6help.com/map/data/

The JSON headers carry a ready-made `attribution` string for every source.

## Rebuilding

`scripts/export.mjs` builds every file in `data/` from the gta6help.com source:

```sh
node scripts/export.mjs /path/to/extracted/gta6help
```

Corrections and missing places are welcome as issues. The data on gta6help.com is the source of truth, so fixes land there first and reach this repository with the next export.
