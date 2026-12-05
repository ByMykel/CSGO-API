# Tools

Name tags, the StatTrak swap tool, storage units and other tools.

- URL: https://raw.githubusercontent.com/ByMykel/CSGO-API/main/public/api/en/tools.json
- Other languages: replace `/en/` with another hosted language code
- Size: 2 KB, 5 items

## Schema

Array of objects:

| Field | Type | Description |
| --- | --- | --- |
| `id` | `string` | Unique identifier |
| `name` | `string` | Display name |
| `description` | `string` | In-game description, may contain HTML |
| `image` | `string` | Image URL |
| `def_index` | `string` | Definition index from items_game |
| `original` | `object` { image_inventory } | Raw values from the game files |

## Example

A real item from the English file, with long arrays and text cut short.

```jsonc
[
  {
    id: "tool-1",
    name: "Name Tag",
    description: "This item will rename a weapon. A custom engraved nameplate will be applied to the weapon and viewable in game.",
    image: "https://community.akamai.steamstatic.com/economy/image/i0CoZ81Ui0m-9KwlBY1L_18myuGuq1wfhWSaZgMttyVfPaERSR0Wqmu7LAocGJG51EejH-LVxIT5Z3jCtwYt9YLw7F--F0ipzcG3pCQJ6…",
    def_index: "1200",
    original: {
      image_inventory: "econ/tools/tag",
    },
  },
  // 4 more
]
```
