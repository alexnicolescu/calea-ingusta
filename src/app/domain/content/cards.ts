import { CardType } from '../model/card';

export interface CardInfo {
  name: string;
  description: string;
}

export const CARDS: Record<CardType, CardInfo> = {
  elders: {
    name: 'Ajutorul bătrânilor',
    description:
      'Te întărește când ești slab și rezolvă un păcat grav. O folosești în loc să muți.',
  },
  prayer: {
    name: 'Rugăciune',
    description: 'Dai încă o dată cu zarul la o încercare.',
  },
  study: {
    name: 'Studiu personal',
    description: 'Te ajută la o întrebare.',
  },
  friend: {
    name: 'Prieten',
    description: '+1 la zar la următoarea încercare. Se folosește singură.',
  },
};

export const CARD_TYPES = Object.keys(CARDS) as CardType[];
