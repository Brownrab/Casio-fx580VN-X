export interface KeyBinding {
  id: string;
  normal: string;
  shift?: string;
  alpha?: string;
  keyCode?: string;
  category: 'REPLAY' | 'TOP_FUNCTION' | 'SCIENTIFIC_ROW1' | 'SCIENTIFIC_ROW2' | 'SCIENTIFIC_ROW3' | 'SCIENTIFIC_ROW4' | 'NUMERIC_ROW1' | 'NUMERIC_ROW2' | 'NUMERIC_ROW3' | 'NUMERIC_ROW4';
  keyType?: 'normal' | 'shift' | 'alpha' | 'replay' | 'ac' | 'del' | 'equals' | 'sd';
  action?: string; // Special action identifier
  value?: string; // Value passed to the action
  shiftValue?: string; // Canonical value used by the SHIFT layer
  alphaValue?: string; // Canonical value used by the ALPHA layer
}

// Zone 1: Replay D-Pad (Circular 4-way navigation)
export const REPLAY_KEYS: KeyBinding[] = [
  { id: 'replay_up', normal: '▲', keyCode: 'ArrowUp', category: 'REPLAY', keyType: 'replay', action: 'historyPrev' },
  { id: 'replay_down', normal: '▼', keyCode: 'ArrowDown', category: 'REPLAY', keyType: 'replay', action: 'historyNext' },
  { id: 'replay_left', normal: '◀', keyCode: 'ArrowLeft', category: 'REPLAY', keyType: 'replay', action: 'moveCursorLeft' },
  { id: 'replay_right', normal: '▶', keyCode: 'ArrowRight', category: 'REPLAY', keyType: 'replay', action: 'moveCursorRight' },
  { id: 'replay_center', normal: 'OK', category: 'REPLAY', keyType: 'replay', action: 'calculateResult' },
];

// Zone 2: Top Function Row (SHIFT, ALPHA, OPTN, CALC, MENU, ON)
export const TOP_FUNCTION_KEYS: KeyBinding[] = [
  { id: 'shift', normal: 'SHIFT', shift: 'OFF', category: 'TOP_FUNCTION', keyType: 'shift', action: 'toggleShift' },
  { id: 'alpha', normal: 'ALPHA', shift: 'LOCK', category: 'TOP_FUNCTION', keyType: 'alpha', action: 'toggleAlpha' },
  { id: 'optn', normal: 'OPTN', shift: 'QR', category: 'TOP_FUNCTION', keyType: 'normal', action: 'appendInput', value: 'OPTN' },
  { id: 'calc', normal: 'CALC', shift: 'SOLVE', category: 'TOP_FUNCTION', keyType: 'normal', action: 'appendInput', value: 'CALC' },
  { id: 'menu', normal: 'MENU', shift: 'SETUP', category: 'TOP_FUNCTION', keyType: 'normal', action: 'openMenu', value: 'mode' },
  { id: 'on', normal: 'ON', category: 'TOP_FUNCTION', keyType: 'normal', action: 'togglePower' },
];

// Zone 3: Scientific Function Keys - Row 1 (12 keys)
export const SCIENTIFIC_ROW1_KEYS: KeyBinding[] = [
  { id: 'integral', normal: '∫dx', shift: '∫dx', alpha: 'A', category: 'SCIENTIFIC_ROW1', keyType: 'normal', action: 'template', value: 'integral', alphaValue: 'A' },
  { id: 'd_dx', normal: 'd/dx', shift: 'd²/dx²', alpha: 'B', category: 'SCIENTIFIC_ROW1', keyType: 'normal', action: 'template', value: 'derivative', alphaValue: 'B' },
  { id: 'sigma', normal: 'Σ', shift: 'Π', alpha: 'C', category: 'SCIENTIFIC_ROW1', keyType: 'normal', action: 'appendInput', value: 'Σ(', alphaValue: 'C' }, 
  { id: 'logab', normal: 'logₐb', shift: 'x!', alpha: 'D', category: 'SCIENTIFIC_ROW1', keyType: 'normal', action: 'appendInput', value: 'log(' },
  { id: 'ln', normal: 'ln', shift: 'log', alpha: 'E', category: 'SCIENTIFIC_ROW1', keyType: 'normal', action: 'appendInput', value: 'ln(' },
  { id: 'e_x', normal: 'eˣ', shift: '10ˣ', alpha: 'F', category: 'SCIENTIFIC_ROW1', keyType: 'normal', action: 'appendInput', value: 'e^' },
  { id: 'a_b_c', normal: 'aᵇ/꜀', shift: '√³', alpha: 'X', category: 'SCIENTIFIC_ROW1', keyType: 'normal', action: 'appendInput', value: '^' },
  { id: 'fraction', normal: '□/□', shift: '√□', alpha: 'Y', category: 'SCIENTIFIC_ROW1', keyType: 'normal', action: 'template', value: 'fraction', alphaValue: 'Y' },
  { id: 'sqrt', normal: '√□', shift: 'x√□', alpha: 'M', category: 'SCIENTIFIC_ROW1', keyType: 'normal', action: 'template', value: 'root', alphaValue: 'M' },
  { id: 'x_squared', normal: 'x²', shift: 'x³', alpha: ',', category: 'SCIENTIFIC_ROW1', keyType: 'normal', action: 'appendInput', value: '^2', alphaValue: ',' },
  { id: 'x_pow', normal: 'x^□', shift: 'x⁻¹', alpha: '→M', category: 'SCIENTIFIC_ROW1', keyType: 'normal', action: 'template', value: 'power', alphaValue: '→M' },
  { id: 'log', normal: 'log', shift: '10ˣ', alpha: 'A', category: 'SCIENTIFIC_ROW1', keyType: 'normal', action: 'appendInput', value: 'log(' },
];

// Zone 3: Scientific Function Keys - Row 2 (12 keys)
export const SCIENTIFIC_ROW2_KEYS: KeyBinding[] = [
  { id: 'negate', normal: '(-)', shift: 'Abs', alpha: 'B', category: 'SCIENTIFIC_ROW2', keyType: 'normal', action: 'appendInput', value: '-' },
  { id: 'dms', normal: '°\'\"', shift: 'Ran#', alpha: 'C', category: 'SCIENTIFIC_ROW2', keyType: 'normal', action: 'appendInput', value: '°' },
  { id: 'hyp', normal: 'hyp', shift: 'RanInt#', alpha: 'D', category: 'SCIENTIFIC_ROW2', keyType: 'normal', action: 'appendInput', value: 'hyp' },
  { id: 'sin', normal: 'sin', shift: 'sin⁻¹', alpha: 'E', category: 'SCIENTIFIC_ROW2', keyType: 'normal', action: 'appendInput', value: 'sin(' },
  { id: 'cos', normal: 'cos', shift: 'cos⁻¹', alpha: 'F', category: 'SCIENTIFIC_ROW2', keyType: 'normal', action: 'appendInput', value: 'cos(' },
  { id: 'tan', normal: 'tan', shift: 'tan⁻¹', alpha: 'X', category: 'SCIENTIFIC_ROW2', keyType: 'normal', action: 'appendInput', value: 'tan(' },
  { id: 'sto', normal: 'STO', shift: 'RCL', alpha: 'Y', category: 'SCIENTIFIC_ROW2', keyType: 'normal', action: 'appendInput', value: 'STO' },
  { id: 'eng', normal: 'ENG', shift: 'ENG', alpha: 'M', category: 'SCIENTIFIC_ROW2', keyType: 'normal', action: 'appendInput', value: 'ENG' },
  { id: 'lparen', normal: '(', shift: '[', alpha: ')', category: 'SCIENTIFIC_ROW2', keyType: 'normal', action: 'appendInput', value: '(' },
  { id: 'rparen', normal: ')', shift: ']', alpha: ';', category: 'SCIENTIFIC_ROW2', keyType: 'normal', action: 'appendInput', value: ')' },
  { id: 'sd', normal: 'S⇔D', shift: 'aᵇ/꜀⇔d/꜀', alpha: 'π', category: 'SCIENTIFIC_ROW2', keyType: 'sd', action: 'toggleSD' },
  { id: 'mplus', normal: 'M+', shift: 'M-', alpha: '×10ˣ', category: 'SCIENTIFIC_ROW2', keyType: 'normal', action: 'appendInput', value: 'M+' },
];

// Zone 4: Numeric & Operator Keys - Row 1 (7,8,9,DEL,AC)
export const NUMERIC_ROW1_KEYS: KeyBinding[] = [
  { id: 'num7', normal: '7', shift: 'CONST', alpha: 'A', category: 'NUMERIC_ROW1', keyType: 'normal', action: 'appendInput', value: '7' },
  { id: 'num8', normal: '8', shift: 'CONV', alpha: 'B', category: 'NUMERIC_ROW1', keyType: 'normal', action: 'appendInput', value: '8' },
  { id: 'num9', normal: '9', shift: 'π', alpha: 'C', category: 'NUMERIC_ROW1', keyType: 'normal', action: 'appendInput', value: '9' },
  { id: 'del', normal: 'DEL', shift: 'INS', alpha: 'D', category: 'NUMERIC_ROW1', keyType: 'del', action: 'deleteAtCursor' },
  { id: 'ac', normal: 'AC', shift: 'OFF', alpha: 'E', category: 'NUMERIC_ROW1', keyType: 'ac', action: 'clearAll' },
];

// Zone 4: Numeric & Operator Keys - Row 2 (4,5,6,×,÷)
export const NUMERIC_ROW2_KEYS: KeyBinding[] = [
  { id: 'num4', normal: '4', shift: 'Pol(', alpha: 'F', category: 'NUMERIC_ROW2', keyType: 'normal', action: 'appendInput', value: '4' },
  { id: 'num5', normal: '5', shift: 'Rec(', alpha: 'X', category: 'NUMERIC_ROW2', keyType: 'normal', action: 'appendInput', value: '5' },
  { id: 'num6', normal: '6', shift: '√', alpha: 'Y', category: 'NUMERIC_ROW2', keyType: 'normal', action: 'appendInput', value: '6' },
  { id: 'multiply', normal: '×', shift: 'Rnd', alpha: 'M', category: 'NUMERIC_ROW2', keyType: 'normal', action: 'appendInput', value: '×' },
  { id: 'divide', normal: '÷', shift: 'RndFix', alpha: ' ', category: 'NUMERIC_ROW2', keyType: 'normal', action: 'appendInput', value: '÷' },
];

// Zone 4: Numeric & Operator Keys - Row 3 (1,2,3,+,−)
export const NUMERIC_ROW3_KEYS: KeyBinding[] = [
  { id: 'num1', normal: '1', shift: 'x!', alpha: ' ', category: 'NUMERIC_ROW3', keyType: 'normal', action: 'appendInput', value: '1' },
  { id: 'num2', normal: '2', shift: 'nPr', alpha: ' ', category: 'NUMERIC_ROW3', keyType: 'normal', action: 'appendInput', value: '2' },
  { id: 'num3', normal: '3', shift: 'nCr', alpha: ' ', category: 'NUMERIC_ROW3', keyType: 'normal', action: 'appendInput', value: '3' },
  { id: 'add', normal: '+', shift: 'Pol(', alpha: ' ', category: 'NUMERIC_ROW3', keyType: 'normal', action: 'appendInput', value: '+' },
  { id: 'subtract', normal: '−', shift: 'Rec(', alpha: ' ', category: 'NUMERIC_ROW3', keyType: 'normal', action: 'appendInput', value: '-' },
];

// Zone 4: Numeric & Operator Keys - Row 4 (0,.,×10ˣ,Ans,=)
export const NUMERIC_ROW4_KEYS: KeyBinding[] = [
  { id: 'num0', normal: '0', shift: 'GCD', alpha: ' ', category: 'NUMERIC_ROW4', keyType: 'normal', action: 'appendInput', value: '0' },
  { id: 'dot', normal: '.', shift: 'LCM', alpha: ' ', category: 'NUMERIC_ROW4', keyType: 'normal', action: 'appendInput', value: '.' },
  { id: 'exp', normal: '×10ˣ', shift: 'π', alpha: ' ', category: 'NUMERIC_ROW4', keyType: 'normal', action: 'appendInput', value: '×10^' },
  { id: 'ans', normal: 'Ans', shift: 'PreAns', alpha: ' ', category: 'NUMERIC_ROW4', keyType: 'normal', action: 'appendInput', value: 'Ans' },
  { id: 'equals', normal: '=', shift: '≈', alpha: ' ', category: 'NUMERIC_ROW4', keyType: 'equals', action: 'calculateResult' },
];

// Combined keymap for easy access
export const CASIO_KEYMAP: KeyBinding[] = [
  ...REPLAY_KEYS,
  ...TOP_FUNCTION_KEYS,
  ...SCIENTIFIC_ROW1_KEYS,
  ...SCIENTIFIC_ROW2_KEYS,
  ...NUMERIC_ROW1_KEYS,
  ...NUMERIC_ROW2_KEYS,
  ...NUMERIC_ROW3_KEYS,
  ...NUMERIC_ROW4_KEYS,
];

// Key layout groups for rendering
export const KEY_LAYOUT = {
  replay: REPLAY_KEYS,
  topFunction: TOP_FUNCTION_KEYS,
  scientificRow1: SCIENTIFIC_ROW1_KEYS,
  scientificRow2: SCIENTIFIC_ROW2_KEYS,
  numericRow1: NUMERIC_ROW1_KEYS,
  numericRow2: NUMERIC_ROW2_KEYS,
  numericRow3: NUMERIC_ROW3_KEYS,
  numericRow4: NUMERIC_ROW4_KEYS,
};

// Helper to get key label based on current mode
export function getKeyLabel(key: KeyBinding, shiftMode: boolean, alphaMode: boolean): { main: string; shift?: string; alpha?: string } {
  if (shiftMode && key.shift) {
    return { main: key.shift, shift: key.normal, alpha: key.alpha };
  }
  if (alphaMode && key.alpha) {
    return { main: key.alpha, shift: key.shift, alpha: key.normal };
  }
  return { main: key.normal, shift: key.shift, alpha: key.alpha };
}
