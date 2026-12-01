import { estimateInstallment } from './installment.util';

describe('estimateInstallment', () => {
  it('devuelve 0 cuando falta el monto o el plazo', () => {
    expect(estimateInstallment(0, 24)).toBe(0);
    expect(estimateInstallment(3000000, 0)).toBe(0);
  });

  it('calcula la cuota de un credito de 3.000.000 a 24 meses', () => {
    const cuota = estimateInstallment(3000000, 24);
    expect(cuota).toBeGreaterThan(150000);
    expect(cuota).toBeLessThan(200000);
  });

  it('amortigua mas rapido con plazos cortos', () => {
    expect(estimateInstallment(6000000, 12)).toBeGreaterThan(estimateInstallment(6000000, 60));
  });
});
