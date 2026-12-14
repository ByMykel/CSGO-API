# Base weapons

Weapons, knives and gloves with no skin on them.

- URL: https://raw.githubusercontent.com/ByMykel/CSGO-API/main/public/api/en/base_weapons.json
- Other languages: replace `/en/` with another hosted language code
- Size: 42 KB, 75 items

## Schema

Array of objects:

| Field | Type | Description |
| --- | --- | --- |
| `id` | `string` | Unique identifier |
| `name` | `string` | Display name |
| `description` | `string \| null` | In-game description, may contain HTML |
| `def_index` | `number` | Definition index from items_game |
| `category` | `object` { id, name } | Inventory category |
| `rarity` | `object \| null` { id, name, color } | Rarity name and hex color |
| `image` | `string \| null` | Image URL |

## Example

A real item from the English file, with long arrays and text cut short.

```jsonc
[
  {
    id: "base_weapon-weapon_deagle",
    name: "Desert Eagle",
    description: "As expensive as it is powerful, the Desert Eagle is an iconic pistol that is difficult to master but surprisingly accurate at long range.",
    def_index: 1,
    category: {
      id: "csgo_inventory_weapon_category_pistols",
      name: "Pistols",
    },
    rarity: {
      id: "rarity_default_weapon",
      name: "Stock",
      color: "#ded6cc",
    },
    image: "https://community.akamai.steamstatic.com/economy/image/i0CoZ81Ui0m-9KwlBY1L_18myuGuq1wfhWSaZgMttyVfPaERSR0Wqmu7LAocGJKz2lu_XuWbwcuyMESA4Fdl-4nnpU7iQA3-kKnk-CNc4…",
  },
  // 74 more
]
```
