export type DistributionType =
  | 'NORMAL_PD'
  | 'NORMAL_CD'
  | 'INVERSE_NORMAL'
  | 'BINOMIAL_PD'
  | 'BINOMIAL_CD'
  | 'POISSON_PD'
  | 'POISSON_CD';

/**
 * Mode 7: Distribution calculation engine.
 * Computes Normal, Binomial, and Poisson probability density and cumulative distributions.
 */
export function normalPDF(x: number, mean: number = 0, stdDev: number = 1): number {
  if (stdDev <= 0) return 0;
  const exp = Math.exp(-0.5 * Math.pow((x - mean) / stdDev, 2));
  return (1 / (stdDev * Math.sqrt(2 * Math.PI))) * exp;
}
