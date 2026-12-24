import { ChangeDetectionStrategy, Component, computed, input } from '@angular/core';
import { encode } from 'uqr';

/** The empty edge that cameras need around the code, in modules. */
const QUIET_ZONE = 3;

@Component({
  selector: 'app-qr-code',
  template: `
    <svg [attr.viewBox]="'0 0 ' + code().size + ' ' + code().size" role="img">
      <title>{{ label() }}</title>
      <path [attr.d]="code().path" />
    </svg>
  `,
  styles: `
    :host {
      display: block;
    }
    svg {
      display: block;
      border-radius: 14px;
      background: #fff;
      fill: #000;
      shape-rendering: crispEdges;
    }
  `,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class QrCode {
  readonly text = input.required<string>();
  readonly label = input('Cod QR');

  protected readonly code = computed(() => {
    const { data, size } = encode(this.text(), { border: QUIET_ZONE });
    const path = data
      .flatMap((row, y) => row.map((isDark, x) => (isDark ? `M${x} ${y}h1v1h-1z` : '')))
      .join('');
    return { path, size };
  });
}
