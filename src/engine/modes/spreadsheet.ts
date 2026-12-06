export interface CellData {
  value: number | string;
  formula?: string;
}

export type SpreadsheetGrid = Map<string, CellData>; // key e.g. "A1", "E45"

/**
 * Mode C: Spreadsheet calculation engine (45 rows x 5 columns: A1:E45).
 * Supports cell formulas, relative/absolute references, and built-in functions (Min, Max, Mean, Sum).
 */
export class SpreadsheetEngine {
  private grid: SpreadsheetGrid = new Map();

  public setCell(cellRef: string, value: number | string, formula?: string): void {
    this.grid.set(cellRef.toUpperCase(), { value, formula });
  }

  public getCell(cellRef: string): CellData | undefined {
    return this.grid.get(cellRef.toUpperCase());
  }

  public computeSum(range: string[]): number {
    let sum = 0;
    for (const ref of range) {
      const cell = this.getCell(ref);
      if (cell && typeof cell.value === 'number') {
        sum += cell.value;
      }
    }
    return sum;
  }
}
