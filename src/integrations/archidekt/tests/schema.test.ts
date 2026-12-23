import { describe, expect, it } from "vitest";
import { archidektDeckSchema } from "../schema";

const validDeck = {
  id: 123456,
  name: "test_deck_1",
  deckFormat: 3,
  categories: [],
  cards: [],
};

describe("archidektDeckSchema", () => {
  it("accepts a structurally valid deck response", () => {
    expect(archidektDeckSchema.safeParse(validDeck).success).toBe(true);
  });

  it.each(["id", "name", "deckFormat", "categories", "cards"])(
    "rejects a response missing %s",
    (field) => {
      expect(
        archidektDeckSchema.safeParse({
          ...validDeck,
          [field]: undefined,
        }).success,
      ).toBe(false);
    },
  );
});

describe("categories", () => {
  const validCategory = {
    includedInDeck: true,
    isPremier: false,
    name: "test_category_1",
  };

  it("accepts a valid category", () => {
    expect(
      archidektDeckSchema.safeParse({
        ...validDeck,
        categories: [validCategory],
      }).success,
    ).toBe(true);
  });

  it.each([
    { ...validCategory, includedInDeck: undefined },
    { ...validCategory, includedInDeck: "true" },
    { ...validCategory, isPremier: undefined },
    { ...validCategory, isPremier: "false" },
    { ...validCategory, name: undefined },
    { ...validCategory, name: 123 },
    null,
  ])("rejects an invalid category: %j", (category) => {
    expect(
      archidektDeckSchema.safeParse({
        ...validDeck,
        categories: [category],
      }).success,
    ).toBe(false);
  });
});

describe("cards", () => {
  const validCard = {
    card: {
      oracleCard: {
        cmc: 2,
        colorIdentity: ["Green", "White"],
        faces: [],
        gameChanger: false,
        keywords: [],
        layout: "normal",
        legalities: {
          commander: "legal",
        },
        manaCost: "{G}{W}",
        name: "test_card_1",
        power: "2",
        subTypes: ["Human"],
        superTypes: ["Legendary"],
        text: "test_oracle_text_1",
        toughness: "2",
        types: ["Creature"],
        uid: "test_oracle_1",
      },
      prices: {
        ck: 3.99,
        ckfoil: 5.99,
        ckMinimum: 0.99,
        mp: 2.99,
        mpfoil: 4.99,
        mpMinimum: 0.49,
        tcg: 3.49,
        tcgfoil: 5.49,
        tcgMinimum: 0.79,
      },
      uid: "test_printing_1",
    },
    categories: ["test_category_1", "test_category_2"],
    companion: false,
    quantity: 2,
  };

  it("accepts a valid card entry", () => {
    expect(
      archidektDeckSchema.safeParse({
        ...validDeck,
        cards: [validCard],
      }).success,
    ).toBe(true);
  });

  it.each([
    { ...validCard, card: undefined },
    { ...validCard, card: null },
    { ...validCard, card: "test_card_1" },
    { ...validCard, categories: undefined },
    { ...validCard, categories: "test_category_1" },
    { ...validCard, categories: [123] },
    { ...validCard, companion: undefined },
    { ...validCard, companion: "false" },
    { ...validCard, quantity: undefined },
    { ...validCard, quantity: "2" },
    { ...validCard, quantity: 0 },
    { ...validCard, quantity: -1 },
    { ...validCard, quantity: 1.5 },
    null,
  ])("rejects an invalid card enty: %j", (card) => {
    expect(
      archidektDeckSchema.safeParse({
        ...validDeck,
        cards: [card],
      }).success,
    ).toBe(false);
  });

  describe("card metadata", () => {
    it.each([
      { ...validCard.card, oracleCard: undefined },
      { ...validCard.card, oracleCard: null },
      { ...validCard.card, oracleCard: "test_card_1" },
      { ...validCard.card, prices: undefined },
      { ...validCard.card, prices: null },
      { ...validCard.card, prices: 123 },
      { ...validCard.card, uid: undefined },
      { ...validCard.card, uid: 123 },
    ])("rejects invalid card metadata: %j", (card) => {
      expect(
        archidektDeckSchema.safeParse({
          ...validDeck,
          cards: [{ ...validCard, card }],
        }).success,
      ).toBe(false);
    });
  });

  describe("oracle card identity", () => {
    const validOracleCard = validCard.card.oracleCard;

    it.each([
      { ...validOracleCard, name: undefined },
      { ...validOracleCard, name: 123 },
      { ...validOracleCard, name: "" },
      { ...validOracleCard, uid: undefined },
      { ...validOracleCard, uid: 123 },
      { ...validOracleCard, uid: "" },
    ])("rejects invalid oracle card identity: %j", (oracleCard) => {
      expect(
        archidektDeckSchema.safeParse({
          ...validDeck,
          cards: [
            {
              ...validCard,
              card: {
                ...validCard.card,
                oracleCard,
              },
            },
          ],
        }).success,
      ).toBe(false);
    });
  });

  describe("oracle card color identity", () => {
    it("accepts a colorless card", () => {
      expect(
        archidektDeckSchema.safeParse({
          ...validDeck,
          cards: [
            {
              ...validCard,
              card: {
                ...validCard.card,
                oracleCard: {
                  ...validCard.card.oracleCard,
                  colorIdentity: [],
                },
              },
            },
          ],
        }).success,
      ).toBe(true);
    });

    it.each([undefined, null, "Green", [123], ["Purple"], ["G"]])(
      "rejects invalid color identity: %j",
      (colorIdentity) => {
        expect(
          archidektDeckSchema.safeParse({
            ...validDeck,
            cards: [
              {
                ...validCard,
                card: {
                  ...validCard.card,
                  oracleCard: {
                    ...validCard.card.oracleCard,
                    colorIdentity,
                  },
                },
              },
            ],
          }).success,
        ).toBe(false);
      },
    );
  });

  describe("oracle card legality", () => {
    it.each(["banned", "legal", "not_legal", "restricted"])(
      "accepts a recognized legality status: %s",
      (commander) => {
        expect(
          archidektDeckSchema.safeParse({
            ...validDeck,
            cards: [
              {
                ...validCard,
                card: {
                  ...validCard.card,
                  oracleCard: {
                    ...validCard.card.oracleCard,
                    legalities: { commander },
                  },
                },
              },
            ],
          }).success,
        ).toBe(true);
      },
    );
  });

  it.each([
    undefined,
    null,
    "legal",
    {},
    { commander: null },
    { commander: 123 },
    { commander: "test_unkown_status" },
  ])("rejects invalid legality data: %j", (legalities) => {
    expect(
      archidektDeckSchema.safeParse({
        ...validDeck,
        cards: [
          {
            ...validCard,
            card: {
              ...validCard.card,
              oracleCard: {
                ...validCard.card.oracleCard,
                legalities,
              },
            },
          },
        ],
      }).success,
    ).toBe(false);
  });

  describe.each(["keywords", "subTypes", "superTypes", "types"] as const)(
    "oracle card %s",
    (field) => {
      it.each([
        { value: undefined },
        { value: "test_value_1" },
        { value: [123] },
      ])("rejects invalid field value: %j", ({ value }) => {
        expect(
          archidektDeckSchema.safeParse({
            ...validDeck,
            cards: [
              {
                ...validCard,
                card: {
                  ...validCard.card,
                  oracleCard: {
                    ...validCard.card.oracleCard,
                    [field]: value,
                  },
                },
              },
            ],
          }).success,
        ).toBe(false);
      });
    },
  );

  describe("oracle card attributes", () => {
    const validOracleCard = validCard.card.oracleCard;

    it.each([
      { cmc: 0, power: "", text: "", toughness: "" },
      { power: "*", toughness: "1+*" },
    ])("accepts valid card attributes: %j", (attributes) => {
      expect(
        archidektDeckSchema.safeParse({
          ...validDeck,
          cards: [
            {
              ...validCard,
              card: {
                ...validCard.card,
                oracleCard: {
                  ...validOracleCard,
                  ...attributes,
                },
              },
            },
          ],
        }).success,
      ).toBe(true);
    });

    it.each([
      { ...validOracleCard, cmc: undefined },
      { ...validOracleCard, cmc: "2" },
      { ...validOracleCard, cmc: -1 },
      { ...validOracleCard, gameChanger: undefined },
      { ...validOracleCard, gameChanger: "false" },
      { ...validOracleCard, power: undefined },
      { ...validOracleCard, power: 2 },
      { ...validOracleCard, text: undefined },
      { ...validOracleCard, text: 123 },
      { ...validOracleCard, toughness: undefined },
      { ...validOracleCard, toughness: 2 },
    ])("rejects invalid card attributes: %j", (oracleCard) => {
      expect(
        archidektDeckSchema.safeParse({
          ...validDeck,
          cards: [
            {
              ...validCard,
              card: {
                ...validCard.card,
                oracleCard,
              },
            },
          ],
        }).success,
      ).toBe(false);
    });
  });

  describe("oracle card faces", () => {
    const validOracleCard = validCard.card.oracleCard;

    const validFace = {
      manaCost: "{G}",
      name: "test_face_1",
      power: "2",
      subTypes: ["Human"],
      superTypes: ["Legendary"],
      text: "test_face_text_1",
      toughness: "2",
      types: ["Creature"],
    };

    it("accepts a multifaced card", () => {
      expect(
        archidektDeckSchema.safeParse({
          ...validDeck,
          cards: [
            {
              ...validCard,
              card: {
                ...validCard.card,
                oracleCard: {
                  ...validOracleCard,
                  faces: [
                    validFace,
                    {
                      ...validFace,
                      name: "test_face_2",
                    },
                  ],
                  layout: "transform",
                },
              },
            },
          ],
        }).success,
      ).toBe(true);
    });

    it.each([
      { ...validOracleCard, faces: undefined },
      { ...validOracleCard, faces: null },
      { ...validOracleCard, faces: {} },
      { ...validOracleCard, faces: [null] },
      { ...validOracleCard, faces: ["test_face_1"] },
      { ...validOracleCard, layout: undefined },
      { ...validOracleCard, layout: 123 },
      { ...validOracleCard, manaCost: undefined },
      { ...validOracleCard, manaCost: 123 },
    ])("rejects invalid face metadata: %j", (oracleCard) => {
      expect(
        archidektDeckSchema.safeParse({
          ...validDeck,
          cards: [
            {
              ...validCard,
              card: {
                ...validCard.card,
                oracleCard,
              },
            },
          ],
        }).success,
      ).toBe(false);
    });

    it.each([
      { ...validFace, manaCost: 123 },
      { ...validFace, name: "" },
      { ...validFace, power: 2 },
      { ...validFace, subTypes: [123] },
      { ...validFace, superTypes: [123] },
      { ...validFace, text: 123 },
      { ...validFace, toughness: 2 },
      { ...validFace, types: [123] },
    ])("rejects an invalid card face: %j", (face) => {
      expect(
        archidektDeckSchema.safeParse({
          ...validDeck,
          cards: [
            {
              ...validCard,
              card: {
                ...validCard.card,
                oracleCard: {
                  ...validOracleCard,
                  faces: [face],
                },
              },
            },
          ],
        }).success,
      ).toBe(false);
    });
  });

  describe("card prices", () => {
    const validPrices = validCard.card.prices;

    it.each([
      validPrices,
      {
        ck: 0,
        ckMinimum: 0,
        ckfoil: 0,
        mp: 0,
        mpMinimum: 0,
        mpfoil: 0,
        tcg: 0,
        tcgMinimum: 0,
        tcgfoil: 0,
      },
      {
        ck: null,
        ckMinimum: null,
        ckfoil: null,
        mp: null,
        mpMinimum: null,
        mpfoil: null,
        tcg: null,
        tcgMinimum: null,
        tcgfoil: null,
      },
      {},
    ])("accepts valid price metadata: %j", (prices) => {
      expect(
        archidektDeckSchema.safeParse({
          ...validDeck,
          cards: [
            {
              ...validCard,
              card: {
                ...validCard.card,
                prices,
              },
            },
          ],
        }).success,
      ).toBe(true);
    });

    describe.each([
      "ck",
      "ckfoil",
      "ckMinimum",
      "mp",
      "mpfoil",
      "mpMinimum",
      "tcg",
      "tcgfoil",
      "tcgMinimum",
    ] as const)("price field %s", (field) => {
      it.each([-0.01, "2.99", false, NaN, Infinity])(
        "rejects an invalid price: %s",
        (value) => {
          expect(
            archidektDeckSchema.safeParse({
              ...validDeck,
              cards: [
                {
                  ...validCard,
                  card: {
                    ...validCard.card,
                    prices: {
                      ...validPrices,
                      [field]: value,
                    },
                  },
                },
              ],
            }).success,
          ).toBe(false);
        },
      );
    });
  });
});
