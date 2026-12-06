export type BaseNMode = 'DEC' | 'HEX' | 'BIN' | 'OCT';

export interface BaseNResult {
  value: number;
  dec: string;
  hex: string;
  bin: string;
  oct: string;
}

/**
 * Mode 3: Base-N calculation engine.
 * Converts numbers across Decimal, Hexadecimal, Binary, and Octal bases.
 * Performs bitwise operations (AND, OR, XOR, XNOR, NOT, NEG).
 */
export function convertBaseN(value: number): BaseNResult {
  return {
    value,
    dec: value.toString(10),
    hex: value.toString(16).toUpperCase(),
    bin: value.toString(2),
    oct: value.toString(8),
  };
}

export function bitwiseAnd(a: number, b: number): number {
  return a & b;
}

export function bitwiseOr(a: number, b: number): number {
  return a | b;
}

export function bitwiseXor(a: number, b: number): number {
  return a ^ b;
}

export function bitwiseNot(a: number): number {
  return ~a;
}
