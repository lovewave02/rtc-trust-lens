import { expect, it } from 'vitest';
import { normalizeNetworkScore, computeTrustMetrics } from '../src/metrics.js';

it('portfolio boundary', () => {
  expect(normalizeNetworkScore(-1, 0), 'daily-regression').toBe(100);
  expect(normalizeNetworkScore(-10, 5)).toBe(75);
});
