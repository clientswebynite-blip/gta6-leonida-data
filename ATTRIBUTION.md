# Attribution

This dataset combines three sources. Every place row names its source in the `source` field, and every JSON header lists the sources it contains with a ready-made `attribution` string.

## Licence scope

[LICENSE](LICENSE) holds the full legal code of the Creative Commons Attribution 4.0 International licence (CC BY 4.0). Copyright 2026 GTA6Help (https://gta6help.com). It applies only to the data compiled by GTA6Help:

- `data/stores.json` and `data/stores.csv`
- `data/weapons.json` and `data/weapons.csv`
- every place row with source `gta6help` in `data/map/`
- the GTA6Help additions to all other rows in `data/map/`: the categories and groups, the keys, the `near` field, `mapUrl` and `pageUrl`, and notes written by GTA6Help
- `data/map/summary.json`
- the documentation (README.md, ATTRIBUTION.md, CITATION.cff, docs/) and the scripts

Place rows from other sources are **not** relicensed by GTA6Help. They stay under the terms of their own source, listed below: rows with source `gtavimap` under the terms of GTAVIMap, rows with source `gtadb` under CC BY 4.0 from map.gtadb.org. The `source` field of each row says which one applies.

Neither licence grants any right in the game itself; see [Game content](#game-content).

## GTAVIMap by jeanropke

- Site: https://jeanropke.github.io/GTAVIMap/
- Rows: 5,112 places in 82 categories (`source` = `gtavimap`)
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

## GTA6Help

- Site: https://gta6help.com, data documentation https://gta6help.com/map/data/
- Rows: 84 clothing and shoe stores and 7 car meets on the map (`source` = `gta6help`), plus `stores` and `weapons`
- Licence: CC BY 4.0, full legal code in [LICENSE](LICENSE)
- Credit line: `Map data: GTA6Help (https://gta6help.com/map/data/), CC BY 4.0`

How the GTA6Help data was made:

- **Store positions** were worked out by GTA6Help from the in-game map screenshots in PowerPyx's store guides, matched against the world map. Store names, kinds and counties follow the store lists of PowerPyx and GamerTweak. Accurate to about a city block.
- **Car meet positions** were placed by hand by GTA6Help from the written descriptions of Game Rant and PowerPyx. Approximate.
- **Weapons** are facts only: names, manufacturers, classes, inventory slots and confirmation status, compiled by GTA6Help from the outlets credited on https://gta6help.com/weapons/. No prices, stats, how-to-get text or notes are included. One weapon backed only by sources that do not allow republishing is left out.

## What is not in this dataset

- No prose, article text or HTML from gta6help.com or anyone else.
- No images.
- No prices or stat bars for weapons.
- No vehicles list: the site's vehicle list is checked against GTA Wiki (CC BY-NC-SA), which does not match this repository's CC BY 4.0 licence.
- No cheat codes: the list on gta6help.com is used there with permission from its source, which does not extend to this repository.
- No clothing catalog data.
- No data from GTABase, gtafits, Game8, MeowDB or NiaDB.

## Game content

Grand Theft Auto, Grand Theft Auto VI, Leonida, Vice City and all names, brands and places in the game are trademarks or property of Rockstar Games and Take-Two Interactive. This is an unofficial fan project. It is not affiliated with or endorsed by Rockstar Games or Take-Two Interactive.
