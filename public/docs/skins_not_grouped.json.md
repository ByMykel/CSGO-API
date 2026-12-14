# Skins not grouped

The same skins, with one entry per wear and per StatTrak or Souvenir version. Handy when you need one row per Steam Market listing.

- URL: https://raw.githubusercontent.com/ByMykel/CSGO-API/main/public/api/en/skins_not_grouped.json
- Other languages: replace `/en/` with another hosted language code
- Size: 34.7 MB, 22,608 items
- `skin_id` points to the skin in `skins.json`.
- `market_hash_name` is the exact name used on the Steam Community Market.
- The Genuine P250 | X-Ray can't be sold, so its `market_hash_name` is `null`.

## Schema

Array of objects:

| Field | Type | Description |
| --- | --- | --- |
| `id` | `string` | Unique identifier |
| `skin_id` | `string` | Id of the grouped skin in skins.json |
| `name` | `string` | Display name |
| `description` | `string` | In-game description, may contain HTML |
| `weapon` | `object` { id, weapon_id, name } | Weapon the item belongs to |
| `category` | `object` { id, name } | Inventory category |
| `pattern` (optional) | `object` { id, name } | Finish (paint kit) |
| `min_float` (optional) | `number` | Lowest possible float |
| `max_float` (optional) | `number` | Highest possible float |
| `wear` (optional) | `object` { id, name } | Wear of this entry |
| `stattrak` | `boolean` | StatTrak variant exists |
| `souvenir` (optional) | `boolean` | Souvenir variant exists |
| `genuine` (optional) | `boolean` | Genuine item |
| `paint_index` | `string \| null` | Paint kit index |
| `rarity` | `object` { id, name, color } | Rarity name and hex color |
| `phase` (optional) | `string` | Doppler phase |
| `market_hash_name` | `string \| null` | Steam Community Market name |
| `special_notes` (optional) | `object[]` { source, text } | Trivia about the item, each with a source link |
| `team` | `object` { id, name } | Team side (CT, T or both) |
| `style` | `object` { id, name, url } | Finish style |
| `legacy_model` | `boolean` | Uses the legacy (CS:GO) weapon model |
| `image` | `string` | Image URL |
| `original` | `object` { name, image_inventory } | Raw values from the game files |

## Example

A real item from the English file, with long arrays and text cut short.

```jsonc
[
  {
    id: "skin-84742fb07c2b_0_st",
    skin_id: "skin-84742fb07c2b",
    name: "StatTrak™ CZ75-Auto | Poison Dart (Factory New)",
    description: "<span style='color:#99ccff;'>This item features StatTrak™ technology, which tracks certain statistics when equipped by its owner.</span><br/><br/><span style='c…",
    weapon: {
      id: "weapon_cz75a",
      weapon_id: 63,
      name: "CZ75-Auto",
    },
    category: {
      id: "csgo_inventory_weapon_category_pistols",
      name: "Pistols",
    },
    pattern: {
      id: "am_nitrogen",
      name: "Poison Dart",
    },
    min_float: 0,
    max_float: 0.7,
    wear: {
      id: "SFUI_InvTooltip_Wear_Amount_0",
      name: "Factory New",
    },
    stattrak: true,
    souvenir: false,
    genuine: false,
    paint_index: "315",
    rarity: {
      id: "rarity_rare_weapon",
      name: "Mil-Spec Grade",
      color: "#4b69ff",
    },
    market_hash_name: "StatTrak™ CZ75-Auto | Poison Dart (Factory New)",
    special_notes: [
      {
        source: "https://steamcommunity.com/games/CSGO/announcements/detail/1751086783896069815",
        text: "It was removed because one of its creators was also involved with the M4A4 Howl art theft. This is no longer obtainable from the Huntsman Weapon Case, but remai…",
      },
    ],
    team: {
      id: "both",
      name: "Both Teams",
    },
    style: {
      id: 5,
      name: "Anodized Multicolored",
      url: "https://www.counter-strike.net/workshop/workshopfinishes#anodizedmulticolored",
    },
    legacy_model: true,
    image: "https://community.akamai.steamstatic.com/economy/image/i0CoZ81Ui0m-9KwlBY1L_18myuGuq1wfhWSaZgMttyVfPaERSR0Wqmu7LAocGJKz2lu_XuWbwcuyMESA4Fdl-4nnpU7iQA3-kKnj53UO7…",
    original: {
      name: "weapon_cz75a",
      image_inventory: "econ/default_generated/weapon_cz75a_am_nitrogen_light",
    },
  },
  // 22,607 more
]
```
