export interface LinearEquationResult {
  solutions: number[];
}

export interface PolynomialResult {
  roots: Array<{ real: number; imag: number }>;
  extrema?: Array<{ x: number; y: number; type: 'MIN' | 'MAX' }>;
}

/**
 * Mode 9: Equation/Func calculation engine.
 * Handles Simultaneous Linear Equations (2-4 unknowns) and Polynomial Equations (degree 2-4).
 */
export function solveQuadratic(a: number, b: number, c: number): PolynomialResult {
  if (a === 0) return { roots: [] };
  const delta = b * b - 4 * a * c;
  if (delta >= 0) {
    const r1 = (-b + Math.sqrt(delta)) / (2 * a);
    const r2 = (-b - Math.sqrt(delta)) / (2 * a);
    return {
      roots: [
        { real: r1, imag: 0 },
        { real: r2, imag: 0 },
      ],
      extrema: [{ x: -b / (2 * a), y: c - (b * b) / (4 * a), type: a > 0 ? 'MIN' : 'MAX' }],
    };
  } else {
    const real = -b / (2 * a);
    const imag = Math.sqrt(-delta) / (2 * a);
    return {
      roots: [
        { real, imag },
        { real, imag: -imag },
      ],
    };
  }
}
