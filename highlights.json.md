# Highlights

Souvenir highlight charms. Each one is a round from a Major match and comes with a video and thumbnail.

- URL: https://raw.githubusercontent.com/ByMykel/CSGO-API/main/public/api/en/highlights.json
- Other languages: replace `/en/` with another hosted language code
- Size: 1.0 MB, 926 items

## Schema

Array of objects:

| Field | Type | Description |
| --- | --- | --- |
| `id` | `string` | Unique identifier |
| `def_index` | `string` | Definition index from items_game |
| `name` | `string` | Display name |
| `description` | `string` | In-game description, may contain HTML |
| `tournament_event` | `string` | Tournament event name |
| `team0` | `string` | First team name |
| `team1` | `string` | Second team name |
| `stage` | `string` | Tournament stage |
| `tournament_player` | `string \| null` | Tournament player name |
| `type` | `string` | Item type |
| `map` | `string` | Map name |
| `market_hash_name` | `string` | Steam Community Market name |
| `image` | `string` | Image URL |
| `video` | `string` | Video URL |
| `thumbnail` | `string` | Thumbnail image URL |
| `original` | `object` { id, image_inventory } | Raw values from the game files |

## Example

A real item from the English file, with long arrays and text cut short.

```jsonc
[
  {
    id: "highlight-1",
    def_index: "1",
    name: "Souvenir Charm | Austin 2025 Highlight | chopper Double Kill",
    description: "chopper gets a double kill on the A-site defense from Balcony on Mirage.",
    tournament_event: "Austin 2025",
    team0: "Team Spirit",
    team1: "MOUZ",
    stage: "Quarterfinal",
    tournament_player: "chopper",
    type: "player",
    map: "de_mirage",
    market_hash_name: "Souvenir Charm | Austin 2025 Highlight | chopper Double Kill",
    image: "https://community.akamai.steamstatic.com/economy/image/i0CoZ81Ui0m-9KwlBY1L_18myuGuq1wfhWSaZgMttyVfPaERSR0Wqmu7LAocGI6zwki4Uf_a0IWgIGjFtQQgu4z31VjyUk-hzMOu-3APt…",
    video: "https://cdn.steamstatic.com/apps/csgo/videos/highlightreels/024/081v106_005/024_081v106_005_de_mirage_aus2025_chopper2kvsmouzonmirage1_ww_1080p.webm",
    thumbnail: "https://raw.githubusercontent.com/ByMykel/counter-strike-image-tracker/refs/heads/main/static/highlightreels/ww/1.webp",
    original: {
      id: "aus2025_chopper2kvsmouzonmirage1",
      image_inventory: "econ/keychains/aus2025/kc_aus2025",
    },
  },
  // 925 more
]
```
