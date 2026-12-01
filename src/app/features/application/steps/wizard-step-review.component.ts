import { CurrencyPipe } from '@angular/common';
import { ChangeDetectionStrategy, Component, EventEmitter, Input, Output } from '@angular/core';

import { ApplicationDraft } from '../../../domain/models/application.model';
import { ButtonComponent } from '../../../shared/ui/button.component';

@Component({
  selector: 'cf-step-review',
  standalone: true,
  imports: [CurrencyPipe, ButtonComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <div class="cf-card cf-stack">
      <h2>Revisa antes de radicar</h2>
      <p class="cf-hint">Puedes volver a cualquier paso para corregir un dato.</p>

      <dl class="cf-summary">
        <div><dt>Solicitante</dt><dd>{{ draft.personal.fullName }}</dd></div>
        <div><dt>Documento</dt><dd>{{ draft.personal.documentType }} {{ draft.personal.documentNumber }}</dd></div>
        <div><dt>Correo</dt><dd>{{ draft.personal.email }}</dd></div>
        <div><dt>Vinculacion</dt><dd>{{ draft.employment.segment }} · {{ draft.employment.employer }}</dd></div>
        <div><dt>Ingreso mensual</dt><dd>{{ draft.employment.monthlyIncome | currency: 'COP' : 'symbol-narrow' : '1.0-0' }}</dd></div>
        <div><dt>Monto</dt><dd>{{ draft.loan.amount | currency: 'COP' : 'symbol-narrow' : '1.0-0' }}</dd></div>
        <div><dt>Plazo</dt><dd>{{ draft.loan.termMonths }} meses</dd></div>
        <div><dt>Cuota estimada</dt><dd>{{ installment | currency: 'COP' : 'symbol-narrow' : '1.0-0' }}</dd></div>
      </dl>

      @if (error) {
        <p class="cf-alert cf-alert--error" role="alert">{{ error }}</p>
      }

      <cf-button size="lg" [block]="true" [loading]="saving" (pressed)="confirmed.emit()">
        Radicar solicitud
      </cf-button>
      <p class="cf-hint">Al radicar aceptas la verificacion de identidad y el estudio de credito.</p>
    </div>
  `,
  styles: [
    `
      .cf-summary {
        display: grid;
        gap: 6px;
        margin: 0;
      }
      .cf-summary div {
        display: flex;
        justify-content: space-between;
        gap: var(--space-2);
        padding-bottom: 6px;
        border-bottom: 1px solid var(--color-border);
      }
      .cf-summary dt {
        font-family: var(--font-ui);
        font-size: 13px;
        color: var(--color-text-muted);
      }
      .cf-summary dd {
        margin: 0;
        font-weight: 700;
        text-align: right;
      }
    `,
  ],
})
export class WizardStepReviewComponent {
  @Input({ required: true }) draft!: ApplicationDraft;
  @Input({ required: true }) installment!: number;
  @Input() saving = false;
  @Input() error: string | null = null;
  @Output() confirmed = new EventEmitter<void>();
}
