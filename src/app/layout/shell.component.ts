import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { Router, RouterLink, RouterLinkActive, RouterOutlet } from '@angular/router';

import { AuthFacade } from '../state/auth/auth.facade';

interface NavItem {
  path: string;
  label: string;
  icon: string;
}

/** Contenedor del area privada: barra superior y navegacion de cuatro destinos. */
@Component({
  selector: 'cf-shell',
  standalone: true,
  imports: [RouterOutlet, RouterLink, RouterLinkActive],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <div class="cf-shell">
      <header class="cf-topbar">
        <a class="cf-brand" routerLink="/cartera">
          <span class="cf-brand__mark" aria-hidden="true">C</span>
          Confia
        </a>
        <button
          class="cf-avatar"
          type="button"
          (click)="logout()"
          [attr.aria-label]="'Cerrar sesion de ' + (auth.user()?.fullName ?? 'usuario')"
          title="Cerrar sesion"
        >
          {{ auth.initials() }}
        </button>
      </header>

      <main class="cf-main" id="contenido">
        <router-outlet />
      </main>

      <nav class="cf-nav" aria-label="Navegacion principal">
        @for (item of links; track item.path) {
          <a class="cf-nav__link" [routerLink]="item.path" routerLinkActive="is-active">
            <svg
              class="cf-nav__icon"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              stroke-width="1.8"
              stroke-linecap="round"
              stroke-linejoin="round"
              aria-hidden="true"
            >
              <path [attr.d]="item.icon" />
            </svg>
            <span>{{ item.label }}</span>
          </a>
        }
      </nav>
    </div>
  `,
})
export class ShellComponent {
  readonly auth = inject(AuthFacade);
  private readonly router = inject(Router);

  readonly links: NavItem[] = [
    { path: '/cartera', label: 'Mi cartera', icon: 'M3 8h18v11H3zM3 8l2-4h14l2 4M16 13h2' },
    { path: '/solicitar', label: 'Solicitar', icon: 'M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18M12 8v8M8 12h8' },
    { path: '/solicitudes', label: 'Solicitudes', icon: 'M4 6h16M4 12h16M4 18h10' },
    { path: '/perfil', label: 'Perfil', icon: 'M12 12a4 4 0 1 0 0-8 4 4 0 0 0 0 8M4 21c0-4 3.6-6 8-6s8 2 8 6' },
  ];

  logout(): void {
    this.auth.logout();
    this.router.navigate(['/login']);
  }
}
