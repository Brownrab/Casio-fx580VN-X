import Fraction from 'fraction.js';

export type DisplayFormat = 'EXACT' | 'DECIMAL' | 'MIXED_FRACTION' | 'IMPROPER_FRACTION' | 'SCIENTIFIC';

export interface FormattedResult {
  displayString: string;
  format: DisplayFormat;
  canToggleSD: boolean;
}

/**
 * Converts a decimal number to a fraction using continued fractions
 * Returns a fraction with denominator <= 9999 (Casio limit)
 */
function decimalToFraction(value: number, maxDenominator = 9999): Fraction | null {
  if (!Number.isFinite(value)) return null;
  
  // Handle integers
  if (Number.isInteger(value)) {
    return new Fraction(value);
  }
  
  // Use continued fraction algorithm
  const sign = value < 0 ? -1 : 1;
  const absValue = Math.abs(value);
  
  // Simple fraction approximation
  let bestFraction = new Fraction(absValue);
  
  // Try to find a simpler fraction
  for (let denom = 1; denom <= maxDenominator; denom++) {
    const numer = Math.round(absValue * denom);
    const frac = new Fraction(numer, denom);
    if (Math.abs(frac.valueOf() - absValue) < 1e-10) {
      bestFraction = frac;
      break;
    }
  }
  
  // Apply sign
  if (sign < 0) bestFraction = bestFraction.neg();
  
  return bestFraction;
}

/**
 * Parse a string that might be a mixed fraction like "1 1/2" or "3/2"
 */
function parseFractionString(str: string): Fraction | null {
  const trimmed = str.trim();
  
  // Check for mixed fraction "a b/c"
  const mixedMatch = trimmed.match(/^(-?)(\d+)\s+(\d+)\/(\d+)$/);
  if (mixedMatch) {
    const sign = mixedMatch[1] === '-' ? -1 : 1;
    const whole = parseInt(mixedMatch[2], 10);
    const numer = parseInt(mixedMatch[3], 10);
    const denom = parseInt(mixedMatch[4], 10);
    return new Fraction(sign * (whole * denom + numer), denom);
  }
  
  // Check for improper fraction "a/b"
  const fracMatch = trimmed.match(/^(-?)(\d+)\/(\d+)$/);
  if (fracMatch) {
    const sign = fracMatch[1] === '-' ? -1 : 1;
    const numer = parseInt(fracMatch[2], 10);
    const denom = parseInt(fracMatch[3], 10);
    return new Fraction(sign * numer, denom);
  }
  
  // Check for decimal/integer
  const numVal = parseFloat(trimmed);
  if (!isNaN(numVal)) {
    return decimalToFraction(numVal);
  }
  
  return null;
}

/**
 * Checks if a value is a "nice" fraction (denominator <= 99 and common)
 */
function isNiceFraction(value: number): boolean {
  if (!Number.isFinite(value) || Number.isInteger(value)) return false;
  
  const frac = decimalToFraction(value);
  if (!frac) return false;
  
  const denom = frac.d;
  return denom > 1 && denom <= 99 && denom !== 10 && denom !== 100 && denom !== 1000;
}

/**
 * Formats a result with S⇔D toggle support
 */
export function formatResult(value: number | string, currentFormat: DisplayFormat = 'EXACT'): FormattedResult {
  const numVal = typeof value === 'number' ? value : parseFloat(value);

  if (isNaN(numVal) || !Number.isFinite(numVal)) {
    return {
      displayString: String(value),
      format: 'DECIMAL',
      canToggleSD: false,
    };
  }

  // Check if value can be expressed as a nice fraction
  const canToggle = isNiceFraction(numVal);
  
  let displayString: string;
  let format: DisplayFormat;

  if (currentFormat === 'EXACT' && canToggle) {
    // Show as fraction
    const frac = decimalToFraction(numVal);
    if (frac) {
      const numer = Math.abs(frac.n);
      const denom = frac.d;
      const sign = numVal < 0 ? '-' : '';
      
      if (numer >= denom) {
        // Mixed fraction
        const whole = Math.floor(numer / denom);
        const remainder = numer % denom;
        if (remainder === 0) {
          displayString = `${sign}${whole}`;
        } else {
          displayString = `${sign}${whole} ${remainder}/${denom}`;
        }
        format = 'MIXED_FRACTION';
      } else {
        displayString = `${sign}${numer}/${denom}`;
        format = 'IMPROPER_FRACTION';
      }
    } else {
      displayString = numVal.toString();
      format = 'DECIMAL';
    }
  } else {
    // Show as decimal
    displayString = formatDecimal(numVal);
    format = 'DECIMAL';
  }

  return {
    displayString,
    format,
    canToggleSD: canToggle,
  };
}

/**
 * Format decimal with proper precision (like Casio)
 */
function formatDecimal(value: number): string {
  if (!Number.isFinite(value)) return String(value);
  
  // Use reasonable precision
  const precision = 10;
  const str = value.toPrecision(precision);
  
  // Remove trailing zeros after decimal
  if (str.includes('.') && !str.includes('e')) {
    return str.replace(/\.?0+$/, '');
  }
  
  return str;
}

/**
 * Toggles between exact and decimal format
 */
export function toggleSD(value: number | string, currentFormat: DisplayFormat): FormattedResult {
  const numVal = typeof value === 'number' ? value : parseFloat(value);
  
  if (!Number.isFinite(numVal) || isNaN(numVal)) {
    return {
      displayString: String(value),
      format: 'DECIMAL',
      canToggleSD: false,
    };
  }
  
  const newFormat = currentFormat === 'DECIMAL' ? 'EXACT' : 'DECIMAL';
  return formatResult(numVal, newFormat);
}

/**
 * Handles SHIFT+S⇔D (improper <-> mixed fraction)
 */
export function toggleMixedImproper(value: number | string): FormattedResult {
  const frac = parseFractionString(String(value));
  
  if (!frac) {
    return formatResult(value, 'DECIMAL');
  }
  
  const numer = Math.abs(frac.n);
  const denom = frac.d;
  const sign = frac.n < 0 ? '-' : '';
  
  if (numer >= denom && denom > 1) {
    // Can toggle between mixed and improper
    const whole = Math.floor(numer / denom);
    const remainder = numer % denom;
    
    const current = String(value).trim();
    
    // Check if current display is mixed (contains space and slash)
    if (current.includes(' ') && current.includes('/')) {
      // Currently mixed, switch to improper
      return {
        displayString: `${sign}${numer}/${denom}`,
        format: 'IMPROPER_FRACTION',
        canToggleSD: true,
      };
    } else {
      // Currently improper or decimal, switch to mixed
      if (remainder === 0) {
        return {
          displayString: `${sign}${whole}`,
          format: 'DECIMAL',
          canToggleSD: false,
        };
      }
      return {
        displayString: `${sign}${whole} ${remainder}/${denom}`,
        format: 'MIXED_FRACTION',
        canToggleSD: true,
      };
    }
  }
  
  return formatResult(value, 'DECIMAL');
}

export function formatForSettings(value: number, numberFormat: DisplayFormat | 'NORM1' | 'NORM2' | 'FIX' | 'SCI', decimalPlaces = 2, scientificDigits = 5): FormattedResult {
  if (!Number.isFinite(value)) return formatResult(value, 'DECIMAL');
  if (numberFormat === 'FIX') {
    return { displayString: value.toFixed(Math.max(0, Math.min(9, decimalPlaces))), format: 'DECIMAL', canToggleSD: true };
  }
  if (numberFormat === 'SCI') {
    return { displayString: value.toExponential(Math.max(1, Math.min(10, scientificDigits)) - 1).replace('e+', '×10^'), format: 'SCIENTIFIC', canToggleSD: true };
  }
  return formatResult(value, 'EXACT');
}

export default { formatResult, toggleSD, toggleMixedImproper, formatForSettings };
