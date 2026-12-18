# Tools

Name tags, the StatTrak swap tool, storage units and other tools.

- URL: https://raw.githubusercontent.com/ByMykel/CSGO-API/main/public/api/en/tools.json
- Other languages: replace `/en/` with another hosted language code
- Size: 4 KB, 8 items

## Schema

Array of objects:

| Field | Type | Description |
| --- | --- | --- |
| `id` | `string` | Unique identifier |
| `name` | `string` | Display name |
| `description` | `string` | In-game description, may contain HTML |
| `image` | `string` | Image URL |
| `def_index` | `string` | Definition index from items_game |
| `levels` (optional) | `object[]` { level, image } | Image of each upgrade level |
| `original` | `object` { image_inventory } | Raw values from the game files |

## Example

A real item from the English file, with long arrays and text cut short.

```jsonc
[
  {
    id: "tool-6",
    name: "Chicken Feed",
    description: "Feed your pet to keep it around.",
    image: "https://cdn.steamstatic.com/apps/730/icons/econ/pets/chicken_feed_bag.99059f52b35728e12a15201dc4b31bece9b290d0.png",
    def_index: "4949",
    levels: [
      {
        level: 1,
        image: "https://raw.githubusercontent.com/ByMykel/counter-strike-image-tracker/main/static/panorama/images/econ/pets/chicken_feed_bag_1_png.png",
      },
      {
        level: 2,
        image: "https://raw.githubusercontent.com/ByMykel/counter-strike-image-tracker/main/static/panorama/images/econ/pets/chicken_feed_bag_2_png.png",
      },
      // 1 more
    ],
    original: {
      image_inventory: "econ/pets/chicken_feed_bag",
    },
  },
  // 7 more
]
```
