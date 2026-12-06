import React, { useEffect } from 'react';
import { Screen } from '../Screen';
import { Keypad } from '../Keypad';
import { useCalcStore } from '../../store/useCalcStore';

const SHORTCUTS = [
  { key: 'Enter', label: 'Calculate / OK' },
  { key: 'Esc', label: 'AC / Close' },
  { key: 'Del', label: 'Delete at cursor' },
  { key: '← →', label: 'Move cursor' },
  { key: '↑ ↓', label: 'History / menu' },
  { key: 'S', label: 'SHIFT' },
  { key: 'A', label: 'ALPHA' },
  { key: 'M / T', label: 'MENU / SETUP' },
];

export const CalculatorShell: React.FC = () => {
  const {
    activeMode,
    angleUnit,
    numberFormat,
    fractionResult,
    inputOutputMode,
    insertAtCursor,
    clearAll,
    deleteBeforeCursor,
    calculateResult,
    toggleShift,
    toggleAlpha,
    moveCursorLeft,
    moveCursorRight,
    historyPrev,
    historyNext,
    togglePower,
    menuScreen,
    isOff,
    openMenu,
    cycleAngleUnit,
    cycleNumberFormat,
    toggleFractionResult,
    toggleInputOutputMode,
  } = useCalcStore();

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      const key = event.key;
      const prevent = () => event.preventDefault();

      if (isOff && key !== 'Enter' && key.toLowerCase() !== 'o') return;
      if (key >= '0' && key <= '9') { insertAtCursor(key); return; }
      if (key === '.') { insertAtCursor('.'); return; }
      if (key === '+' || key === '-' || key === '*' || key === '/') { insertAtCursor(key); return; }
      if (key === 'Enter' || key === '=') { prevent(); menuScreen ? useCalcStore.getState().selectMenuItem() : calculateResult(); return; }
      if (key === 'Backspace') { prevent(); deleteBeforeCursor(); return; }
      if (key === 'Delete') { prevent(); useCalcStore.getState().deleteAtCursor(); return; }
      if (key === 'Escape') { prevent(); menuScreen ? useCalcStore.getState().closeMenu() : clearAll(); return; }
      if (key === 'ArrowLeft') { prevent(); menuScreen ? useCalcStore.getState().navigateMenu('left') : moveCursorLeft(); return; }
      if (key === 'ArrowRight') { prevent(); menuScreen ? useCalcStore.getState().navigateMenu('right') : moveCursorRight(); return; }
      if (key === 'ArrowUp') { prevent(); menuScreen ? useCalcStore.getState().navigateMenu('up') : historyPrev(); return; }
      if (key === 'ArrowDown') { prevent(); menuScreen ? useCalcStore.getState().navigateMenu('down') : historyNext(); return; }
      if (key.toLowerCase() === 's') { toggleShift(); return; }
      if (key.toLowerCase() === 'a') { toggleAlpha(); return; }
      if (key.toLowerCase() === 'o') { togglePower(); return; }
      if (key.toLowerCase() === 'm') { prevent(); openMenu('mode'); return; }
      if (key.toLowerCase() === 't') { prevent(); openMenu('setup'); return; }

      // Preserve basic physical-keyboard support for common scientific functions.
      const functions: Record<string, string> = { s: 'sin(', c: 'cos(', l: 'ln(', r: '√(' };
      if (functions[key.toLowerCase()]) insertAtCursor(functions[key.toLowerCase()]);
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [calculateResult, clearAll, deleteBeforeCursor, historyNext, historyPrev, insertAtCursor, isOff, menuScreen, moveCursorLeft, moveCursorRight, openMenu, toggleAlpha, togglePower, toggleShift]);

  if (isOff) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-slate-950 p-4 font-casio">
        <button type="button" onClick={togglePower} className="rounded-lg border border-key-replay/30 bg-casio-body px-10 py-5 text-sm font-bold tracking-widest text-slate-300 shadow-body hover:bg-casio-bodyLight">
          ON
        </button>
      </div>
    );
  }

  return (
    <div className="min-h-screen overflow-auto bg-[radial-gradient(circle_at_top,#f1f4f5_0,#cbd1d4_45%,#9ba2a6_100%)] p-2 font-casio sm:p-4">
      <div className="mx-auto grid w-full max-w-[1120px] grid-cols-1 items-start gap-3 lg:grid-cols-[180px_minmax(430px,520px)_180px] lg:justify-center lg:gap-5">
        <aside className="order-2 rounded-xl border border-casio-bodyDark/70 bg-casio-body/95 p-3 text-slate-300 shadow-body lg:order-1 lg:mt-[190px]" aria-label="Calculator status">
          <div className="mb-2 text-[10px] font-bold tracking-[0.16em] text-key-labelGold">STATUS</div>
          <dl className="grid grid-cols-2 gap-y-2 text-xs lg:grid-cols-1">
            <button className="text-left" onClick={() => openMenu('mode')}><dt className="text-[9px] text-slate-500">MODE</dt><dd className="font-bold">{activeMode}</dd></button>
            <button className="text-left" onClick={cycleAngleUnit}><dt className="text-[9px] text-slate-500">ANGLE</dt><dd className="font-bold">{angleUnit === 'D' ? 'DEG' : angleUnit === 'R' ? 'RAD' : 'GRA'}</dd></button>
            <button className="text-left" onClick={cycleNumberFormat}><dt className="text-[9px] text-slate-500">FORMAT</dt><dd className="font-bold">{numberFormat.replace('NORM', 'NORM ')}</dd></button>
            <button className="text-left" onClick={toggleFractionResult}><dt className="text-[9px] text-slate-500">FRACTION</dt><dd className="font-bold">{fractionResult === 'MIXED' ? 'MIXED' : 'IMPROPER'}</dd></button>
            <button className="text-left" onClick={toggleInputOutputMode}><dt className="text-[9px] text-slate-500">I/O</dt><dd className="truncate font-bold">{inputOutputMode}</dd></button>
          </dl>
        </aside>

        <main className="order-1 w-full min-w-0 lg:order-2">
          <div className="relative w-full">
        <div className="absolute inset-0 translate-y-3 rounded-body bg-black/40 blur-xl" />
        <div className="relative overflow-hidden rounded-body border-2 border-casio-bodyDark bg-casio-body bg-carbon-fiber p-2 shadow-body sm:p-3">
          <div className="mb-2 flex items-center justify-between px-2">
            <div><div className="bg-gradient-to-b from-white via-slate-300 to-slate-500 bg-clip-text text-lg font-black tracking-[0.22em] text-transparent">CASIO</div><div className="text-[8px] font-bold tracking-[0.16em] text-slate-400">CLASSWIZ fx-580VN X</div></div>
            <div className="text-right text-[8px] font-bold tracking-wider text-key-labelGold">NATURAL-V.P.A.M.<br />2-LINE DISPLAY</div>
          </div>

          <div className="rounded-lg border border-casio-bodyDark bg-casio-bezel p-2 shadow-inner sm:p-3">
            <Screen />
          </div>

          <div className="my-3 h-px bg-gradient-to-r from-transparent via-slate-500/40 to-transparent" />
          <Keypad />

        </div>
          </div>
        </main>

        <aside className="order-3 rounded-xl border border-casio-bodyDark/70 bg-casio-body/95 p-3 text-slate-300 shadow-body" aria-label="Keyboard shortcuts">
          <div className="mb-2 text-[10px] font-bold tracking-[0.16em] text-key-labelGold">SHORTCUTS</div>
          <ul className="space-y-1.5 text-[10px]">
            {SHORTCUTS.map((shortcut) => <li key={shortcut.key} className="flex items-start justify-between gap-2"><kbd className="rounded bg-casio-bodyLight px-1 py-0.5 font-mono text-key-labelGold">{shortcut.key}</kbd><span className="text-right text-slate-400">{shortcut.label}</span></li>)}
          </ul>
        </aside>
      </div>
    </div>
  );
};

export default CalculatorShell;
