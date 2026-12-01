import { createReducer, on } from '@ngrx/store';

import { Session } from '../../domain/models/user.model';
import { authActions } from './auth.actions';

export interface AuthState {
  session: Session | null;
  status: 'idle' | 'authenticating' | 'authenticated' | 'error';
  error: string | null;
}

export const initialAuthState: AuthState = {
  session: null,
  status: 'idle',
  error: null,
};

export const authReducer = createReducer(
  initialAuthState,
  on(authActions.loginSubmitted, (state) => ({ ...state, status: 'authenticating' as const, error: null })),
  on(authActions.loginSucceeded, (state, { session }) => ({
    ...state,
    session,
    status: 'authenticated' as const,
    error: null,
  })),
  on(authActions.loginFailed, (state, { error }) => ({
    ...state,
    status: 'error' as const,
    error,
  })),
  on(authActions.sessionRestored, (state, { session }) => ({
    ...state,
    session,
    status: 'authenticated' as const,
  })),
  on(authActions.logout, () => ({ ...initialAuthState })),
);
