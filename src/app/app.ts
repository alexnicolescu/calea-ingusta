import { Component, inject } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Visitors } from './application/visitors';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet],
  template: '<router-outlet />',
})
export class App {
  constructor() {
    // Counts this device on every page, not only where the number is shown.
    inject(Visitors);
  }
}
