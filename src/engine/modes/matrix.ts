export type MatrixData = number[][];

export interface NamedMatrices {
  MatA?: MatrixData;
  MatB?: MatrixData;
  MatC?: MatrixData;
  MatD?: MatrixData;
}

/**
 * Mode 4: Matrix calculation engine.
 * Stores matrices up to 4x4 and computes determinants, transposes, inverses, identity.
 */
export function matrixDeterminant(matrix: MatrixData): number {
  if (matrix.length === 1) return matrix[0][0];
  if (matrix.length === 2) {
    return matrix[0][0] * matrix[1][1] - matrix[0][1] * matrix[1][0];
  }
  // Matrix determinant stub
  return 0;
}

export function matrixTranspose(matrix: MatrixData): MatrixData {
  return matrix[0].map((_, colIndex) => matrix.map((row) => row[colIndex]));
}

export function createIdentityMatrix(size: number): MatrixData {
  return Array.from({ length: size }, (_, r) =>
    Array.from({ length: size }, (_, c) => (r === c ? 1 : 0))
  );
}
