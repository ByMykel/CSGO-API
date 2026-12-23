import { describeInventory } from "./inventory.js";

export const SUMMARY = "Every Counter-Strike 2 item in plain JSON, straight from the game files.";

export const PURPOSE =
    "Use it for anything that needs CS2 item data: inventory viewers, trading sites, case opening simulators, loadout builders, Discord bots. Names, rarities, images, which case each skin drops from, all in one place and updated whenever the game is. No API key, nothing to host.";

export const TIPS = [
    "The files are big. Grab the smallest one that has what you need, and leave `all.json` and `skins_not_grouped.json` for when you really need them.",
    "Every item has an `id` like `crate-4001` or `sticker-1`. Lists point to each other through it: `skins[].crates[].id` is a `crates[].id`.",
    "`market_hash_name` is the Steam Community Market name, so you can use it to look up prices.",
    "Names and descriptions are translated. Ids and `market_hash_name` are the same in every language.",
    "`description` can have HTML in it, straight from the game files.",
];

export const ENDPOINTS = [
    {
        id: "skins",
        file: "skins.json",
        title: "Skins",
        description:
            "Every weapon, knife and glove skin. One entry per skin, with its wears and whether it comes in StatTrak or Souvenir.",
        notes: [
            "`weapon.weapon_id` and `paint_index` together identify the skin in the game files.",
            "`wears` only lists the wears the skin can actually have, based on its float range.",
            "Each Doppler and Gamma Doppler phase is its own entry, with a `phase` field.",
        ],
    },
    {
        id: "skins-not-grouped",
        file: "skins_not_grouped.json",
        title: "Skins not grouped",
        description:
            "The same skins, with one entry per wear and per StatTrak or Souvenir version. Handy when you need one row per Steam Market listing.",
        notes: [
            "`skin_id` points to the skin in `skins.json`.",
            "`market_hash_name` is the exact name used on the Steam Community Market.",
            "The Genuine P250 | X-Ray can't be sold, so its `market_hash_name` is `null`.",
        ],
    },
    {
        id: "stickers",
        file: "stickers.json",
        title: "Stickers",
        description: "Every sticker: tournament, team, player autographs and the rest.",
    },
    {
        id: "sticker-slabs",
        file: "sticker_slabs.json",
        title: "Sticker slabs",
        description: "Stickers sealed in a slab that hangs on a weapon like a charm.",
    },
    {
        id: "keychains",
        file: "keychains.json",
        title: "Keychains",
        description: "Charms you can hang on weapons.",
    },
    {
        id: "collections",
        file: "collections.json",
        title: "Collections",
        description: "Skin collections and the items in each one.",
    },
    {
        id: "crates",
        file: "crates.json",
        title: "Crates",
        description:
            "Cases, souvenir packages, capsules (sticker, autograph, patch, pin), graffiti boxes and music kit boxes.",
        notes: [
            "`contains` has the regular drops. `contains_rare` has the knives and gloves (the gold slot).",
        ],
    },
    {
        id: "keys",
        file: "keys.json",
        title: "Keys",
        description: "Case keys and which cases they open.",
    },
    {
        id: "collectibles",
        file: "collectibles.json",
        title: "Collectibles",
        description: "Coins, pins, service medals, trophies, operation passes and souvenir tokens.",
    },
    {
        id: "agents",
        file: "agents.json",
        title: "Agents",
        description: "Agents (player models) for both sides.",
    },
    {
        id: "patches",
        file: "patches.json",
        title: "Patches",
        description: "Patches you can put on agents.",
    },
    {
        id: "graffiti",
        file: "graffiti.json",
        title: "Graffiti",
        description: "Sealed graffiti. The ones that come in several colors get one entry per color.",
    },
    {
        id: "music-kits",
        file: "music_kits.json",
        title: "Music kits",
        description: "Music kits, StatTrak versions included.",
    },
    {
        id: "base-weapons",
        file: "base_weapons.json",
        title: "Base weapons",
        description: "Weapons, knives and gloves with no skin on them.",
    },
    {
        id: "highlights",
        file: "highlights.json",
        title: "Highlights",
        description:
            "Souvenir highlight charms. Each one is a round from a Major match and comes with a video and thumbnail.",
    },
    {
        id: "pets",
        file: "pets.json",
        title: "Pets",
        description:
            "Pet chickens, one entry per pet and style. Adult chickens have a `style` (their breed color), the egg and the chick don't.",
        notes: [
            "The game doesn't have inventory images for chickens, so the [image tracker](https://github.com/ByMykel/counter-strike-image-tracker) renders them from the 3D models.",
        ],
    },
    {
        id: "tools",
        file: "tools.json",
        title: "Tools",
        description: "Name tags, the StatTrak swap tool, storage units and other tools.",
    },
    {
        id: "trivia",
        file: "trivia.json",
        title: "Trivia",
        description: "Stories behind some items, like why the M4A4 Howl is Contraband.",
        notes: [
            "Each entry is one story with all the items it's about. Use their `id` to find the full item in its own list.",
            "Stories without a translation are in English.",
        ],
    },
    {
        id: "all",
        file: "all.json",
        title: "All items",
        description: "Every item from every list in a single object, keyed by `id`.",
        notes: ["This one is huge. Use the smaller lists unless you need to look up any item by `id`."],
    },
    {
        id: "inventory",
        file: "inventory.json",
        title: "Inventory",
        description:
            "A slim lookup table for matching items from a Steam inventory. Each item only has `name`, `rarity`, `marketable` and `image`.",
        badge: " ",
        describe: describeInventory,
        notes: [
            "`skins` is keyed by `weapon_id`, then `paint_index`.",
            "`pets` is keyed by `<pet_id>_<style>`, or `<pet_id>` for pets without styles.",
            "`base_weapons` only has stock guns and the Zeus x27, for weapons without a `paint_index`.",
            "Every other category is keyed by `def_index`.",
        ],
    },
];

export const FIELDS = {
    id: "Unique identifier",
    name: "Display name",
    description: "In-game description, may contain HTML",
    image: "Image URL",
    rarity: "Rarity name and hex color",
    weapon: "Weapon the item belongs to",
    category: "Inventory category",
    pattern: "Finish (paint kit)",
    min_float: "Lowest possible float",
    max_float: "Highest possible float",
    wears: "Wear names the skin can drop in",
    stattrak: "StatTrak variant exists",
    souvenir: "Souvenir variant exists",
    collections: "Collections containing this item",
    crates: "Crates containing this item",
    tournament: "Tournament information",
    team: "Team side (CT, T or both)",
    type: "Item type",
    effect: "Sticker effect (Foil, Holo, Glitter...)",
    market_hash_name: "Steam Community Market name",
    def_index: "Definition index from items_game",
    exclusive: "Exclusive item",
    genuine: "Genuine item",
    marketable: "Can be sold on the Steam Market",
    model_player: "Player model path",
    tournament_player: "Tournament player name",
    tournament_event: "Tournament event name",
    team0: "First team name",
    team1: "Second team name",
    stage: "Tournament stage",
    map: "Map name",
    video: "Video URL",
    thumbnail: "Thumbnail image URL",
    rental: "Rental crate",
    first_sale_date: "First sale date",
    release_date: "Release date, can differ from the first_sale_date of the linked crate",
    contains: "Items that can drop",
    contains_rare: "Rare special items (knives, gloves)",
    skin_id: "Id of the grouped skin in skins.json",
    wear: "Wear of this entry",
    style: "Finish style",
    original: "Raw values from the game files",
    tint: "Graffiti tint with hex color",
    color_index: "Graffiti tint index",
    icon_base: "Keychain family",
    phase: "Doppler phase",
    special_notes: "Trivia about the item, each with a source link",
    text: "The story",
    source: "Link to where the story comes from",
    items: "Items the story is about",
    player: "Player information",
    premier_season: "Premier season number",
    loot_list: "Loot list information",
    paint_index: "Paint kit index",
    legacy_model: "Uses the legacy (CS:GO) weapon model",
    levels: "Image of each upgrade level",
};
