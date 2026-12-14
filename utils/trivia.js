import fs from "fs";

const FILES = ["skins", "crates", "stickers", "sticker_slabs", "graffiti"];

export const saveTrivia = folder => {
    const items = FILES.flatMap(file => {
        const path = `./public/api/${folder}/${file}.json`;
        if (!fs.existsSync(path)) {
            console.warn(`File ${path} not found.`);
            return [];
        }
        return JSON.parse(fs.readFileSync(path, "utf-8"))
            .filter(item => item.special_notes?.length)
            .map(({ id, name, rarity, special_notes, image }) => ({
                id,
                name,
                rarity,
                special_notes,
                image,
            }));
    });

    fs.writeFileSync(`./public/api/${folder}/trivia.json`, JSON.stringify(items));
};
