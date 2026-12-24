import type { NormalizedCard } from "./card";

export type NormalizedDeck = {
  commanders: NormalizedCard[];
  companions: NormalizedCard[];
  mainboard: NormalizedCard[];
  name: string;
};
