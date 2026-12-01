export type UserSegment = 'asalariado' | 'independiente';

export interface User {
  id: string;
  fullName: string;
  email: string;
  documentNumber: string;
  segment: UserSegment;
}

export interface Session {
  token: string;
  expiresAt: number;
  user: User;
}

/** Estados posibles de cualquier operacion asincrona (regla de gobierno). */
export type LoadStatus = 'idle' | 'loading' | 'success' | 'error';
export type SubmitStatus = 'idle' | 'saving' | 'success' | 'error';
