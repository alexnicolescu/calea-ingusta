import { CardType, GatheringCard } from '../model/card';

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
    description: 'La o întrebare, contează ca răspuns corect.',
  },
  friend: {
    name: 'Prieten',
    description: '+1 la zar la următoarea încercare. Se folosește singură.',
  },
  hospitality: {
    name: 'Ospitalitate',
    description: 'La sfârșitul mutării inviți pe cineva și primiți amândoi câte 1 punct.',
  },
  familyWorship: {
    name: 'Închinare în familie',
    description: 'Răspunzi la o întrebare împreună cu cineva și câștigați amândoi.',
  },
  broadcasting: {
    name: 'Broadcasting cu grupa',
    description: 'La sfârșitul mutării te uiți cu până la 3 jucători și primiți toți câte 1 punct.',
  },
};

export const CARD_TYPES = Object.keys(CARDS) as CardType[];

/** How many others each of these cards brings together with the player, at most. */
export const MOST_GUESTS: Record<GatheringCard, number> = { hospitality: 1, broadcasting: 3 };
