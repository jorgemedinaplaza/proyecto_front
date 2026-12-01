import { createActionGroup, emptyProps, props } from '@ngrx/store';

import { ApplicationDraft, CreditApplication } from '../../domain/models/application.model';

export const applicationsActions = createActionGroup({
  source: 'Applications',
  events: {
    'Load Requested': emptyProps(),
    'Load Succeeded': props<{ applications: CreditApplication[] }>(),
    'Load Failed': props<{ error: string }>(),
    'Draft Saved': props<{ draft: ApplicationDraft }>(),
    'Step Changed': props<{ step: number }>(),
    'Submit Requested': emptyProps(),
    'Submit Succeeded': props<{ application: CreditApplication }>(),
    'Submit Failed': props<{ error: string }>(),
    'Draft Reset': emptyProps(),
  },
});
