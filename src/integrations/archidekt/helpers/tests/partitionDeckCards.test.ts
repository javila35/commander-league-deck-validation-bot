import { describe, expect, it } from "vitest";
import { mockCard, mockDeck } from "../../tests/fixtures";
import { partitionDeckCards } from "../partitionDeckCards";

describe("partitionDeckCards", () => {
  it.each([
    {
      categories: ["test_category_mainboard"],
      companion: false,
      group: "mainboard",
    },
    {
      categories: ["test_category_commander"],
      companion: false,
      group: "commanders",
    },
    {
      categories: ["test_category_excluded"],
      companion: false,
      group: "excluded",
    },
    {
      categories: ["Sideboard"],
      companion: false,
      group: "excluded",
    },
    {
      categories: ["Sideboard"],
      companion: true,
      group: "companions",
    },
    {
      categories: ["test_category_mainboard", "test_category_commander"],
      companion: false,
      group: "mainboard",
    },
    {
      categories: ["test_category_mainboard", "test_category_excluded"],
      companion: false,
      group: "mainboard",
    },
  ])(
    "partitions card into $group: $categories",
    ({ categories, companion, group }) => {
      const card = {
        ...mockCard,
        categories,
        companion,
      };

      const result = partitionDeckCards({
        ...mockDeck,
        cards: [card],
      });

      expect(result).toEqual({
        commanders: [],
        companions: [],
        excluded: [],
        mainboard: [],
        [group]: [card],
      });
    },
  );

  it("rejects a card without a primary category", () => {
    expect(() =>
      partitionDeckCards({
        ...mockDeck,
        cards: [{ ...mockCard, categories: [] }],
      }),
    ).toThrow("Missing primary category");
  });

  it("rejects a card with an unknown primary category", () => {
    expect(() =>
      partitionDeckCards({
        ...mockDeck,
        cards: [
          {
            ...mockCard,
            categories: ["test_category_unknown"],
          },
        ],
      }),
    ).toThrow("Unknown primary category");
  });

  it("rejects an invalid card after processing a valid card", () => {
    expect(() =>
      partitionDeckCards({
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
    const deck = {
      ...mockDeck,
      cards: [
        mockCard,
        {
          ...mockCard,
          categories: ["test_category_commander"],
        },
      ],
    };

    const originalDeck = structuredClone(deck);

    partitionDeckCards(deck);

    expect(deck).toEqual(originalDeck);
  });

  it("partitions an empty deck", () => {
    expect(partitionDeckCards(mockDeck)).toEqual({
      commanders: [],
      companions: [],
      excluded: [],
      mainboard: [],
    });
  });

  it("partitions a mixed deck while preserving quantities", () => {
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
      categories: ["test_category_excluded", "test_category_commander"],
    };

    const mainboard = {
      ...mockCard,
      categories: ["test_category_mainboard"],
      quantity: 36,
    };

    const sideboard = {
      ...mockCard,
      categories: ["Sideboard"],
    };

    expect(
      partitionDeckCards({
        ...mockDeck,
        cards: [commander, mainboard, excluded, companion, sideboard],
      }),
    ).toEqual({
      commanders: [commander],
      companions: [companion],
      excluded: [excluded, sideboard],
      mainboard: [mainboard],
    });
  });

  it("rejects duplicate category names", () => {
    expect(() =>
      partitionDeckCards({
        ...mockDeck,
        categories: [
          ...mockDeck.categories,
          {
            includedInDeck: false,
            isPremier: false,
            name: "test_category_mainboard",
          },
        ],
      }),
    ).toThrow("Duplicate category name");
  });
});
