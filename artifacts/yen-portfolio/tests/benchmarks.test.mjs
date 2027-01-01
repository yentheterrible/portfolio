import { test } from 'node:test';
import assert from 'node:assert/strict';
import { percentages, workloads } from '../src/benchmarks.ts';

test('lookup and mixed load comparisons preserve the crossover', () => {
  const lookup = workloads.find((w) => w.name === 'Lookup');
  const mixed = workloads.find((w) => w.name === 'Mixed · 8 tasks');
  assert.deepEqual(percentages(lookup), [100, 86200 / 970]);
  assert.deepEqual(percentages(mixed), [385000 / 9056, 100]);
});
test('a missing batched measurement stays distinct from zero', () => {
  assert.deepEqual(percentages(workloads.at(-1)), [100, null]);
});
