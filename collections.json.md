# Collections

Skin collections and the items in each one.

- URL: https://raw.githubusercontent.com/ByMykel/CSGO-API/main/public/api/en/collections.json
- Other languages: replace `/en/` with another hosted language code
- Size: 1.2 MB, 110 items

## Schema

Array of objects:

| Field | Type | Description |
| --- | --- | --- |
| `id` | `string` | Unique identifier |
| `name` | `string` | Display name |
| `description` | `string \| null` | In-game description, may contain HTML |
| `release_date` | `string \| null` | Release date, can differ from the first_sale_date of the linked crate |
| `crates` | `object[]` { id, name, image } | Crates containing this item |
| `contains` | `object[]` { id, name, rarity, paint_index, image, phase } | Items that can drop |
| `image` | `string` | Image URL |
| `original` | `object` { name, image_inventory, item_name } | Raw values from the game files |

## Example

A real item from the English file, with long arrays and text cut short.

```jsonc
[
  {
    id: "collection-set-bravo-i",
    name: "The Bravo Collection",
    description: "This item was granted during Operation Bravo to celebrate the Operation's community maps.",
    release_date: "2013-09-20",
    crates: [
      {
        id: "crate-4003",
        name: "Operation Bravo Case",
        image: "https://community.akamai.steamstatic.com/economy/image/i0CoZ81Ui0m-9KwlBY1L_18myuGuq1wfhWSaZgMttyVfPaERSR0Wqmu7LAocGJKz2lu_XsnXwtmkJjSU91dh8bj7-lz1QAn4kZjf9CsVu…",
      },
    ],
    contains: [
      {
        id: "skin-2d74b85300d2",
        name: "SG 553 | Wave Spray",
        rarity: {
          id: "rarity_rare_weapon",
          name: "Mil-Spec Grade",
          color: "#4b69ff",
        },
        paint_index: "186",
        image: "https://community.akamai.steamstatic.com/economy/image/i0CoZ81Ui0m-9KwlBY1L_18myuGuq1wfhWSaZgMttyVfPaERSR0Wqmu7LAocGIGz3UqlXOLrxM-vMGmW8VNxu5Dx60noTyLimcO1qx1I_…",
      },
      {
        id: "skin-d3c029086736",
        name: "Dual Berettas | Black Limba",
        rarity: {
          id: "rarity_rare_weapon",
          name: "Mil-Spec Grade",
          color: "#4b69ff",
        },
        paint_index: "190",
        image: "https://community.akamai.steamstatic.com/economy/image/i0CoZ81Ui0m-9KwlBY1L_18myuGuq1wfhWSaZgMttyVfPaERSR0Wqmu7LAocGIGz3UqlXOLrxM-vMGmW8VNxu5Dx60noTyL0kp_0-B1Y-…",
      },
      // 13 more
    ],
    image: "https://raw.githubusercontent.com/ByMykel/counter-strike-image-tracker/main/static/panorama/images/econ/set_icons/set_bravo_i_png.png",
    original: {
      name: "#CSGO_set_bravo_i",
      image_inventory: "econ/set_icons/set_bravo_i",
    },
  },
  // 109 more
]
```
