import { describe, it, expect } from 'vitest';
import { parseCasioExpression } from '../src/engine/parser';

describe('Casio Expression Parser', () => {
  it('replaces multiplication and division operators correctly', () => {
    expect(parseCasioExpression('2×3')).toBe('2*3');
    expect(parseCasioExpression('6÷2')).toBe('6/2');
  });

  it('inserts implicit multiplication between numbers and functions', () => {
    expect(parseCasioExpression('2sin(30)')).toBe('2*sin(30)');
  });
});
