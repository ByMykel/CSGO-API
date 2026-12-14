import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";
import { LANGUAGES_URL } from "../constants.js";

const __filename = fileURLToPath(import.meta.url);
const ROOT = path.join(path.dirname(__filename), "..");
const API_DIR = path.join(ROOT, "public", "api");
const DOCS_DIR = path.join(ROOT, "public", "docs");

const RAW_BASE = "https://raw.githubusercontent.com/ByMykel/CSGO-API/main/public/api";
const DOCS_URL = "https://bymykel.github.io/CSGO-API";
const REPO_URL = "https://github.com/ByMykel/CSGO-API";
const SAMPLE_LANG = "en";
const CONTRIBUTORS_CACHE = path.join(DOCS_DIR, "contributors.json");

const endpoints = [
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
        kind: "keyed",
        notes: ["This one is huge. Use the smaller lists unless you need to look up any item by `id`."],
    },
    {
        id: "inventory",
        file: "inventory.json",
        title: "Inventory",
        description:
            "A slim lookup table for matching items from a Steam inventory. Each item only has `name`, `rarity`, `marketable` and `image`.",
        kind: "inventory",
        notes: [
            "`skins` is keyed by `weapon_id`, then `paint_index`.",
            "`pets` is keyed by `<pet_id>_<style>`, or `<pet_id>` for pets without styles.",
            "`base_weapons` only has stock guns and the Zeus x27, for weapons without a `paint_index`.",
            "Every other category is keyed by `def_index`.",
        ],
    },
];

const FIELD_DESCRIPTIONS = {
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

// ---------- helpers ----------

const read = (lang, file) => JSON.parse(fs.readFileSync(path.join(API_DIR, lang, file), "utf8"));

const escapeHtml = s =>
    String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");

// Turns `code` and [text](url) from the endpoint config into HTML
const inlineMd = s =>
    escapeHtml(s)
        .replace(/`([^`]+)`/g, "<code>$1</code>")
        .replace(/\[([^\]]+)\]\(([^)]+)\)/g, '<a href="$2" target="_blank" rel="noopener">$1</a>');

const formatSize = bytes => {
    if (bytes >= 1e6) return `${(bytes / 1e6).toFixed(1)} MB`;
    return `${Math.max(1, Math.round(bytes / 1e3))} KB`;
};

const formatCount = n => n.toLocaleString("en-US");

const typeOf = v => (v === null ? "null" : Array.isArray(v) ? "array" : typeof v);

// ---------- schema inference ----------

// Walks every item so fields that are null or missing on the first item still get the right type
function collectFields(items) {
    const keys = [];
    const info = {};

    for (const item of items) {
        let previous = null;

        for (const [key, value] of Object.entries(item)) {
            if (!(key in info)) {
                // Keep optional fields next to the field they follow in the item
                keys.splice(previous === null ? 0 : keys.indexOf(previous) + 1, 0, key);
                info[key] = {
                    types: new Set(),
                    elemTypes: new Set(),
                    sub: new Set(),
                    nullable: false,
                    count: 0,
                };
            }

            const f = info[key];
            f.count++;
            if (value === null) f.nullable = true;
            else f.types.add(typeOf(value));

            const nested = Array.isArray(value) ? value : [value];
            for (const v of nested) {
                if (Array.isArray(value) && v !== undefined) f.elemTypes.add(typeOf(v));
                if (v && typeof v === "object" && !Array.isArray(v))
                    Object.keys(v).forEach(k => f.sub.add(k));
            }

            previous = key;
        }
    }

    return keys.map(key => {
        const f = info[key];
        const types = [...f.types];
        const sub = [...f.sub];
        const shape = sub.length ? `{ ${sub.join(", ")} }` : "";

        const parts = (types.length ? types : ["string"]).map(t => {
            if (t === "array") {
                const elem = [...f.elemTypes].filter(e => e !== "null").join("|") || "any";
                return elem === "object" ? "object[]" : `${elem}[]`;
            }
            return t;
        });
        if (f.nullable) parts.push("null");

        return {
            key,
            type: parts.join(" | "),
            baseType: types[0] || "null",
            shape,
            optional: f.count < items.length,
            description: FIELD_DESCRIPTIONS[key] || key.replace(/_/g, " "),
        };
    });
}

// Picks the most filled-in item so the example shows as many fields as possible
function pickSample(items) {
    const score = item =>
        Object.values(item).filter(v => v !== null && v !== false && !(Array.isArray(v) && v.length === 0))
            .length;
    return items.reduce((best, item) => (score(item) > score(best) ? item : best), items[0]);
}

// ---------- example printer ----------

const MORE = Symbol("more");
const MAX_ARRAY = 2;
const MAX_STRING = 160;

// Prints a JS-ish view of the value. `wrap` decides between HTML spans and plain text.
function printValue(value, wrap, indent = 0) {
    const pad = "  ".repeat(indent + 1);
    const end = "  ".repeat(indent);

    if (value === null) return wrap("null", "null");
    if (typeof value === "boolean") return wrap("bool", String(value));
    if (typeof value === "number") return wrap("num", String(value));
    if (typeof value === "string") {
        const s = value.length > MAX_STRING ? value.slice(0, MAX_STRING) + "…" : value;
        return wrap("str", JSON.stringify(s));
    }

    if (Array.isArray(value)) {
        if (value.length === 0) return "[]";
        const shown = value.slice(0, MAX_ARRAY).map(v => pad + printValue(v, wrap, indent + 1) + ",");
        if (value.length > MAX_ARRAY)
            shown.push(pad + wrap("comment", `// ${value.length - MAX_ARRAY} more`));
        return `[\n${shown.join("\n")}\n${end}]`;
    }

    const entries = Object.entries(value);
    if (entries.length === 0 && !value[MORE]) return "{}";
    const lines = entries.map(([k, v]) => {
        const key = /^[a-z_][a-z0-9_]*$/i.test(k) ? k : JSON.stringify(k);
        return `${pad}${wrap("key", key)}: ${printValue(v, wrap, indent + 1)},`;
    });
    if (value[MORE]) lines.push(pad + wrap("comment", `// ${value[MORE]}`));
    return `{\n${lines.join("\n")}\n${end}}`;
}

const htmlWrap = (cls, text) => `<span class="t-${cls}">${escapeHtml(text)}</span>`;
const plainWrap = (_cls, text) => text;

// ---------- data loading ----------

function loadEndpoint(endpoint) {
    const file = path.join(API_DIR, SAMPLE_LANG, endpoint.file);
    if (!fs.existsSync(file)) {
        console.warn(`Warning: ${file} not found, skipping ${endpoint.id}`);
        return null;
    }

    const data = read(SAMPLE_LANG, endpoint.file);
    const size = fs.statSync(file).size;

    if (endpoint.kind === "inventory") {
        const categories = Object.keys(data);
        const total = categories.reduce((sum, c) => sum + Object.keys(data[c]).length, 0);
        const [weaponId, paints] = Object.entries(data.skins)[0];
        const [paintIndex, skin] = Object.entries(paints)[0];
        const [crateId, crate] = Object.entries(data.crates)[0];

        const sample = {
            skins: {
                [weaponId]: { [paintIndex]: skin, [MORE]: "more paint_index keys" },
                [MORE]: "more weapon_id keys",
            },
            crates: { [crateId]: crate, [MORE]: "more def_index keys" },
            [MORE]: `${categories.length - 2} more categories`,
        };

        const fields = [
            ...categories.map(c => ({
                key: c,
                type: "object",
                baseType: "object",
                shape: "",
                optional: false,
                description:
                    c === "skins"
                        ? "Keyed by weapon_id, then paint_index"
                        : c === "pets"
                          ? "Keyed by <pet_id>_<style>"
                          : "Keyed by def_index",
            })),
        ];
        const itemFields = collectFields(Object.values(data.crates));

        return { ...endpoint, size, count: total, sample, fields, itemFields, categories };
    }

    const items = Array.isArray(data) ? data : Object.values(data);
    if (items.length === 0) {
        console.warn(`Warning: ${endpoint.id} is empty, skipping`);
        return null;
    }

    const picked = pickSample(items);
    const sample =
        endpoint.kind === "keyed"
            ? { [picked.id]: picked, [MORE]: `${formatCount(items.length - 1)} more ids` }
            : [picked, `__more__`];

    // Keyed objects describe the value type, arrays describe each element
    return {
        ...endpoint,
        size,
        count: items.length,
        sample,
        fields: endpoint.kind === "keyed" ? [] : collectFields(items),
    };
}

// The array sample is [item, "__more__"] so the printer can show a trailing comment
function printSample(ep, wrap) {
    if (Array.isArray(ep.sample)) {
        const item = printValue(ep.sample[0], wrap, 1);
        return `[\n  ${item},\n  ${wrap("comment", `// ${formatCount(ep.count - 1)} more`)}\n]`;
    }
    return printValue(ep.sample, wrap);
}

const urlFor = (file, lang = SAMPLE_LANG) => `${RAW_BASE}/${lang}/${file}`;

// ---------- shared copy ----------

const SUMMARY = "Every Counter-Strike 2 item in plain JSON, straight from the game files.";

const PURPOSE =
    "Use it for anything that needs CS2 item data: inventory viewers, trading sites, case opening simulators, loadout builders, Discord bots. Names, rarities, images, which case each skin drops from, all in one place and updated whenever the game is. No API key, nothing to host.";

const TIPS = [
    "The files are big. Grab the smallest one that has what you need, and leave `all.json` and `skins_not_grouped.json` for when you really need them.",
    "Every item has an `id` like `crate-4001` or `sticker-1`. Lists point to each other through it: `skins[].crates[].id` is a `crates[].id`.",
    "`market_hash_name` is the Steam Community Market name, so you can use it to look up prices.",
    "Names and descriptions are translated. Ids and `market_hash_name` are the same in every language.",
    "`description` can have HTML in it, straight from the game files.",
];

// zh-CN would come out as "Chinese (China)"
const languageName = code =>
    code === "zh-CN"
        ? "Simplified Chinese"
        : new Intl.DisplayNames(["en"], { type: "language" }).of(code) || code;

const camel = s => s.replace(/_(\w)/g, (_, c) => c.toUpperCase());

const snippets = (file, lang = SAMPLE_LANG) => {
    const url = urlFor(file, lang);
    const name = file.replace(".json", "");
    return [
        { name: "URL", code: url },
        { name: "curl", code: `curl -L ${url} -o ${file}` },
        {
            name: "JavaScript",
            code: `const res = await fetch("${url}");\nconst ${camel(name)} = await res.json();`,
        },
        { name: "Python", code: `import requests\n\n${name} = requests.get("${url}").json()` },
    ];
};

// ---------- HTML ----------

const MD_ICON =
    '<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="2" y="5" width="20" height="14" rx="2" fill="currentColor"/><path d="M5.5 15V9l2.5 3 2.5-3v6M15.5 9v6m-2-2 2 2 2-2" fill="none" stroke="var(--bg)" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/></svg>';

let blockId = 0;

// Base UI style code block: tab strip or label on top, copy button on the right
function codeBlock({ label, tabs, scroll = false }) {
    const id = `cb${blockId++}`;
    const head =
        tabs.length > 1
            ? `<div class="code-tabs" role="tablist" aria-label="${escapeHtml(label || "Snippets")}">${tabs
                  .map(
                      (t, i) =>
                          `<button type="button" role="tab" id="${id}-t${i}" aria-controls="${id}-p${i}" aria-selected="${i === 0}"${i ? ' tabindex="-1"' : ""}>${escapeHtml(t.name)}</button>`
                  )
                  .join("")}</div>`
            : `<span class="code-label">${escapeHtml(label || tabs[0].name)}</span>`;

    const panels = tabs
        .map(
            (t, i) =>
                `<pre id="${id}-p${i}"${tabs.length > 1 ? ` role="tabpanel" aria-labelledby="${id}-t${i}"` : ""}${i ? " hidden" : ""}><code>${t.html ?? escapeHtml(t.code)}</code></pre>`
        )
        .join("");

    return `<div class="code-block"><div class="code-head">${head}<button type="button" class="copy" aria-label="Copy code"></button></div>${scroll ? `<div class="scroll">${panels}</div>` : panels}</div>`;
}

function fieldsTableHtml(fields) {
    const rows = fields
        .map(
            f =>
                `<tr><td><code>${escapeHtml(f.key)}</code>${f.optional ? '<span class="opt">optional</span>' : ""}</td><td><span class="type">${escapeHtml(f.type)}</span>${f.shape ? `<div class="shape">${escapeHtml(f.shape)}</div>` : ""}</td><td>${escapeHtml(f.description)}</td></tr>`
        )
        .join("\n");

    return `<div class="table-wrap"><table><thead><tr><th scope="col">Field</th><th scope="col">Type</th><th scope="col">Description</th></tr></thead><tbody>\n${rows}\n</tbody></table></div>`;
}

function navHtml(eps, current) {
    const link = (href, label, id) =>
        `<li><a class="nav-link" href="${href}"${id === current ? ' aria-current="page"' : ""}><span>${escapeHtml(label)}</span></a></li>`;

    const overview = [link("index.html", "Quick start", "index")].join("");

    const endpointLinks = eps
        .map(
            ep =>
                `<li><a class="nav-link" href="${ep.id}.html"${ep.id === current ? ' aria-current="page"' : ""}><span>${escapeHtml(ep.title)}</span><span class="nav-count">${ep.kind === "inventory" ? "" : formatCount(ep.count)}</span></a></li>`
        )
        .join("");

    return `<div class="nav-group"><p class="nav-title">Overview</p><ul>${overview}</ul></div><div class="nav-group"><p class="nav-title">Endpoints</p><ul>${endpointLinks}</ul></div>`;
}

const tocHtml = headings =>
    headings.map(([id, label]) => `<li><a href="#${id}">${escapeHtml(label)}</a></li>`).join("");

function renderPage(template, { title, description, md, nav, content, toc }) {
    return template
        .replaceAll("{{TITLE}}", escapeHtml(`${title} · CSGO API`))
        .replaceAll("{{DESCRIPTION}}", escapeHtml(description))
        .replaceAll("{{MD_URL}}", md)
        .replace("<!-- NAV -->", nav)
        .replace("<!-- CONTENT -->", content)
        .replace("<!-- TOC -->", toc);
}

const IGNORED_CONTRIBUTORS = new Set(["actions-user"]);

async function githubPages(url) {
    const headers = { Accept: "application/vnd.github+json" };
    if (process.env.GITHUB_TOKEN) headers.Authorization = `Bearer ${process.env.GITHUB_TOKEN}`;
    const items = [];
    for (let page = 1; ; page++) {
        const res = await fetch(`${url}${url.includes("?") ? "&" : "?"}per_page=100&page=${page}`, {
            headers,
        });
        if (!res.ok) throw new Error(`HTTP ${res.status} for ${url}`);
        const batch = await res.json();
        items.push(...batch);
        if (batch.length < 100) return items;
    }
}

// Commit authors plus authors of merged PRs. Old history was rewritten to shrink the repo,
// so some contributors only show up through their PRs now.
// Falls back to the last fetched list so offline runs and rate limits don't wipe it.
async function loadContributors() {
    try {
        const api = "https://api.github.com/repos/ByMykel/CSGO-API";
        const [commitAuthors, pulls] = await Promise.all([
            githubPages(`${api}/contributors`),
            githubPages(`${api}/pulls?state=closed`),
        ]);

        const byLogin = new Map();
        const add = (user, count, url) => {
            if (user?.type !== "User" || IGNORED_CONTRIBUTORS.has(user.login)) return;
            const entry = byLogin.get(user.login) ?? {
                login: user.login,
                avatar: user.avatar_url,
                url,
                count: 0,
            };
            entry.count += count;
            byLogin.set(user.login, entry);
        };
        // Commits link wins when someone has both. PR-only contributors lost their commits
        // in the rewrite, but their merged PRs are still there.
        commitAuthors.forEach(c =>
            add(c, c.contributions, `${REPO_URL}/commits?author=${encodeURIComponent(c.login)}`)
        );
        pulls
            .filter(p => p.merged_at)
            .forEach(p =>
                add(
                    p.user,
                    1,
                    `${REPO_URL}/pulls?q=${encodeURIComponent(`is:pr is:merged author:${p.user.login}`)}`
                )
            );

        const list = [...byLogin.values()]
            .sort((a, b) => b.count - a.count)
            .map(({ login, avatar, url }) => ({ login, avatar, url }));
        fs.writeFileSync(CONTRIBUTORS_CACHE, JSON.stringify(list, null, 4) + "\n", "utf8");
        return list;
    } catch (error) {
        console.warn(`Warning: couldn't fetch contributors (${error.message}), using cache`);
        return fs.existsSync(CONTRIBUTORS_CACHE)
            ? JSON.parse(fs.readFileSync(CONTRIBUTORS_CACHE, "utf8"))
            : [];
    }
}

function contributorsHtml(contributors) {
    if (!contributors.length) return "";
    const avatars = contributors
        .map(c => {
            const login = escapeHtml(c.login);
            const src = `${c.avatar}${c.avatar.includes("?") ? "&" : "?"}s=88`;
            return `<a href="${escapeHtml(c.url ?? `https://github.com/${encodeURIComponent(c.login)}`)}" target="_blank" rel="noopener" title="${login}"><img src="${escapeHtml(src)}" alt="${login}" width="44" height="44" loading="lazy"></a>`;
        })
        .join("");

    // Styles live here instead of template.html so only this page changes
    return `
                <h2 id="contributors">Contributors</h2>
                <p>Thanks to everyone who has helped out.</p>
                <style>
                    .contributor-list { display: flex; flex-wrap: wrap; gap: 0.5rem; }
                    .contributor-list img { display: block; width: 44px; height: 44px; border-radius: 50%; background: var(--bg-soft); border: 1px solid var(--border); }
                    .contributor-list a { border-radius: 50%; }
                </style>
                <div class="contributor-list">${avatars}</div>`;
}

// Named after the JSON file so agents.md never shows up, agent tools read that name as instructions
const mdFile = ep => `${ep.file}.md`;

const mdLink = href => `<a class="md-link" href="${href}">${MD_ICON}View as Markdown</a>`;

function indexContent(eps, hosted, contributors) {
    const byId = Object.fromEntries(eps.map(e => [e.id, e]));
    const stats = [
        ["Items", byId.all?.count],
        ["Skins", byId.skins?.count],
        ["Stickers", byId.stickers?.count],
        ["Crates", byId.crates?.count],
    ]
        .filter(([, n]) => n)
        .map(
            ([label, n]) =>
                `<div class="stat"><span class="stat-num">${formatCount(n)}</span><span class="stat-label">${label}</span></div>`
        )
        .join("");

    const hostedNames = hosted.map(l => `${languageName(l)} (<code>${l}</code>)`);
    const hostedText =
        hostedNames.length > 1
            ? `${hostedNames.slice(0, -1).join(", ")} and ${hostedNames.at(-1)}`
            : hostedNames[0];
    const allCodes = LANGUAGES_URL.map(l => `<code>${l.folder}</code>`).join(" ");

    return `
                <h1>Quick start</h1>
                <p class="subtitle">${SUMMARY}</p>
                <p>${PURPOSE}</p>
                ${mdLink("index.md")}
                <div class="stats">${stats}</div>

                <h2 id="base-url">Base URL</h2>
                <p>Every endpoint follows this pattern. Fill in a language and a file name.</p>
                ${codeBlock({ label: "Base URL", tabs: [{ name: "Base URL", code: `${RAW_BASE}/{language}/{file}` }] })}
                <p>For example, all the skins in English:</p>
                ${codeBlock({ label: "Snippets", tabs: snippets("skins.json").slice(1) })}

                <h2 id="languages">Languages</h2>
                <p>The hosted files come in ${hostedText}. Swap the folder in the URL to switch. The game ships ${LANGUAGES_URL.length} languages, so you can build any of the others yourself.</p>
                <h3>Build more locally</h3>
                ${codeBlock({
                    label: "Terminal",
                    tabs: [
                        {
                            name: "Terminal",
                            code: "npm install\nnode update.js --languages en,ru,uk\nnode group.js --languages en,ru,uk",
                        },
                    ],
                })}
                <p>Available codes: ${allCodes}</p>
                <p>Use <code>--languages all</code> for every language. <code>--force</code> skips the manifest cache check.</p>
                <h3>Build more in a fork</h3>
                <p>Set a <code>LANGUAGES</code> variable under <strong>Settings → Secrets and variables → Actions → Variables</strong> (for example <code>en,ru,uk</code>, or <code>all</code>). Scheduled runs pick it up. For a one-off run, open <strong>Actions → Update and Group JSON API → Run workflow</strong> and fill the <code>languages</code> input.</p>

                <h2 id="llms">Working with LLMs</h2>
                <p>Every page has a Markdown version. Give your agent one of these:</p>
                <ul>
                    <li><a href="llms.txt">llms.txt</a>: short index with every endpoint and its size</li>
                    <li><a href="llms-full.txt">llms-full.txt</a>: all schemas and examples in one file</li>
                    <li><code>&lt;file&gt;.json.md</code>: one endpoint, e.g. <a href="skins.json.md">skins.json.md</a></li>
                </ul>
                <h3>Good to know</h3>
                <ul>${TIPS.map(t => `<li>${inlineMd(t)}</li>`).join("")}</ul>

                ${contributorsHtml(contributors)}
                <p class="footer-note">Not affiliated with Valve. Source on <a href="${REPO_URL}">GitHub</a>.</p>`;
}

function endpointContent(ep, prev, next) {
    const notes = ep.notes?.length ? `<ul>${ep.notes.map(n => `<li>${inlineMd(n)}</li>`).join("")}</ul>` : "";

    let schema;
    if (ep.kind === "keyed") {
        schema = `<p>An object keyed by item <code>id</code>. Each item looks the same as it does in its own list.</p>`;
    } else if (ep.kind === "inventory") {
        schema = `<p>Top level categories:</p>${fieldsTableHtml(ep.fields)}<p>Each item:</p>${fieldsTableHtml(ep.itemFields)}`;
    } else {
        schema = `<p>An array of objects. Fields marked optional aren't on every item.</p>${fieldsTableHtml(ep.fields)}`;
    }

    const pagerLink = (ep, dir) =>
        ep
            ? `<a href="${ep.id}.html"${dir === "Next" ? ' style="text-align:right"' : ""}><small>${dir}</small>${escapeHtml(ep.title)}</a>`
            : "<span></span>";

    return `
                <h1>${escapeHtml(ep.title)}</h1>
                <p class="subtitle">${inlineMd(ep.description)}</p>
                ${mdLink(mdFile(ep))}

                <h2 id="request">Request</h2>
                <div class="meta"><span>${formatCount(ep.count)} ${ep.kind === "inventory" ? "entries" : "items"}</span><span${ep.size > 20e6 ? ' class="warn"' : ""}>${formatSize(ep.size)}${ep.size > 20e6 ? ", large download" : ""}</span><a href="${urlFor(ep.file)}" target="_blank" rel="noopener">Open raw file ↗</a></div>
                ${codeBlock({ label: ep.file, tabs: snippets(ep.file) })}
                ${notes}

                <h2 id="schema">Schema</h2>
                ${schema}

                <h2 id="example">Example</h2>
                <p>A real item from the English file, with long arrays and text cut short.</p>
                ${codeBlock({ label: "Response", tabs: [{ name: "Response", code: printSample(ep, plainWrap), html: printSample(ep, htmlWrap) }], scroll: true })}

                <nav class="pager" aria-label="Pagination">${pagerLink(prev, "Previous")}${pagerLink(next, "Next")}</nav>`;
}

function writeHtml(eps, hosted, contributors) {
    const template = fs.readFileSync(path.join(DOCS_DIR, "template.html"), "utf8");

    fs.writeFileSync(
        path.join(DOCS_DIR, "index.html"),
        renderPage(template, {
            title: "Quick start",
            description: `${SUMMARY} ${PURPOSE}`,
            md: "index.md",
            nav: navHtml(eps, "index"),
            content: indexContent(eps, hosted, contributors),
            toc: tocHtml([
                ["base-url", "Base URL"],
                ["languages", "Languages"],
                ["llms", "Working with LLMs"],
                ...(contributors.length ? [["contributors", "Contributors"]] : []),
            ]),
        })
    );

    eps.forEach((ep, i) => {
        fs.writeFileSync(
            path.join(DOCS_DIR, `${ep.id}.html`),
            renderPage(template, {
                title: ep.title,
                description: ep.description.replace(/`/g, ""),
                md: mdFile(ep),
                nav: navHtml(eps, ep.id),
                content: endpointContent(ep, eps[i - 1], eps[i + 1]),
                toc: tocHtml([
                    ["request", "Request"],
                    ["schema", "Schema"],
                    ["example", "Example"],
                ]),
            })
        );
    });
}

// ---------- Markdown for agents ----------

function fieldsTableMd(fields) {
    const rows = fields.map(
        f =>
            `| \`${f.key}\`${f.optional ? " (optional)" : ""} | \`${f.type.replace(/\|/g, "\\|")}\`${f.shape ? ` ${f.shape}` : ""} | ${f.description} |`
    );
    return ["| Field | Type | Description |", "| --- | --- | --- |", ...rows].join("\n");
}

function endpointMd(ep, level = 1) {
    const h = "#".repeat(level);
    const out = [
        `${h} ${ep.title}`,
        "",
        ep.description,
        "",
        `- URL: ${urlFor(ep.file)}`,
        `- Other languages: replace \`/${SAMPLE_LANG}/\` with another hosted language code`,
        `- Size: ${formatSize(ep.size)}, ${formatCount(ep.count)} ${ep.kind === "inventory" ? "entries" : "items"}`,
        ...(ep.notes || []).map(n => `- ${n}`),
        "",
        `${h}# Schema`,
        "",
    ];

    if (ep.kind === "keyed") {
        out.push("An object keyed by item `id`. Each item looks the same as it does in its own list.");
    } else if (ep.kind === "inventory") {
        out.push(
            "Top level categories:",
            "",
            fieldsTableMd(ep.fields),
            "",
            "Each item:",
            "",
            fieldsTableMd(ep.itemFields)
        );
    } else {
        out.push("Array of objects:", "", fieldsTableMd(ep.fields));
    }

    out.push(
        "",
        `${h}# Example`,
        "",
        "A real item from the English file, with long arrays and text cut short.",
        "",
        "```jsonc",
        printSample(ep, plainWrap),
        "```",
        ""
    );
    return out.join("\n");
}

const introMd = hosted => `> ${SUMMARY}

${PURPOSE}

Every endpoint is a JSON file on GitHub, just GET it.

- Base URL: \`${RAW_BASE}/{language}/{file}\`
- Hosted languages: ${hosted.map(l => `\`${l}\``).join(", ")}
- Docs: ${DOCS_URL}/
- Source: ${REPO_URL}`;

const tipsMd = `## Tips\n\n${TIPS.map(t => `- ${t}`).join("\n")}`;

function writeMarkdown(eps, hosted) {
    const list = eps
        .map(
            ep =>
                `- [${ep.title}](${DOCS_URL}/${mdFile(ep)}): ${ep.description} \`${ep.file}\`, ${formatSize(ep.size)}`
        )
        .join("\n");

    const llms = `# CSGO API

${introMd(hosted)}

## Endpoints

${list}

${tipsMd}

## Optional

- [Everything in one file](${DOCS_URL}/llms-full.txt): every schema and example
`;

    const index = `# CSGO API

${introMd(hosted)}

## Fetch data

\`\`\`js
const res = await fetch("${urlFor("skins.json")}");
const skins = await res.json();
\`\`\`

## Endpoints

${list}

${tipsMd}
`;

    const full = `# CSGO API

${introMd(hosted)}

${tipsMd}

${eps.map(ep => endpointMd(ep, 2)).join("\n")}`;

    fs.writeFileSync(path.join(DOCS_DIR, "llms.txt"), llms, "utf8");
    fs.writeFileSync(path.join(DOCS_DIR, "llms-full.txt"), full, "utf8");
    fs.writeFileSync(path.join(DOCS_DIR, "index.md"), index, "utf8");
    eps.forEach(ep => fs.writeFileSync(path.join(DOCS_DIR, mdFile(ep)), endpointMd(ep), "utf8"));
}

// ---------- README ----------

function buildReadmeTable(eps) {
    const rows = eps.map(
        ep =>
            `| [\`${ep.file}\`](${DOCS_URL}/${ep.id}.html) | ${ep.description.split(". ")[0].replace(/\.$/, "")} | ${formatCount(ep.count)} | ${formatSize(ep.size)} |`
    );
    return ["| File | What's inside | Items | Size |", "| --- | --- | ---: | ---: |", ...rows].join("\n");
}

function updateReadme(eps) {
    const file = path.join(ROOT, "README.md");
    const readme = fs.readFileSync(file, "utf8");
    const re = /(<!-- ENDPOINTS:START -->)[\s\S]*?(<!-- ENDPOINTS:END -->)/;
    if (!re.test(readme)) return console.warn("Warning: README has no ENDPOINTS markers, skipping");
    fs.writeFileSync(file, readme.replace(re, `$1\n${buildReadmeTable(eps)}\n$2`), "utf8");
    console.log("✓ README endpoint table");
}

// ---------- main ----------

async function generateDocs() {
    console.log("Generating documentation...");

    const hosted = LANGUAGES_URL.map(l => l.folder).filter(f => fs.existsSync(path.join(API_DIR, f)));

    const eps = [];
    for (const endpoint of endpoints) {
        try {
            const ep = loadEndpoint(endpoint);
            if (ep) {
                eps.push(ep);
                console.log(`✓ ${endpoint.id}`);
            }
        } catch (error) {
            console.error(`Error processing ${endpoint.id}:`, error.message);
        }
    }

    writeHtml(eps, hosted, await loadContributors());
    writeMarkdown(eps, hosted);
    updateReadme(eps);

    console.log(`\n✓ Docs written to ${DOCS_DIR}`);
}

await generateDocs();

export { generateDocs };
