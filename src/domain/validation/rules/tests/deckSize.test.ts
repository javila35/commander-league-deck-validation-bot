import { describe, expect, it } from "vitest";
import { mockCard, mockDeck } from "../../../deck/tests/fixtures";
import { createDeckSizeRule, INVALID_DECK_SIZE } from "../deckSize";

describe("createDeckSizeRule", () => {
  const validate = createDeckSizeRule(100);

  it.each([
    {
      commanders: [1],
      companions: [],
      mainboard: [99],
    },
    {
      commanders: [1, 1],
      companions: [],
      mainboard: [98],
    },
    {
      commanders: [1],
      companions: [1],
      mainboard: [99],
    },
    {
      commanders: [1],
      companions: [],
      mainboard: [36, 63],
    },
  ])(
    "accepts a deck of exactly 100 cards: %j",
    ({ commanders, companions, mainboard }) => {
      const result = validate({
        ...mockDeck,
        commanders: commanders.map((quantity) => ({
          ...mockCard,
          quantity,
        })),
        companions: companions.map((quantity) => ({
          ...mockCard,
          quantity,
        })),
        mainboard: mainboard.map((quantity) => ({
          ...mockCard,
          quantity,
        })),
      });

      expect(result).toEqual([]);
    },
  );

  it.each([99, 101])("rejects a deck containing %i cards", (actual) => {
    const result = validate({
      ...mockDeck,
      commanders: [mockCard],
      mainboard: [{ ...mockCard, quantity: actual - 1 }],
    });

    expect(result).toEqual([
      {
        code: INVALID_DECK_SIZE,
        details: {
          actual,
          expected: 100,
        },
        message: `Deck must contain exactly 100 cards; found ${actual}.`,
      },
    ]);
  });

  it("rejects an empty deck", () => {
    expect(validate(mockDeck)).toEqual([
      {
        code: INVALID_DECK_SIZE,
        details: {
          actual: 0,
          expected: 100,
        },
        message: "Deck must contain exactly 100 cards; found 0.",
      },
    ]);
  });

  it("supports a custom deck size restriction", () => {
    const validateCustomSize = createDeckSizeRule(60);

    expect(
      validateCustomSize({
        ...mockDeck,
        commanders: [mockCard],
        mainboard: [
          {
            ...mockCard,
            quantity: 59,
          },
        ],
      }),
    ).toEqual([]);
  });

  it("defaults to a deck size of 100", () => {
    const validateDefault = createDeckSizeRule();

    expect(validateDefault(mockDeck)).toEqual([
      {
        code: INVALID_DECK_SIZE,
        details: {
          actual: 0,
          expected: 100,
        },
        message: "Deck must contain exactly 100 cards; found 0.",
      },
    ]);
  });

  it("rejects a deck exceeding a custom size restriction", () => {
    const validateCustomSize = createDeckSizeRule(60);

    expect(
      validateCustomSize({
        ...mockDeck,
        commanders: [mockCard],
        mainboard: [
          {
            ...mockCard,
            quantity: 99,
          },
        ],
      }),
    ).toEqual([
      {
        code: INVALID_DECK_SIZE,
        details: {
          actual: 100,
          expected: 60,
        },
        message: "Deck must contain exactly 60 cards; found 100.",
      },
    ]);
  });

  it("validates deck size indepenetly of commander count", () => {
    expect(
      validate({
        ...mockDeck,
        mainboard: [{ ...mockCard, quantity: 100 }],
      }),
    ).toEqual([]);
  });
});