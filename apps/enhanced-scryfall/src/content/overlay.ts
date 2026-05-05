import { Cards, Card } from "@/types";
import { getCards } from "@/content/storage";
import { getCardName, getCardElements, getView, View } from "@/content/dom";

const overlayClasses: Record<
    View | "base" | "list" | "other" | "isOwned" | "counter",
    string
> = {
    grid: "es-view-grid",
    checklist: "es-view-checklist",
    text: "es-view-text",
    full: "es-view-full",
    base: "es-overlay",
    isOwned: "es-card-is-owned",
    list: "es-overlay-list",
    other: "es-card-other",
    counter: "es-counter",
};

const binderTypeClassMap: Record<Card["binderType"], string> = {
    binder: overlayClasses.isOwned,
    deck: overlayClasses.isOwned,
    list: overlayClasses.list,
    other: overlayClasses.other,
};

let cardsCache: Cards = {};

export async function refreshOverlay() {
    cardsCache = await getCards();
    renderAllOverlays();
}

export async function initOverlay() {
    cardsCache = await getCards();
    renderAllOverlays();
}

// ----------------------
// Main rendering loop
// ----------------------
function renderAllOverlays() {
    const view = getView();
    if (!view) return;

    const cardElements = getCardElements({ view });

    cardElements.forEach((cardElement) =>
        renderCardOverlay({ cardElement, view }),
    );

    renderCounterOverlay({ cardElements, view });
}

// ----------------------
// Card overlay
// ----------------------
type RenderCardOverlayProps = {
    cardElement: Element;
    view: View;
};

function renderCardOverlay({ cardElement, view }: RenderCardOverlayProps) {
    const name = getCardName({ cardElement, view });
    if (!name) return;

    let overlay = cardElement.querySelector(`.${overlayClasses[view]}`);
    if (!overlay) {
        overlay = document.createElement("div");
        overlay.classList.add(overlayClasses.base, overlayClasses[view]);
        if (getComputedStyle(cardElement).position === "static") {
            (cardElement as HTMLElement).style.position = "relative";
        }
        cardElement.appendChild(overlay);
    }

    const card = cardsCache[name];
    if (card) {
        const binderType = card.binderType;
        if (binderTypeClassMap[binderType]) {
            overlay.classList.add(binderTypeClassMap[binderType]);
        }
        overlay.textContent = `${binderType}: ${card.quantity}`;
    } else {
        overlay.classList.remove(overlayClasses.isOwned);
        overlay.textContent = "Unowned";
    }
}

// ----------------------
// Counter overlay
// ----------------------
type TRenderCounterOverlayProps = {
    cardElements: Element[];
    view: View;
};

function renderCounterOverlay({
    cardElements,
    view,
}: TRenderCounterOverlayProps) {
    const totalNames = new Set<string>();

    const locationTotals: Record<Card["binderType"] | "unowned", number> = {
        binder: 0,
        deck: 0,
        list: 0,
        other: 0,
        unowned: 0,
    };

    cardElements.forEach((cardElement) => {
        const cardName = getCardName({ cardElement, view });
        if (!cardName) return;

        totalNames.add(cardName);

        const card = cardsCache[cardName];

        if (!card) {
            locationTotals.unowned += 1;
            return;
        }

        const binderType = locationTotals.hasOwnProperty(
            card.binderType.toLowerCase(),
        )
            ? card.binderType
            : "other";

        locationTotals[binderType] += card.quantity;
    });

    const total = totalNames.size;

    let overlay = document.querySelector(
        `.${overlayClasses.counter}`,
    ) as HTMLElement;

    if (!overlay) {
        overlay = document.createElement("div");
        overlay.classList.add(overlayClasses.base, overlayClasses.counter);
        document.body.appendChild(overlay);
    }

    const breakdown = Object.entries(locationTotals)
        .map(([loc, qty]) => `${loc}: ${qty}`)
        .join(" | ");

    overlay.textContent = `${breakdown} | total cards: ${total}`;

    if (locationTotals.unowned > 0) {
        return;
    } else if (locationTotals.other > 0) {
        overlay.classList.add(overlayClasses.other);
    } else if (locationTotals.list > 0) {
        overlay.classList.add(overlayClasses.list);
    } else if (locationTotals.unowned === 0) {
        overlay.classList.add(overlayClasses.isOwned);
    }
}
