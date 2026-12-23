<div align="center">

# CSGO API

Every Counter-Strike 2 item in plain JSON, straight from the game files.

[Docs](https://bymykel.github.io/CSGO-API/) · [llms.txt](https://bymykel.github.io/CSGO-API/llms.txt) · [Report an issue](https://github.com/ByMykel/CSGO-API/issues)

</div>

Use it for anything that needs CS2 item data: inventory viewers, trading sites, case opening simulators, loadout builders, Discord bots. Names, rarities, images, which case each skin drops from, all in one place and updated whenever the game is. No API key, nothing to host.

## Quick start

Every endpoint is a JSON file on GitHub:

```
https://raw.githubusercontent.com/ByMykel/CSGO-API/main/public/api/{language}/{file}
```

```bash
curl -L https://raw.githubusercontent.com/ByMykel/CSGO-API/main/public/api/en/skins.json -o skins.json
```

```js
const res = await fetch("https://raw.githubusercontent.com/ByMykel/CSGO-API/main/public/api/en/skins.json");
const skins = await res.json();
```

```python
import requests

skins = requests.get("https://raw.githubusercontent.com/ByMykel/CSGO-API/main/public/api/en/skins.json").json()
```

## Endpoints

Schemas and real examples for each file are in the [docs](https://bymykel.github.io/CSGO-API/).

<!-- ENDPOINTS:START -->
| File | What's inside | Items | Size |
| --- | --- | ---: | ---: |
| [`skins.json`](https://bymykel.github.io/CSGO-API/skins.html) | Every weapon, knife and glove skin | 2,246 | 5.0 MB |
| [`skins_not_grouped.json`](https://bymykel.github.io/CSGO-API/skins-not-grouped.html) | The same skins, with one entry per wear and per StatTrak or Souvenir version | 22,608 | 34.7 MB |
| [`stickers.json`](https://bymykel.github.io/CSGO-API/stickers.html) | Every sticker: tournament, team, player autographs and the rest | 11,927 | 18.8 MB |
| [`sticker_slabs.json`](https://bymykel.github.io/CSGO-API/sticker-slabs.html) | Stickers sealed in a slab that hangs on a weapon like a charm | 11,927 | 17.2 MB |
| [`keychains.json`](https://bymykel.github.io/CSGO-API/keychains.html) | Charms you can hang on weapons | 78 | 78 KB |
| [`collections.json`](https://bymykel.github.io/CSGO-API/collections.html) | Skin collections and the items in each one | 110 | 1.2 MB |
| [`crates.json`](https://bymykel.github.io/CSGO-API/crates.html) | Cases, souvenir packages, capsules (sticker, autograph, patch, pin), graffiti boxes and music kit boxes | 486 | 7.8 MB |
| [`keys.json`](https://bymykel.github.io/CSGO-API/keys.html) | Case keys and which cases they open | 39 | 33 KB |
| [`collectibles.json`](https://bymykel.github.io/CSGO-API/collectibles.html) | Coins, pins, service medals, trophies, operation passes and souvenir tokens | 683 | 488 KB |
| [`agents.json`](https://bymykel.github.io/CSGO-API/agents.html) | Agents (player models) for both sides | 63 | 86 KB |
| [`patches.json`](https://bymykel.github.io/CSGO-API/patches.html) | Patches you can put on agents | 112 | 78 KB |
| [`graffiti.json`](https://bymykel.github.io/CSGO-API/graffiti.html) | Sealed graffiti | 2,144 | 1.9 MB |
| [`music_kits.json`](https://bymykel.github.io/CSGO-API/music-kits.html) | Music kits, StatTrak versions included | 207 | 247 KB |
| [`base_weapons.json`](https://bymykel.github.io/CSGO-API/base-weapons.html) | Weapons, knives and gloves with no skin on them | 75 | 42 KB |
| [`highlights.json`](https://bymykel.github.io/CSGO-API/highlights.html) | Souvenir highlight charms | 926 | 1.0 MB |
| [`pets.json`](https://bymykel.github.io/CSGO-API/pets.html) | Pet chickens, one entry per pet and style | 36 | 20 KB |
| [`tools.json`](https://bymykel.github.io/CSGO-API/tools.html) | Name tags, the StatTrak swap tool, storage units and other tools | 8 | 4 KB |
| [`trivia.json`](https://bymykel.github.io/CSGO-API/trivia.html) | Stories behind some items, like why the M4A4 Howl is Contraband | 14 | 15 KB |
| [`all.json`](https://bymykel.github.io/CSGO-API/all.html) | Every item from every list in a single object, keyed by `id` | 51,354 | 84.7 MB |
| [`inventory.json`](https://bymykel.github.io/CSGO-API/inventory.html) | A slim lookup table for matching items from a Steam inventory | 28,734 | 11.6 MB |
<!-- ENDPOINTS:END -->

<details>
<summary>Example item from <code>skins.json</code></summary>

```js
{
  id: "skin-2a8ebacc14e8",
  name: "AK-47 | Cartel",
  description: "Powerful and reliable, the AK-47 is one of the most popular assault rifles in the world...",
  weapon: { id: "weapon_ak47", weapon_id: 7, name: "AK-47" },
  category: { id: "csgo_inventory_weapon_category_rifles", name: "Rifles" },
  pattern: { id: "aq_ak47_cartel", name: "Cartel" },
  min_float: 0,
  max_float: 0.75,
  rarity: { id: "rarity_legendary_weapon", name: "Classified", color: "#d32ce6" },
  stattrak: true,
  souvenir: true,
  paint_index: "394",
  wears: [{ id: "SFUI_InvTooltip_Wear_Amount_0", name: "Factory New" }, /* ... */],
  collections: [{ id: "collection-set-community-6", name: "The Chroma Collection", image: "..." }],
  crates: [{ id: "crate-4061", name: "Chroma Case", image: "..." }],
  team: { id: "terrorists", name: "Terrorist" },
  legacy_model: true,
  image: "https://...",
}
```

</details>

## Languages

`en` and `zh-CN` are hosted. Text fields can be built in 28 languages:

`en` `zh-CN` `pt-BR` `ru` `es-ES` `bg` `cs` `da` `nl` `fi` `fr` `de` `el` `hu` `it` `ja` `ko` `es-MX` `no` `pl` `pt-PT` `ro` `sv` `zh-TW` `th` `tr` `uk` `vi`

Ids and `market_hash_name` don't change between languages, so you can mix them.

**Locally**

```bash
npm install
node update.js --languages en,ru,uk
node group.js  --languages en,ru,uk
```

`--languages all` builds every language. `--force` skips the manifest cache check.

**In a fork**

Set a `LANGUAGES` variable under **Settings → Secrets and variables → Actions → Variables** (`en,ru,uk`, or `all`). Scheduled runs pick it up. For a one-off run, open **Actions → Update and Group JSON API → Run workflow** and fill the `languages` input.

## Using it from an agent

The docs site has Markdown versions of every page, made for LLMs and coding agents:

- [`llms.txt`](https://bymykel.github.io/CSGO-API/llms.txt): index of every endpoint with sizes
- [`llms-full.txt`](https://bymykel.github.io/CSGO-API/llms-full.txt): every schema and example in one file
- `https://bymykel.github.io/CSGO-API/<file>.json.md`, e.g. [`skins.json.md`](https://bymykel.github.io/CSGO-API/skins.json.md)

Paste one of those links into your agent before asking it to write code against the API. Heads up: `all.json` and `skins_not_grouped.json` are huge, so point it at the smaller lists when you can.

## Development

```bash
npm install
node update.js          # fetch game files, build public/api/<lang>/*.json
node group.js           # merge every list into all.json
npm run readme          # update the endpoint table above
npm run docs            # build the docs in docs/dist
```

Data comes from [counter-strike-file-tracker](https://github.com/ByMykel/counter-strike-file-tracker) and images from [counter-strike-image-tracker](https://github.com/ByMykel/counter-strike-image-tracker). A GitHub Action rebuilds the JSON when the game updates.

## License

[MIT](LICENSE). Not affiliated with Valve. Counter-Strike is a trademark of Valve Corporation. All game content, including names, images and data, belongs to Valve or its respective owners.
