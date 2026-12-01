import { APP_INITIALIZER, ApplicationConfig, LOCALE_ID, isDevMode } from '@angular/core';
import { provideHttpClient, withInterceptors } from '@angular/common/http';
import { provideRouter, withComponentInputBinding, withInMemoryScrolling } from '@angular/router';
import { provideEffects } from '@ngrx/effects';
import { provideStore, Store } from '@ngrx/store';
import { provideStoreDevtools } from '@ngrx/store-devtools';

import { routes } from './app.routes';
import { authInterceptor } from './core/interceptors/auth.interceptor';
import { errorInterceptor } from './core/interceptors/error.interceptor';
import { mockApiInterceptor } from './core/interceptors/mock-api.interceptor';
import { readSession } from './core/services/token.storage';
import { AppState } from './state/app.state';
import { ApplicationsEffects } from './state/applications/applications.effects';
import { applicationsReducer } from './state/applications/applications.reducer';
import { authActions } from './state/auth/auth.actions';
import { AuthEffects } from './state/auth/auth.effects';
import { authReducer } from './state/auth/auth.reducer';
import { PortfolioEffects } from './state/portfolio/portfolio.effects';
import { portfolioReducer } from './state/portfolio/portfolio.reducer';

/** Restaura la sesion persistida antes del primer render de las rutas. */
export function restoreSessionFactory(store: Store<AppState>) {
  return () => {
    const session = readSession();
    if (session) {
      store.dispatch(authActions.sessionRestored({ session }));
    }
  };
}

export const appConfig: ApplicationConfig = {
  providers: [
    provideRouter(routes, withComponentInputBinding(), withInMemoryScrolling({ scrollPositionRestoration: 'top' })),
    provideHttpClient(withInterceptors([authInterceptor, mockApiInterceptor, errorInterceptor])),
    provideStore({ auth: authReducer, portfolio: portfolioReducer, applications: applicationsReducer }),
    provideEffects(AuthEffects, PortfolioEffects, ApplicationsEffects),
    provideStoreDevtools({ maxAge: 25, logOnly: !isDevMode() }),
    { provide: LOCALE_ID, useValue: 'es-CO' },
    {
      provide: APP_INITIALIZER,
      useFactory: restoreSessionFactory,
      deps: [Store],
      multi: true,
    },
  ],
};
