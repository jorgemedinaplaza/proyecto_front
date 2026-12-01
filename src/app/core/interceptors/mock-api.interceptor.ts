import {
  HttpErrorResponse,
  HttpEvent,
  HttpInterceptorFn,
  HttpRequest,
  HttpResponse,
} from '@angular/common/http';
import { Observable, delay, of, throwError } from 'rxjs';

import { CreditApplication } from '../../domain/models/application.model';
import { MOCK_APPLICATIONS, MOCK_PORTFOLIO, buildSession } from '../mock/mock-data';

/**
 * Simula el backend para que el prototipo sea demostrable sin servidor.
 * Vive en la capa de datos: al conectar la API real basta con borrar este
 * interceptor de app.config.ts. Ni componentes ni store cambian.
 */
export const mockApiInterceptor: HttpInterceptorFn = (req, next) => {
  if (!req.url.startsWith('/api')) {
    return next(req);
  }
  return handle(req).pipe(delay(600));
};

function handle(req: HttpRequest<unknown>): Observable<HttpEvent<unknown>> {
  const url = req.url;

  if (url.endsWith('/api/auth/login') && req.method === 'POST') {
    const body = req.body as { email?: string; password?: string };
    if (!body?.email || body.password !== 'Confia2024') {
      return fail(401, 'Correo o contrasena incorrectos. Usa la cuenta de demostracion.');
    }
    return ok({ session: buildSession(body.email) });
  }

  if (url.endsWith('/api/portfolio') && req.method === 'GET') {
    return ok(MOCK_PORTFOLIO);
  }

  if (url.endsWith('/api/applications') && req.method === 'GET') {
    return ok(MOCK_APPLICATIONS);
  }

  if (url.endsWith('/api/applications') && req.method === 'POST') {
    const body = req.body as { amount: number; termMonths: number; purpose: string };
    const created: CreditApplication = {
      id: 'sol-' + Math.floor(1000 + Math.random() * 9000),
      createdAt: new Date().toISOString(),
      amount: body.amount,
      termMonths: body.termMonths,
      purpose: body.purpose ?? 'libre-inversion',
      status: 'radicada',
      lastUpdate: new Date().toISOString(),
    };
    return ok(created, 201);
  }

  return fail(404, 'Recurso no encontrado en la API de demostracion.');
}

function ok(body: unknown, status = 200): Observable<HttpEvent<unknown>> {
  return of(new HttpResponse({ status, body }));
}

function fail(status: number, message: string): Observable<HttpEvent<unknown>> {
  return throwError(() => new HttpErrorResponse({ status, error: { message } }));
}
