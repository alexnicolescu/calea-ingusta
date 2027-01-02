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
] as const;
export type Landscape = (typeof LANDSCAPES)[number];
