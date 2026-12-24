import type { CardPrices } from "./prices";

export type Color = "Black" | "Blue" | "Green" | "Red" | "White";

export type CardLegality = "banned" | "legal" | "not_legal" | "restricted";

export type CardCharacteristics = {
  manaCost: string;
  name: string;
  power: string;
  subTypes: string[];
  superTypes: string[];
  text: string;
  toughness: string;
  types: string[];
};

export type NormalizedCard = CardCharacteristics & {
  colorIdentity: Color[];
  commanderLegality: CardLegality;
  faces: CardCharacteristics[];
  gameChanger: boolean;
  keywords: string[];
  layout: string;
  manaValue: number;
  oracleId: string;
  prices: CardPrices;
  printingId: string;
  quantity: number;
};
