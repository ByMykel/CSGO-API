# Keys

Case keys and which cases they open.

- URL: https://raw.githubusercontent.com/ByMykel/CSGO-API/main/public/api/en/keys.json
- Other languages: replace `/en/` with another hosted language code
- Size: 33 KB, 39 items

## Schema

Array of objects:

| Field | Type | Description |
| --- | --- | --- |
| `id` | `string` | Unique identifier |
| `name` | `string` | Display name |
| `description` | `string` | In-game description, may contain HTML |
| `def_index` | `string` | Definition index from items_game |
| `crates` | `object[]` { id, name, image } | Crates containing this item |
| `market_hash_name` | `string \| null` | Steam Community Market name |
| `marketable` | `boolean` | Can be sold on the Steam Market |
| `image` | `string` | Image URL |
| `original` | `object` { item_name, image_inventory } | Raw values from the game files |

## Example

A real item from the English file, with long arrays and text cut short.

```jsonc
[
  {
    id: "key-1203",
    name: "CS:GO Case Key",
    description: "This key will open any Valve Series Weapon Case. Non-Valve Series cases (e.g. eSports Case) require their own key to open.",
    def_index: "1203",
    crates: [
      {
        id: "crate-4001",
        name: "CS:GO Weapon Case",
        image: "https://community.akamai.steamstatic.com/economy/image/i0CoZ81Ui0m-9KwlBY1L_18myuGuq1wfhWSaZgMttyVfPaERSR0Wqmu7LAocGJKz2lu_XsnXwtmkJjSU91dh8bji61XxRCKg0MSz_nUDv…",
      },
      {
        id: "crate-4003",
        name: "Operation Bravo Case",
        image: "https://community.akamai.steamstatic.com/economy/image/i0CoZ81Ui0m-9KwlBY1L_18myuGuq1wfhWSaZgMttyVfPaERSR0Wqmu7LAocGJKz2lu_XsnXwtmkJjSU91dh8bj7-lz1QAn4kZjf9CsVu…",
      },
      // 2 more
    ],
    market_hash_name: "CS:GO Case Key",
    marketable: true,
    image: "https://community.akamai.steamstatic.com/economy/image/i0CoZ81Ui0m-9KwlBY1L_18myuGuq1wfhWSaZgMttyVfPaERSR0Wqmu7LAocGJG51EejH-HRwtquO0SU5EVwy4zx8xe1EU_3yZfj_HEM7…",
    original: {
      item_name: "#CSGO_Tool_WeaponCase_Key",
      image_inventory: "econ/tools/weapon_case_key",
    },
  },
  // 38 more
]
```
