# Collectibles

Coins, pins, service medals, trophies, operation passes and souvenir tokens.

- URL: https://raw.githubusercontent.com/ByMykel/CSGO-API/main/public/api/en/collectibles.json
- Other languages: replace `/en/` with another hosted language code
- Size: 480 KB, 677 items

## Schema

Array of objects:

| Field | Type | Description |
| --- | --- | --- |
| `id` | `string` | Unique identifier |
| `name` | `string` | Display name |
| `description` | `string \| null` | In-game description, may contain HTML |
| `def_index` | `string` | Definition index from items_game |
| `rarity` | `object` { id, name, color } | Rarity name and hex color |
| `type` | `string \| null` | Item type |
| `genuine` | `boolean` | Genuine item |
| `premier_season` (optional) | `number` | Premier season number |
| `market_hash_name` | `string \| null` | Steam Community Market name |
| `image` | `string` | Image URL |
| `original` | `object` { item_name, image_inventory } | Raw values from the game files |

## Example

A real item from the English file, with long arrays and text cut short.

```jsonc
[
  {
    id: "collectible-1000",
    name: "Operation Payback Pass",
    description: "The Operation Payback event ran from April 25th to September 2nd, 2013 and rewarded community map makers with over $180,000. This pass no longer grants access t…",
    def_index: "1000",
    rarity: {
      id: "rarity_common",
      name: "Base Grade",
      color: "#b0c3d9",
    },
    type: "Operation Pass",
    genuine: false,
    market_hash_name: "Operation Payback Pass",
    image: "https://community.akamai.steamstatic.com/economy/image/i0CoZ81Ui0m-9KwlBY1L_18myuGuq1wfhWSaZgMttyVfPaERSR0Wqmu7LAocGJai2l-lQ8ndwMWvJjSU6lt44Yn9_kDYUgjhjpny6R1L7…",
    original: {
      item_name: "#CSGO_Ticket_CommunitySeasonOneSpring2013",
      image_inventory: "econ/status_icons/community_support_pass",
    },
  },
  // 676 more
]
```
