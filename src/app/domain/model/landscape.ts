export const LANDSCAPES = [
  'village',
  'forest',
  'seaside',
  'mountains',
  'lake',
  'town',
  'desert',
  'savanna',
  'terraces',
  'island',
  'north',
  'steppe',
  'jungle',
  'outback',
  'highlands',
  'vineyards',
] as const;
export type Landscape = (typeof LANDSCAPES)[number];
