import { initialAuthState } from '../auth/auth.reducer';
import { initialApplicationsState } from '../applications/applications.reducer';
import { AppState } from '../app.state';
import { initialPortfolioState } from './portfolio.reducer';
import { selectActiveCreditsCount, selectHasOverdueCredit, selectTotalBalance } from './portfolio.selectors';

function buildState(): AppState {
  return {
    auth: initialAuthState,
    applications: initialApplicationsState,
    portfolio: {
      ...initialPortfolioState,
      status: 'success',
      data: {
        customerId: 'cli-001',
        customerName: 'Jorge Ismael Medina',
        currency: 'COP',
        totalBalance: 18750000,
        nextPaymentDate: '2026-12-15',
        nextPaymentAmount: 742000,
        availableQuota: 12000000,
        updatedAt: '2026-12-01T09:40:00',
        activeCredits: [
          {
            id: 'cr-8891',
            product: 'Libranza',
            balance: 12400000,
            annualRate: 16.8,
            termMonths: 48,
            paidInstallments: 19,
            status: 'al-dia',
          },
        ],
      },
    },
  };
}

describe('selectores de cartera', () => {
  it('deriva el saldo total del estado', () => {
    expect(selectTotalBalance(buildState())).toBe(18750000);
  });

  it('cuenta los creditos activos', () => {
    expect(selectActiveCreditsCount(buildState())).toBe(1);
  });

  it('detecta si existe una obligacion en mora', () => {
    expect(selectHasOverdueCredit(buildState())).toBeFalse();
  });
});
