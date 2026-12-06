import { parseCasioExpression } from './parser';
import { AngleUnit } from '../store/useCalcStore';
import { formatResult, FormattedResult } from './formatter';
import { create, all } from 'mathjs';

const math = create(all, { number: 'BigNumber' });

export type CasioErrorType =
  | 'Math ERROR'
  | 'Syntax ERROR'
  | 'Stack ERROR'
  | 'Dimension ERROR'
  | 'Argument ERROR'
  | "Can't Solve";

export interface EvaluationResult {
  success: boolean;
  value?: number | string;
  formatted?: FormattedResult;
  error?: CasioErrorType;
}

/**
  Evaluates a parsed expression in strict accordance with standard precision and Casio error rules.
 */
export function evaluateExpression(
  expression: string,
  _angleUnit: AngleUnit = 'D'
): EvaluationResult {
  try {
    const sanitized = parseCasioExpression(expression);
    if (!sanitized) return { success: true, value: 0 };

    // Replace variables with stored values (A-F, M, x, y)
    const variables = { A: 0, B: 0, C: 0, D: 0, E: 0, F: 0, M: 0, x: 0, y: 0, ans: 0 };

    // Create a scope with variables and math functions
    const scope = { ...variables, ...math };

    // Evaluate the expression using mathjs
    const result = math.evaluate(sanitized, scope);

    // Get numeric value
    const numValue = typeof result === 'object' && result !== null ? result.toNumber() : Number(result);

    // Format with S⇔D support
    const formatted = formatResult(numValue, 'EXACT');

    return {
      success: true,
      value: numValue,
      formatted,
    };
  } catch (err) {
    // Handle specific error types
    const errorMsg = err instanceof Error ? err.message : 'Math ERROR';
    
    let errorType: CasioErrorType = 'Math ERROR';
    if (errorMsg.includes('division by zero') || errorMsg.includes('/0')) {
      errorType = 'Math ERROR';
    } else if (errorMsg.includes('syntax') || errorMsg.includes('unexpected')) {
      errorType = 'Syntax ERROR';
    } else if (errorMsg.includes('stack')) {
      errorType = 'Stack ERROR';
    } else if (errorMsg.includes('dimension') || errorMsg.includes('Dimension')) {
      errorType = 'Dimension ERROR';
    } else if (errorMsg.includes('argument') || errorMsg.includes('Argument')) {
      errorType = 'Argument ERROR';
    }

    return {
      success: false,
      error: errorType,
    };
  }
}
