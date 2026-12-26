import { NormalizedCard, NormalizedDeck } from "../";

export const mockCard: NormalizedCard = {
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
  printingId: "test_pricing_1",
  quantity: 1,
  subTypes: ["Human"],
  superTypes: ["Legendary"],
  text: "test_oracle_text_1",
  toughness: "2",
  types: ["Creature"],
};

export const mockDeck: NormalizedDeck = {
  commanders: [],
  companions: [],
  mainboard: [],
  name: "test_deck_1",
};
