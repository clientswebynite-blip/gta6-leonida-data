# Attribution

This dataset combines three sources. Every place row names its source in the `source` field, and every JSON header lists the sources it contains with a ready-made `attribution` string.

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
- Rows: 84 clothing and shoe stores and 7 car meets on the map (`source` = `gta6help`), plus `stores`, `vehicles` and `weapons`
- Licence: CC BY 4.0, see [LICENSE](LICENSE)
- Credit line: `GTA6Help (https://gta6help.com/map/data/)`

How the GTA6Help data was made:

- **Store positions** were worked out by GTA6Help from the in-game map screenshots in PowerPyx's store guides, matched against the world map. Store names, kinds and counties follow the store lists of PowerPyx and GamerTweak. Accurate to about a city block.
- **Car meet positions** were placed by hand by GTA6Help from the written descriptions of Game Rant and PowerPyx. Approximate.
- **Vehicles** are facts only: names, model years, manufacturers and classes as they appear in the game, and whether a vehicle is new or returning. The list is checked against the vehicle list on GTA Wiki (https://gta.wiki/w/Vehicles_in_GTA_VI). No wiki text, real-life model notes, sightings, prices or stats are included.
- **Weapons** are facts only: names, manufacturers, classes, inventory slots and confirmation status, compiled by GTA6Help from the outlets credited on https://gta6help.com/weapons/. No prices, stats, how-to-get text or notes are included. One weapon backed only by sources that do not allow republishing is left out.

## What is not in this dataset

- No prose, article text or HTML from gta6help.com or anyone else.
- No images.
- No prices or stat bars for vehicles or weapons.
- No cheat codes: the list on gta6help.com is used there with permission from its source, which does not extend to this repository.
- No clothing catalog data.
- No data from GTABase, gtafits, Game8, MeowDB or NiaDB.

## Game content

Grand Theft Auto, Grand Theft Auto VI, Leonida, Vice City and all names, brands and places in the game are trademarks or property of Rockstar Games and Take-Two Interactive. This is an unofficial fan project. It is not affiliated with or endorsed by Rockstar Games or Take-Two Interactive.
