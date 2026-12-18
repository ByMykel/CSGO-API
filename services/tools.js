import { saveDataJson } from "../utils/saveDataJson.js";
import { $t, languageData } from "./translations.js";
import { getImageUrl } from "../constants.js";
import { state } from "./main.js";

export const getTools = () => {
    const { cdnImages } = state;
    const { folder } = languageData;

    const tools = [
        {
            id: "tool-1",
            name: $t("csgo_tool_name_tag"),
            description: $t("csgo_tool_name_tag_desc"),
            image: cdnImages["econ/tools/tag"] ?? getImageUrl("econ/tools/tag"),
            def_index: "1200",
            original: {
                image_inventory: "econ/tools/tag",
            },
        },
        {
            id: "tool-2",
            name: $t("csgo_tool_casket_tag"),
            description: $t("csgo_tool_casket_tag_desc"),
            image: cdnImages["econ/tools/casket"] ?? getImageUrl("econ/tools/casket"),
            def_index: "1201",
            original: {
                image_inventory: "econ/tools/casket",
            },
        },
        {
            id: "tool-3",
            name: $t("csgo_tool_stattrak_swap"),
            description: $t("csgo_tool_stattrak_swap_desc"),
            image: cdnImages["econ/tools/stattrak_swap_tool"] ?? getImageUrl("econ/tools/stattrak_swap_tool"),
            def_index: "1324",
            original: {
                image_inventory: "econ/tools/stattrak_swap_tool",
            },
        },
        {
            id: "tool-4",
            name: $t("csgo_removekeychaintoolcharges_title"),
            description: $t("csgo_removekeychaintoolcharges_desc3"),
            image:
                cdnImages["econ/tools/keychain_remove_tool_pack"] ??
                getImageUrl("econ/tools/keychain_remove_tool_pack"),
            def_index: "4950",
            original: {
                image_inventory: "econ/tools/keychain_remove_tool_pack",
            },
        },
        {
            id: "tool-6",
            name: $t("chicken_feed"),
            description: $t("chicken_feed_desc"),
            image: cdnImages["econ/pets/chicken_feed_bag"] ?? getImageUrl("econ/pets/chicken_feed_bag"),
            def_index: "4949",
            levels: [1, 2, 3].map(level => ({
                level,
                image:
                    cdnImages[`econ/pets/chicken_feed_bag_${level}`] ??
                    getImageUrl(`econ/pets/chicken_feed_bag_${level}`),
            })),
            original: {
                image_inventory: "econ/pets/chicken_feed_bag",
            },
        },
        {
            id: "tool-7",
            name: $t("csgo_tool_xpgrant"),
            description: $t("csgo_tool_xpgrant_desc"),
            image: cdnImages["econ/status_icons/xpgrant"] ?? getImageUrl("econ/status_icons/xpgrant"),
            def_index: "4607",
            original: {
                image_inventory: "econ/status_icons/xpgrant",
            },
        },
        {
            id: "tool-8",
            name: $t("keychain_kc_sticker_display_case"),
            description: $t("csgo_tool_stickerdisplaycase_desc"),
            image:
                cdnImages["econ/keychains/sticker_display_case/kc_sticker_display_case"] ??
                getImageUrl("econ/keychains/sticker_display_case/kc_sticker_display_case"),
            def_index: "4000",
            original: {
                image_inventory: "econ/keychains/sticker_display_case/kc_sticker_display_case",
            },
        },
        {
            id: "tool-9",
            name: $t("csgo_purchasable_xpshop_ticket"),
            description: $t("csgo_purchasable_xpshop_ticket_desc40_0"),
            image:
                cdnImages["econ/status_icons/xpshopticket1"] ??
                getImageUrl("econ/status_icons/xpshopticket1"),
            def_index: "1354",
            original: {
                image_inventory: "econ/status_icons/xpshopticket1",
            },
        },
    ];

    saveDataJson(`./public/api/${folder}/tools.json`, tools);
};
