import { ChangeDetectionStrategy, Component, input } from '@angular/core';
import { Animal, AnimalType } from './animal';
import { AnimalAfar, AnimalAfarType } from './animal-afar';
import { Building, BUILDINGS, BuildingType } from './building';
import { BuildingAfar, BUILDINGS_AFAR, BuildingAfarType } from './building-afar';
import { Plant, PlantType } from './plant';
import { PlantAfar, PlantAfarType } from './plant-afar';
import { RoadsideSign, RoadsideSignType } from './roadside-sign';

export type DecorType =
  | AnimalType
  | AnimalAfarType
  | BuildingType
  | BuildingAfarType
  | PlantType
  | PlantAfarType
  | RoadsideSignType
  | 'tree'
  | 'pine'
  | 'bush'
  | 'flowers'
  | 'stones'
  | 'mushrooms'
  | 'stump'
  | 'peak'
  | 'pond'
  | 'reeds'
  | 'palm'
  | 'parasol'
  | 'shells'
  | 'boat'
  | 'lamp'
  | 'stand'
  | 'peacefulIsle';

/**
 * Something small on the grass, about 30 units high and standing on its own origin.
 * The colours come from the season (see styles.css); the "cap" is blossom or snow.
 */
@Component({
  selector: 'g[appDecor]',
  imports: [Animal, AnimalAfar, Building, BuildingAfar, Plant, PlantAfar, RoadsideSign],
  template: `
    @let kind = type();
    @switch (kind) {
      @case ('tree') {
        <svg:path d="M-2 0 L-1.500 -12 H1.500 L2 0Z" fill="#8a5a3c" />
        <svg:circle cx="-6" cy="-14" r="7" class="leaf" />
        <svg:circle cx="6" cy="-14" r="7" class="leaf" />
        <svg:circle cy="-20" r="9" class="leaf-light" />
        <svg:g class="cap">
          <svg:circle cx="-4" cy="-24" r="2.600" />
          <svg:circle cx="4" cy="-21" r="2.600" />
          <svg:circle cx="-7" cy="-15" r="2.200" />
          <svg:circle cx="7" cy="-14" r="2.200" />
          <svg:circle cx="1" cy="-28" r="2.400" />
        </svg:g>
      }
      @case ('pine') {
        <svg:path d="M-1.500 0 V-6 H1.500 V0Z" fill="#7a4f35" />
        <svg:path
          d="M-9 -5 L0 -18 L9 -5Z M-7 -13 L0 -25 L7 -13Z M-5 -20 L0 -31 L5 -20Z"
          fill="#3b7f5f"
        />
        <svg:path
          class="snow"
          d="M-3.500 -24 L0 -31 L3.500 -24 L1 -25.500 L-1 -23.500Z M-5 -16 L0 -22 L5 -16 L2 -17.500 L-1 -15.500Z"
        />
      }
      @case ('bush') {
        <svg:circle cx="-6" cy="-5" r="6" class="leaf" />
        <svg:circle cx="6" cy="-5" r="6" class="leaf" />
        <svg:circle cy="-8" r="7.500" class="leaf-light" />
        <svg:g class="cap">
          <svg:circle cx="-3" cy="-12" r="2" />
          <svg:circle cx="5" cy="-9" r="2" />
          <svg:circle cx="-7" cy="-7" r="1.800" />
        </svg:g>
      }
      @case ('flowers') {
        <svg:g class="flower">
          <svg:circle cx="-9" cy="-4" r="2.600" />
          <svg:circle cy="-7" r="2.600" />
          <svg:circle cx="8" cy="-3" r="2.600" />
          <svg:circle cx="-3" r="2.300" />
          <svg:circle cx="13" cy="-8" r="2.300" />
        </svg:g>
        <svg:g class="flower" style="fill: #ffd866">
          <svg:circle cx="-9" cy="-4" r="1" />
          <svg:circle cy="-7" r="1" />
          <svg:circle cx="8" cy="-3" r="1" />
          <svg:circle cx="-3" r="0.900" />
          <svg:circle cx="13" cy="-8" r="0.900" />
        </svg:g>
      }
      @case ('stones') {
        <svg:ellipse cx="-4" cy="-3" rx="7" ry="4.500" fill="#a9b4b8" />
        <svg:ellipse cx="6" cy="-2" rx="4.500" ry="3" fill="#bcc6c9" />
        <svg:path class="snow" d="M-10 -5 C-8 -9 0 -9 2 -5 C0 -6 -7 -6 -10 -5Z" />
      }
      @case ('mushrooms') {
        <svg:g class="soft">
          <svg:path d="M-6 0 V-7 H-1 V0Z M5 0 V-4 H8.500 V0Z" fill="#fff3d9" />
          <svg:path
            d="M-11 -6 C-10 -15 3 -15 4 -6Z M1.500 -3.500 C2 -9 11 -9 12 -3.500Z"
            fill="#c9553f"
          />
          <svg:g fill="#fff3d9">
            <svg:circle cx="-6" cy="-9.500" r="1.400" />
            <svg:circle cx="-1" cy="-8.500" r="1.100" />
            <svg:circle cx="7" cy="-5.500" r="0.900" />
          </svg:g>
        </svg:g>
        <svg:path d="M-13 0 q1 -4 2 0 M9 0 q1 -4 2 0" class="blade" />
      }
      @case ('stump') {
        <svg:path d="M-8 0 L-6.500 -8 H6.500 L8 0Z" fill="#8a5a3c" />
        <svg:ellipse cy="-8" rx="6.500" ry="2.600" fill="#e3bd8a" />
        <svg:ellipse cy="-8" rx="3" ry="1.100" fill="none" stroke="#b98a55" />
        <svg:path d="M12 0 q0 -7 3 -8 M12 0 q-1 -5 -3 -6" class="blade" />
      }
      @case ('peak') {
        <svg:path d="M-19 0 L-5 -27 L3 -15 L8 -21 L20 0Z" fill="#8d9ba6" />
        <svg:path d="M-5 -27 L3 -15 L-1 0 H-9 L-6 -14Z M8 -21 L20 0 H11Z" fill="#76858f" />
        <svg:path
          d="M-5 -27 L-10 -17.500 L-6.500 -19 L-4 -16.500 L-0.500 -20.500Z M8 -21 L5 -17.500 L8 -16.500 L10.500 -17Z"
          fill="#ffffff"
        />
      }
      @case ('pond') {
        <svg:ellipse cy="-6" rx="21" ry="9" fill="#e8d6a0" />
        <svg:ellipse cy="-6" rx="18.500" ry="7.200" class="water" />
        <svg:path d="M-10 -8 h7 M1 -4.500 h9" class="glint" />
        <svg:path d="M-9 -9 l5 4 l-2 3 M4 -11 l3 4 l6 1" class="ice" />
        <svg:path d="M-17 -5 v-9 M-14 -4 v-12 M17 -5 v-8" class="blade" />
        <svg:path d="M-17 -14 v-3 M-14 -16 v-3 M17 -13 v-3" class="tail" />
      }
      @case ('reeds') {
        <svg:path
          d="M-7 0 V-17 M-2 0 V-21 M3 0 V-16 M7 0 V-19 M-7 0 q-4 -8 -6 -9 M7 0 q4 -8 6 -9"
          class="blade"
        />
        <svg:path d="M-7 -17 v-5 M-2 -21 v-5 M3 -16 v-5 M7 -19 v-5" class="tail" />
      }
      @case ('palm') {
        <svg:ellipse rx="13" ry="3" fill="#ecd59a" />
        <svg:path d="M-2 0 C-1 -10 1 -16 4 -22 L7 -21 C4 -15 2.500 -9 2 0Z" fill="#a9774d" />
        <svg:path
          d="M5 -22 C-2 -30 -10 -27 -12 -19 C-7 -23 -1 -23 5 -22Z M5 -22 C10 -31 18 -28 20 -20 C15 -24 10 -23 5 -22Z M5 -22 C0 -34 8 -36 13 -32 C9 -31 7 -27 5 -22Z"
          fill="#3f9a66"
        />
        <svg:path
          d="M5 -22 C-1 -22 -6 -17 -5 -11 C-3 -16 1 -20 5 -22Z M5 -22 C11 -22 15 -17 14 -11 C12 -16 9 -20 5 -22Z"
          fill="#58b47c"
        />
      }
      @case ('parasol') {
        <svg:g class="soft">
          <svg:ellipse cx="2" rx="16" ry="3.500" fill="#ecd59a" />
          <svg:path d="M3 -1 L-1 -19" stroke="#b98a55" stroke-width="1.800" />
          <svg:path d="M-15 -13 C-14 -26 9 -30 13 -19Z" fill="#fff3d9" />
          <svg:path
            d="M-15 -13 C-14 -20 -9 -24 -3.500 -24.500 C-7 -21 -8.500 -18 -8.500 -14.500Z M-3.500 -24.500 C1 -24 3.500 -21 5 -17.500 L-2 -16Z"
            fill="#e2694f"
          />
          <svg:path d="M4 -1 h12 l2 -5" fill="none" stroke="#4d9cc0" stroke-width="2.400" />
        </svg:g>
      }
      @case ('shells') {
        <svg:ellipse cy="-2" rx="15" ry="4.500" fill="#ecd59a" />
        <svg:path d="M-8 -2 a4 4 0 0 1 8 0Z" fill="#f3a7a0" />
        <svg:path
          d="M-4 -2 v-3.500 M-4 -2 l-2.500 -2.500 M-4 -2 l2.500 -2.500"
          stroke="#d9776f"
          stroke-width="0.700"
        />
        <svg:path
          d="M5 -8 l1.200 2.500 2.800 .3 -2 2 .5 2.700 -2.500 -1.300 -2.500 1.300 .5 -2.700 -2 -2 2.800 -.3Z"
          fill="#f0a04b"
        />
      }
      @case ('boat') {
        <svg:path d="M-0.800 -6 V-27 H0.800 V-6Z" fill="#8a5a3c" />
        <svg:path d="M2 -26 C10 -20 12 -14 12 -9 H2Z" fill="#fffdf6" />
        <svg:path d="M-2 -23 C-7 -17 -9 -13 -9.500 -9 H-2Z" fill="#f3b562" />
        <svg:path d="M-14 -7 H15 C13 -1 10 0 7 0 H-7 C-11 0 -13 -3 -14 -7Z" fill="#c9553f" />
      }
      @case ('lamp') {
        <svg:path d="M-1 0 V-24 H1 V0Z M-4 0 V-2 H4 V0Z" fill="#4a5a68" />
        <svg:path d="M-4 -31 H4 L3 -24 H-3Z" fill="#ffe39a" />
        <svg:path d="M-5 -31 L0 -34.500 L5 -31Z" fill="#4a5a68" />
      }
      @case ('stand') {
        <svg:rect x="-9" y="-24" width="18" height="22" rx="2" fill="#2f6f9f" />
        <svg:path d="M-6.500 -21 H6.500 V-18.500 H-6.500Z" fill="#fffdf6" />
        <svg:g>
          <svg:rect x="-6.500" y="-16" width="5.500" height="5" rx="0.600" fill="#f3b562" />
          <svg:rect x="1" y="-16" width="5.500" height="5" rx="0.600" fill="#8ec9a0" />
          <svg:rect x="-6.500" y="-9" width="5.500" height="5" rx="0.600" fill="#f3a7a0" />
          <svg:rect x="1" y="-9" width="5.500" height="5" rx="0.600" fill="#bfe0ee" />
        </svg:g>
        <svg:circle cx="-6" cy="-1" r="1.800" fill="#3a3a3a" />
        <svg:circle cx="6" cy="-1" r="1.800" fill="#3a3a3a" />
      }
      @case ('peacefulIsle') {
        <svg:ellipse cy="1" rx="29" ry="5.500" fill="#ecd59a" />
        <svg:ellipse cy="-0.500" rx="26" ry="4.500" class="leaf-light" />
        <svg:g appAnimal="lionAndLamb" />
      }
      @case ('lamb')
      @case ('rabbit')
      @case ('fawn')
      @case ('lionAndLamb')
      @case ('ibex')
      @case ('cat')
      @case ('duck')
      @case ('camel')
      @case ('giraffe')
      @case ('elephant')
      @case ('heron')
      @case ('turtle') {
        <svg:g [appAnimal]="kind" />
      }
      @case ('baobab')
      @case ('acacia')
      @case ('bamboo')
      @case ('paddy')
      @case ('duneGrass')
      @case ('fruitTree') {
        <svg:g [appPlant]="kind" />
      }
      @case ('blossom')
      @case ('sheaf')
      @case ('basket')
      @case ('prints')
      @case ('drift') {
        <svg:g [appRoadsideSign]="kind" />
      }
      @case ('reindeer')
      @case ('buffalo')
      @case ('pelican')
      @case ('pigeon')
      @case ('squirrel')
      @case ('seal')
      @case ('horse')
      @case ('toucan')
      @case ('capybara')
      @case ('kangaroo')
      @case ('llama')
      @case ('donkey') {
        <svg:g [appAnimalAfar]="kind" />
      }
      @case ('jungleTree')
      @case ('lotus')
      @case ('bigLeaves')
      @case ('gumTree')
      @case ('cactus')
      @case ('oliveTree')
      @case ('cypress')
      @case ('vines') {
        <svg:g [appPlantAfar]="kind" />
      }
      @case ('redCabin')
      @case ('floatingHouse')
      @case ('tower')
      @case ('gardenFlats')
      @case ('metro')
      @case ('yurt')
      @case ('longhouse')
      @case ('homestead')
      @case ('stoneHouse')
      @case ('whiteHouse') {
        <svg:g [appBuildingAfar]="kind" />
      }
      @default {
        <svg:g [appBuilding]="kind" />
      }
    }
  `,
  styles: `
    .leaf,
    .leaf-light,
    .cap,
    .snow,
    .flower {
      transition:
        fill 2s,
        opacity 2s;
    }
    .leaf {
      fill: var(--leaf);
    }
    .leaf-light {
      fill: var(--leaf-light);
    }
    .cap {
      fill: var(--cap);
      opacity: var(--cap-opacity);
    }
    .snow {
      fill: #ffffff;
      opacity: var(--snow-opacity);
    }
    .flower {
      fill: var(--flower);
      opacity: var(--flower-opacity);
    }
    /* What nobody finds outside in winter. */
    .soft {
      opacity: var(--flower-opacity);
      transition: opacity 2s;
    }
    .water {
      fill: var(--river);
      transition: fill 2s;
    }
    .glint,
    .blade,
    .tail {
      fill: none;
      stroke-linecap: round;
    }
    .glint {
      stroke: #ffffff;
      stroke-width: 1.2;
      opacity: 0.7;
    }
    .ice {
      fill: none;
      stroke: #ffffff;
      stroke-width: 1;
      opacity: var(--snow-opacity);
      transition: opacity 2s;
    }
    .blade {
      stroke: var(--leaf);
      stroke-width: 1.4;
    }
    .tail {
      stroke: #8a5a3c;
      stroke-width: 2.6;
    }
  `,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class Decor {
  readonly type = input.required<DecorType>({ alias: 'appDecor' });
}

/** How high above the ground its light is, for a place that is lit at night. */
export function lightHeight(type: DecorType): number | null {
  if (type === 'lamp') return 27;
  if (type === 'lighthouse') return 32;
  return [...BUILDINGS, ...BUILDINGS_AFAR].some((building) => building === type) ? 9 : null;
}
