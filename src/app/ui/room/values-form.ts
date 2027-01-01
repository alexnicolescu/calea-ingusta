import { ChangeDetectionStrategy, Component, input, output } from '@angular/core';
import { GameValues } from '../../domain/model/game-values';

interface ValueField {
  key: keyof GameValues;
  label: string;
  min: number;
  max: number;
}

const field = (key: keyof GameValues, label: string, min: number, max: number): ValueField => ({
  key,
  label,
  min,
  max,
});

const FIELDS: ValueField[] = [
  field('startPoints', 'Puncte la început', 1, 20),
  field('maxPoints', 'Puncte, cel mult', 5, 20),
  field('pointsToEndure', 'Puncte necesare la final', 1, 20),
  field('easyPoints', 'Răspuns corect, ușor', 0, 5),
  field('mediumPoints', 'Răspuns corect, mediu', 0, 5),
  field('hardPoints', 'Răspuns corect, greu', 0, 5),
  field('easySeconds', 'Secunde, ușor', 5, 180),
  field('mediumSeconds', 'Secunde, mediu', 5, 180),
  field('hardSeconds', 'Secunde, greu', 5, 180),
  field('activityPoints', 'Întrunire și Predicare', 0, 5),
  field('trialPoints', 'Încercare trecută', 0, 5),
  field('minorSinPoints', 'Puncte pierdute la un păcat minor', 0, 10),
  field('minorThreshold', 'Prag la încercarea minoră', 1, 20),
  field('graveThreshold', 'Prag la încercarea gravă', 1, 20),
  field('trialRise', 'Cu cât cresc pragurile spre final (0 = deloc)', 0, 5),
  field('weakBelow', 'Ești slab când ai sub atâtea puncte', 0, 20),
  field('eldersPoints', 'Puncte primite prin ajutorul bătrânilor', 0, 10),
  field('firstEncouragementCost', 'Costul primei încurajări', 0, 5),
  field('secondEncouragementCost', 'Costul celei de-a doua la rând', 0, 5),
  field('laterEncouragementCost', 'Costul de la a treia încolo', 0, 5),
  field('turnsWithoutCare', '−1 după atâtea mutări în care uiți de tine (0 = niciodată)', 0, 10),
  field('turnsWithoutHelping', '−1 după atâtea mutări doar pentru tine (0 = niciodată)', 0, 10),
  field(
    'turnsWithoutStudying',
    'Studiul biblic se oprește după atâtea mutări (0 = niciodată)',
    0,
    10,
  ),
  field('upsetPoints', 'Puncte pierdute la final dacă nu te-ai împăcat', 0, 10),
  field('maxCards', 'Cărți în mână', 1, 6),
];

@Component({
  selector: 'app-values-form',
  template: `
    @for (item of fields; track item.key) {
      <label>
        {{ item.label }}
        <input
          type="number"
          class="field"
          inputmode="numeric"
          [min]="item.min"
          [max]="item.max"
          [value]="values()[item.key]"
          [disabled]="readOnly()"
          (change)="change(item, $any($event.target))"
        />
      </label>
    }
  `,
  styles: `
    label {
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 12px;
      padding: 3px 0;
    }
    .field {
      width: 76px;
      min-height: 44px;
      text-align: center;
    }
  `,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ValuesForm {
  readonly values = input.required<GameValues>();
  readonly readOnly = input(false);
  readonly changed = output<GameValues>();

  protected readonly fields = FIELDS;

  protected change({ key, min, max }: ValueField, element: HTMLInputElement): void {
    const number = Math.round(element.valueAsNumber);
    const value = Number.isNaN(number) ? this.values()[key] : Math.min(max, Math.max(min, number));
    element.value = String(value);
    this.changed.emit({ ...this.values(), [key]: value });
  }
}
