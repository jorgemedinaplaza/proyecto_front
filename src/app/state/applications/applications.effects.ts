import { Injectable, inject } from '@angular/core';
import { Actions, createEffect, ofType } from '@ngrx/effects';
import { Store } from '@ngrx/store';
import { catchError, map, of, switchMap, tap, withLatestFrom } from 'rxjs';

import { writeDraft } from '../../core/services/token.storage';
import { ApplicationService } from '../../domain/services/application.service';
import { AppState } from '../app.state';
import { applicationsActions } from './applications.actions';
import { selectDraft, selectWizardStep } from './applications.selectors';

@Injectable()
export class ApplicationsEffects {
  private readonly actions$ = inject(Actions);
  private readonly service = inject(ApplicationService);
  private readonly store = inject(Store<AppState>);

  load$ = createEffect(() =>
    this.actions$.pipe(
      ofType(applicationsActions.loadRequested),
      switchMap(() =>
        this.service.list().pipe(
          map((applications) => applicationsActions.loadSucceeded({ applications })),
          catchError((error: unknown) =>
            of(
              applicationsActions.loadFailed({
                error: error instanceof Error ? error.message : 'No pudimos cargar tus solicitudes.',
              }),
            ),
          ),
        ),
      ),
    ),
  );

  submit$ = createEffect(() =>
    this.actions$.pipe(
      ofType(applicationsActions.submitRequested),
      withLatestFrom(this.store.select(selectDraft)),
      switchMap(([, draft]) =>
        this.service.create(draft).pipe(
          map((application) => applicationsActions.submitSucceeded({ application })),
          catchError((error: unknown) =>
            of(
              applicationsActions.submitFailed({
                error: error instanceof Error ? error.message : 'No pudimos radicar tu solicitud.',
              }),
            ),
          ),
        ),
      ),
    ),
  );

  /** Efecto de persistencia: unico lugar donde el borrador toca el navegador. */
  persistDraft$ = createEffect(
    () =>
      this.actions$.pipe(
        ofType(applicationsActions.draftSaved, applicationsActions.stepChanged),
        withLatestFrom(this.store.select(selectDraft), this.store.select(selectWizardStep)),
        tap(([, draft, step]) => writeDraft({ draft, step })),
      ),
    { dispatch: false },
  );
}
