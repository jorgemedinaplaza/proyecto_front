import { Session } from '../../domain/models/user.model';

const SESSION_KEY = 'confia.session';
const DRAFT_KEY = 'confia.draft';

/** Lectura de la sesion persistida. Valida expiracion antes de devolverla. */
export function readSession(): Session | null {
  try {
    const raw = localStorage.getItem(SESSION_KEY);
    if (!raw) {
      return null;
    }
    const session = JSON.parse(raw) as Session;
    if (!session.token || session.expiresAt <= Date.now()) {
      localStorage.removeItem(SESSION_KEY);
      return null;
    }
    return session;
  } catch {
    localStorage.removeItem(SESSION_KEY);
    return null;
  }
}

export function writeSession(session: Session): void {
  localStorage.setItem(SESSION_KEY, JSON.stringify(session));
}

export function clearSession(): void {
  localStorage.removeItem(SESSION_KEY);
}

/** Persistencia del borrador del asistente: sobrevive a un cierre de pestana. */
export function readDraft<T>(): T | null {
  try {
    const raw = localStorage.getItem(DRAFT_KEY);
    return raw ? (JSON.parse(raw) as T) : null;
  } catch {
    return null;
  }
}

export function writeDraft(value: unknown): void {
  localStorage.setItem(DRAFT_KEY, JSON.stringify(value));
}

export function clearDraft(): void {
  localStorage.removeItem(DRAFT_KEY);
}
