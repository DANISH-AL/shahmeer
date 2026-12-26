const CARD_AT = 0.58;
const FAN_AT = 0.59;

function phase(time: number, start: number, duration: number) {
  return Math.max(0, Math.min(1, (time - start) / duration));
}

const smooth = (t: number) => t * t * (3 - 2 * t);

function arm(index: number, time: number) {
  const level = index % 3;
  // Alternate left and right, top pair first. Leave a full beat at the end
  // for the hand interactions before the next section takes over.
  const start = FAN_AT + level * 0.036 + (index < 3 ? 0 : 0.012);
  const t = phase(time, start, 0.18);
  // Rotate out from behind the torso, pass the target, then settle.
  const swing = 1 + (t - 1) ** 2 * (2.5 * t - 1);
  const target = (level - 1) * 32;
  return {
    side: index < 3 ? -1 : 1,
    angle: 85 + (target - 85) * swing,
    reach: smooth(Math.min(1, t * 2.05)),
    label: smooth(phase(t, 0.59, 0.33)),
  };
}

/** Progress is measured across the existing pinned hero, not the whole page. */
export function toolFrame(progress: number, reduced = false) {
  const time = reduced ? Number(progress >= 0.5) : Math.max(0, Math.min(1, progress));
  return {
    card: time >= CARD_AT,
    arms: Array.from({ length: 6 }, (_, index) => arm(index, time)),
  };
}
