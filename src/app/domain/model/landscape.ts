export const LANDSCAPES = ['village', 'forest', 'seaside', 'mountains', 'lake', 'town'] as const;
export type Landscape = (typeof LANDSCAPES)[number];
