import { DatePipe } from '@angular/common';
import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { Router } from '@angular/router';

import { ButtonComponent } from '../../shared/ui/button.component';
import { AuthFacade } from '../../state/auth/auth.facade';

@Component({
  selector: 'cf-profile-page',
  standalone: true,
  imports: [DatePipe, ButtonComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <section class="cf-stack">
      <header>
        <p class="cf-eyebrow">Perfil</p>
        <h1>Mis datos</h1>
      </header>

      @if (auth.user(); as user) {
        <div class="cf-card cf-stack">
          <div class="cf-row">
            <span class="cf-avatar cf-avatar--lg">{{ auth.initials() }}</span>
            <div>
              <p class="cf-profile__name">{{ user.fullName }}</p>
              <p class="cf-muted cf-small">{{ user.email }}</p>
            </div>
          </div>
          <dl class="cf-dl">
            <div><dt>Documento</dt><dd>{{ user.documentNumber }}</dd></div>
            <div><dt>Segmento</dt><dd>{{ user.segment }}</dd></div>
            <div><dt>Identificador</dt><dd>{{ user.id }}</dd></div>
          </dl>
        </div>
      }

      <div class="cf-card cf-stack">
        <h2>Sesion</h2>
        <p class="cf-muted cf-small">
          La sesion se restaura al recargar la pagina desde el almacenamiento local y se invalida al cerrar sesion.
        </p>
        <cf-button variant="secondary" (pressed)="logout()">Cerrar sesion</cf-button>
      </div>
    </section>
  `,
  styles: [
    `
      .cf-avatar--lg {
        width: 56px;
        height: 56px;
        background: var(--color-primary);
        font-size: 18px;
      }
      .cf-profile__name {
        margin: 0;
        font-size: var(--text-lg);
        font-weight: 700;
      }
      .cf-dl {
        display: grid;
        gap: var(--space-1);
        margin: 0;
      }
      .cf-dl div {
        display: flex;
        justify-content: space-between;
        gap: var(--space-2);
        padding-bottom: 6px;
        border-bottom: 1px solid var(--color-border);
      }
      .cf-dl dt {
        font-family: var(--font-ui);
        font-size: 13px;
        color: var(--color-text-muted);
      }
      .cf-dl dd {
        margin: 0;
        font-weight: 700;
      }
    `,
  ],
})
export class ProfilePage {
  readonly auth = inject(AuthFacade);
  private readonly router = inject(Router);

  logout(): void {
    this.auth.logout();
    this.router.navigate(['/login']);
  }
}
