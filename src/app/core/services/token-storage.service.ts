import { Injectable } from '@angular/core';

import { Session } from '../../domain/models/user.model';
import { clearDraft, clearSession, readSession, writeSession } from './token.storage';

/** Fachada de infraestructura sobre el almacenamiento del navegador. */
@Injectable({ providedIn: 'root' })
export class TokenStorageService {
  save(session: Session): void {
    writeSession(session);
  }

  read(): Session | null {
    return readSession();
  }

  isValid(): boolean {
    return readSession() !== null;
  }

  clear(): void {
    clearSession();
    clearDraft();
  }
}
