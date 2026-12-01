export interface CreditSummary {
  id: string;
  product: string;
  balance: number;
  annualRate: number;
  termMonths: number;
  paidInstallments: number;
  status: 'al-dia' | 'en-mora';
}

export interface Portfolio {
  customerId: string;
  customerName: string;
  currency: string;
  totalBalance: number;
  nextPaymentDate: string;
  nextPaymentAmount: number;
  availableQuota: number;
  activeCredits: CreditSummary[];
  updatedAt: string;
}
