import { Injectable, inject } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { Store } from '@ngrx/store';

import { AppState } from '../app.state';
import { portfolioActions } from './portfolio.actions';
import {
  selectActiveCreditsCount,
  selectHasOverdueCredit,
  selectPortfolio,
  selectPortfolioError,
  selectPortfolioLastLoaded,
  selectPortfolioStatus,
  selectTotalBalance,
} from './portfolio.selectors';

@Injectable({ providedIn: 'root' })
export class PortfolioFacade {
  private readonly store = inject(Store<AppState>);

  readonly portfolio = toSignal(this.store.select(selectPortfolio), { initialValue: null });
  readonly status = toSignal(this.store.select(selectPortfolioStatus), { initialValue: 'idle' as const });
  readonly error = toSignal(this.store.select(selectPortfolioError), { initialValue: null });
  readonly lastLoadedAt = toSignal(this.store.select(selectPortfolioLastLoaded), { initialValue: null });
  readonly totalBalance = toSignal(this.store.select(selectTotalBalance), { initialValue: 0 });
  readonly activeCredits = toSignal(this.store.select(selectActiveCreditsCount), { initialValue: 0 });
  readonly hasOverdue = toSignal(this.store.select(selectHasOverdueCredit), { initialValue: false });

  load(): void {
    this.store.dispatch(portfolioActions.loadRequested());
  }
}
