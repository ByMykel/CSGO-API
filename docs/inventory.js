const keyOf = category =>
    ({ skins: "Keyed by weapon_id, then paint_index", pets: "Keyed by <pet_id>_<style>" })[category] ??
    "Keyed by def_index";

const sizeOf = object => Object.keys(object).length;

/** inventory.json has one object per category, and the skins have another level. */
export function describeInventory(data, { MORE, collectFields }) {
    const categories = Object.keys(data);
    const [weaponId, paints] = Object.entries(data.skins)[0];
    const [paintIndex, skin] = Object.entries(paints)[0];
    const [crateId, crate] = Object.entries(data.crates)[0];
    return {
        count: categories.reduce((sum, category) => sum + sizeOf(data[category]), 0),
        unit: "entries",
        sample: {
            skins: {
                [weaponId]: { [paintIndex]: skin, [MORE]: "more paint_index keys" },
                [MORE]: "more weapon_id keys",
            },
            crates: { [crateId]: crate, [MORE]: "more def_index keys" },
            [MORE]: `${categories.length - 2} more categories`,
        },
        schema: [
            {
                text: "Top level categories:",
                fields: categories.map(key => ({ key, type: "object", description: keyOf(key) })),
            },
            { text: "Each item:", fields: collectFields(Object.values(data.crates)) },
        ],
    };
}
