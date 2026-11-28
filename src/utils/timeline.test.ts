import test from 'node:test';
import assert from 'node:assert/strict';
import {
  clamp,
  computeTimelineProgress,
  resolveActiveEraId,
  getAdjacentEraId,
  evaluateQuizMastery,
} from './timeline';

test('clamp restricts out-of-range and NaN values safely', () => {
  assert.equal(clamp(0.5, 0, 1), 0.5);
  assert.equal(clamp(-2, 0, 1), 0);
  assert.equal(clamp(3.4, 0, 1), 1);
  assert.equal(clamp(Number.NaN, 0, 1), 0);
});

test('computeTimelineProgress normalizes scroll ratio between 0 and 1', () => {
  assert.equal(computeTimelineProgress(0, 1000, 2000, 900), 0);
  const mid = computeTimelineProgress(1500, 1000, 2000, 900);
  assert.ok(mid > 0.3 && mid < 0.7, `expected mid progress, got ${mid}`);
  assert.equal(computeTimelineProgress(4000, 1000, 2000, 900), 1);
});

test('resolveActiveEraId picks the latest era crossing the focal line', () => {
  const bounds = [
    { id: 'era-1501', top: -600, height: 500 },
    { id: 'era-1514', top: 120, height: 500 },
    { id: 'era-1587', top: 680, height: 500 },
  ];
  assert.equal(resolveActiveEraId(bounds, 300), 'era-1514');
  assert.equal(resolveActiveEraId(bounds, 50), 'era-1501');
  assert.equal(resolveActiveEraId(bounds, 700), 'era-1587');
  assert.equal(resolveActiveEraId([], 300), '');
});

test('getAdjacentEraId returns previous and next era IDs with bounds checks', () => {
  const ids = ['era-1501', 'era-1514', 'era-1587'];
  assert.equal(getAdjacentEraId(ids, 'era-1501', 'prev'), null);
  assert.equal(getAdjacentEraId(ids, 'era-1501', 'next'), 'era-1514');
  assert.equal(getAdjacentEraId(ids, 'era-1587', 'prev'), 'era-1514');
  assert.equal(getAdjacentEraId(ids, 'era-1587', 'next'), null);
  assert.equal(getAdjacentEraId(ids, 'missing', 'next'), null);
});

test('evaluateQuizMastery scores answers and assigns appropriate tier', () => {
  const qs = [
    { id: 'q1', correctIndex: 0 },
    { id: 'q2', correctIndex: 1 },
    { id: 'q3', correctIndex: 2 },
    { id: 'q4', correctIndex: 1 },
  ];

  const perfect = evaluateQuizMastery({ q1: 0, q2: 1, q3: 2, q4: 1 }, qs);
  assert.equal(perfect.score, 4);
  assert.equal(perfect.percentage, 100);
  assert.equal(perfect.tierLabel, 'Sejarawan Isfahan');

  const partial = evaluateQuizMastery({ q1: 0, q2: 1, q3: 0, q4: 0 }, qs);
  assert.equal(partial.score, 2);
  assert.equal(partial.percentage, 50);
  assert.equal(partial.tierLabel, 'Pengamat Sejarah');

  const zero = evaluateQuizMastery({ q1: 3, q2: 3, q3: 3, q4: 3 }, qs);
  assert.equal(zero.score, 0);
  assert.equal(zero.tierLabel, 'Awal Eksplorasi');
});
