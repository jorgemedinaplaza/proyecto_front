import { createReducer, on } from '@ngrx/store';

import { LoadStatus } from '../../domain/models/user.model';
import { Portfolio } from '../../domain/models/portfolio.model';
import { portfolioActions } from './portfolio.actions';

export interface PortfolioState {
  data: Portfolio | null;
  status: LoadStatus;
  error: string | null;
  lastLoadedAt: string | null;
}

export const initialPortfolioState: PortfolioState = {
  data: null,
  status: 'idle',
  error: null,
  lastLoadedAt: null,
};

export const portfolioReducer = createReducer(
  initialPortfolioState,
  on(portfolioActions.loadRequested, (state) => ({ ...state, status: 'loading' as const, error: null })),
  on(portfolioActions.loadSucceeded, (state, { portfolio }) => ({
    ...state,
    data: portfolio,
    status: 'success' as const,
    error: null,
    lastLoadedAt: new Date().toISOString(),
  })),
  on(portfolioActions.loadFailed, (state, { error }) => ({
    ...state,
    status: 'error' as const,
    error,
  })),
);
