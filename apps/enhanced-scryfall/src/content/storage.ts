import { Cards } from "@/types";
import { LOCAL_STORAGE_CARDS } from "@/constants";

export async function getCards(): Promise<Cards> {
    const result = await chrome.storage.local.get([LOCAL_STORAGE_CARDS]);
    return (result[LOCAL_STORAGE_CARDS] || {}) as Cards;
}

export async function getListCards(): Promise<Cards> {
    const cards = await getCards();

    return Object.fromEntries(
        Object.entries(cards).filter(([, card]) => card.binderType === "list"),
    );
}
