export type WavePoint = { y: number; slope: number };

export function waveCurve(
  start: number,
  end: number,
  segments: number,
  sample: (x: number) => WavePoint,
): string {
  const step = (end - start) / segments;
  let previous = sample(start);
  let path = `${start.toFixed(2)} ${previous.y.toFixed(2)}`;
  for (let index = 1; index <= segments; index++) {
    const x = start + step * index;
    const point = sample(x);
    // Analytic tangents keep adjacent cubic segments smooth.
    path += ` C ${(x - (step * 2) / 3).toFixed(2)} ${(previous.y + (previous.slope * step) / 3).toFixed(2)} ${(x - step / 3).toFixed(2)} ${(point.y - (point.slope * step) / 3).toFixed(2)} ${x.toFixed(2)} ${point.y.toFixed(2)}`;
    previous = point;
  }
  return path;
}
