# Trivia

Stories behind some items, like why the M4A4 Howl is Contraband.

- URL: https://raw.githubusercontent.com/ByMykel/CSGO-API/main/public/api/en/trivia.json
- Other languages: replace `/en/` with another hosted language code
- Size: 15 KB, 14 items
- Each entry is one story with all the items it's about. Use their `id` to find the full item in its own list.
- Stories without a translation are in English.

## Schema

Array of objects:

| Field | Type | Description |
| --- | --- | --- |
| `text` | `string` | The story |
| `source` | `string` | Link to where the story comes from |
| `items` | `object[]` { id, name, rarity, image } | Items the story is about |

## Example

A real item from the English file, with long arrays and text cut short.

```jsonc
[
  {
    text: "It was removed because one of its creators was also involved with the M4A4 Howl art theft. This is no longer obtainable from the Huntsman Weapon Case, but remai…",
    source: "https://steamcommunity.com/games/CSGO/announcements/detail/1751086783896069815",
    items: [
      {
        id: "skin-84742fb07c2b",
        name: "CZ75-Auto | Poison Dart",
        rarity: {
          id: "rarity_rare_weapon",
          name: "Mil-Spec Grade",
          color: "#4b69ff",
        },
        image: "https://community.akamai.steamstatic.com/economy/image/i0CoZ81Ui0m-9KwlBY1L_18myuGuq1wfhWSaZgMttyVfPaERSR0Wqmu7LAocGJKz2lu_XuWbwcuyMESA4Fdl-4nnpU7iQA3-kKnj53UO7…",
      },
      {
        id: "skin-011747eede4b",
        name: "Dual Berettas | Retribution",
        rarity: {
          id: "rarity_rare_weapon",
          name: "Mil-Spec Grade",
          color: "#4b69ff",
        },
        image: "https://community.akamai.steamstatic.com/economy/image/i0CoZ81Ui0m-9KwlBY1L_18myuGuq1wfhWSaZgMttyVfPaERSR0Wqmu7LAocGJKz2lu_XuWbwcuyMESA4Fdl-4nnpU7iQA3-kKnl8StP6…",
      },
      // 3 more
    ],
  },
  // 13 more
]
```
