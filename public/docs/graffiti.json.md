# Graffiti

Sealed graffiti. The ones that come in several colors get one entry per color.

- URL: https://raw.githubusercontent.com/ByMykel/CSGO-API/main/public/api/en/graffiti.json
- Other languages: replace `/en/` with another hosted language code
- Size: 1.9 MB, 2,144 items

## Schema

Array of objects:

| Field | Type | Description |
| --- | --- | --- |
| `id` | `string` | Unique identifier |
| `name` | `string` | Display name |
| `description` | `string` | In-game description, may contain HTML |
| `def_index` | `string` | Definition index from items_game |
| `color_index` (optional) | `number` | Graffiti tint index |
| `tint` | `object \| null` { id, name, hex_color } | Graffiti tint with hex color |
| `rarity` | `object` { id, name, color } | Rarity name and hex color |
| `special_notes` (optional) | `object[]` { source, text } | Trivia about the item, each with a source link |
| `crates` | `object[]` { id, name, image } | Crates containing this item |
| `market_hash_name` | `string \| null` | Steam Community Market name |
| `image` | `string` | Image URL |
| `original` | `object` { name, image_inventory, item_name } | Raw values from the game files |

## Example

A real item from the English file, with long arrays and text cut short.

```jsonc
[
  {
    id: "graffiti-1697_1",
    name: "Sealed Graffiti | X-Axes (Brick Red)",
    description: "This is a sealed container of a graffiti pattern. Once this graffiti pattern is unsealed, it will provide you with enough charges to apply the graffiti pattern …",
    def_index: "1697",
    color_index: 1,
    tint: {
      id: "brick_red",
      name: "Brick Red",
      hex_color: "#874444",
    },
    rarity: {
      id: "rarity_common",
      name: "Base Grade",
      color: "#b0c3d9",
    },
    crates: [],
    market_hash_name: "Sealed Graffiti | X-Axes (Brick Red)",
    image: "https://community.akamai.steamstatic.com/economy/image/IzMF03bi9WpSBq-S-ekoE33L-iLqGFHVaU25ZzQNQcXdB2ozio1RrlIWFK3UfvMYB8UsvjiMXojflsZalyxSh31CIyHz2GZ-KuFpPsrTz…",
    original: {
      item_name: "#SprayKit_std_axes_crossed",
      image_inventory: "econ/stickers/default/axes_crossed_1",
    },
  },
  // 2,143 more
]
```
