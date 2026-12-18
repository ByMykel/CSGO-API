# Inventory

A slim lookup table for matching items from a Steam inventory. Each item only has `name`, `rarity`, `marketable` and `image`.

- URL: https://raw.githubusercontent.com/ByMykel/CSGO-API/main/public/api/en/inventory.json
- Other languages: replace `/en/` with another hosted language code
- Size: 11.6 MB, 28,734 entries
- `skins` is keyed by `weapon_id`, then `paint_index`.
- `pets` is keyed by `<pet_id>_<style>`, or `<pet_id>` for pets without styles.
- `base_weapons` only has stock guns and the Zeus x27, for weapons without a `paint_index`.
- Every other category is keyed by `def_index`.

## Schema

Top level categories:

| Field | Type | Description |
| --- | --- | --- |
| `skins` | `object` | Keyed by weapon_id, then paint_index |
| `crates` | `object` | Keyed by def_index |
| `collectibles` | `object` | Keyed by def_index |
| `stickers` | `object` | Keyed by def_index |
| `graffiti` | `object` | Keyed by def_index |
| `music_kits` | `object` | Keyed by def_index |
| `keychains` | `object` | Keyed by def_index |
| `highlights` | `object` | Keyed by def_index |
| `agents` | `object` | Keyed by def_index |
| `patches` | `object` | Keyed by def_index |
| `keys` | `object` | Keyed by def_index |
| `sticker_slabs` | `object` | Keyed by def_index |
| `tools` | `object` | Keyed by def_index |
| `pets` | `object` | Keyed by <pet_id>_<style> |
| `base_weapons` | `object` | Keyed by def_index |

Each item:

| Field | Type | Description |
| --- | --- | --- |
| `name` | `string` | Display name |
| `rarity` | `object` { id, name, color } | Rarity name and hex color |
| `marketable` | `boolean` | Can be sold on the Steam Market |
| `image` | `string` | Image URL |

## Example

A real item from the English file, with long arrays and text cut short.

```jsonc
{
  skins: {
    "1": {
      "17": {
        name: "Desert Eagle | Urban DDPAT",
        rarity: {
          id: "rarity_uncommon_weapon",
          name: "Industrial Grade",
          color: "#5e98d9",
        },
        marketable: true,
        image: "https://community.akamai.steamstatic.com/economy/image/i0CoZ81Ui0m-9KwlBY1L_18myuGuq1wfhWSaZgMttyVfPaERSR0Wqmu7LAocGIGz3UqlXOLrxM-vMGmW8VNxu5Dx60noTyL1m5fn8Sdk5…",
      },
      // more paint_index keys
    },
    // more weapon_id keys
  },
  crates: {
    "1210": {
      name: "Gift Package",
      rarity: {
        id: "rarity_common",
        name: "Base Grade",
        color: "#b0c3d9",
      },
      marketable: true,
      image: "https://community.akamai.steamstatic.com/economy/image/i0CoZ81Ui0m-9KwlBY1L_18myuGuq1wfhWSaZgMttyVfPaERSR0Wqmu7LAocGJKz2lu_XsnXwtmkJjSQ7FBhpZf460DiU1P1yZfmrSEMu…",
    },
    // more def_index keys
  },
  // 13 more categories
}
```
