import { HttpInterceptorFn } from '@angular/common/http';
import { inject } from '@angular/core';

import { TokenStorageService } from '../services/token-storage.service';

/** Adjunta el token en un unico punto: ninguna pantalla lo manipula. */
export const authInterceptor: HttpInterceptorFn = (req, next) => {
  const session = inject(TokenStorageService).read();

  if (!session) {
    return next(req);
  }

  return next(
    req.clone({
      setHeaders: { Authorization: `Bearer ${session.token}` },
    }),
  );
};
