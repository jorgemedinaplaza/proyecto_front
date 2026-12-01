import { inject } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';

import { TokenStorageService } from '../services/token-storage.service';

/**
 * Guarda funcional del area privada. Se declara en la ruta, no en el componente:
 * una pantalla nueva hereda la proteccion sin escribir una linea de codigo.
 */
export const authGuard: CanActivateFn = (_route, state) => {
  const tokens = inject(TokenStorageService);
  const router = inject(Router);

  return tokens.isValid()
    ? true
    : router.createUrlTree(['/login'], { queryParams: { returnUrl: state.url } });
};

/** Impide que un usuario autenticado vuelva al formulario de acceso. */
export const guestGuard: CanActivateFn = () => {
  const tokens = inject(TokenStorageService);
  const router = inject(Router);

  return tokens.isValid() ? router.createUrlTree(['/cartera']) : true;
};
