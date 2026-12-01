import { CurrencyPipe, DatePipe } from '@angular/common';
import { ChangeDetectionStrategy, Component, computed, inject } from '@angular/core';
import { RouterLink } from '@angular/router';

import { SkeletonComponent } from '../../shared/ui/skeleton.component';
import { ButtonComponent } from '../../shared/ui/button.component';
import { AuthFacade } from '../../state/auth/auth.facade';
import { PortfolioFacade } from '../../state/portfolio/portfolio.facade';

@Component({
  selector: 'cf-portfolio-page',
  standalone: true,
  imports: [CurrencyPipe, DatePipe, RouterLink, SkeletonComponent, ButtonComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <section class="cf-stack">
      <header>
        <p class="cf-eyebrow">Mi cartera</p>
        <h1>Hola, {{ firstName() }}</h1>
        <p class="cf-muted cf-small">Este es el resumen de tus obligaciones vigentes.</p>
      </header>

      @if (facade.status() === 'loading' && !facade.portfolio()) {
        <div class="cf-card cf-stack" aria-busy="true" aria-live="polite">
          <cf-skeleton height="14px" width="40%" />
          <cf-skeleton height="40px" width="70%" />
          <cf-skeleton height="80px" />
        </div>
      } @else if (facade.status() === 'error') {
        <div class="cf-card cf-stack" role="alert">
          <h2>No pudimos cargar tu cartera</h2>
          <p class="cf-muted">{{ facade.error() }}</p>
          <cf-button variant="secondary" (pressed)="facade.load()">Reintentar</cf-button>
        </div>
      } @else {
        @if (facade.portfolio(); as portfolio) {
        <article class="cf-hero">
          <p class="cf-hero__label">Saldo total</p>
          <p class="cf-hero__amount">{{ portfolio.totalBalance | currency: 'COP' : 'symbol-narrow' : '1.0-0' }}</p>
          <div class="cf-hero__row">
            <div>
              <p class="cf-hero__label">Proximo pago</p>
              <p class="cf-hero__value">{{ portfolio.nextPaymentDate | date: 'd MMM' }}</p>
            </div>
            <div>
              <p class="cf-hero__label">Cuota</p>
              <p class="cf-hero__value">{{ portfolio.nextPaymentAmount | currency: 'COP' : 'symbol-narrow' : '1.0-0' }}</p>
            </div>
            <div>
              <p class="cf-hero__label">Cupo disponible</p>
              <p class="cf-hero__value">{{ portfolio.availableQuota | currency: 'COP' : 'symbol-narrow' : '1.0-0' }}</p>
            </div>
          </div>
          <p class="cf-hero__foot">Actualizado {{ facade.lastLoadedAt() | date: 'd MMM, HH:mm' }}</p>
        </article>

        @if (facade.hasOverdue()) {
          <p class="cf-alert cf-alert--error" role="status">
            Tienes una obligacion en mora. Regularizala para conservar tu cupo disponible.
          </p>
        }

        <div class="cf-row cf-row--between">
          <h2>Creditos activos ({{ facade.activeCredits() }})</h2>
          <a class="cf-btn cf-btn--secondary" routerLink="/solicitar">Solicitar credito</a>
        </div>

        <ul class="cf-credits">
          @for (credit of portfolio.activeCredits; track credit.id) {
            <li class="cf-card cf-credit">
              <div class="cf-row cf-row--between">
                <div>
                  <p class="cf-eyebrow">{{ credit.product }}</p>
                  <p class="cf-credit__balance">{{ credit.balance | currency: 'COP' : 'symbol-narrow' : '1.0-0' }}</p>
                </div>
                <span class="cf-credit__tag" [class.cf-credit__tag--late]="credit.status === 'en-mora'">
                  {{ credit.status === 'en-mora' ? 'En mora' : 'Al dia' }}
                </span>
              </div>
              <p class="cf-muted cf-small">
                {{ credit.paidInstallments }} de {{ credit.termMonths }} cuotas pagadas · Tasa {{ credit.annualRate }}% E.A.
              </p>
              <div class="cf-progress" role="img" [attr.aria-label]="'Avance del credito ' + credit.paidInstallments + ' de ' + credit.termMonths + ' cuotas'">
                <span class="cf-progress__bar" [style.width.%]="(credit.paidInstallments / credit.termMonths) * 100"></span>
              </div>
            </li>
          }
        </ul>
        }
      }
    </section>
  `,
  styles: [
    `
      .cf-hero {
        padding: var(--space-3);
        border-radius: var(--radius-lg);
        background: var(--color-primary);
        color: #fff;
        box-shadow: var(--shadow-raised);
      }
      .cf-hero__label {
        margin: 0;
        font-family: var(--font-ui);
        font-size: 12px;
        letter-spacing: 0.06em;
        text-transform: uppercase;
        opacity: 0.75;
      }
      .cf-hero__amount {
        margin: 4px 0 var(--space-2);
        font-size: var(--text-2xl);
        font-weight: 700;
        color: var(--color-accent);
      }
      .cf-hero__row {
        display: grid;
        grid-template-columns: repeat(3, 1fr);
        gap: var(--space-1);
        padding-top: var(--space-2);
        border-top: 1px solid rgba(255, 255, 255, 0.18);
      }
      .cf-hero__value {
        margin: 0;
        font-weight: 700;
      }
      .cf-hero__foot {
        margin: var(--space-2) 0 0;
        font-family: var(--font-ui);
        font-size: 12px;
        opacity: 0.7;
      }
      .cf-credits {
        list-style: none;
        margin: 0;
        padding: 0;
        display: grid;
        gap: var(--space-1);
      }
      .cf-credit__balance {
        margin: 0;
        font-size: var(--text-lg);
        font-weight: 700;
      }
      .cf-credit__tag {
        padding: 4px 10px;
        border-radius: var(--radius-pill);
        background: var(--color-success-soft);
        color: var(--color-success);
        font-family: var(--font-ui);
        font-size: 12px;
        font-weight: 700;
      }
      .cf-credit__tag--late {
        background: var(--color-danger-soft);
        color: var(--color-danger);
      }
      .cf-progress {
        height: 6px;
        margin-top: var(--space-1);
        border-radius: var(--radius-pill);
        background: var(--gray-100);
        overflow: hidden;
      }
      .cf-progress__bar {
        display: block;
        height: 100%;
        background: var(--color-accent);
      }
    `,
  ],
})
export class PortfolioPage {
  readonly facade = inject(PortfolioFacade);
  private readonly auth = inject(AuthFacade);

  readonly firstName = computed(() => (this.auth.user()?.fullName ?? 'cliente').split(' ')[0]);

  constructor() {
    this.facade.load();
  }
}
