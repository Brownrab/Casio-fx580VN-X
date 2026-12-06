import { beforeEach, describe, expect, it } from 'vitest';
import { useCalcStore } from '../src/store/useCalcStore';

const resetStore = () => {
  useCalcStore.setState({
    currentInput: '',
    cursorPosition: 0,
    currentResult: '0',
    history: [],
    historyIndex: -1,
    menuScreen: null,
    modeCursor: 0,
    setupCursor: 0,
    errorState: null,
    errorInput: '',
    errorCursor: 0,
    shiftMode: false,
    alphaMode: false,
  });
};

describe('Calculator interaction state', () => {
  beforeEach(resetStore);

  it('inserts at the cursor and DEL removes the character before the cursor', () => {
    const store = useCalcStore.getState();
    store.appendInput('123');
    store.moveCursorLeft(); // Input: 123, cursor at 2
    store.deleteAtCursor(); // deleteBeforeCursor

    expect(useCalcStore.getState().currentInput).toBe('13');
    expect(useCalcStore.getState().cursorPosition).toBe(1);
  });

  it('keeps Backspace and DEL safe at both cursor boundaries', () => {
    const store = useCalcStore.getState();
    store.deleteAtCursor();
    store.deleteBeforeCursor();
    store.appendInput('12');
    store.moveCursorHome();
    store.deleteAtCursor();
    store.deleteBeforeCursor();

    expect(useCalcStore.getState().currentInput).toBe('12');
    expect(useCalcStore.getState().cursorPosition).toBe(0);
  });

  it('uses the D-pad to navigate and select menu items', () => {
    const store = useCalcStore.getState();
    store.openMenu('mode');
    store.navigateMenu('right');
    store.navigateMenu('down');
    store.selectMenuItem();

    expect(useCalcStore.getState().activeMode).toBe(5);
    expect(useCalcStore.getState().menuScreen).toBeNull();
  });

  it('browses calculation history without moving outside its bounds', () => {
    const store = useCalcStore.getState();
    store.appendInput('2+2');
    store.calculateResult();
    store.clearAll();
    store.appendInput('3+3');
    store.calculateResult();
    store.historyPrev();

    expect(useCalcStore.getState().currentInput).toBe('3+3');
    store.historyPrev();
    store.historyPrev();
    expect(useCalcStore.getState().currentInput).toBe('2+2');
  });
});
