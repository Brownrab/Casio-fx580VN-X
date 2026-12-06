export type RatioType = 'A:B=X:D' | 'A:B=C:X';

/**
 * Mode B: Ratio calculation engine.
 * Solves proportions in the form A : B = X : D or A : B = C : X.
 */
export function solveRatio(
  type: RatioType,
  A: number,
  B: number,
  given: number
): number {
  if (B === 0 || A === 0) return 0;
  if (type === 'A:B=X:D') {
    // given is D, solve for X: X = (A * D) / B
    return (A * given) / B;
  } else {
    // given is C, solve for X: X = (B * C) / A
    return (B * given) / A;
  }
}
