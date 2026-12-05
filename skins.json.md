# Skins

Every weapon, knife and glove skin. One entry per skin, with its wears and whether it comes in StatTrak or Souvenir.

- URL: https://raw.githubusercontent.com/ByMykel/CSGO-API/main/public/api/en/skins.json
- Other languages: replace `/en/` with another hosted language code
- Size: 4.9 MB, 2,246 items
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
    id: "skin-2a8ebacc14e8",
    name: "AK-47 | Cartel",
    description: "Powerful and reliable, the AK-47 is one of the most popular assault rifles in the world. It is most deadly in short, controlled bursts of fire. It has been engr…",
    weapon: {
      id: "weapon_ak47",
      weapon_id: 7,
      name: "AK-47",
    },
    category: {
      id: "csgo_inventory_weapon_category_rifles",
      name: "Rifles",
    },
    pattern: {
      id: "aq_ak47_cartel",
      name: "Cartel",
    },
    min_float: 0,
    max_float: 0.75,
    rarity: {
      id: "rarity_legendary_weapon",
      name: "Classified",
      color: "#d32ce6",
    },
    stattrak: true,
    souvenir: true,
    paint_index: "394",
    wears: [
      {
        id: "SFUI_InvTooltip_Wear_Amount_0",
        name: "Factory New",
      },
      {
        id: "SFUI_InvTooltip_Wear_Amount_1",
        name: "Minimal Wear",
      },
      // 3 more
    ],
    collections: [
      {
        id: "collection-set-community-6",
        name: "The Chroma Collection",
        image: "https://raw.githubusercontent.com/ByMykel/counter-strike-image-tracker/main/static/panorama/images/econ/set_icons/set_community_6_png.png",
      },
    ],
    crates: [
      {
        id: "crate-4061",
        name: "Chroma Case",
        image: "https://community.akamai.steamstatic.com/economy/image/i0CoZ81Ui0m-9KwlBY1L_18myuGuq1wfhWSaZgMttyVfPaERSR0Wqmu7LAocGJKz2lu_XsnXwtmkJjSU91dh8bj35VTqVBP4io_fq2wP7…",
      },
    ],
    team: {
      id: "terrorists",
      name: "Terrorist",
    },
    legacy_model: true,
    image: "https://community.akamai.steamstatic.com/economy/image/i0CoZ81Ui0m-9KwlBY1L_18myuGuq1wfhWSaZgMttyVfPaERSR0Wqmu7LAocGIGz3UqlXOLrxM-vMGmW8VNxu5Dx60noTyLwlcK3wiNK0…",
    original: {
      name: "weapon_ak47",
    },
  },
  // 2,245 more
]
```
