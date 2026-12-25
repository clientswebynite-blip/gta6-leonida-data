# Attribution

This dataset combines four sources. Every place row names its source in the `source` field, and every JSON header lists the sources it contains with a ready-made `attribution` string.

## Licence scope

[LICENSE](LICENSE) holds the full legal code of the Creative Commons Attribution 4.0 International licence (CC BY 4.0). Copyright 2026 GTA6Help (https://gta6help.com). It applies only to the data compiled by GTA6Help:

- `data/stores.json` and `data/stores.csv`
- `data/weapons.json` and `data/weapons.csv`
- every place row with source `gta6help` in `data/map/`
- the GTA6Help additions to all other rows in `data/map/`: the categories and groups, the keys, the `near` field, `mapUrl` and `pageUrl`, and notes written by GTA6Help
- `data/map/summary.json`
- the documentation (README.md, ATTRIBUTION.md, CITATION.cff, docs/) and the scripts

Place rows from other sources are **not** relicensed by GTA6Help. They stay under the terms of their own source, listed below: rows with source `gtavimap` under the terms of GTAVIMap, rows with source `gtadb` under CC BY 4.0 from map.gtadb.org, rows with source `openmap` under CC BY 4.0 from Open GTA 6 Map. The `source` field of each row says which one applies.

The images behind the `photoUrl` field are **not** covered by this licence. They are in-game screenshots hosted on gta6help.com, game footage that belongs to Rockstar Games. The `photoUrl` value itself is a link and is part of the data, the image it points to is not. See [Game content](#game-content).

Neither licence grants any right in the game itself; see [Game content](#game-content).

## GTAVIMap by jeanropke

- Site: https://jeanropke.github.io/GTAVIMap/
- Rows: 5,237 places in 85 categories (`source` = `gtavimap`). 90 of them are community rows that are not from the game files and carry `verification` = `external_dataset`
- Terms, quoted: "You may reuse the data collected by GTAVIMap, subject to the rights of the game's owners."
- Credit line: `Location data: GTAVIMap by jeanropke (https://jeanropke.github.io/GTAVIMap/)`
- Taken: name, category, x, y and a short note (the code of a safe). GTA6Help regrouped the categories. Notes other than safe codes are written by GTA6Help.
- Not taken: GTAVIMap's descriptions, screenshots and icons. Vehicle spawn points, fuel pumps and clothing stores are left out.

## GTA VI Landmarks Data, map.gtadb.org

- Site: https://map.gtadb.org
- Data: https://github.com/rolux/gtadb.org
- Rows: 5,044 buildings in 8 categories (`source` = `gtadb`)
- Licence: CC BY 4.0, https://creativecommons.org/licenses/by/4.0/
- Credit line: `GTA VI Landmarks Data (CC BY 4.0), https://map.gtadb.org`
- Changes by GTA6Help: buildings sorted into categories (airports, marinas, public services, safehouses, sights) from the mappers' tags; a generic name where the game name is not known; coordinates rounded to metres; photo fields, edit stamps and working tags removed.
- The `near` field on non-gtadb rows is derived from this data: it is the district of the closest gtadb building within 400 m.

## Open GTA 6 Map by fbritoferreira

- Site: https://github.com/fbritoferreira/gta6
- Data: https://fbritoferreira.github.io/gta6/data/locations.json
- Rows: 393 places in 7 categories (`source` = `openmap`), last compared 2026-12-13
- Licence: CC BY 4.0, https://creativecommons.org/licenses/by/4.0/
- Credit line: `Open GTA 6 Map by fbritoferreira, https://github.com/fbritoferreira/gta6 (CC BY 4.0, https://creativecommons.org/licenses/by/4.0/). Selected, renamed, grouped and converted to whole game metres by GTA6Help. Areas compared with another map guide.`
- Taken: a selection of community reports with name, district and position. Not checked by GTA6Help in the game. Their images and map tiles are not used.

## GTA6Help

- Site: https://gta6help.com, data documentation https://gta6help.com/map/data/
- Rows: 84 clothing and shoe stores, 7 car meets and 12 other places (3 unique weapons, 2 rare animals, 2 vehicles and 5 easter eggs) on the map (`source` = `gta6help`), plus `stores` and `weapons`
- Licence: CC BY 4.0, full legal code in [LICENSE](LICENSE)
- Credit line: `Map data: GTA6Help (https://gta6help.com/map/data/), CC BY 4.0`

How the GTA6Help data was made:

- **Store positions** were worked out by GTA6Help from the in-game map screenshots in PowerPyx's store guides, matched against the world map. Store names, kinds and counties follow the store lists of PowerPyx and GamerTweak. Accurate to about a city block.
- **Other places** (unique weapons, rare animals, vehicles, easter eggs) were matched by GTA6Help to the in-game map shown in published guides, or placed from their written description. The `verification` field says which, and the `note` says when the position is approximate or a search area.
- **Car meet positions** were placed by hand by GTA6Help from the written descriptions of Game Rant and PowerPyx. Approximate.
- **Weapons** are the same list as https://gta6help.com/weapons/data/: names, classes, unique variants, confirmation status and the outlets that name each weapon, compiled by GTA6Help. A weapon is included only when Rockstar names it or at least two independent outlets do, without counting GTA Town, NiaDB or Game8. No prices, stats, manufacturers, inventory slots, kinds, editions, how-to-get text or notes are included, because those cannot be passed on under CC BY 4.0. Weapons that meet the two-source rule only with those outlets stay on gta6help.com and are not in these files.

## What is not in this dataset

- No prose, article text or HTML from gta6help.com or anyone else.
- No images. `photoUrl` links to in-game screenshots hosted on gta6help.com for 782 places. The files are not in this repository, are Rockstar Games footage and are not under CC BY 4.0.
- No prices or stat bars for weapons.
- No vehicles list: the site's vehicle list is checked against GTA Wiki (CC BY-NC-SA), which does not match this repository's CC BY 4.0 licence.
- No cheat codes: the list on gta6help.com is used there with permission from its source, which does not extend to this repository.
- No clothing catalog data.
- No data from GTABase, gtafits, Game8, MeowDB or NiaDB.

## Game content

Grand Theft Auto, Grand Theft Auto VI, Leonida, Vice City and all names, brands and places in the game are trademarks or property of Rockstar Games and Take-Two Interactive. In-game screenshots, including those behind `photoUrl`, are game footage under the copyright of Rockstar Games and are not covered by CC BY 4.0. This is an unofficial fan project. It is not affiliated with or endorsed by Rockstar Games or Take-Two Interactive.
