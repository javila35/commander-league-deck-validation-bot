import type { ArchidektDeck } from "../schema";

export const mockDeck: ArchidektDeck = {
  cards: [],
  categories: [
    {
      includedInDeck: true,
      isPremier: true,
      name: "test_category_commander",
    },
    {
      includedInDeck: false,
      isPremier: false,
      name: "test_category_excluded",
    },
    {
      includedInDeck: true,
      isPremier: false,
      name: "test_category_mainboard",
    },
    {
      includedInDeck: true,
      isPremier: false,
      name: "Sideboard",
    },
  ],
  deckFormat: 3,
  id: 123456,
  name: "test_deck_1",
};

export const mockCard: ArchidektDeck["cards"][number] = {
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
      ckMinimum: 0.99,
      mpMinimum: 0.49,
      tcgMinimum: 0.79,
    },
    uid: "test_printing_1",
  },
  categories: ["test_category_mainboard"],
  companion: false,
  quantity: 1,
};