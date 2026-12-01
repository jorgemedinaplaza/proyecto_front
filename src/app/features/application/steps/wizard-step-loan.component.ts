import { CurrencyPipe } from '@angular/common';
import { ChangeDetectionStrategy, Component, Input } from '@angular/core';
import { FormGroup, ReactiveFormsModule } from '@angular/forms';

@Component({
  selector: 'cf-step-loan',
  standalone: true,
  imports: [ReactiveFormsModule, CurrencyPipe],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <div class="cf-card cf-stack" [formGroup]="group">
      <h2>Monto y plazo</h2>
      <p class="cf-hint">Mueve los valores y veras la cuota estimada al instante.</p>

      <div class="cf-form-grid cf-form-grid--2">
        <div class="cf-field">
          <label for="amount">Monto solicitado (COP)</label>
          <input id="amount" type="number" inputmode="numeric" min="500000" max="50000000" step="500000"
                 formControlName="amount" [attr.aria-invalid]="invalid('amount')" aria-describedby="amount-error" />
          @if (invalid('amount')) {
            <p class="cf-error" id="amount-error" role="alert">El monto debe estar entre 500.000 y 50.000.000 COP.</p>
          }
        </div>

        <div class="cf-field">
          <label for="termMonths">Plazo (meses)</label>
          <input id="termMonths" type="number" inputmode="numeric" min="6" max="60" step="6"
                 formControlName="termMonths" [attr.aria-invalid]="invalid('termMonths')" aria-describedby="termMonths-error" />
          @if (invalid('termMonths')) {
            <p class="cf-error" id="termMonths-error" role="alert">El plazo debe estar entre 6 y 60 meses.</p>
          }
        </div>

        <div class="cf-field cf-field--full">
          <label for="purpose">Destino del credito</label>
          <select id="purpose" formControlName="purpose" [attr.aria-invalid]="invalid('purpose')"
                  aria-describedby="purpose-error">
            <option value="">Selecciona una opcion</option>
            <option value="libre-inversion">Libre inversion</option>
            <option value="vivienda">Vivienda</option>
            <option value="educacion">Educacion</option>
            <option value="capital-trabajo">Capital de trabajo</option>
          </select>
          @if (invalid('purpose')) {
            <p class="cf-error" id="purpose-error" role="alert">Elige el destino del credito.</p>
          }
        </div>
      </div>

      <p class="cf-quote">
        Cuota mensual estimada<br />
        <strong>{{ installment | currency: 'COP' : 'symbol-narrow' : '1.0-0' }}</strong>
        <span class="cf-hint">Calculo informativo con tasa del 1,9% mensual.</span>
      </p>
    </div>
  `,
  styles: [
    `
      .cf-quote {
        margin: 0;
        padding: var(--space-2);
        border-radius: var(--radius-md);
        background: var(--color-primary-soft);
        font-family: var(--font-ui);
        font-size: 13px;
        color: var(--color-primary);
      }
      .cf-quote strong {
        display: block;
        font-size: var(--text-lg);
      }
    `,
  ],
})
export class WizardStepLoanComponent {
  @Input({ required: true }) group!: FormGroup;
  @Input({ required: true }) installment!: number;

  invalid(name: string): boolean {
    const control = this.group.get(name);
    return !!control && control.invalid && (control.dirty || control.touched);
  }
}
