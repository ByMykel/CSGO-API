# Agents

Agents (player models) for both sides.

- URL: https://raw.githubusercontent.com/ByMykel/CSGO-API/main/public/api/en/agents.json
- Other languages: replace `/en/` with another hosted language code
- Size: 86 KB, 63 items

## Schema

Array of objects:

| Field | Type | Description |
| --- | --- | --- |
| `id` | `string` | Unique identifier |
| `name` | `string` | Display name |
| `description` | `string` | In-game description, may contain HTML |
| `def_index` | `string` | Definition index from items_game |
| `rarity` | `object` { id, name, color } | Rarity name and hex color |
| `collections` | `object[]` { id, name, image } | Collections containing this item |
| `team` | `object` { id, name } | Team side (CT, T or both) |
| `market_hash_name` | `string` | Steam Community Market name |
| `image` | `string` | Image URL |
| `model_player` | `string` | Player model path |
| `original` | `object` { name, image_inventory } | Raw values from the game files |

## Example

A real item from the English file, with long arrays and text cut short.

```jsonc
[
  {
    id: "agent-4613",
    name: "Bloody Darryl The Strapped | The Professionals",
    description: "Before he was leader of the heist gang 'The Professionals' Sir Bloody Darryl was more simply called, Bloody Darryl. Still your friendly neighborhood psychopath …",
    def_index: "4613",
    rarity: {
      id: "rarity_legendary_character",
      name: "Superior",
      color: "#d32ce6",
    },
    collections: [
      {
        id: "collection-set-op11-characters",
        name: "Operation Riptide Agents",
        image: "https://raw.githubusercontent.com/ByMykel/counter-strike-image-tracker/main/static/panorama/images/econ/set_icons/set_op11_characters_png.png",
      },
    ],
    team: {
      id: "terrorists",
      name: "Terrorist",
    },
    market_hash_name: "Bloody Darryl The Strapped | The Professionals",
    image: "https://community.akamai.steamstatic.com/economy/image/i0CoZ81Ui0m-9KwlBY1L_18myuGuq1wfhWSaZgMttyVfPaERSR0Wqmu7LAocGIa-2lmxU-LR0dnuNm6E8Vl45Iv181z1fgn8oYby8iRe_…",
    model_player: "agents/models/tm_professional/tm_professional_varf5.vmdl",
    original: {
      name: "customplayer_tm_professional_varf5",
      image_inventory: "econ/characters/customplayer_tm_professional_varf5",
    },
  },
  // 62 more
]
```
