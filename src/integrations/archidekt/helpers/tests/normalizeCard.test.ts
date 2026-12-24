import { describe, expect, it } from "vitest";
import { mockCard } from "../../tests/fixtures";
import { normalizeCard } from "../normalizeCard";

describe("normalizeCard", () => {
  it("normalizes an Archidekt card entry", () => {
    const result = normalizeCard({
      ...mockCard,
      quantity: 4,
    });

    expect(result).toEqual({
      colorIdentity: ["Green", "White"],
      commanderLegality: "legal",
      faces: [],
      gameChanger: false,
      keywords: [],
      layout: "normal",
      manaCost: "{G}{W}",
      manaValue: 2,
      name: "test_card_1",
      oracleId: "test_oracle_1",
      power: "2",
      printingId: "test_printing_1",
      quantity: 4,
      subTypes: ["Human"],
      superTypes: ["Legendary"],
      text: "test_oracle_text_1",
      toughness: "2",
      types: ["Creature"],
    });
  });

  it("preserves multifaced card characteristics", () => {
    const face = {
      manaCost: "",
      name: "test_face_1",
      power: "*",
      subTypes: ["Human"],
      superTypes: ["Legendary"],
      text: "test_face_text_1",
      toughness: "1+*",
      types: ["Creature"],
    };

    const result = normalizeCard({
      ...mockCard,
      card: {
        ...mockCard.card,
        oracleCard: {
          ...mockCard.card.oracleCard,
          faces: [face],
          layout: "transform",
        },
      },
    });

    expect(result.faces).toEqual([face]);
    expect(result.layout).toBe("transform");
  });
});
