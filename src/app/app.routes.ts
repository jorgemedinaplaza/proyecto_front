import { Routes } from '@angular/router';

import { authGuard, guestGuard } from './core/guards/auth.guard';

/**
 * Arbol de rutas: el area publica queda separada del area privada y cada
 * dominio funcional se descarga de forma diferida (lazy loading).
 */
export const routes: Routes = [
  { path: '', pathMatch: 'full', redirectTo: 'cartera' },
  {
    path: 'login',
    canActivate: [guestGuard],
    loadComponent: () => import('./features/auth/login.page').then((m) => m.LoginPage),
    title: 'Ingresar · Confia',
  },
  {
    path: '',
    canActivate: [authGuard],
    loadComponent: () => import('./layout/shell.component').then((m) => m.ShellComponent),
    children: [
      {
        path: 'cartera',
        loadComponent: () => import('./features/portfolio/portfolio.page').then((m) => m.PortfolioPage),
        title: 'Mi cartera · Confia',
      },
      {
        path: 'solicitar',
        loadComponent: () =>
          import('./features/application/application-wizard.page').then((m) => m.ApplicationWizardPage),
        title: 'Solicitar credito · Confia',
      },
      {
        path: 'solicitudes',
        loadComponent: () => import('./features/requests/requests.page').then((m) => m.RequestsPage),
        title: 'Solicitudes · Confia',
      },
      {
        path: 'perfil',
        loadComponent: () => import('./features/profile/profile.page').then((m) => m.ProfilePage),
        title: 'Perfil · Confia',
      },
    ],
  },
  { path: '**', redirectTo: '' },
];
