import React, { useCallback } from 'react';
import { KEY_LAYOUT, KeyBinding } from '../../config/keymap';
import { formatResult, toggleSD } from '../../engine/formatter';
import { useCalcStore, InputTemplate } from '../../store/useCalcStore';

const keyBase = 'group relative flex min-h-[42px] min-w-0 select-none flex-col items-center justify-center rounded-key border border-black/30 px-1 pt-2 font-label text-key-base font-semibold leading-none shadow-key transition-all duration-key hover:-translate-y-px active:translate-y-[2px] active:shadow-key-active';
const keyStyles: Record<string, string> = {
  normal: 'bg-key-fn text-key-fnText hover:bg-key-fnHover',
  numeric: 'bg-key-num text-key-numText hover:bg-key-numHover',
  operator: 'bg-key-op text-key-opText hover:bg-key-opHover',
  shift: 'bg-key-shift text-key-shiftText hover:bg-key-shiftActive',
  alpha: 'bg-key-alpha text-key-alphaText hover:bg-key-alphaActive',
  replay: 'bg-key-replay text-key-replayText hover:bg-key-replayHover',
  del: 'bg-key-del text-key-delText hover:bg-key-delHover',
  ac: 'bg-key-ac text-key-acText hover:bg-key-acHover',
  equals: 'bg-key-equals text-key-equalsText hover:bg-key-equalsHover',
  sd: 'bg-key-sd text-key-sdText hover:bg-key-sdHover',
};

function KeyLabels({ keyDef }: { keyDef: KeyBinding }) {
  return (
    <span className="pointer-events-none absolute inset-x-0 top-0 flex h-3 items-start justify-between px-1 font-label text-[7px] font-bold leading-none">
      <span className="max-w-[calc(100%-10px)] truncate text-key-labelGold">{keyDef.shift ?? ''}</span>
      <span className="truncate text-key-labelAlpha">{keyDef.alpha ?? ''}</span>
    </span>
  );
}

export const Keypad: React.FC = () => {
  const state = useCalcStore();
  const {
    insertAtCursor,
    clearAll,
    deleteAtCursor,
    calculateResult,
    toggleShift,
    toggleAlpha,
    shiftMode,
    alphaMode,
    currentResult,
    angleUnit,
    menuScreen,
    openMenu,
    togglePower,
    moveCursorLeft,
    moveCursorRight,
    historyPrev,
    historyNext,
    dismissError,
    gotoError,
  } = state;

  const handleSdToggle = useCallback(() => {
    const numVal = parseFloat(currentResult);
    if (!Number.isFinite(numVal)) return;
    const current = formatResult(numVal, 'EXACT');
    const toggled = currentResult.includes('/') || current.format === 'MIXED_FRACTION' || current.format === 'IMPROPER_FRACTION'
      ? toggleSD(numVal, 'EXACT')
      : toggleSD(numVal, 'DECIMAL');
    useCalcStore.setState({ currentResult: toggled.displayString });
  }, [currentResult]);

  const handleKey = (key: KeyBinding) => {
    if (state.errorState) {
      if (key.id === 'ac') dismissError();
      if (key.id === 'replay_left' || key.id === 'replay_right') gotoError();
      return;
    }

    if (alphaMode) {
      const alphaVal = key.alpha;
      if (alphaVal && alphaVal.trim().length > 0 && key.action !== 'toggleAlpha') {
        insertAtCursor(alphaVal);
        useCalcStore.setState({ alphaMode: false });
        return;
      } else if (key.action !== 'toggleAlpha') {
        useCalcStore.setState({ alphaMode: false });
        return;
      }
    }

    if (shiftMode) {
      const shiftVal = key.shift;
      if (shiftVal && shiftVal.trim().length > 0 && key.action !== 'toggleShift') {
        if (key.action === 'template' && key.value) {
          state.insertTemplate(key.value as InputTemplate);
        } else {
          insertAtCursor(shiftVal);
        }
        useCalcStore.setState({ shiftMode: false });
        return;
      } else if (key.action !== 'toggleShift') {
        useCalcStore.setState({ shiftMode: false });
        return;
      }
    }

    switch (key.action) {
      case 'toggleShift': toggleShift(); break;
      case 'toggleAlpha': toggleAlpha(); break;
      case 'togglePower': togglePower(); break;
      case 'clearAll': clearAll(); break;
      case 'deleteAtCursor': deleteAtCursor(); break;
      case 'calculateResult':
        if (menuScreen) state.selectMenuItem();
        else calculateResult();
        break;
      case 'toggleSD': handleSdToggle(); break;
      case 'openMenu': openMenu((shiftMode && key.id === 'menu') ? 'setup' : 'mode'); break;
      case 'historyPrev':
        if (menuScreen) state.navigateMenu('up');
        else historyPrev();
        break;
      case 'historyNext':
        if (menuScreen) state.navigateMenu('down');
        else historyNext();
        break;
      case 'moveCursorLeft':
        if (menuScreen) state.navigateMenu('left');
        else moveCursorLeft();
        break;
      case 'moveCursorRight':
        if (menuScreen) state.navigateMenu('right');
        else moveCursorRight();
        break;
      case 'appendInput':
        if (key.value) insertAtCursor(key.value);
        break;
      default:
        if (key.value) insertAtCursor(key.value);
    }
  };

  const renderKey = (key: KeyBinding, variant: string) => {
    const isActive = key.id === 'shift' ? shiftMode : key.id === 'alpha' ? alphaMode : false;
    const className = `${keyBase} ${keyStyles[variant]} ${isActive ? 'ring-2 ring-white/70' : ''}`;
    return (
      <button key={key.id} type="button" onClick={() => handleKey(key)} className={className} aria-label={key.normal}>
        <KeyLabels keyDef={key} />
        <span>{key.normal}</span>
      </button>
    );
  };

  return (
    <div className="flex h-full flex-col gap-3" data-angle-unit={angleUnit} data-menu-open={menuScreen ?? undefined}>
      {/* Top controls: the D-pad stays centered so every navigation target is easy to click. */}
      <div className="grid grid-cols-[1fr_auto_1fr] items-center gap-2 rounded-lg border border-casio-bodyDark/80 bg-casio-bodyDark/60 px-2 py-2">
        <div className="grid grid-cols-2 gap-2">
          {renderKey(KEY_LAYOUT.topFunction[0], 'shift')}
          {renderKey(KEY_LAYOUT.topFunction[1], 'alpha')}
        </div>
        <div className="grid w-[116px] grid-cols-3 grid-rows-3 gap-0.5 rounded-full bg-casio-bodyDark p-1 text-xs">
          <span />
          <button type="button" aria-label="Previous history or menu up" onClick={() => handleKey(KEY_LAYOUT.replay[0])} className="min-h-[30px] rounded-t-full bg-key-replay text-key-replayText shadow-replay hover:bg-key-replayHover">▲</button>
          <span />
          <button type="button" aria-label="Cursor left or menu left" onClick={() => handleKey(KEY_LAYOUT.replay[2])} className="min-h-[30px] rounded-l-full bg-key-replay text-key-replayText shadow-replay hover:bg-key-replayHover">◀</button>
          <button type="button" aria-label="Select or calculate" onClick={() => handleKey(KEY_LAYOUT.replay[4])} className="min-h-[30px] rounded-full bg-key-replay text-[9px] font-bold text-key-replayText shadow-replay hover:bg-key-replayHover">OK</button>
          <button type="button" aria-label="Cursor right or menu right" onClick={() => handleKey(KEY_LAYOUT.replay[3])} className="min-h-[30px] rounded-r-full bg-key-replay text-key-replayText shadow-replay hover:bg-key-replayHover">▶</button>
          <span />
          <button type="button" aria-label="Next history or menu down" onClick={() => handleKey(KEY_LAYOUT.replay[1])} className="min-h-[30px] rounded-b-full bg-key-replay text-key-replayText shadow-replay hover:bg-key-replayHover">▼</button>
          <span />
        </div>
        <div className="grid grid-cols-2 gap-2">
          {renderKey(KEY_LAYOUT.topFunction[2], 'normal')}
          {renderKey(KEY_LAYOUT.topFunction[3], 'normal')}
          {renderKey(KEY_LAYOUT.topFunction[4], 'normal')}
          {renderKey(KEY_LAYOUT.topFunction[5], 'normal')}
        </div>
      </div>

      {/* Scientific keypad: labels have their own vertical space, so they never overlap the row above. */}
      <div className="rounded-lg border border-casio-bodyDark/70 bg-casio-bodyDark/45 p-2">
        <div className="grid grid-cols-6 gap-x-2 gap-y-5">
          {KEY_LAYOUT.scientificRow1.map((key) => renderKey(key, 'normal'))}
          {KEY_LAYOUT.scientificRow2.map((key) => renderKey(key, key.keyType === 'sd' ? 'sd' : 'normal'))}
        </div>
      </div>

      {/* Numeric / operator pad */}
      <div className="flex flex-1 flex-col gap-2 rounded-lg border border-casio-bodyDark/70 bg-casio-bodyDark/45 p-2">
        <div className="grid grid-cols-5 gap-2">{KEY_LAYOUT.numericRow1.map((key) => renderKey(key, key.keyType === 'del' ? 'del' : key.keyType === 'ac' ? 'ac' : 'numeric'))}</div>
        <div className="grid grid-cols-5 gap-2">{KEY_LAYOUT.numericRow2.map((key) => renderKey(key, key.id.match(/num/) ? 'numeric' : 'operator'))}</div>
        <div className="grid grid-cols-5 gap-2">{KEY_LAYOUT.numericRow3.map((key) => renderKey(key, key.id.match(/num/) ? 'numeric' : 'operator'))}</div>
        <div className="grid grid-cols-5 gap-2">{KEY_LAYOUT.numericRow4.map((key) => renderKey(key, key.keyType === 'equals' ? 'equals' : key.id === 'num0' || key.id === 'dot' ? 'numeric' : 'operator'))}</div>
      </div>

    </div>
  );
};

export default Keypad;
