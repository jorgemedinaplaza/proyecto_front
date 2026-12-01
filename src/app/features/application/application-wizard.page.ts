import { ChangeDetectionStrategy, Component, computed, effect, inject } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { Router } from '@angular/router';

import {
  ApplicationDraft,
  LAST_STEP,
  WIZARD_STEPS,
} from '../../domain/models/application.model';
import { estimateInstallment } from '../../domain/services/installment.util';
import { ButtonComponent } from '../../shared/ui/button.component';
import { ApplicationFacade } from '../../state/applications/applications.facade';
import { WizardStepEmploymentComponent } from './steps/wizard-step-employment.component';
import { WizardStepLoanComponent } from './steps/wizard-step-loan.component';
import { WizardStepPersonalComponent } from './steps/wizard-step-personal.component';
import { WizardStepReviewComponent } from './steps/wizard-step-review.component';

/**
 * VIEWMODEL del asistente: orquesta formularios, valida por paso y delega el
 * estado compartido en la fachada. La plantilla solo presenta.
 */
@Component({
  selector: 'cf-application-wizard',
  standalone: true,
  imports: [
    ButtonComponent,
    WizardStepPersonalComponent,
    WizardStepEmploymentComponent,
    WizardStepLoanComponent,
    WizardStepReviewComponent,
  ],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <section class="cf-stack">
      <header>
        <p class="cf-eyebrow">Solicitar credito</p>
        <h1>{{ title() }}</h1>
      </header>

      <div class="cf-progress-block">
        <div
          class="cf-progress"
          role="progressbar"
          [attr.aria-valuenow]="facade.progress()"
          aria-valuemin="0"
          aria-valuemax="100"
          [attr.aria-label]="'Avance del formulario: ' + facade.progress() + ' por ciento'"
        >
          <span class="cf-progress__bar" [style.width.%]="facade.progress()"></span>
        </div>
        <p class="cf-hint">Paso {{ step() + 1 }} de {{ totalSteps }} · {{ steps[step()] }}</p>
      </div>

      @switch (step()) {
        @case (0) {
          <cf-step-personal [group]="personalGroup" />
        }
        @case (1) {
          <cf-step-employment [group]="employmentGroup" />
        }
        @case (2) {
          <cf-step-loan [group]="loanGroup" [installment]="installment()" />
        }
        @default {
          <cf-step-review
            [draft]="facade.draft()"
            [installment]="installment()"
            [saving]="facade.isSaving()"
            [error]="facade.submitError()"
            (confirmed)="submit()"
          />
        }
      }

      @if (step() < LAST_STEP) {
        <div class="cf-wizard__actions">
          @if (step() > 0) {
            <cf-button variant="ghost" (pressed)="previous()">Atras</cf-button>
          }
          <cf-button size="lg" (pressed)="next()">Continuar</cf-button>
        </div>
      }
    </section>
  `,
  styles: [
    `
      .cf-progress-block {
        display: grid;
        gap: 6px;
      }
      .cf-progress {
        height: 8px;
        border-radius: var(--radius-pill);
        background: var(--color-primary-soft);
        overflow: hidden;
      }
      .cf-progress__bar {
        display: block;
        height: 100%;
        background: var(--color-accent);
        transition: width var(--motion-base) ease;
      }
      .cf-wizard__actions {
        display: flex;
        justify-content: flex-end;
        gap: var(--space-1);
      }
    `,
  ],
})
export class ApplicationWizardPage {
  private readonly fb = inject(FormBuilder);
  private readonly router = inject(Router);
  readonly facade = inject(ApplicationFacade);

  readonly steps = WIZARD_STEPS;
  readonly totalSteps = WIZARD_STEPS.length;
  readonly LAST_STEP = LAST_STEP;
  readonly step = this.facade.step;

  private navigated = false;

  readonly form = this.fb.group({
    personal: this.fb.group({
      fullName: ['', [Validators.required, Validators.minLength(5)]],
      documentType: ['CC', [Validators.required]],
      documentNumber: ['', [Validators.required, Validators.pattern(/^[0-9]{6,10}$/)]],
      phone: ['', [Validators.required, Validators.pattern(/^[0-9]{10}$/)]],
      email: ['', [Validators.required, Validators.email]],
    }),
    employment: this.fb.group({
      segment: ['asalariado', [Validators.required]],
      employer: ['', [Validators.required, Validators.minLength(3)]],
      monthlyIncome: [0, [Validators.required, Validators.min(1000000)]],
      seniorityMonths: [0, [Validators.required, Validators.min(0), Validators.max(600)]],
    }),
    loan: this.fb.group({
      amount: [3000000, [Validators.required, Validators.min(500000), Validators.max(50000000)]],
      termMonths: [24, [Validators.required, Validators.min(6), Validators.max(60)]],
      purpose: ['', [Validators.required]],
    }),
  });

  private readonly formValue = toSignal(this.form.valueChanges, { initialValue: this.form.getRawValue() });

  readonly installment = computed(() => {
    const value = this.formValue() as { loan?: { amount?: number | null; termMonths?: number | null } };
    return estimateInstallment(Number(value.loan?.amount ?? 0), Number(value.loan?.termMonths ?? 0));
  });

  readonly title = computed(
    () =>
      ['Datos personales', 'Situacion laboral', 'Monto y plazo', 'Confirma tu solicitud'][this.step()] ??
      'Solicitar credito',
  );

  constructor() {
    this.form.patchValue(this.facade.draft());

    effect(() => {
      if (this.facade.submitStatus() === 'success' && !this.navigated) {
        this.navigated = true;
        this.router.navigate(['/solicitudes']);
      }
    });
  }

  get personalGroup(): FormGroup {
    return this.form.get('personal') as FormGroup;
  }

  get employmentGroup(): FormGroup {
    return this.form.get('employment') as FormGroup;
  }

  get loanGroup(): FormGroup {
    return this.form.get('loan') as FormGroup;
  }

  next(): void {
    const group = this.groupAt(this.step());
    group?.markAllAsTouched();
    if (group && group.invalid) {
      return;
    }
    this.facade.saveDraft(this.collect());
    this.facade.goToStep(this.step() + 1);
    this.scrollToTop();
  }

  previous(): void {
    this.facade.saveDraft(this.collect());
    this.facade.goToStep(this.step() - 1);
    this.scrollToTop();
  }

  submit(): void {
    this.form.markAllAsTouched();
    if (this.form.invalid) {
      const invalidStep = [0, 1, 2].find((index) => this.groupAt(index)?.invalid) ?? 0;
      this.facade.goToStep(invalidStep);
      return;
    }
    this.facade.saveDraft(this.collect());
    this.facade.submit();
  }

  private groupAt(step: number): FormGroup | null {
    const key = ['personal', 'employment', 'loan'][step];
    return key ? (this.form.get(key) as FormGroup) : null;
  }

  private collect(): ApplicationDraft {
    return this.form.getRawValue() as unknown as ApplicationDraft;
  }

  private scrollToTop(): void {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }
}
