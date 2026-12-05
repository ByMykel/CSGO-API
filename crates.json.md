# Crates

Cases, souvenir packages, capsules (sticker, autograph, patch, pin), graffiti boxes and music kit boxes.

- URL: https://raw.githubusercontent.com/ByMykel/CSGO-API/main/public/api/en/crates.json
- Other languages: replace `/en/` with another hosted language code
- Size: 7.8 MB, 485 items
- `contains` has the regular drops. `contains_rare` has the knives and gloves (the gold slot).

## Schema

Array of objects:

| Field | Type | Description |
| --- | --- | --- |
| `id` | `string` | Unique identifier |
| `name` | `string` | Display name |
| `description` | `string \| null` | In-game description, may contain HTML |
| `def_index` | `string` | Definition index from items_game |
| `type` | `string \| null` | Item type |
| `first_sale_date` | `string \| null` | First sale date |
| `rarity` | `object` { id, name, color } | Rarity name and hex color |
| `contains` | `object[]` { id, name, rarity, paint_index, image } | Items that can drop |
| `contains_rare` | `object[]` { id, name, rarity, paint_index, phase, image } | Rare special items (knives, gloves) |
| `special_notes` (optional) | `object[]` { source, text } | Trivia about the item, each with a source link |
| `market_hash_name` | `string \| null` | Steam Community Market name |
| `rental` | `boolean` | Rental crate |
| `image` | `string` | Image URL |
| `model_player` | `string \| null` | Player model path |
| `loot_list` | `object \| null` { name, footer, image } | Loot list information |
| `original` | `object` { item_name, image_inventory } | Raw values from the game files |

## Example

A real item from the English file, with long arrays and text cut short.

```jsonc
[
  {
    id: "crate-4017",
    name: "Huntsman Weapon Case",
    description: null,
    def_index: "4017",
    type: "Case",
    first_sale_date: "2014/06/11",
    rarity: {
      id: "rarity_common",
      name: "Base Grade",
      color: "#b0c3d9",
    },
    contains: [
      {
        id: "skin-bc677a3996cc",
        name: "Tec-9 | Isaac",
        rarity: {
          id: "rarity_rare_weapon",
          name: "Mil-Spec Grade",
          color: "#4b69ff",
        },
        paint_index: "303",
        image: "https://community.akamai.steamstatic.com/economy/image/i0CoZ81Ui0m-9KwlBY1L_18myuGuq1wfhWSaZgMttyVfPaERSR0Wqmu7LAocGIGz3UqlXOLrxM-vMGmW8VNxu5Dx60noTyLlm5W5wiFO0…",
      },
      {
        id: "skin-6d203a8fcdb1",
        name: "SSG 08 | Slashed",
        rarity: {
          id: "rarity_rare_weapon",
          name: "Mil-Spec Grade",
          color: "#4b69ff",
        },
        paint_index: "304",
        image: "https://community.akamai.steamstatic.com/economy/image/i0CoZ81Ui0m-9KwlBY1L_18myuGuq1wfhWSaZgMttyVfPaERSR0Wqmu7LAocGIGz3UqlXOLrxM-vMGmW8VNxu5Dx60noTyLijZGwpR1Y-…",
      },
      // 13 more
    ],
    contains_rare: [
      {
        id: "skin-vanilla-weapon_knife_tactical",
        name: "★ Huntsman Knife",
        rarity: {
          id: "rarity_ancient_weapon",
          name: "Covert",
          color: "#eb4b4b",
        },
        paint_index: null,
        phase: null,
        image: "https://community.akamai.steamstatic.com/economy/image/i0CoZ81Ui0m-9KwlBY1L_18myuGuq1wfhWSaZgMttyVfPaERSR0Wqmu7LAocGJKz2lu_XuWbwcuyMESA4Fdl-4nnpU7iQA3-kKnr8ytd6…",
      },
      {
        id: "skin-85ba0d17a1f9",
        name: "★ Huntsman Knife | Fade",
        rarity: {
          id: "rarity_ancient_weapon",
          name: "Covert",
          color: "#eb4b4b",
        },
        paint_index: "38",
        image: "https://community.akamai.steamstatic.com/economy/image/i0CoZ81Ui0m-9KwlBY1L_18myuGuq1wfhWSaZgMttyVfPaERSR0Wqmu7LAocGIGz3UqlXOLrxM-vMGmW8VNxu5Dx60noTyL6kJ_m-B1P7…",
      },
      // 11 more
    ],
    special_notes: [
      {
        source: "https://steamcommunity.com/games/CSGO/announcements/detail/1751086783896069815",
        text: "Some skins (M4A4 Howl, USP-S Orion, MAC-10 Curse, CZ75-Auto Poison Dart, Dual Berettas Retribution and P90 Desert Warfare) were removed and replaced for others …",
      },
    ],
    market_hash_name: "Huntsman Weapon Case",
    rental: true,
    image: "https://community.akamai.steamstatic.com/economy/image/i0CoZ81Ui0m-9KwlBY1L_18myuGuq1wfhWSaZgMttyVfPaERSR0Wqmu7LAocGJKz2lu_XsnXwtmkJjSU91dh8bj35VTqVBP4io_frmxY6…",
    model_player: "models/props/crates/csgo_drop_crate_huntsman.vmdl",
    loot_list: {
      name: "★ Huntsman Knife ★",
      footer: "or an Exceedingly Rare Huntsman Knife!",
      image: "https://raw.githubusercontent.com/ByMykel/counter-strike-image-tracker/main/static/panorama/images/econ/weapon_cases/crate_community_3_rare_item_png.png",
    },
    original: {
      item_name: "#CSGO_crate_community_3",
      image_inventory: "econ/weapon_cases/crate_community_3",
    },
  },
  // 484 more
]
```
