import fs from "node:fs";
import { fileURLToPath } from "node:url";
import { LANGUAGES_URL } from "../constants.js";
import { ENDPOINTS, FIELDS, PURPOSE, SUMMARY, TIPS } from "./content.js";

const API = fileURLToPath(new URL("../public/api", import.meta.url));
const RAW_URL = "https://raw.githubusercontent.com/ByMykel/CSGO-API/main/public/api";
const DOCS_URL = "https://bymykel.com/CSGO-API/";

const codes = LANGUAGES_URL.map(({ folder }) => folder);
const hosted = codes.filter(code => fs.existsSync(`${API}/${code}`));

// zh-CN would come out as "Chinese (China)"
const languageName = code =>
    code === "zh-CN" ? "Simplified Chinese" : new Intl.DisplayNames(["en"], { type: "language" }).of(code);

export default {
    group: "Counter-Strike",
    name: "API",
    title: "CSGO API",
    url: DOCS_URL,
    repo: "https://github.com/ByMykel/CSGO-API",
    image: "image-meta.png",
    assets: ["favicon.ico", "favicon.svg", "apple-touch-icon.png", "image-meta.png"],
    contributors: "contributors.json",
    nav: [
        { title: "Overview", pages: ["index"] },
        { title: "Endpoints", pages: "json" },
    ],
    vars: {
        summary: SUMMARY,
        purpose: PURPOSE,
        raw: RAW_URL,
        tips: TIPS.map(tip => `- ${tip}`).join("\n"),
        languages: codes.length,
        codes: codes.map(code => `\`${code}\``).join(" "),
        hosted: new Intl.ListFormat("en-GB").format(
            hosted.map(code => `${languageName(code)} (\`${code}\`)`)
        ),
    },
    json: {
        dir: `${API}/en`,
        url: `${RAW_URL}/en`,
        endpoints: ENDPOINTS,
        fields: FIELDS,
        tips: TIPS,
        facts: ["Other languages: replace `/en/` with another hosted language code"],
        keyedNote: "An object keyed by item `id`. Each item looks the same as it does in its own list.",
        exampleNote: "A real item from the English file, with long arrays and text cut short.",
        intro: `> ${SUMMARY}

${PURPOSE}

Every endpoint is a JSON file on GitHub, just GET it.

- Base URL: \`${RAW_URL}/{language}/{file}\`
- Hosted languages: ${hosted.map(code => `\`${code}\``).join(", ")}
- Docs: ${DOCS_URL}
- Source: https://github.com/ByMykel/CSGO-API`,
    },
    sites: [
        { group: "Counter-Strike", name: "API", url: "https://bymykel.com/CSGO-API/" },
        {
            group: "Counter-Strike",
            name: "File Tracker",
            url: "https://bymykel.com/counter-strike-file-tracker/",
        },
        {
            group: "Counter-Strike",
            name: "Image Tracker",
            url: "https://bymykel.com/counter-strike-image-tracker/",
        },
        { name: "Browse items", url: "https://bymykel.com/counter-strike-items/", external: true },
    ],
    links: [{ label: "Privacy", url: "https://bymykel.com/privacy/", icon: "privacy-policy", sameTab: true }],
    footer: 'Not affiliated with Valve. Counter-Strike is a trademark of Valve Corporation. All game content, including names, images and data, belongs to Valve or its respective owners. Source on <a href="https://github.com/ByMykel/CSGO-API">GitHub</a>.',
};
