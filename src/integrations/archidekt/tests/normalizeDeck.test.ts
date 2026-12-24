import { describe, expect, it } from "vitest";
import { normalizeCard } from "../helpers/normalizeCard";
import { normalizeDeck } from "../normalizeDeck";
import { mockCard, mockDeck } from "./fixtures";

describe("normalizeDeck", () => {
  it("normalizes an empty deck", () => {
    expect(normalizeDeck(mockDeck)).toEqual({
      commanders: [],
      companions: [],
      mainboard: [],
      name: "test_deck_1",
    });
  });

  it("normalizes a mixed deck and excludes non-deck cards", () => {
    const commander = {
      ...mockCard,
      categories: ["test_category_commander"],
    };

    const companion = {
      ...mockCard,
      categories: ["Sideboard"],
      companion: true,
    };

    const excluded = {
      ...mockCard,
      categories: ["test_category_excluded"],
    };

    const mainboard = {
      ...mockCard,
      quantity: 36,
    };

    const secondMainboard = {
      ...mockCard,
      quantity: 4,
    };

    const sideboard = {
      ...mockCard,
      categories: ["Sideboard"],
    };

    const result = normalizeDeck({
      ...mockDeck,
      cards: [
        commander,
        companion,
        excluded,
        mainboard,
        secondMainboard,
        sideboard,
      ],
    });

    expect(result).toEqual({
      commanders: [normalizeCard(commander)],
      companions: [normalizeCard(companion)],
      mainboard: [normalizeCard(mainboard), normalizeCard(secondMainboard)],
      name: "test_deck_1",
    });
  });

  it("rejects a deck containing an unkown primary category", () => {
    expect(() =>
      normalizeDeck({
        ...mockDeck,
        cards: [
          mockCard,
          {
            ...mockCard,
            categories: ["test_category_unknown"],
          },
        ],
      }),
    ).toThrow("Unknown primary category");
  });

  it("does not mutate the original deck", () => {
    const deck = structuredClone({
      ...mockDeck,
      cards: [mockCard],
    });

    const originalDeck = structuredClone(deck);

    normalizeDeck(deck);

    expect(deck).toEqual(originalDeck);
  });
});
