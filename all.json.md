# All items

Every item from every list in a single object, keyed by `id`.

- URL: https://raw.githubusercontent.com/ByMykel/CSGO-API/main/public/api/en/all.json
- Other languages: replace `/en/` with another hosted language code
- Size: 84.7 MB, 51,352 items
- This one is huge. Use the smaller lists unless you need to look up any item by `id`.

## Schema

An object keyed by item `id`. Each item looks the same as it does in its own list.

## Example

A real item from the English file, with long arrays and text cut short.

```jsonc
{
  "skin-84742fb07c2b_0_st": {
    id: "skin-84742fb07c2b_0_st",
    skin_id: "skin-84742fb07c2b",
    name: "StatTrak™ CZ75-Auto | Poison Dart (Factory New)",
    description: "<span style='color:#99ccff;'>This item features StatTrak™ technology, which tracks certain statistics when equipped by its owner.</span><br/><br/><span style='c…",
    weapon: {
      id: "weapon_cz75a",
      weapon_id: 63,
      name: "CZ75-Auto",
    },
    category: {
      id: "csgo_inventory_weapon_category_pistols",
      name: "Pistols",
    },
    pattern: {
      id: "am_nitrogen",
      name: "Poison Dart",
    },
    min_float: 0,
    max_float: 0.7,
    wear: {
      id: "SFUI_InvTooltip_Wear_Amount_0",
      name: "Factory New",
    },
    stattrak: true,
    souvenir: false,
    genuine: false,
    paint_index: "315",
    rarity: {
      id: "rarity_rare_weapon",
      name: "Mil-Spec Grade",
      color: "#4b69ff",
    },
    market_hash_name: "StatTrak™ CZ75-Auto | Poison Dart (Factory New)",
    special_notes: [
      {
        source: "https://steamcommunity.com/games/CSGO/announcements/detail/1751086783896069815",
        text: "It was removed because one of its creators was also involved with the M4A4 Howl art theft. This is no longer obtainable from the Huntsman Weapon Case, but remai…",
      },
    ],
    team: {
      id: "both",
      name: "Both Teams",
    },
    style: {
      id: 5,
      name: "Anodized Multicolored",
      url: "https://www.counter-strike.net/workshop/workshopfinishes#anodizedmulticolored",
    },
    legacy_model: true,
    image: "https://community.akamai.steamstatic.com/economy/image/i0CoZ81Ui0m-9KwlBY1L_18myuGuq1wfhWSaZgMttyVfPaERSR0Wqmu7LAocGJKz2lu_XuWbwcuyMESA4Fdl-4nnpU7iQA3-kKnj53UO7…",
    original: {
      name: "weapon_cz75a",
      image_inventory: "econ/default_generated/weapon_cz75a_am_nitrogen_light",
    },
  },
  // 51,351 more ids
}
```
