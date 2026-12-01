import { ChangeDetectionStrategy, Component, Input, computed, signal } from '@angular/core';

import { ApplicationStatus } from '../../domain/models/application.model';

const LABELS: Record<ApplicationStatus, string> = {
  radicada: 'Radicada',
  'en-estudio': 'En estudio',
  aprobada: 'Aprobada',
  rechazada: 'Rechazada',
};

/** Etiqueta de estado: un unico lugar define el vocabulario de la solicitud. */
@Component({
  selector: 'cf-status-badge',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <span class="cf-badge" [class]="'cf-badge cf-badge--' + current()" [attr.aria-label]="'Estado: ' + label()">
      {{ label() }}
    </span>
  `,
  styles: [
    `
      .cf-badge {
        display: inline-flex;
        align-items: center;
        gap: 6px;
        padding: 4px 10px;
        border-radius: var(--radius-pill);
        font-family: var(--font-ui);
        font-size: 12px;
        font-weight: 700;
        letter-spacing: 0.02em;
      }
      .cf-badge::before {
        content: '';
        width: 8px;
        height: 8px;
        border-radius: var(--radius-pill);
        background: currentColor;
      }
      .cf-badge--radicada { background: var(--color-primary-soft); color: var(--color-primary); }
      .cf-badge--en-estudio { background: var(--color-accent-soft); color: #7a6112; }
      .cf-badge--aprobada { background: var(--color-success-soft); color: var(--color-success); }
      .cf-badge--rechazada { background: var(--color-danger-soft); color: var(--color-danger); }
    `,
  ],
})
export class StatusBadgeComponent {
  private readonly statusValue = signal<ApplicationStatus>('radicada');

  @Input({ required: true }) set status(value: ApplicationStatus) {
    this.statusValue.set(value);
  }

  readonly current = this.statusValue.asReadonly();
  readonly label = computed(() => LABELS[this.statusValue()]);
}
