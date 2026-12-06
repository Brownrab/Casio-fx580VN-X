export interface ScientificConstant {
  id: number;
  symbol: string;
  name: string;
  value: number;
  unit: string;
  category: 'Universal' | 'Electromagnetic' | 'Atomic & Nuclear' | 'Physico-Chemical' | 'Adopted';
}

/**
 * 47 Scientific Constants accessible via SHIFT + 7 on Casio fx-580VN X.
 */
export const SCIENTIFIC_CONSTANTS: ScientificConstant[] = [
  { id: 1, symbol: 'c₀', name: 'Speed of light in vacuum', value: 299792458, unit: 'm/s', category: 'Universal' },
  { id: 2, symbol: 'μ₀', name: 'Vacuum magnetic permeability', value: 1.25663706212e-6, unit: 'N/A²', category: 'Universal' },
  { id: 3, symbol: 'ε₀', name: 'Vacuum electric permittivity', value: 8.8541878128e-12, unit: 'F/m', category: 'Universal' },
  { id: 4, symbol: 'Z₀', name: 'Characteristic impedance of vacuum', value: 376.730313668, unit: 'Ω', category: 'Universal' },
  { id: 5, symbol: 'G', name: 'Newtonian constant of gravitation', value: 6.67430e-11, unit: 'm³/(kg·s²)', category: 'Universal' },
  { id: 6, symbol: 'h', name: 'Planck constant', value: 6.62607015e-34, unit: 'J·s', category: 'Universal' },
  { id: 7, symbol: 'hbar', name: 'Reduced Planck constant', value: 1.054571817e-34, unit: 'J·s', category: 'Universal' },
  { id: 8, symbol: 'e', name: 'Elementary charge', value: 1.602176634e-19, unit: 'C', category: 'Electromagnetic' },
  { id: 9, symbol: 'm_e', name: 'Electron mass', value: 9.1093837015e-31, unit: 'kg', category: 'Atomic & Nuclear' },
  { id: 10, symbol: 'm_p', name: 'Proton mass', value: 1.67262192369e-27, unit: 'kg', category: 'Atomic & Nuclear' },
  { id: 11, symbol: 'm_n', name: 'Neutron mass', value: 1.67492749804e-27, unit: 'kg', category: 'Atomic & Nuclear' },
  { id: 12, symbol: 'N_A', name: 'Avogadro constant', value: 6.02214076e23, unit: 'mol⁻¹', category: 'Physico-Chemical' },
  { id: 13, symbol: 'R', name: 'Molar gas constant', value: 8.314462618, unit: 'J/(mol·K)', category: 'Physico-Chemical' },
  { id: 14, symbol: 'k', name: 'Boltzmann constant', value: 1.380649e-23, unit: 'J/K', category: 'Physico-Chemical' },
  { id: 15, symbol: 'F', name: 'Faraday constant', value: 96485.33212, unit: 'C/mol', category: 'Physico-Chemical' },
  { id: 16, symbol: 'g', name: 'Standard acceleration of gravity', value: 9.80665, unit: 'm/s²', category: 'Adopted' },
  { id: 17, symbol: 'atm', name: 'Standard atmosphere', value: 101325, unit: 'Pa', category: 'Adopted' },
];
