# Pets

Pet chickens, one entry per pet and style. Adult chickens have a `style` (their breed color), the egg and the chick don't.

- URL: https://raw.githubusercontent.com/ByMykel/CSGO-API/main/public/api/en/pets.json
- Other languages: replace `/en/` with another hosted language code
- Size: 20 KB, 36 items
- The game doesn't have inventory images for chickens, so the [image tracker](https://github.com/ByMykel/counter-strike-image-tracker) renders them from the 3D models.

## Schema

Array of objects:

| Field | Type | Description |
| --- | --- | --- |
| `id` | `string` | Unique identifier |
| `pet_id` | `string` | pet id |
| `style` | `number \| null` | Finish style |
| `name` | `string` | Display name |
| `description` | `string \| null` | In-game description, may contain HTML |
| `breed` | `string \| null` | breed |
| `color` | `string \| null` | color |
| `rarity` | `object` { id, name, color } | Rarity name and hex color |
| `image` | `string` | Image URL |
| `original` | `object` { name, loc_name, pedestal_display_model, image_inventory, material } | Raw values from the game files |

## Example

A real item from the English file, with long arrays and text cut short.

```jsonc
[
  {
    id: "pet-3_1",
    pet_id: "3",
    style: 1,
    name: "Pet Chicken | Catalana (Tan)",
    description: null,
    breed: "Catalana",
    color: "Tan",
    rarity: {
      id: "rarity_rare",
      name: "High Grade",
      color: "#4b69ff",
    },
    image: "https://raw.githubusercontent.com/ByMykel/counter-strike-image-tracker/refs/heads/main/static/pets/chicken_catalan_tan.png",
    original: {
      name: "chicken_catalana_01",
      loc_name: "#pet_chicken",
      pedestal_display_model: "models/chicken/chicken.vmdl",
      image_inventory: null,
      material: "chicken_catalan_tan",
    },
  },
  // 35 more
]
```
