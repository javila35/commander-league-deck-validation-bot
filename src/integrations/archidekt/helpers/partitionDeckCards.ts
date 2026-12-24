import type { ArchidektDeck } from "../schema";

type CardEntry = ArchidektDeck["cards"][number];

type PartitionedCards = {
  commanders: CardEntry[];
  companions: CardEntry[];
  excluded: CardEntry[];
  mainboard: CardEntry[];
};

export function partitionDeckCards(deck: ArchidektDeck): PartitionedCards {
  const result: PartitionedCards = {
    commanders: [],
    companions: [],
    excluded: [],
    mainboard: [],
  };

  const categories = new Map<string, ArchidektDeck["categories"][number]>();

  for (const category of deck.categories) {
    if (categories.has(category.name)) {
        throw new Error("Duplicate category name");
    }

    categories.set(category.name, category);
  }

  for (const card of deck.cards) {
    const primaryCategory = card.categories[0];

    if (!primaryCategory) {
      throw new Error("Missing primary category");
    }

    const category = categories.get(primaryCategory);

    if (!category) {
      throw new Error("Unknown primary category");
    }

    if (card.companion) {
      result.companions.push(card);
    } else if (primaryCategory === "Sideboard" || !category.includedInDeck) {
      result.excluded.push(card);
    } else if (category.isPremier) {
      result.commanders.push(card);
    } else {
      result.mainboard.push(card);
    }
  }
  return result;
}
