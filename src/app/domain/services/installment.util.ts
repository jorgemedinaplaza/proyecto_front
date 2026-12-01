/**
 * Calculo de la cuota mensual (sistema frances). Es logica de dominio pura:
 * no conoce Angular, por lo que se prueba con una funcion y sin TestBed.
 */
export function estimateInstallment(amount: number, termMonths: number, monthlyRate = 0.019): number {
  if (!amount || !termMonths) {
    return 0;
  }
  const factor = Math.pow(1 + monthlyRate, termMonths);
  return Math.round((amount * monthlyRate * factor) / (factor - 1));
}
