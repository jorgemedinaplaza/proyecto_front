import { ChangeDetectionStrategy, Component, effect, inject } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';

import { ButtonComponent } from '../../shared/ui/button.component';
import { AuthFacade } from '../../state/auth/auth.facade';

@Component({
  selector: 'cf-login-page',
  standalone: true,
  imports: [ReactiveFormsModule, ButtonComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <div class="cf-login">
      <div class="cf-login__card cf-card">
        <div class="cf-brand cf-brand--dark">
          <span class="cf-brand__mark" aria-hidden="true">C</span>
          Confia
        </div>

        <h1>Consulta tu credito sin salir de casa</h1>
        <p class="cf-muted">
          Ingresa con tu cuenta para ver el estado de tu cartera y radicar una solicitud en cuatro pasos.
        </p>

        <form [formGroup]="form" (ngSubmit)="submit()" novalidate class="cf-form-grid">
          <div class="cf-field">
            <label for="email">Correo electronico</label>
            <input
              id="email"
              type="email"
              formControlName="email"
              autocomplete="username"
              inputmode="email"
              [attr.aria-invalid]="invalid('email')"
              aria-describedby="email-error"
            />
            @if (invalid('email')) {
              <p class="cf-error" id="email-error" role="alert">Escribe un correo valido.</p>
            }
          </div>

          <div class="cf-field">
            <label for="password">Contrasena</label>
            <input
              id="password"
              type="password"
              formControlName="password"
              autocomplete="current-password"
              [attr.aria-invalid]="invalid('password')"
              aria-describedby="password-error"
            />
            @if (invalid('password')) {
              <p class="cf-error" id="password-error" role="alert">La contrasena debe tener al menos 8 caracteres.</p>
            }
          </div>

          @if (auth.error(); as error) {
            <p class="cf-alert cf-alert--error" role="alert">{{ error }}</p>
          }

          <cf-button type="submit" size="lg" [block]="true" [loading]="auth.isAuthenticating()">
            Ingresar
          </cf-button>
        </form>

        <p class="cf-hint">Cuenta de demostracion: demo&#64;confia.co / Confia2024</p>
      </div>
    </div>
  `,
  styles: [
    `
      .cf-login {
        min-height: 100vh;
        display: grid;
        place-items: center;
        padding: var(--space-3) var(--space-2);
        background: linear-gradient(160deg, var(--color-primary) 0%, #0e2233 100%);
      }
      .cf-login__card {
        width: 100%;
        max-width: 420px;
        padding: var(--space-3);
        box-shadow: var(--shadow-raised);
      }
      .cf-brand--dark {
        margin-bottom: var(--space-3);
        color: var(--color-primary);
      }
      h1 {
        font-size: var(--text-lg);
      }
    `,
  ],
})
export class LoginPage {
  readonly auth = inject(AuthFacade);
  private readonly router = inject(Router);
  private readonly route = inject(ActivatedRoute);
  private readonly fb = inject(FormBuilder);
  private redirected = false;

  readonly form = this.fb.group({
    email: ['demo@confia.co', [Validators.required, Validators.email]],
    password: ['Confia2024', [Validators.required, Validators.minLength(8)]],
  });

  constructor() {
    effect(() => {
      if (this.auth.status() === 'authenticated' && !this.redirected) {
        this.redirected = true;
        const returnUrl = this.route.snapshot.queryParamMap.get('returnUrl') ?? '/cartera';
        this.router.navigateByUrl(returnUrl);
      }
    });
  }

  invalid(control: 'email' | 'password'): boolean {
    const field = this.form.get(control);
    return !!field && field.invalid && (field.dirty || field.touched);
  }

  submit(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    const { email, password } = this.form.getRawValue();
    this.auth.login(email ?? '', password ?? '');
  }
}
