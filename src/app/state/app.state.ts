import { ApplicationsState } from './applications/applications.reducer';
import { AuthState } from './auth/auth.reducer';
import { PortfolioState } from './portfolio/portfolio.reducer';

/** Estado raiz: un slice por dominio funcional. */
export interface AppState {
  auth: AuthState;
  portfolio: PortfolioState;
  applications: ApplicationsState;
}
