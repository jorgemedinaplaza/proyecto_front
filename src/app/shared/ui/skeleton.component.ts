import { ChangeDetectionStrategy, Component, Input } from '@angular/core';

/** Marcador de carga: evita el salto de maquetacion mientras llega el dato. */
@Component({
  selector: 'cf-skeleton',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `<div class="cf-skeleton" [style.height]="height" [style.width]="width" aria-hidden="true"></div>`,
})
export class SkeletonComponent {
  @Input() height = '16px';
  @Input() width = '100%';
}
