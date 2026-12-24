import type { CardPrices } from "../../../domain/deck";
import type { ArchidektDeck } from "../schema";

type ArchidektPrices = ArchidektDeck["cards"][number]["card"]["prices"];

export function normalizePrices(prices: ArchidektPrices): CardPrices {
  return {
    cardKingdom: {
      foil: normalizePrice(prices.ckfoil),
      minimum: normalizePrice(prices.ckMinimum),
      standard: normalizePrice(prices.ck),
    },
    manaPool: {
      foil: normalizePrice(prices.mpfoil),
      minimum: normalizePrice(prices.mpMinimum),
      standard: normalizePrice(prices.mp),
    },
    tcgPlayer: {
      foil: normalizePrice(prices.tcgfoil),
      minimum: normalizePrice(prices.tcgMinimum),
      standard: normalizePrice(prices.tcg),
    },
  };
}

function normalizePrice(price: number | null | undefined): number | null {
  return price != null && price > 0 ? price : null;
}
