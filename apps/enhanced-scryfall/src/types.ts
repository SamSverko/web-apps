export type Card = {
    binderType: "binder" | "deck" | "list" | "other";
    quantity: number;
};

export type Cards = Record<string, Card>;
