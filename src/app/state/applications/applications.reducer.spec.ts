import { initialApplicationsState, applicationsReducer } from './applications.reducer';
import { applicationsActions } from './applications.actions';
import { createEmptyDraft } from '../../domain/models/application.model';

describe('applicationsReducer', () => {
  it('guarda el borrador sin perder los demas pasos', () => {
    const draft = createEmptyDraft();
    draft.loan.amount = 5000000;
    draft.loan.termMonths = 36;

    const state = applicationsReducer(initialApplicationsState, applicationsActions.draftSaved({ draft }));

    expect(state.draft.loan.amount).toBe(5000000);
    expect(state.draft.personal.documentType).toBe('CC');
  });

  it('limita el paso del asistente al rango valido', () => {
    const state = applicationsReducer(initialApplicationsState, applicationsActions.stepChanged({ step: 99 }));
    expect(state.step).toBe(3);
  });

  it('antepone la solicitud radicada y reinicia el asistente', () => {
    const application = {
      id: 'sol-9999',
      createdAt: '2026-12-01T10:00:00',
      amount: 2000000,
      termMonths: 12,
      purpose: 'libre-inversion',
      status: 'radicada' as const,
      lastUpdate: '2026-12-01T10:00:00',
    };

    const state = applicationsReducer(
      initialApplicationsState,
      applicationsActions.submitSucceeded({ application }),
    );

    expect(state.items[0].id).toBe('sol-9999');
    expect(state.submitStatus).toBe('success');
    expect(state.step).toBe(0);
    expect(state.draft.personal.fullName).toBe('');
  });
});
