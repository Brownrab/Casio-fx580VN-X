import { describe, it, expect } from 'vitest';
import { formatResult, toggleSD, toggleMixedImproper } from '../src/engine/formatter';

describe('Casio Formatter', () => {
  it('formats simple fractions exactly', () => {
    const r = formatResult(0.5, 'EXACT');
    expect(r.displayString).toBe('1/2');
    expect(r.canToggleSD).toBe(true);
  });

  it('formats mixed fractions', () => {
    const r = formatResult(1.5, 'EXACT');
    expect(r.displayString).toBe('1 1/2');
    expect(r.format).toBe('MIXED_FRACTION');
  });

  it('formats improper fractions', () => {
    const r = formatResult(3/2, 'EXACT');
    expect(r.displayString).toBe('1 1/2'); // mixed by default
    expect(r.canToggleSD).toBe(true);
  });

  it('handles integers without fraction', () => {
    const r = formatResult(2, 'EXACT');
    expect(r.displayString).toBe('2');
    expect(r.canToggleSD).toBe(false);
  });

  it('toggles between exact and decimal', () => {
    const r = formatResult(0.5, 'EXACT');
    expect(r.displayString).toBe('1/2');
    
    const toggled = toggleSD(0.5, 'EXACT');
    expect(toggled.displayString).toBe('0.5');
    expect(toggled.format).toBe('DECIMAL');
  });

  it('toggles back from decimal to exact', () => {
    const r = formatResult(0.5, 'DECIMAL');
    expect(r.displayString).toBe('0.5');
    
    const toggled = toggleSD(0.5, 'DECIMAL');
    expect(toggled.displayString).toBe('1/2');
  });

  it('handles SHIFT+S⇔D for mixed/improper', () => {
    const mixed = toggleMixedImproper('1 1/2');
    expect(mixed.displayString).toBe('3/2');
    expect(mixed.format).toBe('IMPROPER_FRACTION');

    const improper = toggleMixedImproper('3/2');
    expect(improper.displayString).toBe('1 1/2');
    expect(improper.format).toBe('MIXED_FRACTION');
  });
});
