import { describe, expect, it } from "vitest";
import { normalizePrices } from "../normalizePrices";

describe("normalizePrices", () => {
  it("normalizes prices from all supported vendors", () => {
    expect(
      normalizePrices({
        ck: 3.99,
        ckfoil: 5.99,
        ckMinimum: 0.99,
        mp: 2.99,
        mpfoil: 4.99,
        mpMinimum: 0.49,
        tcg: 3.49,
        tcgfoil: 5.49,
        tcgMinimum: 0.79,
      }),
    ).toEqual({
      cardKingdom: {
        foil: 5.99,
        minimum: 0.99,
        standard: 3.99,
      },
      manaPool: {
        foil: 4.99,
        minimum: 0.49,
        standard: 2.99,
      },
      tcgPlayer: {
        foil: 5.49,
        minimum: 0.79,
        standard: 3.49,
      },
    });
  });

  it("normalizes mixed available and unavailable prices", () => {
    expect(
      normalizePrices({
        ck: 0,
        ckfoil: null,
        ckMinimum: 0.59,
        mp: 1.04,
        mpMinimum: 1.04,
        tcg: 0,
        tcgfoil: 0,
        tcgMinimum: 1.3,
      }),
    ).toEqual({
      cardKingdom: {
        foil: null,
        minimum: 0.59,
        standard: null,
      },
      manaPool: {
        foil: null,
        minimum: 1.04,
        standard: 1.04,
      },
      tcgPlayer: {
        foil: null,
        minimum: 1.3,
        standard: null,
      },
    });
  });

  it("normalizes completely unavailable pricing", () => {
    expect(normalizePrices({})).toEqual({
      cardKingdom: {
        foil: null,
        minimum: null,
        standard: null,
      },
      manaPool: {
        foil: null,
        minimum: null,
        standard: null,
      },
      tcgPlayer: {
        foil: null,
        minimum: null,
        standard: null,
      },
    });
  });
});
