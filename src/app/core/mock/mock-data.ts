import { CreditApplication } from '../../domain/models/application.model';
import { Portfolio } from '../../domain/models/portfolio.model';
import { Session } from '../../domain/models/user.model';

/** Datos de demostracion: la API se sustituye por la real sin tocar componentes. */
export function buildSession(email: string): Session {
  const fullName = email.toLowerCase().startsWith('demo') ? 'Jorge Ismael Medina' : 'Cliente Confia';
  return {
    token: 'demo.' + btoa(email + ':' + Date.now()).replace(/=/g, ''),
    expiresAt: Date.now() + 1000 * 60 * 60 * 8,
    user: {
      id: 'cli-001',
      fullName,
      email,
      documentNumber: '1020304050',
      segment: 'asalariado',
    },
  };
}

export const MOCK_PORTFOLIO: Portfolio = {
  customerId: 'cli-001',
  customerName: 'Jorge Ismael Medina',
  currency: 'COP',
  totalBalance: 18750000,
  nextPaymentDate: '2026-12-15',
  nextPaymentAmount: 742000,
  availableQuota: 12000000,
  updatedAt: '2026-12-01T09:40:00',
  activeCredits: [
    {
      id: 'cr-8891',
      product: 'Libranza',
      balance: 12400000,
      annualRate: 16.8,
      termMonths: 48,
      paidInstallments: 19,
      status: 'al-dia',
    },
    {
      id: 'cr-9042',
      product: 'Libre inversion',
      balance: 6350000,
      annualRate: 22.4,
      termMonths: 36,
      paidInstallments: 8,
      status: 'en-mora',
    },
  ],
};

export const MOCK_APPLICATIONS: CreditApplication[] = [
  {
    id: 'sol-1043',
    createdAt: '2026-11-24T15:12:00',
    amount: 8000000,
    termMonths: 36,
    purpose: 'libre-inversion',
    status: 'en-estudio',
    lastUpdate: '2026-11-27T10:05:00',
  },
  {
    id: 'sol-1031',
    createdAt: '2026-11-10T08:40:00',
    amount: 4500000,
    termMonths: 24,
    purpose: 'educacion',
    status: 'aprobada',
    lastUpdate: '2026-11-14T17:22:00',
  },
  {
    id: 'sol-0987',
    createdAt: '2026-10-02T11:30:00',
    amount: 15000000,
    termMonths: 60,
    purpose: 'vivienda',
    status: 'rechazada',
    lastUpdate: '2026-10-09T09:15:00',
  },
];
