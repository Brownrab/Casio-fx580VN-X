export interface MetricConversion {
  id: number;
  fromUnit: string;
  toUnit: string;
  factor: number;
  category: 'Length' | 'Area' | 'Volume' | 'Mass' | 'Velocity' | 'Pressure' | 'Energy' | 'Power' | 'Temperature';
}

/**
 * 40 Metric Conversion pairs accessible via SHIFT + 8 on Casio fx-580VN X.
 */
export const METRIC_CONVERSIONS: MetricConversion[] = [
  { id: 1, fromUnit: 'in', toUnit: 'cm', factor: 2.54, category: 'Length' },
  { id: 2, fromUnit: 'cm', toUnit: 'in', factor: 1 / 2.54, category: 'Length' },
  { id: 3, fromUnit: 'ft', toUnit: 'm', factor: 0.3048, category: 'Length' },
  { id: 4, fromUnit: 'm', toUnit: 'ft', factor: 1 / 0.3048, category: 'Length' },
  { id: 5, fromUnit: 'yd', toUnit: 'm', factor: 0.9144, category: 'Length' },
  { id: 6, fromUnit: 'm', toUnit: 'yd', factor: 1 / 0.9144, category: 'Length' },
  { id: 7, fromUnit: 'mile', toUnit: 'km', factor: 1.609344, category: 'Length' },
  { id: 8, fromUnit: 'km', toUnit: 'mile', factor: 1 / 1.609344, category: 'Length' },
  { id: 9, fromUnit: 'n mile', toUnit: 'm', factor: 1852, category: 'Length' },
  { id: 10, fromUnit: 'm', toUnit: 'n mile', factor: 1 / 1852, category: 'Length' },
  { id: 11, fromUnit: 'acre', toUnit: 'm²', factor: 4046.8564224, category: 'Area' },
  { id: 12, fromUnit: 'm²', toUnit: 'acre', factor: 1 / 4046.8564224, category: 'Area' },
  { id: 13, fromUnit: 'gal(US)', toUnit: 'L', factor: 3.785411784, category: 'Volume' },
  { id: 14, fromUnit: 'L', toUnit: 'gal(US)', factor: 1 / 3.785411784, category: 'Volume' },
  { id: 15, fromUnit: 'oz', toUnit: 'g', factor: 28.349523125, category: 'Mass' },
  { id: 16, fromUnit: 'g', toUnit: 'oz', factor: 1 / 28.349523125, category: 'Mass' },
  { id: 17, fromUnit: 'lb', toUnit: 'kg', factor: 0.45359237, category: 'Mass' },
  { id: 18, fromUnit: 'kg', toUnit: 'lb', factor: 1 / 0.45359237, category: 'Mass' },
  { id: 19, fromUnit: 'atm', toUnit: 'Pa', factor: 101325, category: 'Pressure' },
  { id: 20, fromUnit: 'Pa', toUnit: 'atm', factor: 1 / 101325, category: 'Pressure' },
];
