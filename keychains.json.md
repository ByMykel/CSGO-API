# Keychains

Charms you can hang on weapons.

- URL: https://raw.githubusercontent.com/ByMykel/CSGO-API/main/public/api/en/keychains.json
- Other languages: replace `/en/` with another hosted language code
- Size: 78 KB, 78 items

## Schema

Array of objects:

| Field | Type | Description |
| --- | --- | --- |
| `id` | `string` | Unique identifier |
| `name` | `string` | Display name |
| `description` | `string` | In-game description, may contain HTML |
| `def_index` | `string` | Definition index from items_game |
| `icon_base` | `string` | Keychain family |
| `rarity` | `object` { id, name, color } | Rarity name and hex color |
| `collections` | `object[]` { id, name, image } | Collections containing this item |
| `market_hash_name` | `string` | Steam Community Market name |
| `image` | `string` | Image URL |
| `original` | `object` { loc_name, image_inventory } | Raw values from the game files |

## Example

A real item from the English file, with long arrays and text cut short.

```jsonc
[
  {
    id: "keychain-1",
    name: "Charm | Lil' Ava",
    description: "This charm can be attached to any weapon you own. Each attached charm can be detached by using a Charm Detachment. Detached charms will be returned to your inve…",
    def_index: "1",
    icon_base: "kc_missinglink",
    rarity: {
      id: "rarity_rare",
      name: "High Grade",
      color: "#4b69ff",
    },
    collections: [
      {
        id: "collection-set-kc-missinglink",
        name: "Missing Link Charm Collection",
        image: "https://raw.githubusercontent.com/ByMykel/counter-strike-image-tracker/main/static/panorama/images/econ/set_icons/set_kc_missinglink_png.png",
      },
    ],
    market_hash_name: "Charm | Lil' Ava",
    image: "https://community.akamai.steamstatic.com/economy/image/i0CoZ81Ui0m-9KwlBY1L_18myuGuq1wfhWSaZgMttyVfPaERSR0Wqmu7LAocGI6zwki4Uf_a0IWsPGiE7Fhy-I764RbsQiL8l4Xz9Cxc4…",
    original: {
      loc_name: "#keychain_kc_missinglink_ava",
      image_inventory: "econ/keychains/missinglink/kc_missinglink_ava",
    },
  },
  // 77 more
]
```
