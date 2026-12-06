import { create } from 'zustand';
import { evaluateExpression } from '../engine/evaluator';

export type CalcMode =
  | 1 // Calculate
  | 2 // Complex
  | 3 // Base-N
  | 4 // Matrix
  | 5 // Vector
  | 6 // Statistics
  | 7 // Distribution
  | 8 // Table
  | 9 // Equation/Func
  | 'A' // Inequality
  | 'B' // Ratio
  | 'C'; // Spreadsheet

export type AngleUnit = 'D' | 'R' | 'G'; // Degree, Radian, Gradian
export type NumberFormat = 'NORM1' | 'NORM2' | 'FIX' | 'SCI';
export type FractionResult = 'MIXED' | 'IMPROPER';
export type InputOutputMode = 'MathI/MathO' | 'MathI/DecimalO' | 'LineI/LineO' | 'LineI/DecimalO';
export type InputTemplate = 'fraction' | 'root' | 'power' | 'integral' | 'derivative';

export type ErrorType = 
  | 'Math ERROR'
  | 'Syntax ERROR'
  | 'Stack ERROR'
  | 'Dimension ERROR'
  | 'Argument ERROR'
  | "Can't Solve"
  | null;

export type MenuScreen = 'main' | 'mode' | 'setup' | 'constants' | 'conversions' | null;

export interface VariableMemory {
  A: number;
  B: number;
  C: number;
  D: number;
  E: number;
  F: number;
  M: number;
  x: number;
  y: number;
}

export interface HistoryEntry {
  input: string;
  result: string;
  cursorPos?: number;
}

export interface CalcState {
  // Core state
  activeMode: CalcMode;
  shiftMode: boolean;
  alphaMode: boolean;
  angleUnit: AngleUnit;
  numberFormat: NumberFormat;
  decimalPlaces: number;
  scientificDigits: number;
  fractionResult: FractionResult;
  inputOutputMode: InputOutputMode;
  inputTemplate: InputTemplate | null;
  hasCalculated: boolean;
  variables: VariableMemory;
  ans: number;
  preAns: number;
  
  // Input/Output state
  currentInput: string;
  cursorPosition: number;  // Position of cursor in currentInput
  currentResult: string;
  history: HistoryEntry[];
  historyIndex: number;    // For navigating history with Up/Down
  
  // UI State
  isOff: boolean;          // Power state
  menuScreen: MenuScreen;  // Which overlay menu is open
  setupCursor: number;     // Cursor position in SETUP menu
  modeCursor: number;      // Cursor position in MODE menu
  errorState: ErrorType;   // Current error if any
  errorInput: string;      // Input that caused the error
  errorCursor: number;     // Cursor position in error input
  showCursor: boolean;     // Blinking cursor visibility
  
  // Actions - Mode & Settings
  setMode: (mode: CalcMode) => void;
  toggleShift: () => void;
  toggleAlpha: () => void;
  setAngleUnit: (unit: AngleUnit) => void;
  cycleAngleUnit: () => void;
  setNumberFormat: (format: NumberFormat) => void;
  cycleNumberFormat: () => void;
  setDecimalPlaces: (places: number) => void;
  setScientificDigits: (digits: number) => void;
  setFractionResult: (format: FractionResult) => void;
  toggleFractionResult: () => void;
  setInputOutputMode: (mode: InputOutputMode) => void;
  toggleInputOutputMode: () => void;
  insertTemplate: (template: InputTemplate) => void;
  
  // Actions - Input handling with cursor
  appendInput: (char: string) => void;
  insertAtCursor: (char: string) => void;
  deleteAtCursor: () => void;       // DEL key - delete at cursor
  deleteBeforeCursor: () => void;   // Backspace - delete before cursor
  deleteLastToken: () => void;      // Legacy alias for deleteBeforeCursor
  clearAll: () => void;             // AC key
  moveCursorLeft: () => void;
  moveCursorRight: () => void;
  moveCursorHome: () => void;
  moveCursorEnd: () => void;
  
  // Actions - History navigation
  historyPrev: () => void;          // Up key
  historyNext: () => void;          // Down key
  
  // Actions - Calculation
  calculateResult: () => void;
  setVariable: (varName: keyof VariableMemory, value: number) => void;
  recallVariable: (varName: keyof VariableMemory) => void;
  
  // Actions - Menus & Overlays
  togglePower: () => void;
  openMenu: (screen: MenuScreen) => void;
  closeMenu: () => void;
  navigateMenu: (direction: 'up' | 'down' | 'left' | 'right') => void;
  selectMenuItem: () => void;
  
  // Actions - Error handling
  setError: (error: ErrorType, input: string, cursor: number) => void;
  dismissError: () => void;
  gotoError: () => void;
  
  // Actions - Cursor blink
  toggleCursorBlink: () => void;
  setCursorBlink: (show: boolean) => void;
}

export const useCalcStore = create<CalcState>((set, get) => ({
  // Initial state
  activeMode: 1,
  shiftMode: false,
  alphaMode: false,
  angleUnit: 'D',
  numberFormat: 'NORM1',
  decimalPlaces: 2,
  scientificDigits: 5,
  fractionResult: 'MIXED',
  inputOutputMode: 'MathI/MathO',
  inputTemplate: null,
  hasCalculated: false,
  variables: { A: 0, B: 0, C: 0, D: 0, E: 0, F: 0, M: 0, x: 0, y: 0 },
  ans: 0,
  preAns: 0,
  currentInput: '',
  cursorPosition: 0,
  currentResult: '0',
  history: [],
  historyIndex: -1,
  isOff: false,
  menuScreen: null,
  setupCursor: 0,
  modeCursor: 0,
  errorState: null,
  errorInput: '',
  errorCursor: 0,
  showCursor: true,

  // Mode & Settings
  setMode: (mode) => set({ activeMode: mode, menuScreen: null, shiftMode: false, alphaMode: false }),
  toggleShift: () => set((state) => ({ shiftMode: !state.shiftMode, alphaMode: false })),
  toggleAlpha: () => set((state) => ({ alphaMode: !state.alphaMode, shiftMode: false })),
  setAngleUnit: (unit) => set({ angleUnit: unit }),
  cycleAngleUnit: () => set((state) => {
    const units: AngleUnit[] = ['D', 'R', 'G'];
    const currentIdx = units.indexOf(state.angleUnit);
    return { angleUnit: units[(currentIdx + 1) % units.length] };
  }),
  setNumberFormat: (format) => set({ numberFormat: format }),
  cycleNumberFormat: () => set((state) => {
    const formats: NumberFormat[] = ['NORM1', 'NORM2', 'FIX', 'SCI'];
    const currentIdx = formats.indexOf(state.numberFormat);
    return { numberFormat: formats[(currentIdx + 1) % formats.length] };
  }),
  setDecimalPlaces: (places) => set({ decimalPlaces: Math.max(0, Math.min(9, Math.round(places))) }),
  setScientificDigits: (digits) => set({ scientificDigits: Math.max(1, Math.min(10, Math.round(digits))) }),
  setFractionResult: (format) => set({ fractionResult: format }),
  toggleFractionResult: () => set((state) => ({ fractionResult: state.fractionResult === 'MIXED' ? 'IMPROPER' : 'MIXED' })),
  setInputOutputMode: (mode) => set({ inputOutputMode: mode }),
  toggleInputOutputMode: () => set((state) => ({ inputOutputMode: state.inputOutputMode === 'MathI/MathO' ? 'LineI/LineO' : 'MathI/MathO' })),
  insertTemplate: (template) => set((state) => {
    const templates: Record<InputTemplate, { display: string; expression: string }> = {
      fraction: { display: '□/□', expression: '(□)/(□)' },
      root: { display: '√□', expression: 'sqrt(□)' },
      power: { display: '□^□', expression: '(□)^(□)' },
      integral: { display: '∫□dx', expression: 'integral(□)' },
      derivative: { display: 'd/dx□', expression: 'derivative(□)' },
    };
    const selected = templates[template];
    const pos = Math.max(0, Math.min(state.cursorPosition, state.currentInput.length));
    const next = state.currentInput.slice(0, pos) + selected.expression + state.currentInput.slice(pos);
    return { currentInput: next, cursorPosition: pos + selected.expression.length, inputTemplate: template, hasCalculated: false, historyIndex: -1, shiftMode: false, alphaMode: false };
  }),
  
  // Input handling with cursor
  appendInput: (char) => set((state) => {
    const newInput = state.currentInput + char;
    return {
      currentInput: newInput,
      cursorPosition: newInput.length,
      historyIndex: -1,
      hasCalculated: false,
      shiftMode: false,
      alphaMode: false,
    };
  }),
  
  insertAtCursor: (char) => set((state) => {
    if (!char || state.menuScreen || state.errorState) return state;
    const pos = Math.max(0, Math.min(state.cursorPosition, state.currentInput.length));
    const newInput = state.currentInput.slice(0, pos) + char + state.currentInput.slice(pos);
    return {
      currentInput: newInput,
      cursorPosition: pos + char.length,
      historyIndex: -1,
      hasCalculated: false,
      shiftMode: false,
      alphaMode: false,
    };
  }),
  
  deleteAtCursor: () => get().deleteBeforeCursor(),
  
  deleteBeforeCursor: () => set((state) => {
    if (state.menuScreen || state.errorState || state.cursorPosition <= 0) return state;
    const pos = state.cursorPosition;
    const textBefore = state.currentInput.slice(0, pos);
    
    // List of multi-character tokens to delete as a unit
    const multiTokens = ['sin(', 'cos(', 'tan(', 'log(', 'ln(', 'sqrt(', 'd/dx(', '∫(', 'Σ(', 'Ans', '×10^', 'sinh(', 'cosh(', 'tanh(', 'asin(', 'acos(', 'atan(', 'asinh(', 'acosh(', 'atanh('];
    let matchedTokenLength = 0;
    
    for (const token of multiTokens) {
      if (textBefore.endsWith(token)) {
        matchedTokenLength = token.length;
        break;
      }
    }
    
    const deleteLen = matchedTokenLength > 0 ? matchedTokenLength : 1;
    const newPos = pos - deleteLen;
    const newInput = state.currentInput.slice(0, newPos) + state.currentInput.slice(pos);
    return { currentInput: newInput, cursorPosition: newPos, historyIndex: -1, hasCalculated: false };
  }),
  
  deleteLastToken: () => get().deleteBeforeCursor(),
  
  clearAll: () => set({ 
    currentInput: '', 
    cursorPosition: 0,
    currentResult: '0',
    historyIndex: -1,
    hasCalculated: false,
    shiftMode: false, 
    alphaMode: false,
    errorState: null,
    errorInput: '',
    errorCursor: 0,
    menuScreen: null,
  }),
  
  moveCursorLeft: () => set((state) => ({
    cursorPosition: Math.max(0, state.cursorPosition - 1),
  })),
  
  moveCursorRight: () => set((state) => ({
    cursorPosition: Math.min(state.currentInput.length, state.cursorPosition + 1),
  })),
  
  moveCursorHome: () => set({ cursorPosition: 0 }),
  
  moveCursorEnd: () => set((state) => ({
    cursorPosition: state.currentInput.length,
  })),
  
  // History navigation
  historyPrev: () => set((state) => {
    if (state.history.length === 0) return state;
    const newIndex = state.historyIndex < 0 ? state.history.length - 1 : Math.max(0, state.historyIndex - 1);
    const entry = state.history[newIndex];
    return {
      historyIndex: newIndex,
      currentInput: entry.input,
      cursorPosition: entry.cursorPos ?? entry.input.length,
      currentResult: entry.result,
    };
  }),
  
  historyNext: () => set((state) => {
    if (state.history.length === 0 || state.historyIndex < 0) return state;
    const newIndex = state.historyIndex + 1;
    if (newIndex >= state.history.length) {
      return { historyIndex: -1, currentInput: '', cursorPosition: 0, currentResult: '0' };
    }
    const entry = state.history[newIndex];
    return {
      historyIndex: newIndex,
      currentInput: entry.input,
      cursorPosition: entry.cursorPos ?? entry.input.length,
      currentResult: entry.result,
    };
  }),
  
  // Calculation
  calculateResult: () =>
    set((state) => {
      if (!state.currentInput.trim()) {
        return { currentResult: '0', shiftMode: false, alphaMode: false };
      }

      const result = evaluateExpression(state.currentInput, state.angleUnit);
      
      if (!result.success) {
        // Set error state for Casio-style error display
        return {
          errorState: result.error ?? 'Math ERROR',
          errorInput: state.currentInput,
          errorCursor: state.cursorPosition,
          shiftMode: false,
          alphaMode: false,
        };
      }

      const resultString = result.formatted?.displayString ?? String(result.value ?? '0');
      const newHistoryEntry: HistoryEntry = {
        input: state.currentInput,
        result: resultString,
        cursorPos: state.cursorPosition,
      };

      return {
        currentResult: resultString,
        preAns: state.ans,
        ans: typeof result.value === 'number' ? result.value : state.ans,
        history: [...state.history, newHistoryEntry],
        historyIndex: -1,
        hasCalculated: true,
        shiftMode: false,
        alphaMode: false,
        cursorPosition: state.currentInput.length,
      };
    }),
  
  setVariable: (varName, value) =>
    set((state) => ({
      variables: { ...state.variables, [varName]: value },
    })),
  
  recallVariable: (varName) =>
    set((state) => {
      const value = state.variables[varName];
      const char = String(value);
      const pos = state.cursorPosition;
      const newInput = state.currentInput.slice(0, pos) + char + state.currentInput.slice(pos);
      return {
        currentInput: newInput,
        cursorPosition: pos + char.length,
      };
    }),
  
  // Menus & Overlays
  togglePower: () => set((state) => ({
    isOff: !state.isOff,
    currentInput: '',
    cursorPosition: 0,
    currentResult: '0',
    shiftMode: false,
    alphaMode: false,
    menuScreen: null,
    errorState: null,
  })),
  
  openMenu: (screen) => set({ menuScreen: screen, setupCursor: 0, modeCursor: 0 }),
  
  closeMenu: () => set({ menuScreen: null }),
  
  navigateMenu: (direction) => set((state) => {
    if (state.menuScreen === 'setup') {
      const maxItems = 6;
      let newCursor = state.setupCursor;
      if (direction === 'up') newCursor = (newCursor - 1 + maxItems) % maxItems;
      if (direction === 'down') newCursor = (newCursor + 1) % maxItems;
      return { setupCursor: newCursor };
    }
    if (state.menuScreen === 'mode') {
      const maxItems = 12;
      let newCursor = state.modeCursor;
      if (direction === 'up') newCursor = (newCursor - 3 + maxItems) % maxItems;
      if (direction === 'down') newCursor = (newCursor + 3) % maxItems;
      if (direction === 'left') newCursor = (newCursor - 1 + maxItems) % maxItems;
      if (direction === 'right') newCursor = (newCursor + 1) % maxItems;
      return { modeCursor: newCursor };
    }
    return state;
  }),
  
  selectMenuItem: () => set((state) => {
    if (state.menuScreen === 'setup') {
      if (state.setupCursor === 0) return { inputOutputMode: 'MathI/MathO', menuScreen: null };
      if (state.setupCursor === 1) return { angleUnit: 'D', menuScreen: null };
      if (state.setupCursor === 2) return { numberFormat: 'NORM1', menuScreen: null };
      return { menuScreen: null };
    }
    if (state.menuScreen === 'mode') {
      const modes: CalcMode[] = [1, 2, 3, 4, 5, 6, 7, 8, 9, 'A', 'B', 'C'];
      return { activeMode: modes[state.modeCursor], menuScreen: null, shiftMode: false, alphaMode: false };
    }
    return { menuScreen: null };
  }),
  
  // Error handling
  setError: (error, input, cursor) => set({ 
    errorState: error, 
    errorInput: input, 
    errorCursor: cursor,
    shiftMode: false,
    alphaMode: false,
  }),
  
  dismissError: () => set({ 
    errorState: null, 
    errorInput: '', 
    errorCursor: 0,
    currentInput: '',
    cursorPosition: 0,
    currentResult: '0',
    historyIndex: -1,
  }),
  
  gotoError: () => set((state) => ({
    currentInput: state.errorInput,
    cursorPosition: Math.max(0, Math.min(state.errorCursor, state.errorInput.length)),
    historyIndex: -1,
    errorState: null,
    errorInput: '',
    errorCursor: 0,
  })),
  
  // Cursor blink
  toggleCursorBlink: () => set((state) => ({ showCursor: !state.showCursor })),
  setCursorBlink: (show) => set({ showCursor: show }),
}));
