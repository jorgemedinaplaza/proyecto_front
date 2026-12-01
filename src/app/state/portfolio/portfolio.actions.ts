import { createActionGroup, emptyProps, props } from '@ngrx/store';

import { Portfolio } from '../../domain/models/portfolio.model';

export const portfolioActions = createActionGroup({
  source: 'Portfolio',
  events: {
    'Load Requested': emptyProps(),
    'Load Succeeded': props<{ portfolio: Portfolio }>(),
    'Load Failed': props<{ error: string }>(),
  },
});
