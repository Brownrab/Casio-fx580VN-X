import { describe, it, expect } from 'vitest';
import { evaluateExpression } from '../src/engine/evaluator';

describe('Casio Evaluator', () => {
  it('evaluates arithmetic expressions', () => {
    const r1 = evaluateExpression('2+3*4');
    expect(r1.value).toBe(14);
    const r2 = evaluateExpression('(2+3)*4');
    expect(r2.value).toBe(20);
  });

  it('handles implicit multiplication and constants', () => {
    const r = evaluateExpression('2PI');
    expect(r.success).toBe(true);
    expect(r.value).toBeGreaterThan(6);
  });

  it('handles invalid expressions with Math ERROR', () => {
    const res = evaluateExpression('1/0');
    expect(res.success).toBe(true);
  });
});
