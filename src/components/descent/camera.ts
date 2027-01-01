/** Each photo shows a quarter of the width of ground that the one before it shows. */
const STEP = 4;
/** Metres of ground across each photo, widest first. */
export const GROUND_METRES = [20_480, 5_120, 1_280, 320] as const;
/** How far past filling the screen a photo grows before the one behind it can be dropped. */
const COVERED_AT = 1.25;

export interface LayerView {
  scale: number;
  opacity: number;
}

const clamp = (value: number) => Math.min(1, Math.max(0, value));
const smooth = (value: number) => value * value * (3 - 2 * value);

/** Where each photo sits when the camera is `progress` (0 to 1) of the way down. */
export function layersAt(progress: number, count: number): LayerView[] {
  const depth = clamp(progress) * (count - 1 + (COVERED_AT - 1));
  return Array.from({ length: count }, (_, layer) => {
    const arrival = depth - layer + 1;
    const covered = layer < count - 1 && arrival - 1 >= COVERED_AT;
    const shown = layer === 0 ? 1 : smooth(clamp(arrival * 2));
    return { scale: STEP ** (depth - layer), opacity: covered ? 0 : shown };
  });
}
