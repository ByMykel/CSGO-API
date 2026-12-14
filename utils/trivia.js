import fs from "fs";

const FILES = ["skins", "crates", "stickers", "sticker_slabs", "graffiti"];

export const saveTrivia = folder => {
    const stories = {};

    FILES.forEach(file => {
        const path = `./public/api/${folder}/${file}.json`;
        if (!fs.existsSync(path)) {
            console.warn(`File ${path} not found.`);
            return;
        }

        JSON.parse(fs.readFileSync(path, "utf-8")).forEach(({ id, name, rarity, special_notes, image }) => {
            special_notes?.forEach(({ source, text }) => {
                stories[text] ??= { text, source, items: [] };
                stories[text].items.push({ id, name, rarity, image });
            });
        });
    });

    fs.writeFileSync(`./public/api/${folder}/trivia.json`, JSON.stringify(Object.values(stories)));
};
