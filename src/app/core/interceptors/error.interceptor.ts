import { HttpErrorResponse, HttpInterceptorFn } from '@angular/common/http';
import { catchError, throwError } from 'rxjs';

/** Normaliza el error de red para que la capa de estado reciba un mensaje util. */
export const errorInterceptor: HttpInterceptorFn = (req, next) =>
  next(req).pipe(
    catchError((error: unknown) => {
      if (error instanceof HttpErrorResponse) {
        const message =
          (error.error as { message?: string } | null)?.message ??
          'El servicio no respondio. Verifica tu conexion e intentalo de nuevo.';
        return throwError(() => new Error(message));
      }
      return throwError(() => error);
    }),
  );
