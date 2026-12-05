# Music kits

Music kits, StatTrak versions included.

- URL: https://raw.githubusercontent.com/ByMykel/CSGO-API/main/public/api/en/music_kits.json
- Other languages: replace `/en/` with another hosted language code
- Size: 247 KB, 207 items

## Schema

Array of objects:

| Field | Type | Description |
| --- | --- | --- |
| `id` | `string` | Unique identifier |
| `name` | `string` | Display name |
| `description` | `string` | In-game description, may contain HTML |
| `def_index` | `string` | Definition index from items_game |
| `rarity` | `object` { id, name, color } | Rarity name and hex color |
| `market_hash_name` | `string \| null` | Steam Community Market name |
| `exclusive` | `boolean` | Exclusive item |
| `image` | `string` | Image URL |
| `original` | `object` { name, image_inventory } | Raw values from the game files |

## Example

A real item from the English file, with long arrays and text cut short.

```jsonc
[
  {
    id: "music_kit-3",
    name: "Music Kit | Daniel Sadowski, Crimson Assault",
    description: "This Music Kit will replace all of the music in the game and is shareable with anyone you are playing with. It also includes an MVP Anthem that plays for everyo…",
    def_index: "3",
    rarity: {
      id: "rarity_rare",
      name: "High Grade",
      color: "#4b69ff",
    },
    market_hash_name: "Music Kit | Daniel Sadowski, Crimson Assault",
    exclusive: false,
    image: "https://community.akamai.steamstatic.com/economy/image/i0CoZ81Ui0m-9KwlBY1L_18myuGuq1wfhWSaZgMttyVfPaERSR0Wqmu7LAocGIijyEKzb_3d19nuMXqZ7FN554bw5U70ShTOzseu_HBZ6…",
    original: {
      name: "danielsadowski_01",
      image_inventory: "econ/music_kits/danielsadowski_01",
    },
  },
  // 206 more
]
```
