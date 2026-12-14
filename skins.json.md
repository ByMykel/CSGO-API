# Skins

Every weapon, knife and glove skin. One entry per skin, with its wears and whether it comes in StatTrak or Souvenir.

- URL: https://raw.githubusercontent.com/ByMykel/CSGO-API/main/public/api/en/skins.json
- Other languages: replace `/en/` with another hosted language code
- Size: 5.0 MB, 2,246 items
- `weapon.weapon_id` and `paint_index` together identify the skin in the game files.
- `wears` only lists the wears the skin can actually have, based on its float range.
- Each Doppler and Gamma Doppler phase is its own entry, with a `phase` field.

## Schema

Array of objects:

| Field | Type | Description |
| --- | --- | --- |
| `id` | `string` | Unique identifier |
| `name` | `string` | Display name |
| `description` | `string` | In-game description, may contain HTML |
| `weapon` | `object` { id, weapon_id, name } | Weapon the item belongs to |
| `category` | `object` { id, name } | Inventory category |
| `pattern` | `object \| null` { id, name } | Finish (paint kit) |
| `min_float` | `number \| null` | Lowest possible float |
| `max_float` | `number \| null` | Highest possible float |
| `rarity` | `object` { id, name, color } | Rarity name and hex color |
| `stattrak` | `boolean` | StatTrak variant exists |
| `souvenir` (optional) | `boolean` | Souvenir variant exists |
| `genuine` (optional) | `boolean` | Genuine item |
| `paint_index` | `string \| null` | Paint kit index |
| `wears` (optional) | `object[]` { id, name } | Wear names the skin can drop in |
| `collections` (optional) | `object[]` { id, name, image } | Collections containing this item |
| `crates` | `object[]` { id, name, image } | Crates containing this item |
| `special_notes` (optional) | `object[]` { source, text } | Trivia about the item, each with a source link |
| `phase` (optional) | `string` | Doppler phase |
| `team` | `object` { id, name } | Team side (CT, T or both) |
| `legacy_model` | `boolean` | Uses the legacy (CS:GO) weapon model |
| `image` | `string` | Image URL |
| `original` | `object` { name } | Raw values from the game files |

## Example

A real item from the English file, with long arrays and text cut short.

```jsonc
[
  {
    id: "skin-d7cffc5da91e",
    name: "P250 | X-Ray",
    description: "A low-recoil firearm with a high rate of fire, the P250 is a relatively inexpensive choice against armored opponents. A custom painted P250 showing its internal…",
    weapon: {
      id: "weapon_p250",
      weapon_id: 36,
      name: "P250",
    },
    category: {
      id: "csgo_inventory_weapon_category_pistols",
      name: "Pistols",
    },
    pattern: {
      id: "cu_xray_p250",
      name: "X-Ray",
    },
    min_float: 0,
    max_float: 0.3,
    rarity: {
      id: "rarity_mythical_weapon",
      name: "Restricted",
      color: "#8847ff",
    },
    stattrak: true,
    souvenir: true,
    genuine: true,
    paint_index: "125",
    wears: [
      {
        id: "SFUI_InvTooltip_Wear_Amount_0",
        name: "Factory New",
      },
      {
        id: "SFUI_InvTooltip_Wear_Amount_1",
        name: "Minimal Wear",
      },
      // 1 more
    ],
    collections: [
      {
        id: "collection-set-xraymachine",
        name: "The X-Ray Collection",
        image: "https://raw.githubusercontent.com/ByMykel/counter-strike-image-tracker/main/static/panorama/images/econ/set_icons/set_xraymachine_png.png",
      },
    ],
    crates: [
      {
        id: "crate-4668",
        name: "The X-Ray Collection",
        image: "https://community.akamai.steamstatic.com/economy/image/i0CoZ81Ui0m-9KwlBY1L_18myuGuq1wfhWSaZgMttyVfPaERSR0Wqmu7LAocGJKz2lu_XsnXwtmkJjSU91dh8bjs-Fj-fg2jy8auqXMJu…",
      },
    ],
    special_notes: [
      {
        source: "https://counterstrike.fandom.com/wiki/X-Ray_Collection#Overview:~:text=The%20P250%20%2D%20X%2DRay%20is%20the%20only%20weapon%20finish%20where%20it%20is%20possib…",
        text: "The first ones were only given to players using the X-Ray Scanner in France. They were always Factory New and couldn't be traded or sold. When the 'X-Ray P250 P…",
      },
    ],
    team: {
      id: "both",
      name: "Both Teams",
    },
    legacy_model: true,
    image: "https://community.akamai.steamstatic.com/economy/image/i0CoZ81Ui0m-9KwlBY1L_18myuGuq1wfhWSaZgMttyVfPaERSR0Wqmu7LAocGIGz3UqlXOLrxM-vMGmW8VNxu5Dx60noTyLhzMOwwiFO0…",
    original: {
      name: "weapon_p250",
    },
  },
  // 2,245 more
]
```
