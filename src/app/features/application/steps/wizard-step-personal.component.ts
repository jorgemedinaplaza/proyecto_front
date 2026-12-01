import { ChangeDetectionStrategy, Component, Input } from '@angular/core';
import { FormGroup, ReactiveFormsModule } from '@angular/forms';

/** Vista tonta del paso 1: recibe el grupo de controles y no decide nada. */
@Component({
  selector: 'cf-step-personal',
  standalone: true,
  imports: [ReactiveFormsModule],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <div class="cf-card cf-stack" [formGroup]="group">
      <h2>Datos personales</h2>
      <p class="cf-hint">Solo pedimos lo indispensable para identificarte.</p>

      <div class="cf-form-grid cf-form-grid--2">
        <div class="cf-field cf-field--full">
          <label for="fullName">Nombre completo</label>
          <input id="fullName" type="text" formControlName="fullName" autocomplete="name"
                 [attr.aria-invalid]="invalid('fullName')" aria-describedby="fullName-error" />
          @if (invalid('fullName')) {
            <p class="cf-error" id="fullName-error" role="alert">Escribe tu nombre como aparece en tu documento.</p>
          }
        </div>

        <div class="cf-field">
          <label for="documentType">Tipo de documento</label>
          <select id="documentType" formControlName="documentType">
            <option value="CC">Cedula de ciudadania</option>
            <option value="CE">Cedula de extranjeria</option>
            <option value="NIT">NIT</option>
          </select>
        </div>

        <div class="cf-field">
          <label for="documentNumber">Numero de documento</label>
          <input id="documentNumber" type="text" inputmode="numeric" formControlName="documentNumber"
                 [attr.aria-invalid]="invalid('documentNumber')" aria-describedby="documentNumber-error" />
          @if (invalid('documentNumber')) {
            <p class="cf-error" id="documentNumber-error" role="alert">Ingresa entre 6 y 10 digitos, sin puntos ni espacios.</p>
          }
        </div>

        <div class="cf-field">
          <label for="phone">Celular</label>
          <input id="phone" type="tel" inputmode="tel" formControlName="phone" autocomplete="tel"
                 [attr.aria-invalid]="invalid('phone')" aria-describedby="phone-error" />
          @if (invalid('phone')) {
            <p class="cf-error" id="phone-error" role="alert">Escribe un celular de 10 digitos.</p>
          }
        </div>

        <div class="cf-field">
          <label for="email">Correo electronico</label>
          <input id="email" type="email" formControlName="email" autocomplete="email"
                 [attr.aria-invalid]="invalid('email')" aria-describedby="email-error" />
          @if (invalid('email')) {
            <p class="cf-error" id="email-error" role="alert">Necesitamos un correo valido para enviarte la decision.</p>
          }
        </div>
      </div>
    </div>
  `,
})
export class WizardStepPersonalComponent {
  @Input({ required: true }) group!: FormGroup;

  invalid(name: string): boolean {
    const control = this.group.get(name);
    return !!control && control.invalid && (control.dirty || control.touched);
  }
}
