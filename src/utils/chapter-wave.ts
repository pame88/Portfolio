import { waveCurve } from "./wave-curve.ts";

export function chapterWavePaths(id: string): string[] {
  let seed = Array.from(id).reduce(
    (hash, character) =>
      Math.imul(hash ^ character.charCodeAt(0), 16777619) >>> 0,
    2166136261,
  );
  // Build-time variation stays identical across reloads and hosting base paths.
  const random = () => {
    seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0;
    return seed / 2 ** 32;
  };
  const offsets = [0, 2, 5, 9, 14, 20, 27, 35, 44, 54, 65, 77];
  const turn = Math.PI * 2;
  const phase = random() * turn;

  return Array.from({ length: 3 }, (_, band) => {
    const swellRate = turn / (600 + random() * 180);
    const currentRate = turn / (1000 + random() * 450);
    const rippleRate = turn / (240 + random() * 120);
    const spacingRate = turn / (850 + random() * 300);
    const swellPhase = phase + (band * turn) / 3 + random() * 0.7;
    const currentPhase = random() * turn;
    const ripplePhase = random() * turn;
    const amplitude = 62 + random() * 10;
    const currentAmplitude = 14 + random() * 6;
    const rippleAmplitude = 3 + random() * 2;
    const center = 140 + random() * 8;

    return offsets.map((offset) => {
      const strand = offset - 38.5;
      return `M ${waveCurve(0, 1200, 24, (x) => {
        const swell = x * swellRate + swellPhase + strand * 0.002;
        const current = x * currentRate + currentPhase;
        const ripple = x * rippleRate + ripplePhase;
        const spacing = x * spacingRate + swellPhase;
        return {
          y:
            center +
            (amplitude + strand * 0.04) * Math.sin(swell) +
            currentAmplitude * Math.sin(current) +
            rippleAmplitude * Math.sin(ripple) +
            strand * (0.8 + 0.2 * Math.sin(spacing)),
          slope:
            (amplitude + strand * 0.04) * swellRate * Math.cos(swell) +
            currentAmplitude * currentRate * Math.cos(current) +
            rippleAmplitude * rippleRate * Math.cos(ripple) +
            strand * 0.2 * spacingRate * Math.cos(spacing),
        };
      })}`;
    });
  }).flat();
}
