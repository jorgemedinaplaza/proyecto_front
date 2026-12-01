import { Injectable, computed, inject } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { Store } from '@ngrx/store';

import {
  ApplicationDraft,
  CreditApplication,
  createEmptyDraft,
} from '../../domain/models/application.model';
import { AppState } from '../app.state';
import { applicationsActions } from './applications.actions';
import {
  selectActiveApplications,
  selectApplications,
  selectApplicationsError,
  selectApplicationsStatus,
  selectDraft,
  selectLastSubmitted,
  selectSubmitError,
  selectSubmitStatus,
  selectWizardProgress,
  selectWizardStep,
} from './applications.selectors';

@Injectable({ providedIn: 'root' })
export class ApplicationFacade {
  private readonly store = inject(Store<AppState>);

  readonly items = toSignal(this.store.select(selectApplications), {
    initialValue: [] as CreditApplication[],
  });
  readonly status = toSignal(this.store.select(selectApplicationsStatus), { initialValue: 'idle' as const });
  readonly error = toSignal(this.store.select(selectApplicationsError), { initialValue: null });
  readonly draft = toSignal(this.store.select(selectDraft), { initialValue: createEmptyDraft() });
  readonly step = toSignal(this.store.select(selectWizardStep), { initialValue: 0 });
  readonly progress = toSignal(this.store.select(selectWizardProgress), { initialValue: 25 });
  readonly submitStatus = toSignal(this.store.select(selectSubmitStatus), { initialValue: 'idle' as const });
  readonly submitError = toSignal(this.store.select(selectSubmitError), { initialValue: null });
  readonly lastSubmitted = toSignal(this.store.select(selectLastSubmitted), { initialValue: null });
  readonly activeItems = toSignal(this.store.select(selectActiveApplications), {
    initialValue: [] as CreditApplication[],
  });

  readonly isSaving = computed(() => this.submitStatus() === 'saving');

  load(): void {
    this.store.dispatch(applicationsActions.loadRequested());
  }

  saveDraft(draft: ApplicationDraft): void {
    this.store.dispatch(applicationsActions.draftSaved({ draft }));
  }

  goToStep(step: number): void {
    this.store.dispatch(applicationsActions.stepChanged({ step }));
  }

  submit(): void {
    this.store.dispatch(applicationsActions.submitRequested());
  }

  reset(): void {
    this.store.dispatch(applicationsActions.draftReset());
  }
}
