# Patches

Patches you can put on agents.

- URL: https://raw.githubusercontent.com/ByMykel/CSGO-API/main/public/api/en/patches.json
- Other languages: replace `/en/` with another hosted language code
- Size: 78 KB, 112 items

## Schema

Array of objects:

| Field | Type | Description |
| --- | --- | --- |
| `id` | `string` | Unique identifier |
| `name` | `string` | Display name |
| `description` | `string` | In-game description, may contain HTML |
| `def_index` | `string` | Definition index from items_game |
| `rarity` | `object` { id, name, color } | Rarity name and hex color |
| `market_hash_name` | `string` | Steam Community Market name |
| `image` | `string` | Image URL |
| `original` | `object` { name, image_inventory } | Raw values from the game files |

## Example

A real item from the English file, with long arrays and text cut short.

```jsonc
[
  {
    id: "patch-4550",
    name: "Patch | Crazy Banana",
    description: "This patch can be applied to any agent you own. Once applied, it can be removed but not recovered.<br><br><i>Agent for scale</i>",
    def_index: "4550",
    rarity: {
      id: "rarity_mythical",
      name: "Remarkable",
      color: "#8847ff",
    },
    market_hash_name: "Patch | Crazy Banana",
    image: "https://community.akamai.steamstatic.com/economy/image/i0CoZ81Ui0m-9KwlBY1L_18myuGuq1wfhWSaZgMttyVfPaERSR0Wqmu7LAocGJW3z0i4VeWbwMuyMCvGqkZ04IT81VvmTxz_n9ixpXoPu…",
    original: {
      name: "patch_banana",
      image_inventory: "econ/patches/case01/patch_banana",
    },
  },
  // 111 more
]
```
