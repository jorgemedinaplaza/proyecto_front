import { createReducer, on } from '@ngrx/store';

import { readDraft } from '../../core/services/token.storage';
import {
  ApplicationDraft,
  CreditApplication,
  LAST_STEP,
  createEmptyDraft,
} from '../../domain/models/application.model';
import { LoadStatus, SubmitStatus } from '../../domain/models/user.model';
import { applicationsActions } from './applications.actions';

export interface ApplicationsState {
  items: CreditApplication[];
  status: LoadStatus;
  error: string | null;
  draft: ApplicationDraft;
  step: number;
  submitStatus: SubmitStatus;
  submitError: string | null;
  lastSubmitted: CreditApplication | null;
}

interface PersistedWizard {
  draft: ApplicationDraft;
  step: number;
}

/** Rehidratacion del asistente: el borrador sobrevive al cierre de la pestana. */
function initialState(): ApplicationsState {
  const persisted = readDraft<PersistedWizard>();
  return {
    items: [],
    status: 'idle',
    error: null,
    draft: persisted?.draft ?? createEmptyDraft(),
    step: persisted?.step ?? 0,
    submitStatus: 'idle',
    submitError: null,
    lastSubmitted: null,
  };
}

export const initialApplicationsState: ApplicationsState = initialState();

const clampStep = (step: number): number => Math.min(Math.max(step, 0), LAST_STEP);

export const applicationsReducer = createReducer(
  initialApplicationsState,
  on(applicationsActions.loadRequested, (state) => ({
    ...state,
    status: 'loading' as const,
    error: null,
    submitStatus: 'idle' as const,
    submitError: null,
  })),
  on(applicationsActions.loadSucceeded, (state, { applications }) => ({
    ...state,
    items: applications,
    status: 'success' as const,
    error: null,
  })),
  on(applicationsActions.loadFailed, (state, { error }) => ({
    ...state,
    status: 'error' as const,
    error,
  })),
  on(applicationsActions.draftSaved, (state, { draft }) => ({ ...state, draft })),
  on(applicationsActions.stepChanged, (state, { step }) => ({ ...state, step: clampStep(step) })),
  on(applicationsActions.submitRequested, (state) => ({
    ...state,
    submitStatus: 'saving' as const,
    submitError: null,
  })),
  on(applicationsActions.submitSucceeded, (state, { application }) => ({
    ...state,
    items: [application, ...state.items],
    submitStatus: 'success' as const,
    submitError: null,
    lastSubmitted: application,
    draft: createEmptyDraft(),
    step: 0,
  })),
  on(applicationsActions.submitFailed, (state, { error }) => ({
    ...state,
    submitStatus: 'error' as const,
    submitError: error,
  })),
  on(applicationsActions.draftReset, (state) => ({
    ...state,
    draft: createEmptyDraft(),
    step: 0,
    submitStatus: 'idle' as const,
    submitError: null,
  })),
);
