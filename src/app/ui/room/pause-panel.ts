import { ChangeDetectionStrategy, Component, input, output, signal } from '@angular/core';

/** Covers the game, so that nobody goes on thinking about a question during the break. */
@Component({
  selector: 'app-pause-panel',
  host: { role: 'dialog', 'aria-label': 'Pauză' },
  template: `
    <section class="panel stack">
      @if (isAsking()) {
        <h2>Închei partida acum?</h2>
        <p>Toți ajung la final cu punctele de acum. Partida nu mai poate continua.</p>
        <button type="button" class="button primary" (click)="ended.emit()">Da, închei</button>
        <button type="button" class="button" (click)="isAsking.set(false)">Nu, înapoi</button>
      } @else {
        <h2>Pauză</h2>
        @if (isHost()) {
          <p>Timpul stă pe loc pentru toți.</p>
          <button type="button" class="button primary" (click)="resumed.emit()">Continuăm</button>
          <button type="button" class="button" (click)="isAsking.set(true)">Închei partida</button>
        } @else {
          <p>Timpul stă pe loc. Continuăm când pornește gazda jocul.</p>
        }
      }
    </section>
  `,
  styles: `
    :host {
      position: absolute;
      inset: 0;
      z-index: 50;
      display: grid;
      place-items: center;
      padding: 20px;
      background: rgb(255 248 232 / 0.96);
    }
    .panel {
      width: 100%;
      max-width: 380px;
      text-align: center;
    }
  `,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class PausePanel {
  readonly isHost = input(false);
  readonly resumed = output<void>();
  readonly ended = output<void>();

  protected readonly isAsking = signal(false);
}
