import { CurrencyPipe, DatePipe } from '@angular/common';
import { ChangeDetectionStrategy, Component, computed, inject, signal } from '@angular/core';
import { RouterLink } from '@angular/router';

import { ButtonComponent } from '../../shared/ui/button.component';
import { SkeletonComponent } from '../../shared/ui/skeleton.component';
import { StatusBadgeComponent } from '../../shared/ui/status-badge.component';
import { ApplicationFacade } from '../../state/applications/applications.facade';

type Filter = 'todas' | 'activas';

@Component({
  selector: 'cf-requests-page',
  standalone: true,
  imports: [CurrencyPipe, DatePipe, RouterLink, SkeletonComponent, StatusBadgeComponent, ButtonComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <section class="cf-stack">
      <header>
        <p class="cf-eyebrow">Solicitudes</p>
        <h1>Estado de tus solicitudes</h1>
        <p class="cf-muted cf-small">Consulta en una sola pantalla en que paso va cada tramite.</p>
      </header>

      <div class="cf-chips" role="group" aria-label="Filtrar solicitudes">
        @for (option of filters; track option.value) {
          <button
            type="button"
            class="cf-chip"
            [class.is-active]="filter() === option.value"
            [attr.aria-pressed]="filter() === option.value"
            (click)="filter.set(option.value)"
          >
            {{ option.label }}
          </button>
        }
      </div>

      @if (facade.status() === 'loading') {
        <div class="cf-card cf-stack" aria-busy="true">
          <cf-skeleton height="60px" />
          <cf-skeleton height="60px" />
        </div>
      } @else if (facade.status() === 'error') {
        <div class="cf-card cf-stack" role="alert">
          <h2>No pudimos cargar tus solicitudes</h2>
          <p class="cf-muted">{{ facade.error() }}</p>
          <cf-button variant="secondary" (pressed)="facade.load()">Reintentar</cf-button>
        </div>
      } @else if (visible().length === 0) {
        <div class="cf-card cf-stack cf-empty">
          <h2>Aun no tienes solicitudes en este filtro</h2>
          <p class="cf-muted">Radica una solicitud en menos de tres minutos y podras seguir su estado aqui.</p>
          <a class="cf-btn cf-btn--primary" routerLink="/solicitar">Solicitar credito</a>
        </div>
      } @else {
        <ul class="cf-requests">
          @for (item of visible(); track item.id) {
            <li class="cf-card cf-request">
              <div class="cf-row cf-row--between">
                <p class="cf-request__id">Solicitud {{ item.id }}</p>
                <cf-status-badge [status]="item.status" />
              </div>
              <p class="cf-request__amount">{{ item.amount | currency: 'COP' : 'symbol-narrow' : '1.0-0' }}</p>
              <p class="cf-muted cf-small">
                {{ item.termMonths }} meses · Radicada el {{ item.createdAt | date: 'd MMM y' }} · Ultima actualizacion
                {{ item.lastUpdate | date: 'd MMM, HH:mm' }}
              </p>
              <ol class="cf-track">
                @for (stage of stages; track stage) {
                  <li class="cf-track__step" [class.is-done]="isDone(item.status, stage)">{{ stage }}</li>
                }
              </ol>
            </li>
          }
        </ul>
      }
    </section>
  `,
  styles: [
    `
      .cf-chips {
        display: flex;
        gap: var(--space-1);
      }
      .cf-chip {
        min-height: var(--target-min);
        padding: 0 var(--space-2);
        border: 1px solid var(--color-border);
        border-radius: var(--radius-pill);
        background: var(--color-surface);
        font-family: var(--font-ui);
        font-size: 14px;
        font-weight: 600;
        color: var(--color-text-muted);
        cursor: pointer;
      }
      .cf-chip.is-active {
        background: var(--color-primary);
        border-color: var(--color-primary);
        color: #fff;
      }
      .cf-requests {
        list-style: none;
        margin: 0;
        padding: 0;
        display: grid;
        gap: var(--space-1);
      }
      .cf-request__id {
        margin: 0;
        font-family: var(--font-ui);
        font-size: 12px;
        letter-spacing: 0.06em;
        text-transform: uppercase;
        color: var(--color-text-muted);
      }
      .cf-request__amount {
        margin: 6px 0 4px;
        font-size: var(--text-lg);
        font-weight: 700;
      }
      .cf-track {
        display: flex;
        gap: 6px;
        list-style: none;
        margin: var(--space-1) 0 0;
        padding: 0;
      }
      .cf-track__step {
        flex: 1;
        padding-top: 6px;
        border-top: 3px solid var(--gray-300);
        font-family: var(--font-ui);
        font-size: 11px;
        text-align: center;
        color: var(--color-text-muted);
      }
      .cf-track__step.is-done {
        border-top-color: var(--color-accent);
        color: var(--color-primary);
        font-weight: 700;
      }
      .cf-empty {
        text-align: left;
      }
    `,
  ],
})
export class RequestsPage {
  readonly facade = inject(ApplicationFacade);
  readonly filter = signal<Filter>('todas');
  readonly filters: { value: Filter; label: string }[] = [
    { value: 'todas', label: 'Todas' },
    { value: 'activas', label: 'En tramite' },
  ];
  readonly stages = ['Radicada', 'En estudio', 'Decision'];

  readonly visible = computed(() =>
    this.filter() === 'activas' ? this.facade.activeItems() : this.facade.items(),
  );

  constructor() {
    this.facade.load();
  }

  isDone(status: string, stage: string): boolean {
    const order: Record<string, number> = {
      Radicada: 1,
      'En estudio': 2,
      Decision: 3,
      radicada: 1,
      'en-estudio': 2,
      aprobada: 3,
      rechazada: 3,
    };
    return (order[stage] ?? 0) <= (order[status] ?? 0);
  }
}
