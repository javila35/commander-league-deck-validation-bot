import { describe, expect, it } from "vitest";
import { mockCard, mockDeck } from "../../../deck/tests/fixtures";
import {
  createCommanderCountRule,
  INVALID_COMMANDER_COUNT,
} from "../commanderCount";

describe("createCommanderCountRule", () => {
  const validate = createCommanderCountRule();

  it.each([1, 2])("accepts a deck with %i commanders", (count) => {
    expect(
      validate({
        ...mockDeck,
        commanders: Array.from({ length: count }, () => ({ ...mockCard })),
      }),
    ).toEqual([]);
  });

  it.each([
    { actual: 0, quantities: [] },
    { actual: 3, quantities: [1, 1, 1] },
    { actual: 3, quantities: [3] },
  ])(
    "rejects an invalid commander count: $quantities",
    ({ actual, quantities }) => {
      expect(
        validate({
          ...mockDeck,
          commanders: quantities.map((quantity) => ({
            ...mockCard,
            quantity,
          })),
        }),
      ).toEqual([
        {
          code: INVALID_COMMANDER_COUNT,
          details: {
            actual,
            maximum: 2,
            minimum: 1,
          },
          message: `Deck must contain between 1 and 2 commanders; found ${actual}.`,
        },
      ]);
    },
  );
  it("does not count companions or mainboard cards as commanders", () => {
    expect(
      validate({
        ...mockDeck,
        companions: [mockCard],
        mainboard: [{ ...mockCard, quantity: 100 }],
      }),
    ).toEqual([
      {
        code: INVALID_COMMANDER_COUNT,
        details: {
          actual: 0,
          maximum: 2,
          minimum: 1,
        },
        message: "Deck must contain between 1 and 2 commanders; found 0.",
      },
    ]);
  });

  it("supports custom commander count restrictions", () => {
    const validateCustom = createCommanderCountRule({
      maximum: 3,
      minimum: 2,
    });

    expect(
      validateCustom({
        ...mockDeck,
        commanders: [mockCard, mockCard, mockCard],
      }),
    ).toEqual([]);

    expect(
      validateCustom({
        ...mockDeck,
        commanders: [mockCard],
      }),
    ).toEqual([
      {
        code: INVALID_COMMANDER_COUNT,
        details: {
          actual: 1,
          maximum: 3,
          minimum: 2,
        },
        message: "Deck must contain between 2 and 3 commanders; found 1.",
      },
    ]);
  });
});
