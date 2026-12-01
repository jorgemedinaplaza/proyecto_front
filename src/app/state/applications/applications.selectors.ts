import { createSelector } from '@ngrx/store';

import { AppState } from '../app.state';

export const selectApplicationsState = (state: AppState) => state.applications;

export const selectApplications = createSelector(selectApplicationsState, (state) => state.items);
export const selectApplicationsStatus = createSelector(selectApplicationsState, (state) => state.status);
export const selectApplicationsError = createSelector(selectApplicationsState, (state) => state.error);
export const selectDraft = createSelector(selectApplicationsState, (state) => state.draft);
export const selectWizardStep = createSelector(selectApplicationsState, (state) => state.step);
export const selectSubmitStatus = createSelector(selectApplicationsState, (state) => state.submitStatus);
export const selectSubmitError = createSelector(selectApplicationsState, (state) => state.submitError);
export const selectLastSubmitted = createSelector(selectApplicationsState, (state) => state.lastSubmitted);

/** Progreso del asistente expresado en porcentaje: la vista no lo calcula. */
export const selectWizardProgress = createSelector(selectWizardStep, (step) =>
  Math.round(((step + 1) / 4) * 100),
);

export const selectActiveApplications = createSelector(selectApplications, (items) =>
  items.filter((item) => item.status === 'radicada' || item.status === 'en-estudio'),
);
