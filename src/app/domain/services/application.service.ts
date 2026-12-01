import { HttpClient } from '@angular/common/http';
import { Injectable, inject } from '@angular/core';
import { Observable } from 'rxjs';

import { ApplicationDraft, CreditApplication } from '../models/application.model';

@Injectable({ providedIn: 'root' })
export class ApplicationService {
  private readonly http = inject(HttpClient);

  list(): Observable<CreditApplication[]> {
    return this.http.get<CreditApplication[]>('/api/applications');
  }

  create(draft: ApplicationDraft): Observable<CreditApplication> {
    return this.http.post<CreditApplication>('/api/applications', {
      amount: draft.loan.amount,
      termMonths: draft.loan.termMonths,
      purpose: draft.loan.purpose,
      applicant: draft.personal,
      employment: draft.employment,
    });
  }
}
