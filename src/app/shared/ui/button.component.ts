import { ChangeDetectionStrategy, Component, EventEmitter, Input, Output } from '@angular/core';

/**
 * Componente de boton con variantes declaradas por token.
 * Materializa la Ley de Fitts: el area tactil minima no depende del criterio
 * de cada pantalla, esta encapsulada en el componente.
 */
@Component({
  selector: 'cf-button',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <button
      [type]="type"
      [class]="'cf-btn cf-btn--' + variant + (size === 'lg' ? ' cf-btn--lg' : '') + (block ? ' cf-btn--block' : '')"
      [disabled]="disabled || loading"
      [attr.aria-busy]="loading"
      (click)="pressed.emit($event)"
    >
      @if (loading) {
        <span class="cf-btn__spinner" aria-hidden="true"></span>
      }
      <ng-content />
    </button>
  `,
})
export class ButtonComponent {
  @Input() variant: 'primary' | 'secondary' | 'ghost' = 'primary';
  @Input() size: 'md' | 'lg' = 'md';
  @Input() type: 'button' | 'submit' = 'button';
  @Input() block = false;
  @Input() disabled = false;
  @Input() loading = false;
  @Output() pressed = new EventEmitter<MouseEvent>();
}
