import { Injectable, inject } from '@angular/core';
import { Actions, createEffect, ofType } from '@ngrx/effects';
import { catchError, map, of, switchMap, tap } from 'rxjs';

import { AuthService } from '../../domain/services/auth.service';
import { TokenStorageService } from '../../core/services/token-storage.service';
import { authActions } from './auth.actions';

@Injectable()
export class AuthEffects {
  private readonly actions$ = inject(Actions);
  private readonly auth = inject(AuthService);
  private readonly tokens = inject(TokenStorageService);

  login$ = createEffect(() =>
    this.actions$.pipe(
      ofType(authActions.loginSubmitted),
      switchMap(({ email, password }) =>
        this.auth.login(email, password).pipe(
          map(({ session }) => {
            this.tokens.save(session);
            return authActions.loginSucceeded({ session });
          }),
          catchError((error: unknown) =>
            of(
              authActions.loginFailed({
                error: error instanceof Error ? error.message : 'No pudimos validar tus credenciales.',
              }),
            ),
          ),
        ),
      ),
    ),
  );

  logout$ = createEffect(
    () =>
      this.actions$.pipe(
        ofType(authActions.logout),
        tap(() => this.tokens.clear()),
      ),
    { dispatch: false },
  );
}
