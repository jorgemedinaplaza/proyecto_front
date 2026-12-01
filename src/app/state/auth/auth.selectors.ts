import { createSelector } from '@ngrx/store';

import { AppState } from '../app.state';

export const selectAuthState = (state: AppState) => state.auth;

export const selectSession = createSelector(selectAuthState, (auth) => auth.session);
export const selectUser = createSelector(selectSession, (session) => session?.user ?? null);
export const selectIsAuthenticated = createSelector(selectSession, (session) => session !== null);
export const selectAuthStatus = createSelector(selectAuthState, (auth) => auth.status);
export const selectAuthError = createSelector(selectAuthState, (auth) => auth.error);
export const selectIsAuthenticating = createSelector(selectAuthStatus, (status) => status === 'authenticating');
