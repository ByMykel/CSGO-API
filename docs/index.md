---
title: Quick start
description: {{summary}} {{purpose}}
subtitle: {{summary}}
markdown: index.md
---

{{purpose}}

{{markdown-link}}

```stats
Items: {{count.all}}
Skins: {{count.skins}}
Stickers: {{count.stickers}}
Crates: {{count.crates}}
```

## Base URL {#base-url}

Every endpoint follows this pattern. Fill in a language and a file name, like `en/skins.json`.

```txt Base URL
{{raw}}/{language}/{file}
```

## Languages {#languages}

The hosted files come in {{hosted}}. Swap the folder in the URL to switch. The game ships {{languages}} languages, so you can build any of the others yourself.

### Build more locally

```sh Terminal
npm install
node update.js --languages en,ru,uk
node group.js --languages en,ru,uk
```

Available codes: {{codes}}

Use `--languages all` for every language. `--force` skips the manifest cache check.

### Build more in a fork

Set a `LANGUAGES` variable under **Settings → Secrets and variables → Actions → Variables** (for example `en,ru,uk`, or `all`). Scheduled runs pick it up. For a one-off run, open **Actions → Update and Group JSON API → Run workflow** and fill the `languages` input.

## Working with LLMs {#llms}

Every page has a Markdown version. Give your agent one of these:

- [llms.txt](llms.txt): short index with every endpoint and its size
- [llms-full.txt](llms-full.txt): all schemas and examples in one file
- `<file>.json.md`: one endpoint, e.g. [skins.json.md](skins.json.md)

### Good to know

{{tips}}

## Contributors {#contributors}

Thanks to everyone who has helped out.

{{contributors}}
