// Updates the endpoint table of the README with the current items and sizes
import fs from "node:fs";
import { ENDPOINTS } from "../docs/content.js";

const DOCS_URL = "https://bymykel.github.io/CSGO-API";
const README = new URL("../README.md", import.meta.url);
const TABLE = /(<!-- ENDPOINTS:START -->)[\s\S]*?(<!-- ENDPOINTS:END -->)/;

const formatSize = bytes =>
    bytes >= 1e6 ? `${(bytes / 1e6).toFixed(1)} MB` : `${Math.max(1, Math.round(bytes / 1e3))} KB`;

const rows = ENDPOINTS.flatMap(({ id, file, description, describe }) => {
    const url = new URL(`../public/api/en/${file}`, import.meta.url);
    if (!fs.existsSync(url)) return [];
    const data = JSON.parse(fs.readFileSync(url, "utf8"));
    const count = describe ? describe(data, { collectFields: () => [] }).count : Object.keys(data).length;
    if (!count) return [];
    const summary = description.split(". ")[0].replace(/\.$/, "");
    const size = formatSize(fs.statSync(url).size);
    return `| [\`${file}\`](${DOCS_URL}/${id}.html) | ${summary} | ${count.toLocaleString("en-US")} | ${size} |`;
});

const readme = fs.readFileSync(README, "utf8");
if (!TABLE.test(readme)) throw new Error("README.md has no ENDPOINTS markers");
const table = ["| File | What's inside | Items | Size |", "| --- | --- | ---: | ---: |", ...rows].join("\n");
fs.writeFileSync(
    README,
    readme.replace(TABLE, (_all, start, end) => `${start}\n${table}\n${end}`)
);
