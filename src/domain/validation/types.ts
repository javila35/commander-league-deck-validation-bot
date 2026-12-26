import type { NormalizedDeck } from "../deck";

export type ValidationViolation = {
  code: string;
  details?: Record<string, unknown>;
  message: string;
};

export type DeckRule = (deck: NormalizedDeck) => ValidationViolation[];
