import { Injectable, inject } from '@angular/core';
import { Actions, createEffect, ofType } from '@ngrx/effects';
import { catchError, map, of, switchMap } from 'rxjs';

import { PortfolioService } from '../../domain/services/portfolio.service';
import { portfolioActions } from './portfolio.actions';

@Injectable()
export class PortfolioEffects {
  private readonly actions$ = inject(Actions);
  private readonly service = inject(PortfolioService);

  load$ = createEffect(() =>
    this.actions$.pipe(
      ofType(portfolioActions.loadRequested),
      switchMap(() =>
        this.service.getPortfolio().pipe(
          map((portfolio) => portfolioActions.loadSucceeded({ portfolio })),
          catchError((error: unknown) =>
            of(
              portfolioActions.loadFailed({
                error: error instanceof Error ? error.message : 'No pudimos cargar tu cartera.',
              }),
            ),
          ),
        ),
      ),
    ),
  );
}
