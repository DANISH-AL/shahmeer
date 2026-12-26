/** The second arm on each side follows the first. The overhead pair
 * arrives after the heading has cleared the section boundary. */
const starts = [0.19, 0.27, 0.22, 0.3, 0.53, 0.6];
const ends = [0.91, 0.95, 0.93, 0.97, 0.97, 1];

export function handEntry(index: number, enter: number, reduced: boolean) {
  if (reduced) return 1;
  const t = Math.max(0, Math.min(1, (enter - starts[index]) / (ends[index] - starts[index])));
  return t * t * (3 - 2 * t);
}
