import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { Preferences } from '../../application/preferences';
import { CAN_VIBRATE } from '../../application/turn-signal';

/** What everybody chooses for their own phone. */
@Component({
  selector: 'app-preferences-form',
  template: `
    @for (option of options; track option.name) {
      <label class="row">
        <input
          type="checkbox"
          [checked]="option.value()"
          (change)="option.value.set($any($event.target).checked)"
        />
        {{ option.name }}
      </label>
    }
  `,
  styles: `
    :host {
      display: flex;
      flex-wrap: wrap;
      gap: 0 20px;
    }
    label {
      min-height: 44px;
    }
    input {
      width: 22px;
      height: 22px;
    }
  `,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class PreferencesForm {
  private readonly preferences = inject(Preferences);

  protected readonly options = [
    { name: 'Sunete', value: this.preferences.sound },
    ...(CAN_VIBRATE ? [{ name: 'Vibrații', value: this.preferences.vibration }] : []),
    { name: 'Animații', value: this.preferences.animations },
  ];
}
