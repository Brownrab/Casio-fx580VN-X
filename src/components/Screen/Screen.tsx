import React, { useEffect, useMemo } from 'react';
import { CalcMode, useCalcStore } from '../../store/useCalcStore';

const MODES: Array<{ key: CalcMode; label: string; detail: string }> = [
  { key: 1, label: 'Calculate', detail: 'Standard calculation' },
  { key: 2, label: 'Complex', detail: 'Complex number calculation' },
  { key: 3, label: 'Base-N', detail: 'Binary · Octal · Decimal · Hex' },
  { key: 4, label: 'Matrix', detail: 'Matrix calculation' },
  { key: 5, label: 'Vector', detail: 'Vector calculation' },
  { key: 6, label: 'Statistics', detail: 'Statistics and regression' },
  { key: 7, label: 'Distribution', detail: 'Probability distribution' },
  { key: 8, label: 'Table', detail: 'Function table' },
  { key: 9, label: 'Equation/Func', detail: 'Equation and function' },
  { key: 'A', label: 'Inequality', detail: 'Polynomial inequality' },
  { key: 'B', label: 'Ratio', detail: 'Ratio calculation' },
  { key: 'C', label: 'Spreadsheet', detail: '45 × 5 spreadsheet' },
];

const SETUP_ITEMS = [
  { label: 'Input/Output', value: 'MathI/MathO' },
  { label: 'Angle Unit', value: 'Degree' },
  { label: 'Number Format', value: 'Norm 1' },
  { label: 'Fraction Result', value: 'ab/c' },
  { label: 'Complex Format', value: 'a+bi' },
  { label: 'Contrast', value: '◀  ■■■□□  ▶' },
];

function InputWithCursor({ input, cursor, showCursor }: { input: string; cursor: number; showCursor: boolean }) {
  const before = input.slice(0, cursor);
  const after = input.slice(cursor);

  return (
    <span className="inline-flex items-center whitespace-pre">
      <span>{before || (!after && !input ? '0' : '')}</span>
      {showCursor && <span className="mx-px inline-block h-[1.15em] w-[2px] animate-pulse bg-lcd-text" aria-hidden="true" />}
      <span>{after}</span>
    </span>
  );
}

export const Screen: React.FC = () => {
  const {
    shiftMode,
    alphaMode,
    angleUnit,
    numberFormat,
    inputOutputMode,
    variables,
    currentInput,
    cursorPosition,
    currentResult,
    hasCalculated,
    menuScreen,
    modeCursor,
    setupCursor,
    errorState,
    errorInput,
    errorCursor,
    showCursor,
    setCursorBlink,
    setMode,
    setAngleUnit,
    setInputOutputMode,
    selectMenuItem,
  } = useCalcStore();

  useEffect(() => {
    const interval = window.setInterval(() => setCursorBlink(!useCalcStore.getState().showCursor), 520);
    return () => window.clearInterval(interval);
  }, [setCursorBlink]);

  const hasMemory = variables.M !== 0;
  const mode = MODES[modeCursor];

  const setupValue = useMemo(() => {
    if (setupCursor === 0) return inputOutputMode;
    if (setupCursor === 1) return angleUnit === 'D' ? 'Degree' : angleUnit === 'R' ? 'Radian' : 'Gradian';
    if (setupCursor === 2) return numberFormat.replace('NORM', 'Norm ');
    return SETUP_ITEMS[setupCursor].value;
  }, [angleUnit, inputOutputMode, numberFormat, setupCursor]);

  const handleMenuSelect = () => {
    if (menuScreen === 'mode') {
      setMode(mode.key);
      return;
    }
    if (menuScreen === 'setup') {
      if (setupCursor === 0) setInputOutputMode('MathI/MathO');
      if (setupCursor === 1) setAngleUnit('D');
      selectMenuItem();
    }
  };

  const statusItems = [
    shiftMode && 'S',
    alphaMode && 'A',
    hasMemory && 'M',
    angleUnit,
    numberFormat === 'FIX' && 'FIX',
    numberFormat === 'SCI' && 'SCI',
    inputOutputMode.startsWith('Math') && 'Math',
  ].filter(Boolean) as string[];

  return (
    <div className="relative w-full overflow-hidden rounded-screen border-[3px] border-casio-bodyDark bg-lcd-bg bg-lcd-grid shadow-screen">
      <div className="flex h-6 items-center justify-between border-b border-lcd-grid/60 px-2 font-lcd text-lcd-xs text-lcd-text">
        <div className="flex min-w-0 items-center gap-1.5">
          {statusItems.map((item) => <span key={item} className={item === 'S' ? 'font-bold' : ''}>{item}</span>)}
        </div>
        <div className="flex items-center gap-1 text-[9px] opacity-70" aria-label="Replay navigation hints">
          <span>▲</span><span>▼</span><span>◀</span><span>▶</span>
        </div>
      </div>

      <div className="relative min-h-[150px] px-3 pb-2 pt-2 font-lcd text-lcd-text">
        {errorState ? (
          <div className="flex h-full min-h-[135px] flex-col justify-between">
            <div className="text-center text-lcd-lg font-bold tracking-wide">{errorState}</div>
            <div className="text-left text-lcd-base"><InputWithCursor input={errorInput} cursor={errorCursor} showCursor={showCursor} /></div>
            <div className="border-t border-lcd-grid/70 pt-1 text-center text-lcd-xs">[AC]:Cancel &nbsp; [◀][▶]:Goto</div>
          </div>
        ) : menuScreen === 'mode' ? (
          <div className="flex min-h-[135px] flex-col">
            <div className="mb-2 flex items-center justify-between text-lcd-base font-bold"><span>MENU</span><span className="text-lcd-xs opacity-70">{modeCursor + 1}/12</span></div>
            <div className="grid flex-1 grid-cols-3 gap-x-2 gap-y-1 text-lcd-sm">
              {MODES.map((item, index) => (
                <button key={item.label} type="button" onClick={() => setMode(item.key)} className={`flex items-center gap-1 rounded px-1 text-left transition-colors ${index === modeCursor ? 'bg-lcd-text text-lcd-bg' : 'hover:bg-lcd-grid/40'}`} aria-label={`Mode ${item.label}`}>
                  <span className="w-3 font-bold">{index < 9 ? index + 1 : String.fromCharCode(55 + index)}</span><span className="truncate">{item.label}</span>
                </button>
              ))}
            </div>
            <div className="mt-2 border-t border-lcd-grid/70 pt-1 text-center text-lcd-xs">[▲▼◀▶]:Select &nbsp; [=]:OK &nbsp; [AC]:Exit</div>
          </div>
        ) : menuScreen === 'setup' ? (
          <div className="flex min-h-[135px] flex-col">
            <div className="mb-2 flex items-center justify-between text-lcd-base font-bold"><span>SETUP</span><span className="text-lcd-xs opacity-70">{setupCursor + 1}/6</span></div>
            <div className="flex flex-1 flex-col gap-1 text-lcd-sm">
              {SETUP_ITEMS.map((item, index) => (
                <button key={item.label} type="button" onClick={() => { useCalcStore.setState({ setupCursor: index }); handleMenuSelect(); }} className={`flex items-center justify-between rounded px-1 text-left ${index === setupCursor ? 'bg-lcd-text text-lcd-bg' : 'hover:bg-lcd-grid/40'}`}>
                  <span>{index + 1}. {item.label}</span><span className="ml-2 truncate opacity-80">{index === setupCursor ? setupValue : item.value}</span>
                </button>
              ))}
            </div>
            <div className="mt-1 border-t border-lcd-grid/70 pt-1 text-center text-lcd-xs">[▲▼]:Select &nbsp; [=]:OK &nbsp; [AC]:Exit</div>
          </div>
        ) : (
          <div className="flex min-h-[135px] flex-col justify-end">
            <div className="min-h-[38px] overflow-hidden text-left text-lcd-lg leading-8"><InputWithCursor input={currentInput} cursor={cursorPosition} showCursor={showCursor} /></div>
            <div className="flex h-3 items-center justify-start gap-1 text-[8px] opacity-60"><span>▪</span><span>▪</span></div>
            <div className="min-h-[47px] overflow-hidden border-t border-lcd-grid/50 pt-1 text-left text-lcd-xl font-bold">
              {hasCalculated ? currentResult : ''}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default Screen;
