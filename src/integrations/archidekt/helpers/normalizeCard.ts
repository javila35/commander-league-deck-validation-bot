import type { NormalizedCard } from "../../../domain/deck";
import type { ArchidektDeck } from "../schema";

export function normalizeCard(
  entry: ArchidektDeck["cards"][number],
): NormalizedCard {
  const { oracleCard } = entry.card;

  return {
    colorIdentity: [...oracleCard.colorIdentity],
    commanderLegality: oracleCard.legalities.commander,
    faces: oracleCard.faces.map((face) => ({
      manaCost: face.manaCost,
      name: face.name,
      power: face.power,
      subTypes: [...face.subTypes],
      superTypes: [...face.superTypes],
      text: face.text,
      toughness: face.toughness,
      types: [...face.types],
    })),
    gameChanger: oracleCard.gameChanger,
    keywords: [...oracleCard.keywords],
    layout: oracleCard.layout,
    manaCost: oracleCard.manaCost,
    manaValue: oracleCard.cmc,
    name: oracleCard.name,
    oracleId: oracleCard.uid,
    power: oracleCard.power,
    printingId: entry.card.uid,
    quantity: entry.quantity,
    subTypes: [...oracleCard.subTypes],
    superTypes: [...oracleCard.superTypes],
    text: oracleCard.text,
    toughness: oracleCard.toughness,
    types: [...oracleCard.types],
  };
}
