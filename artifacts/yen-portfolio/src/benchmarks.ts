// README at swift-cache 0.2.0. Median elapsed nanoseconds per operation at a38f12d.
export const workloads = [
  { name: 'Lookup', actor: 970, locked: 862 },
  { name: 'Insertion', actor: 1831, locked: 1860 },
  { name: 'Insert + eviction', actor: 1840, locked: 1782 },
  { name: 'TTL insert + eviction', actor: 3662, locked: 3592 },
  { name: 'Mixed · 8 tasks', actor: 3850, locked: 9056 },
  { name: 'Batched mixed · 8 tasks', actor: 3824, locked: null },
];

export function percentages(workload: (typeof workloads)[number]) {
  const { actor, locked } = workload;
  const max = Math.max(actor, locked ?? 0);
  return [(100 * actor) / max, locked === null ? null : (100 * locked) / max];
}
