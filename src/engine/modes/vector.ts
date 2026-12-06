export type Vector3D = [number, number, number?];

/**
 * Mode 5: Vector calculation engine.
 * Handles 2D and 3D vector operations: dot product, cross product, magnitude, angle, unit vector.
 */
export function vectorDot(a: Vector3D, b: Vector3D): number {
  const ax = a[0] || 0, ay = a[1] || 0, az = a[2] || 0;
  const bx = b[0] || 0, by = b[1] || 0, bz = b[2] || 0;
  return ax * bx + ay * by + az * bz;
}

export function vectorMagnitude(v: Vector3D): number {
  return Math.sqrt(vectorDot(v, v));
}

export function vectorCross(a: Vector3D, b: Vector3D): Vector3D {
  const ax = a[0] || 0, ay = a[1] || 0, az = a[2] || 0;
  const bx = b[0] || 0, by = b[1] || 0, bz = b[2] || 0;
  return [
    ay * bz - az * by,
    az * bx - ax * bz,
    ax * by - ay * bx,
  ];
}

export function vectorUnit(v: Vector3D): Vector3D {
  const mag = vectorMagnitude(v);
  if (mag === 0) return [0, 0, 0];
  return [(v[0] || 0) / mag, (v[1] || 0) / mag, (v[2] || 0) / mag];
}
