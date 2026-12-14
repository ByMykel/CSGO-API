# Trivia

Items with a story behind them, like why the M4A4 Howl is Contraband.

- URL: https://raw.githubusercontent.com/ByMykel/CSGO-API/main/public/api/en/trivia.json
- Other languages: replace `/en/` with another hosted language code
- Size: 13 KB, 18 items
- Only the basics are here. Use the `id` to find the full item in its own list.
- Stories without a translation are in English.

## Schema

Array of objects:

| Field | Type | Description |
| --- | --- | --- |
| `id` | `string` | Unique identifier |
| `name` | `string` | Display name |
| `rarity` | `object` { id, name, color } | Rarity name and hex color |
| `special_notes` | `object[]` { source, text } | Trivia about the item, each with a source link |
| `image` | `string` | Image URL |

## Example

A real item from the English file, with long arrays and text cut short.

```jsonc
[
  {
    id: "skin-84742fb07c2b",
    name: "CZ75-Auto | Poison Dart",
    rarity: {
      id: "rarity_rare_weapon",
      name: "Mil-Spec Grade",
      color: "#4b69ff",
    },
    special_notes: [
      {
        source: "https://steamcommunity.com/games/CSGO/announcements/detail/1751086783896069815",
        text: "It was removed because one of its creators was also involved with the M4A4 Howl art theft. This is no longer obtainable from the Huntsman Weapon Case, but remai…",
      },
    ],
    image: "https://community.akamai.steamstatic.com/economy/image/i0CoZ81Ui0m-9KwlBY1L_18myuGuq1wfhWSaZgMttyVfPaERSR0Wqmu7LAocGJKz2lu_XuWbwcuyMESA4Fdl-4nnpU7iQA3-kKnj53UO7…",
  },
  // 17 more
]
```
