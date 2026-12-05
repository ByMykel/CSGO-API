# Sticker slabs

Stickers sealed in a slab that hangs on a weapon like a charm.

- URL: https://raw.githubusercontent.com/ByMykel/CSGO-API/main/public/api/en/sticker_slabs.json
- Other languages: replace `/en/` with another hosted language code
- Size: 17.1 MB, 11,907 items

## Schema

Array of objects:

| Field | Type | Description |
| --- | --- | --- |
| `id` | `string` | Unique identifier |
| `name` | `string` | Display name |
| `description` | `string` | In-game description, may contain HTML |
| `def_index` | `string` | Definition index from items_game |
| `rarity` | `object` { id, name, color } | Rarity name and hex color |
| `special_notes` (optional) | `object[]` { source, text } | Trivia about the item, each with a source link |
| `crates` | `object[]` { id, name, image } | Crates containing this item |
| `collections` | `object[]` { id, name, image } | Collections containing this item |
| `type` | `string` | Item type |
| `market_hash_name` | `string \| null` | Steam Community Market name |
| `effect` | `string` | Sticker effect (Foil, Holo, Glitter...) |
| `tournament` (optional) | `object` { id, name } | Tournament information |
| `team` (optional) | `object` { id, tag, geo, name } | Team side (CT, T or both) |
| `player` (optional) | `object` { id, name, code, dob, geo } | Player information |
| `image` | `string` | Image URL |
| `original` | `object` { name, image_inventory } | Raw values from the game files |

## Example

A real item from the English file, with long arrays and text cut short.

```jsonc
[
  {
    id: "sticker_slab-380",
    name: "Sticker Slab | pronax | Cologne 2015",
    description: "The sticker is safely sealed in this slab. You can return the sticker to your inventory at any time by cracking open and discarding this slab.<br><br>This charm…",
    def_index: "380",
    rarity: {
      id: "rarity_rare",
      name: "High Grade",
      color: "#4b69ff",
    },
    crates: [
      {
        id: "crate-4115",
        name: "Autograph Capsule | Fnatic | Cologne 2015",
        image: "https://community.akamai.steamstatic.com/economy/image/i0CoZ81Ui0m-9KwlBY1L_18myuGuq1wfhWSaZgMttyVfPaERSR0Wqmu7LAocGJKz2lu_XsnXwtmkJjSU6lp684nxuAm2FCL3kJf09CEVv…",
      },
    ],
    collections: [],
    type: "Autograph",
    market_hash_name: "Sticker Slab | pronax | Cologne 2015",
    effect: "Other",
    tournament: {
      id: 7,
      name: "2015 ESL One Cologne",
    },
    team: {
      id: 6,
      tag: "Fntc",
      geo: "SE",
      name: "Fnatic",
    },
    player: {
      id: 9419182,
      name: "pronax",
      code: "pronax",
      dob: "1991-06-24",
      geo: "SE",
    },
    image: "https://community.akamai.steamstatic.com/economy/image/i0CoZ81Ui0m-9KwlBY1L_18myuGuq1wfhWSaZgMttyVfPaERSR0Wqmu7LAocGJai0ki7VeTHjMmuOXSQ61MnpNahpUruRiLhjJnu_Dpkv…",
    original: {
      name: "eslcologne2015_signature_pronax",
      image_inventory: "econ/stickers/cologne2015/sig_pronax_1355_37",
    },
  },
  // 11,906 more
]
```
