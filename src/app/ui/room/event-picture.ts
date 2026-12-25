import { ChangeDetectionStrategy, Component, input } from '@angular/core';

/** People standing next to each other: [x, y, colour of the clothes]. */
const CROWD: [number, number, string][] = [
  [30, 128, '#2f79c4'],
  [52, 132, '#cf4a78'],
  [76, 128, '#178580'],
  [124, 128, '#7a52b3'],
  [148, 132, '#f0b429'],
  [170, 128, '#e4573f'],
];

/** The drawing of a round event. */
@Component({
  selector: 'app-event-picture',
  template: `
    <svg viewBox="0 0 200 140" aria-hidden="true">
      @switch (eventId()) {
        @case ('circuit-assembly') {
          <path d="M30 104 V58 L100 30 L170 58 V104Z" fill="#fff3d9" />
          <path d="M20 62 L100 26 L180 62 L172 68 L100 38 L28 68Z" fill="#c9674a" />
          <path d="M84 104 V74 H116 V104Z" fill="#8a5a3c" />
          <path d="M44 74 H70 V92 H44Z M130 74 H156 V92 H130Z" fill="#9ed3e6" />
        }
        @case ('regional-convention') {
          <path d="M10 104 C10 44 190 44 190 104Z" fill="#d8e4ea" />
          <path d="M28 104 C28 62 172 62 172 104Z" fill="#8bcb8f" />
          <path d="M74 92 H126 V104 H74Z" fill="#b98a55" />
          <path d="M94 80 H106 V92 H94Z" fill="#8a5a3c" />
          <path
            d="M40 58 V36 l14 5 l-14 5 M160 58 V36 l14 5 l-14 5"
            stroke="#8a5a3c"
            stroke-width="2"
            fill="#f0b429"
          />
        }
        @case ('international-convention') {
          <circle cx="100" cy="58" r="46" fill="#6fbfe0" />
          <path
            d="M70 32 C84 20 98 26 96 38 C94 50 78 48 76 60 C68 58 60 44 70 32Z M108 48 C122 38 138 48 138 60 C132 78 122 90 114 84 C108 74 100 58 108 48Z M78 74 C88 72 92 84 86 96 C78 92 72 82 78 74Z"
            fill="#5fae6c"
          />
        }
        @case ('memorial') {
          <circle cx="148" cy="34" r="20" fill="#fff6d2" />
          <path d="M36 116 V70 L88 44 L140 70 V116Z" fill="#e9dcc3" />
          <path d="M28 74 L88 40 L148 74 L142 80 L88 50 L34 80Z" fill="#7d4a3a" />
          <path
            d="M76 116 V88 H100 V116Z M46 84 H66 V100 H46Z M110 84 H130 V100 H110Z"
            fill="#ffd866"
          />
          <circle cx="30" cy="24" r="2" fill="#fff" />
          <circle cx="62" cy="14" r="1.600" fill="#fff" />
          <circle cx="104" cy="22" r="1.800" fill="#fff" />
          <circle cx="182" cy="64" r="1.800" fill="#fff" />
        }
        @case ('preaching-campaign') {
          <path d="M112 132 V34 H176 V132Z" fill="#fff3d9" />
          <path d="M122 132 V46 H166 V132Z" fill="#b0563c" />
          <path d="M130 56 H158 V82 H130Z" fill="#9ed3e6" />
          <circle cx="129" cy="96" r="3" fill="#ffd866" />
          <path d="M20 24 H84 V56 H58 L48 68 V56 H20Z" fill="#fff" />
          <path
            d="M30 36 H74 M30 45 H60"
            stroke="#178580"
            stroke-width="4"
            stroke-linecap="round"
          />
          <path d="M38 132 C38 108 42 100 56 100 C70 100 74 108 74 132Z" fill="#2f79c4" />
          <circle cx="56" cy="88" r="12" fill="#f3c9a5" />
          <path d="M44 88 C42 72 70 72 68 88 C62 80 50 80 44 88Z" fill="#6b4630" />
          <path d="M74 112 H94 V130 H74Z" fill="#8a5a3c" />
        }
        @case ('circuit-overseer') {
          <path d="M0 132 C60 104 140 104 200 132Z" fill="#e8c987" />
          <path
            d="M40 106 V78 C40 74 44 72 48 72 H58 L72 48 H126 L144 72 H158 C164 72 168 76 168 82 V106Z"
            fill="#2f79c4"
          />
          <path d="M66 72 L78 54 H98 V72Z M104 72 V54 H122 L134 72Z" fill="#d9eef6" />
          <circle cx="68" cy="106" r="13" fill="#26343f" />
          <circle cx="140" cy="106" r="13" fill="#26343f" />
          <circle cx="68" cy="106" r="5" fill="#c6d2d8" />
          <circle cx="140" cy="106" r="5" fill="#c6d2d8" />
          <path d="M82 32 H116 V48 H82Z" fill="#8a5a3c" />
          <path d="M92 32 V26 H106 V32" fill="none" stroke="#8a5a3c" stroke-width="3" />
        }
        @case ('special-meeting') {
          <path d="M34 132 V28 H166 V132Z" fill="#e9dcc3" />
          <path d="M70 96 H130 L122 132 H78Z" fill="#8a5a3c" />
          <path d="M84 96 C84 76 90 70 100 70 C110 70 116 76 116 96Z" fill="#26476b" />
          <circle cx="100" cy="58" r="13" fill="#f3c9a5" />
          <path d="M87 57 C85 40 115 40 113 57 C106 48 94 48 87 57Z" fill="#3a2a20" />
          <path d="M100 72 l4 6 l-4 14 l-4 -14Z" fill="#e4573f" />
          <path d="M88 92 L100 96 L112 92 V98 H88Z" fill="#fff" />
        }
        @case ('bethel-visit') {
          <path d="M30 132 V56 H88 V132Z M112 132 V56 H170 V132Z" fill="#e6c9a0" />
          <path d="M72 132 V30 H128 V132Z" fill="#fff3d9" />
          <path
            d="M80 42 H94 V54 H80Z M106 42 H120 V54 H106Z M80 64 H94 V76 H80Z M106 64 H120 V76 H106Z M40 68 H50 V80 H40Z M56 68 H66 V80 H56Z M40 92 H50 V104 H40Z M56 92 H66 V104 H56Z M134 68 H144 V80 H134Z M150 68 H160 V80 H150Z M134 92 H144 V104 H134Z M150 92 H160 V104 H150Z"
            fill="#7fb9d6"
          />
          <path d="M90 132 V96 H110 V132Z" fill="#8a5a3c" />
          <circle cx="20" cy="112" r="14" fill="#4fa868" />
          <circle cx="180" cy="112" r="14" fill="#4fa868" />
          <path d="M18 132 V116 H22 V132Z M178 132 V116 H182 V132Z" fill="#8a5a3c" />
        }
        @case ('hall-cleaning') {
          <path d="M26 112 V62 L92 32 L158 62 V112Z" fill="#fff3d9" />
          <path d="M16 66 L92 28 L168 66 L160 72 L92 40 L24 72Z" fill="#c9674a" />
          <path d="M40 74 H68 V94 H40Z M116 74 H144 V94 H116Z" fill="#9ed3e6" />
          <path d="M44 90 L60 77 M120 90 L136 77" stroke="#fff" stroke-width="3" />
          <path d="M80 112 V78 H104 V112Z" fill="#8a5a3c" />
          <path d="M172 34 L146 112" stroke="#b98a55" stroke-width="5" stroke-linecap="round" />
          <path d="M138 108 L156 114 L152 134 L124 126Z" fill="#f0b429" />
          <path d="M50 102 H92 L86 134 H56Z" fill="#2f79c4" />
          <path d="M52 104 C54 82 88 82 90 104" fill="none" stroke="#26476b" stroke-width="3" />
          <g fill="#fff">
            <circle cx="58" cy="101" r="7" />
            <circle cx="70" cy="98" r="9" />
            <circle cx="83" cy="101" r="7" />
            <circle cx="102" cy="92" r="4" />
            <circle cx="108" cy="80" r="3" />
          </g>
        }
        @case ('new-publication') {
          <circle cx="100" cy="68" r="60" fill="#fffbe6" />
          <path
            d="M100 6 V18 M44 24 L53 33 M156 24 L147 33 M26 72 H38 M174 72 H162"
            stroke="#f0b429"
            stroke-width="5"
            stroke-linecap="round"
          />
          <path d="M66 32 H132 C136 32 138 34 138 38 V112 H66Z" fill="#178580" />
          <path d="M66 32 H76 V112 H66Z" fill="#0f625e" />
          <path d="M66 112 H138 V122 H72 C64 122 64 112 66 112Z" fill="#fffdf6" />
          <path d="M88 48 H126 M88 58 H114" stroke="#fff" stroke-width="4" stroke-linecap="round" />
          <circle cx="107" cy="86" r="15" fill="#ffd866" />
          <path d="M92 101 C98 88 116 88 122 101Z" fill="#8bcb8f" />
        }
        @case ('disaster') {
          <g fill="#8ea3b0">
            <circle cx="62" cy="34" r="18" />
            <circle cx="88" cy="26" r="22" />
            <circle cx="116" cy="34" r="18" />
            <path d="M50 34 H128 V52 H50Z" />
          </g>
          <path d="M94 50 L80 74 H92 L84 96 L108 66 H96 L104 50Z" fill="#ffd866" />
          <path d="M20 132 V100 L46 80 L72 100 V132Z" fill="#fff3d9" />
          <path d="M12 104 L46 74 L80 104 L72 108 L46 86 L20 108Z" fill="#c9674a" />
          <path d="M116 132 V98 H176 V132Z" fill="#c99a5e" />
          <path d="M116 98 H176 V108 H116Z" fill="#a87a44" />
          <path d="M146 128 C130 118 134 108 146 115 C158 108 162 118 146 128Z" fill="#e4573f" />
        }
        @case ('persecution') {
          <path
            d="M100 14 C120 26 140 28 156 28 C158 84 138 114 100 130 C62 114 42 84 44 28 C60 28 80 26 100 14Z"
            fill="#f0b429"
          />
          <path
            d="M100 28 C116 37 132 39 144 40 C144 82 128 104 100 117 C72 104 56 82 56 40 C68 39 84 37 100 28Z"
            fill="#2f79c4"
          />
          <path d="M100 28 C84 37 68 39 56 40 C56 82 72 104 100 117Z" fill="#4c93d8" />
          <path
            d="M6 44 H34 l-8 -7 M34 44 l-8 7 M2 82 H40 l-8 -7 M40 82 l-8 7 M194 60 H164 l8 -7 M164 60 l8 7 M190 98 H154 l8 -7 M154 98 l8 7"
            fill="none"
            stroke="#fff"
            stroke-width="4"
            stroke-linecap="round"
            stroke-linejoin="round"
          />
        }
      }
      @if (hasCrowd()) {
        @for (person of crowd; track $index) {
          <g [attr.transform]="'translate(' + person[0] + ' ' + person[1] + ')'">
            <path d="M-10 12 C-10 -6 -6 -10 0 -10 C6 -10 10 -6 10 12Z" [attr.fill]="person[2]" />
            <circle cy="-17" r="8" [attr.fill]="$even ? '#f3c9a5' : '#b87a52'" />
            <path d="M-8 -17 C-9 -28 9 -28 8 -17 C4 -23 -4 -23 -8 -17Z" fill="#4a3326" />
          </g>
        }
      }
    </svg>
  `,
  styles: `
    svg {
      display: block;
      width: 100%;
    }
  `,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class EventPicture {
  readonly eventId = input.required<string>();

  protected readonly crowd = CROWD;

  protected hasCrowd(): boolean {
    return /assembly|convention/.test(this.eventId());
  }
}
