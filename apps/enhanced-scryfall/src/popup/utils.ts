import Papa from "papaparse";
import { Cards, Card } from "@/types";

/**
 * Earlier = more important. If a card appears in multiple locations, the one with the highest priority will be used.
 */
const LOCATION_PRIORITY: Card["binderType"][] = ["binder", "deck", "list"];

export function parseCSV(text: string): Cards {
    const parsed = Papa.parse(text, { header: true, skipEmptyLines: true });
    if (parsed.errors.length) {
        console.error(parsed.errors);
        throw new Error("CSV parse error");
    }

    const owned: Cards = {};

    parsed.data.forEach((row: any) => {
        const name = row["Name"];
        const quantity = parseInt(row["Quantity"] || "0", 10);
        let binderType: Card["binderType"] = row["Binder Type"] || "other";

        if (!name || quantity === 0) return;

        if (owned[name]) {
            owned[name].quantity += quantity;

            const currentPriority = LOCATION_PRIORITY.indexOf(
                owned[name].binderType,
            );
            const newPriority = LOCATION_PRIORITY.indexOf(binderType);

            if (
                newPriority !== -1 &&
                (currentPriority === -1 || newPriority < currentPriority)
            ) {
                owned[name].binderType = binderType;
            }
        } else {
            owned[name] = { binderType, quantity };
        }
    });

    return owned;
}
