import type { DeckRule } from "../types";

export const INVALID_DECK_SIZE = "INVALID_DECK_SIZE" as const;

export function createDeckSizeRule(expectedSize: number = 100): DeckRule {
    return (deck) => {
        const commanderCount = deck.commanders.reduce(
            (total, card) => total + card.quantity,
            0
        );

        const mainboardCount = deck.mainboard.reduce(
            (total, card) => total + card.quantity, 0
        );
        
        const actual = commanderCount + mainboardCount;

        if (actual === expectedSize) {
            return [];
        }

        return [
            {
                code: INVALID_DECK_SIZE,
                details: {
                    actual,
                    expected: expectedSize
                },
                message: `Deck must contain exactly ${expectedSize} cards; found ${actual}.`
            }
        ]
    }
}
