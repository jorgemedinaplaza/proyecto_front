import { createActionGroup, emptyProps, props } from '@ngrx/store';

import { Session } from '../../domain/models/user.model';

export const authActions = createActionGroup({
  source: 'Auth',
  events: {
    'Login Submitted': props<{ email: string; password: string }>(),
    'Login Succeeded': props<{ session: Session }>(),
    'Login Failed': props<{ error: string }>(),
    'Session Restored': props<{ session: Session }>(),
    'Logout': emptyProps(),
  },
});
