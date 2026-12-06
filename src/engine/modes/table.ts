export interface TableRow {
  x: number;
  fx?: number;
  gx?: number;
}

export interface TableOptions {
  start: number;
  end: number;
  step: number;
}

/**
 * Mode 8: Function Value Table f(x), g(x).
 * Generates numerical evaluation tables over a specified range and step.
 */
export function generateTable(
  evaluateFn: (x: number) => number,
  options: TableOptions
): TableRow[] {
  const rows: TableRow[] = [];
  const { start, end, step } = options;
  if (step <= 0) return rows;

  for (let x = start; x <= end; x += step) {
    rows.push({
      x,
      fx: evaluateFn(x),
    });
  }

  return rows;
}
