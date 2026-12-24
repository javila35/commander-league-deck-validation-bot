export type VendorPrices = {
  foil: number | null;
  minimum: number | null;
  standard: number | null;
};

export type CardPrices = {
  cardKingdom: VendorPrices;
  manaPool: VendorPrices;
  tcgPlayer: VendorPrices;
};
