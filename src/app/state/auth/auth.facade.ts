import { Injectable, computed, inject } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { Store } from '@ngrx/store';

import { AppState } from '../app.state';
import { authActions } from './auth.actions';
import {
  selectAuthError,
  selectAuthStatus,
  selectIsAuthenticated,
  selectIsAuthenticating,
  selectUser,
} from './auth.selectors';

/**
 * Fachada del dominio de sesion. Es el unico punto por el que la vista conoce
 * el estado: los componentes no importan acciones ni selectores.
 */
@Injectable({ providedIn: 'root' })
export class AuthFacade {
  private readonly store = inject(Store<AppState>);

  readonly user = toSignal(this.store.select(selectUser), { initialValue: null });
  readonly status = toSignal(this.store.select(selectAuthStatus), { initialValue: 'idle' as const });
  readonly error = toSignal(this.store.select(selectAuthError), { initialValue: null });
  readonly isAuthenticated = toSignal(this.store.select(selectIsAuthenticated), { initialValue: false });
  readonly isAuthenticating = toSignal(this.store.select(selectIsAuthenticating), { initialValue: false });
  readonly initials = computed(() => {
    const name = this.user()?.fullName ?? '';
    return name
      .split(' ')
      .filter((part) => part.length > 0)
      .slice(0, 2)
      .map((part) => part[0]?.toUpperCase() ?? '')
      .join('');
  });

  login(email: string, password: string): void {
    this.store.dispatch(authActions.loginSubmitted({ email, password }));
  }

  logout(): void {
    this.store.dispatch(authActions.logout());
  }
}
