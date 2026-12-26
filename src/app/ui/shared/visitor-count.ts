import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { MAX_VISITORS, Visitors } from '../../application/visitors';

@Component({
  selector: 'app-visitor-count',
  template: `
    @if (visitors.count(); as count) {
      <p class="soft">
        {{ count === 1 ? 'O persoană activă' : count + ' persoane active' }} acum pe pagină, din cel
        mult {{ max }}
      </p>
    }
  `,
  styles: `
    p {
      text-align: center;
    }
  `,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class VisitorCount {
  protected readonly visitors = inject(Visitors);
  protected readonly max = MAX_VISITORS;
}
