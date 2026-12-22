import { z } from "zod";

const archidektCardFaceSchema = z.object({
  manaCost: z.string(),
  name: z.string().min(1),
  power: z.string(),
  subTypes: z.array(z.string()),
  superTypes: z.array(z.string()),
  text: z.string(),
  toughness: z.string(),
  types: z.array(z.string()),
});

const archidektOracleCardSchema = z.object({
  cmc: z.number().nonnegative(),
  colorIdentity: z.array(z.enum(["Black", "Blue", "Green", "Red", "White"])),
  faces: z.array(archidektCardFaceSchema),
  gameChanger: z.boolean(),
  keywords: z.array(z.string()),
  layout: z.string(),
  legalities: z.object({
    commander: z.enum(["banned", "legal", "not_legal", "restricted"]),
  }),
  manaCost: z.string(),
  name: z.string().min(1),
  power: z.string(),
  subTypes: z.array(z.string()),
  superTypes: z.array(z.string()),
  text: z.string(),
  toughness: z.string(),
  types: z.array(z.string()),
  uid: z.string().min(1),
});

const archidektCardSchema = z.object({
  oracleCard: archidektOracleCardSchema,
  prices: z.looseObject({}),
  uid: z.string(),
});

const archidektCardEntrySchema = z.object({
  card: archidektCardSchema,
  categories: z.array(z.string()),
  companion: z.boolean(),
  quantity: z.number().int().positive(),
});

const archidektCategorySchema = z.object({
  includedInDeck: z.boolean(),
  isPremier: z.boolean(),
  name: z.string(),
});

export const archidektDeckSchema = z.object({
  cards: z.array(archidektCardEntrySchema),
  categories: z.array(archidektCategorySchema),
  deckFormat: z.number(),
  id: z.number(),
  name: z.string(),
});
