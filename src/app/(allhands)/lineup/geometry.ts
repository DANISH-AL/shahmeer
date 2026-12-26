// Each number is the arrival rank of the person in that slot, reading left
// to right, back row first. The first arrival remains in front of the queue.
const DESKTOP = [5, 3, 1, 0, 2, 4];
const PORTRAIT = [4, 1, 5, 2, 0, 3];
const CARD_AT = 0.58;
const FAN_AT = 0.64;

function phase(time: number, start: number, duration: number) {
  return Math.max(0, Math.min(1, (time - start) / duration));
}

const smooth = (t: number) => t * t * (3 - 2 * t);

function person(index: number, rank: number, time: number, portrait: boolean) {
  const columns = portrait ? 3 : 6;
  const col = (index % columns) - (columns - 1) / 2;
  const row = portrait ? Math.floor(index / columns) - 0.5 : 0;
  const t = phase(time, 0.04 + rank * 0.055, 0.245);
  const travel = smooth(t);
  const walking = t > 0 && t < 1;
  const stride = walking ? Math.sin(t * Math.PI) * Math.sin(t * Math.PI * 4) : 0;

  return {
    // Relative to center, in stage widths and row spacings respectively.
    x: travel === 1 ? 0 : (col / columns) * (1 - travel),
    y: travel === 1 ? 0 : row * (1 - travel),
    z: portrait ? [2, 3, 1, 5, 6, 4][index] : 6 - rank,
    travel,
    bob: stride ? -Math.abs(stride) * 6 : 0, // pixels
    tilt: stride ? stride * (index % 2 ? 3 : -3) : 0, // degrees
    visible: time < CARD_AT && (rank === 0 || t < 1),
  };
}

function arm(index: number, time: number) {
  const level = index % 3;
  const t = phase(time, FAN_AT + level * 0.035, 0.23);
  // Rotate out from behind the torso, pass the target, then settle.
  const swing = 1 + (t - 1) ** 2 * (2.6 * t - 1);
  const target = (level - 1) * 32;
  return {
    side: index < 3 ? -1 : 1,
    angle: 85 + (target - 85) * swing,
    reach: smooth(Math.min(1, t * 1.6)),
  };
}

/** A complete frame, independent of scroll direction and frame rate. */
export function lineup(progress: number, portrait = false, reduced = false) {
  const time = reduced ? Number(progress >= 0.5) : progress;
  const ranks = portrait ? PORTRAIT : DESKTOP;
  const people = ranks.map((rank, index) => person(index, rank, time, portrait));
  const card = time >= CARD_AT;

  return {
    people,
    arms: ranks.map((_, index) => arm(index, time)),
    count: card ? 1 : people.filter((p) => p.visible).length,
    card,
    reveal: smooth(phase(time, CARD_AT, 0.16)),
  };
}
