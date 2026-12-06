export interface Token {
  type: 'NUMBER' | 'OPERATOR' | 'FUNCTION' | 'VARIABLE' | 'PAREN' | 'CONSTANT';
  value: string;
}

export interface ASTNode {
  type: string;
  value?: string | number;
  children?: ASTNode[];
}

/**
 * Converts raw Casio input into a standard JavaScript-compatible math expression.
 *
 * Handles:
 *  - Casio operators (×, ÷, π, ², ³, √)
 *  - Implicit multiplication (2π, 3sin(30), 2(3+4), 2(3))
 *  - Trig functions with implicit parentheses (sin30 -> sin(30))
 *  - Scientific notation (x10^)
 */
export function parseCasioExpression(input: string): string {
  if (!input) return '';

  let parsed = input
    .replace(/×/g, '*')
    .replace(/÷/g, '/')
    .replace(/π/gi, 'PI')
    .replace(/ans/gi, 'ans')
    .replace(/√\(/g, 'sqrt(')
    .replace(/√/g, 'sqrt(')
    .replace(/x10\^/g, '*10^')
    .replace(/²/g, '^2')
    .replace(/³/g, '^3');

  // Handle implicit multiplication between a number and a letter/function/paren
  // e.g. "2PI" -> "2*PI", "3sin(30)" -> "3*sin(30)", "2(3+4)" -> "2*(3+4)"
  parsed = parsed.replace(/(\d)\s*(?=[a-zA-Z(√π])/g, '$1*');

  // Handle implicit multiplication between a closing paren and a letter/function/paren
  // e.g. "(3+4)(5)" -> "(3+4)*(5)", "(2)PI" -> "(2)*PI"
  parsed = parsed.replace(/\)\s*(?=[a-zA-Z(√π])/g, ')*');

  // Handle trig functions written as "sin30" -> "sin(30)"
  parsed = parsed.replace(/(sin|cos|tan|ln|log|sqrt)\s*([0-9.]+)/g, '$1($2)');

  // Handle trailing "sin" etc. without parens by adding empty parens
  parsed = parsed.replace(/\b(sin|cos|tan|ln|log|sqrt)\b(?!\()/g, '$1(');

  return parsed;
}

export function tokenize(input: string): Token[] {
  const parsed = parseCasioExpression(input);
  const tokens: Token[] = [];

  // Tokenize into numbers, operators, functions, and parentheses
  const regex = /(\d+\.?\d*(?:[eE][+-]?\d+)?)|([a-zA-Z]+)|([+\-*/^()])|(PI|ans)/g;
  let match: RegExpExecArray | null;

  while ((match = regex.exec(parsed)) !== null) {
    if (match[1]) {
      tokens.push({ type: 'NUMBER', value: match[1] });
    } else if (match[2]) {
      const fn = match[2];
      const functions = ['sin', 'cos', 'tan', 'asin', 'acos', 'atan', 'ln', 'log', 'sqrt', 'abs'];
      if (functions.includes(fn)) {
        tokens.push({ type: 'FUNCTION', value: fn });
      } else {
        tokens.push({ type: 'VARIABLE', value: fn });
      }
    } else if (match[3]) {
      if (match[3] === '(' || match[3] === ')') {
        tokens.push({ type: 'PAREN', value: match[3] });
      } else {
        tokens.push({ type: 'OPERATOR', value: match[3] });
      }
    } else if (match[4]) {
      tokens.push({ type: 'CONSTANT', value: match[4] });
    }
  }

  return tokens;
}
