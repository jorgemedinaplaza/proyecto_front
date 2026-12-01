import { createSelector } from '@ngrx/store';

import { AppState } from '../app.state';
import { selectAuthState } from '../auth/auth.selectors';

export const selectPortfolioState = (state: AppState) => state.portfolio;

export const selectPortfolio = createSelector(selectPortfolioState, (state) => state.data);
export const selectPortfolioStatus = createSelector(selectPortfolioState, (state) => state.status);
export const selectPortfolioError = createSelector(selectPortfolioState, (state) => state.error);
export const selectPortfolioLastLoaded = createSelector(selectPortfolioState, (state) => state.lastLoadedAt);

/** Selectores derivados: la plantilla no calcula, solo presenta. */
export const selectTotalBalance = createSelector(selectPortfolio, (portfolio) => portfolio?.totalBalance ?? 0);
export const selectActiveCreditsCount = createSelector(
  selectPortfolio,
  (portfolio) => portfolio?.activeCredits.length ?? 0,
);
export const selectHasOverdueCredit = createSelector(selectPortfolio, (portfolio) =>
  (portfolio?.activeCredits ?? []).some((credit) => credit.status === 'en-mora'),
);
export const selectGreetingName = createSelector(
  selectAuthState,
  selectPortfolio,
  (auth, portfolio) => portfolio?.customerName ?? auth.session?.user.fullName ?? 'cliente',
);
