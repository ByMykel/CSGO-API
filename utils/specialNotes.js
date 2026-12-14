import { languageData } from "../services/translations.js";
import specialNotes from "./specialNotes.json" with { type: "json" };

export const getSpecialNotes = id =>
    specialNotes[id]?.map(({ source, text }) => ({
        source,
        text: text[languageData.folder] ?? text.en,
    }));
