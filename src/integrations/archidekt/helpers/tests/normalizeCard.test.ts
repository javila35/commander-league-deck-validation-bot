import { describe, expect, it } from "vitest";
import { mockCard } from "../../tests/fixtures";
import { normalizeCard } from "../normalizeCard";

const mockFace = {
  manaCost: "",
  name: "test_face_1",
  power: "*",
  subTypes: ["Human"],
  superTypes: ["Legendary"],
  text: "test_face_text_1",
  toughness: "1+*",
  types: ["Creature"],
};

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
      prices: {
        cardKingdom: {
          foil: null,
          minimum: 0.99,
          standard: null,
        },
        manaPool: {
          foil: null,
          minimum: 0.49,
          standard: null,
        },
        tcgPlayer: {
          foil: null,
          minimum: 0.79,
          standard: null,
        },
      },
      printingId: "test_printing_1",
      quantity: 4,
      subTypes: ["Human"],
      superTypes: ["Legendary"],
      text: "test_oracle_text_1",
      toughness: "2",
      types: ["Creature"],
    });
  });

  it("preserves multiple card faces in their original order", () => {
    const secondFace = {
      ...mockFace,
      name: "test_face_2",
      power: "4",
      toughness: "4",
    };

    const result = normalizeCard({
      ...mockCard,
      card: {
        ...mockCard.card,
        oracleCard: {
          ...mockCard.card.oracleCard,
          faces: [mockFace, secondFace],
          layout: "transform",
        },
      },
    });

    expect(result.faces).toEqual([mockFace, secondFace]);
    expect(result.layout).toBe("transform");
  });

  it("isolates normalized card references from the original entry", () => {
    const entry = structuredClone({
      ...mockCard,
      card: {
        ...mockCard.card,
        oracleCard: {
          ...mockCard.card.oracleCard,
          faces: [mockFace],
        },
      },
    });

    const originalEntry = structuredClone(entry);
    const result = normalizeCard(entry);

    expect(entry).toEqual(originalEntry);

    result.colorIdentity.push("Blue");
    result.keywords.push("Flying");
    result.subTypes.push("Wizard");
    result.superTypes.push("Snow");
    result.types.push("Artifact");

    const face = result.faces[0];

    if (!face) {
      throw new Error("Expected a normalized card face");
    }

    face.name = "test_modified_face";
    face.subTypes.push("Wizard");
    face.superTypes.push("Snow");
    face.types.push("Artifact");

    result.faces.push({ ...mockFace });

    expect(entry).toEqual(originalEntry);
  });

  it("normalizes a card without available pricing", () => {
    const result = normalizeCard({
      ...mockCard,
      card: {
        ...mockCard.card,
        prices: {},
      },
    });

    expect(result).toHaveProperty("prices", {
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
