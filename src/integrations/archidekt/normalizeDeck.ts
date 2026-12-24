import type { NormalizedDeck } from "../../domain/deck";
import type { ArchidektDeck } from "./schema";
import { normalizeCard } from "./helpers/normalizeCard";
import { partitionDeckCards } from "./helpers/partitionDeckCards";

export function normalizeDeck(deck: ArchidektDeck): NormalizedDeck {
  const { commanders, companions, mainboard } = partitionDeckCards(deck);

  return {
    commanders: commanders.map(normalizeCard),
    companions: companions.map(normalizeCard),
    mainboard: mainboard.map(normalizeCard),
    name: deck.name,
  };
}
