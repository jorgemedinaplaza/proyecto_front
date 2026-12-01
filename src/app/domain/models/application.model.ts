export type ApplicationStatus = 'radicada' | 'en-estudio' | 'aprobada' | 'rechazada';

export interface CreditApplication {
  id: string;
  createdAt: string;
  amount: number;
  termMonths: number;
  purpose: string;
  status: ApplicationStatus;
  lastUpdate: string;
}

export interface PersonalData {
  fullName: string;
  documentType: 'CC' | 'CE' | 'NIT';
  documentNumber: string;
  phone: string;
  email: string;
}

export interface EmploymentData {
  segment: 'asalariado' | 'independiente';
  employer: string;
  monthlyIncome: number;
  seniorityMonths: number;
}

export interface LoanRequestData {
  amount: number;
  termMonths: number;
  purpose: '' | 'libre-inversion' | 'vivienda' | 'educacion' | 'capital-trabajo';
}

export interface ApplicationDraft {
  personal: PersonalData;
  employment: EmploymentData;
  loan: LoanRequestData;
}

export function createEmptyDraft(): ApplicationDraft {
  return {
    personal: { fullName: '', documentType: 'CC', documentNumber: '', phone: '', email: '' },
    employment: { segment: 'asalariado', employer: '', monthlyIncome: 0, seniorityMonths: 0 },
    loan: { amount: 3000000, termMonths: 24, purpose: '' },
  };
}

/** Total de pasos del asistente: 3 de captura + 1 de revision. */
export const WIZARD_STEPS = ['Personales', 'Laborales', 'Credito', 'Revision'] as const;
export const LAST_STEP = WIZARD_STEPS.length - 1;
