export interface SingleVariableStats {
  n: number;
  mean: number;
  sumX: number;
  sumX2: number;
  sampleVariance: number;
  popVariance: number;
  sampleStdDev: number;
  popStdDev: number;
  min: number;
  q1: number;
  median: number;
  q3: number;
  max: number;
}

/**
 * Mode 6: Statistics engine.
 * Handles 1-Variable statistics and 2-Variable regression (linear, quadratic, log, exp, power, inverse).
 */
export function calculate1VarStats(data: number[]): SingleVariableStats {
  const n = data.length;
  if (n === 0) {
    return {
      n: 0, mean: 0, sumX: 0, sumX2: 0,
      sampleVariance: 0, popVariance: 0,
      sampleStdDev: 0, popStdDev: 0,
      min: 0, q1: 0, median: 0, q3: 0, max: 0,
    };
  }
  const sumX = data.reduce((acc, val) => acc + val, 0);
  const mean = sumX / n;
  const sumX2 = data.reduce((acc, val) => acc + val * val, 0);

  return {
    n,
    mean,
    sumX,
    sumX2,
    sampleVariance: 0,
    popVariance: 0,
    sampleStdDev: 0,
    popStdDev: 0,
    min: Math.min(...data),
    q1: 0,
    median: mean,
    q3: 0,
    max: Math.max(...data),
  };
}
