import { ChangeDetectionStrategy, Component, Input } from '@angular/core';
import { FormGroup, ReactiveFormsModule } from '@angular/forms';

@Component({
  selector: 'cf-step-employment',
  standalone: true,
  imports: [ReactiveFormsModule],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <div class="cf-card cf-stack" [formGroup]="group">
      <h2>Situacion laboral</h2>
      <p class="cf-hint">Con estos datos estimamos tu capacidad de pago.</p>

      <div class="cf-form-grid cf-form-grid--2">
        <div class="cf-field cf-field--full">
          <label for="segment">Tipo de vinculacion</label>
          <select id="segment" formControlName="segment">
            <option value="asalariado">Asalariado</option>
            <option value="independiente">Independiente</option>
          </select>
        </div>

        <div class="cf-field cf-field--full">
          <label for="employer">Empresa o actividad economica</label>
          <input id="employer" type="text" formControlName="employer" autocomplete="organization"
                 [attr.aria-invalid]="invalid('employer')" aria-describedby="employer-error" />
          @if (invalid('employer')) {
            <p class="cf-error" id="employer-error" role="alert">Indica donde trabajas o a que te dedicas.</p>
          }
        </div>

        <div class="cf-field">
          <label for="monthlyIncome">Ingreso mensual (COP)</label>
          <input id="monthlyIncome" type="number" inputmode="numeric" min="1000000" step="100000"
                 formControlName="monthlyIncome" [attr.aria-invalid]="invalid('monthlyIncome')"
                 aria-describedby="monthlyIncome-error" />
          @if (invalid('monthlyIncome')) {
            <p class="cf-error" id="monthlyIncome-error" role="alert">El ingreso debe ser de al menos 1.000.000 COP.</p>
          }
        </div>

        <div class="cf-field">
          <label for="seniorityMonths">Antiguedad (meses)</label>
          <input id="seniorityMonths" type="number" inputmode="numeric" min="0" max="600"
                 formControlName="seniorityMonths" [attr.aria-invalid]="invalid('seniorityMonths')"
                 aria-describedby="seniorityMonths-error" />
          @if (invalid('seniorityMonths')) {
            <p class="cf-error" id="seniorityMonths-error" role="alert">Indica una antiguedad entre 0 y 600 meses.</p>
          }
        </div>
      </div>
    </div>
  `,
})
export class WizardStepEmploymentComponent {
  @Input({ required: true }) group!: FormGroup;

  invalid(name: string): boolean {
    const control = this.group.get(name);
    return !!control && control.invalid && (control.dirty || control.touched);
  }
}
