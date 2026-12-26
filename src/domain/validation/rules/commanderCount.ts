import type { DeckRule } from "../types";

export const INVALID_COMMANDER_COUNT = "INVALID_COMMANDER_COUNT" as const;

type CommanderCountOptions = {
  maximum: number;
  minimum: number;
};

export function createCommanderCountRule(
  options: CommanderCountOptions = {
    maximum: 2,
    minimum: 1,
  },
): DeckRule {
    const { maximum, minimum } = options;

    return (deck) => {
        const actual = deck.commanders.reduce(
            (total, card) => total + card.quantity, 0
        )

        if (actual >= minimum && actual <= maximum) {
            return [];
        }

        return [{
            code: INVALID_COMMANDER_COUNT,
            details: {
                actual,
                maximum,
                minimum
            },
            message: `Deck must contain between ${minimum} and ${maximum} commanders; found ${actual}.`
        }]
    }
}
