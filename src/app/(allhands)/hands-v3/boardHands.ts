function step(t: number, start: number, duration: number) {
  const x = Math.min(1, Math.max(0, (t - start) / duration));
  return x * x * x * (x * (x * 6 - 15) + 10);
}

// 0 is planted on stage. 1 is below the frame. Each board glides smoothly
// over the previous one before the outgoing board gently settles away.
export function boards(progress: number, reduced = false, total = 2) {
  const time = Math.max(0, Math.min(1, progress)) * (total - 1);
  const index = Math.round(time);
  const lift = Array.from({ length: total }, (_, i) => {
    if (reduced) return +(i !== index);
    if (time < i) return 1 - step(time, i - 0.85, 0.72);
    return step(time, i + 0.28, 0.62);
  });
  return { index, lift };
}

/** Optional. Pass the existing board wrappers, never the whole work section. */
export function moveBoardHands(nodes: ArrayLike<HTMLElement>, progress: number, reduced = false) {
  if (!nodes.length) return -1;
  const { index, lift } = boards(progress, reduced, nodes.length);
  for (let i = 0; i < nodes.length; i++) {
    const tilt = reduced ? 0 : (i % 2 ? 1 : -1) * (2 + lift[i] * 8);
    const scale = reduced ? 1 : 1 - lift[i] * 0.04;
    nodes[i].style.transform = `translateY(${lift[i] * 115}%) rotate(${tilt}deg) scale(${scale})`;
  }
  return index;
}
