# CSGO API

> Every Counter-Strike 2 item in plain JSON, straight from the game files.

Use it for anything that needs CS2 item data: inventory viewers, trading sites, case opening simulators, loadout builders, Discord bots. Names, rarities, images, which case each skin drops from, all in one place and updated whenever the game is. No API key, nothing to host.

Every endpoint is a JSON file on GitHub, just GET it.

- Base URL: `https://raw.githubusercontent.com/ByMykel/CSGO-API/main/public/api/{language}/{file}`
- Hosted languages: `en`, `zh-CN`
- Docs: https://bymykel.github.io/CSGO-API/
- Source: https://github.com/ByMykel/CSGO-API

## Fetch data

```js
const res = await fetch("https://raw.githubusercontent.com/ByMykel/CSGO-API/main/public/api/en/skins.json");
const skins = await res.json();
```

## Endpoints

- [Skins](https://bymykel.github.io/CSGO-API/skins.json.md): Every weapon, knife and glove skin. One entry per skin, with its wears and whether it comes in StatTrak or Souvenir. `skins.json`, 5.0 MB
- [Skins not grouped](https://bymykel.github.io/CSGO-API/skins_not_grouped.json.md): The same skins, with one entry per wear and per StatTrak or Souvenir version. Handy when you need one row per Steam Market listing. `skins_not_grouped.json`, 34.7 MB
- [Stickers](https://bymykel.github.io/CSGO-API/stickers.json.md): Every sticker: tournament, team, player autographs and the rest. `stickers.json`, 18.7 MB
- [Sticker slabs](https://bymykel.github.io/CSGO-API/sticker_slabs.json.md): Stickers sealed in a slab that hangs on a weapon like a charm. `sticker_slabs.json`, 17.1 MB
- [Keychains](https://bymykel.github.io/CSGO-API/keychains.json.md): Charms you can hang on weapons. `keychains.json`, 78 KB
- [Collections](https://bymykel.github.io/CSGO-API/collections.json.md): Skin collections and the items in each one. `collections.json`, 1.2 MB
- [Crates](https://bymykel.github.io/CSGO-API/crates.json.md): Cases, souvenir packages, capsules (sticker, autograph, patch, pin), graffiti boxes and music kit boxes. `crates.json`, 7.8 MB
- [Keys](https://bymykel.github.io/CSGO-API/keys.json.md): Case keys and which cases they open. `keys.json`, 33 KB
- [Collectibles](https://bymykel.github.io/CSGO-API/collectibles.json.md): Coins, pins, service medals, trophies, operation passes and souvenir tokens. `collectibles.json`, 483 KB
- [Agents](https://bymykel.github.io/CSGO-API/agents.json.md): Agents (player models) for both sides. `agents.json`, 86 KB
- [Patches](https://bymykel.github.io/CSGO-API/patches.json.md): Patches you can put on agents. `patches.json`, 78 KB
- [Graffiti](https://bymykel.github.io/CSGO-API/graffiti.json.md): Sealed graffiti. The ones that come in several colors get one entry per color. `graffiti.json`, 1.9 MB
- [Music kits](https://bymykel.github.io/CSGO-API/music_kits.json.md): Music kits, StatTrak versions included. `music_kits.json`, 247 KB
- [Base weapons](https://bymykel.github.io/CSGO-API/base_weapons.json.md): Weapons, knives and gloves with no skin on them. `base_weapons.json`, 37 KB
- [Highlights](https://bymykel.github.io/CSGO-API/highlights.json.md): Souvenir highlight charms. Each one is a round from a Major match and comes with a video and thumbnail. `highlights.json`, 1.0 MB
- [Pets](https://bymykel.github.io/CSGO-API/pets.json.md): Pet chickens, one entry per pet and style. Adult chickens have a `style` (their breed color), the egg and the chick don't. `pets.json`, 20 KB
- [Tools](https://bymykel.github.io/CSGO-API/tools.json.md): Name tags, the StatTrak swap tool, storage units and other tools. `tools.json`, 3 KB
- [Trivia](https://bymykel.github.io/CSGO-API/trivia.json.md): Items with a story behind them, like why the M4A4 Howl is Contraband. `trivia.json`, 13 KB
- [All items](https://bymykel.github.io/CSGO-API/all.json.md): Every item from every list in a single object, keyed by `id`. `all.json`, 84.5 MB
- [Inventory](https://bymykel.github.io/CSGO-API/inventory.json.md): A slim lookup table for matching items from a Steam inventory. Each item only has `name`, `rarity`, `marketable` and `image`. `inventory.json`, 11.5 MB

## Tips

- The files are big. Grab the smallest one that has what you need, and leave `all.json` and `skins_not_grouped.json` for when you really need them.
- Every item has an `id` like `crate-4001` or `sticker-1`. Lists point to each other through it: `skins[].crates[].id` is a `crates[].id`.
- `market_hash_name` is the Steam Community Market name, so you can use it to look up prices.
- Names and descriptions are translated. Ids and `market_hash_name` are the same in every language.
- `description` can have HTML in it, straight from the game files.
