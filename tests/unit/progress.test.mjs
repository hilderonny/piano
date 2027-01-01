import { test } from 'node:test';
import assert from 'node:assert/strict';
import { LESSONS } from '../../app/src/lessons.js';
import { emptyProgress, isUnlocked, neededToPass, nextLesson, parseProgress, recordStars, starsFor, starsOf } from '../../app/src/progress.js';

test('of 20 notes, 18 give one star, 19 two and 20 three', () => {
  assert.deepEqual([0, 17, 18, 19, 20].map((right) => starsFor(right, 20)), [0, 0, 1, 2, 3]);
  assert.equal(neededToPass(20), 18);
});

test('a star opens the next lesson, no star does not', () => {
  const start = emptyProgress();
  assert.deepEqual([isUnlocked(start, 0), isUnlocked(start, 1), nextLesson(start)], [true, false, 0]);
  assert.equal(recordStars(start, 0, 0), start);
  const passed = recordStars(start, 0, 1);
  assert.deepEqual([isUnlocked(passed, 1), isUnlocked(passed, 2), nextLesson(passed)], [true, false, 1]);
});

test('a worse pass keeps the better stars', () => {
  const best = recordStars(emptyProgress(), 0, 3);
  assert.equal(starsOf(recordStars(best, 0, 1), 0), 3);
});

test('after the last lesson nothing is next', () => {
  const all = LESSONS.reduce((progress, _, index) => recordStars(progress, index, 1), emptyProgress());
  assert.equal(nextLesson(all), -1);
  assert.equal(isUnlocked(all, LESSONS.length), false);
});

test('saved progress survives, damaged data does not break the app', () => {
  const progress = { ...recordStars(emptyProgress(), 0, 2), postureSeen: true };
  assert.deepEqual(parseProgress(JSON.stringify(progress)), progress);
  for (const text of [null, '', 'x', '[]', '{"version":9}']) assert.deepEqual(parseProgress(text), emptyProgress());
  const odd = `{"version":1,"stars":{"${LESSONS[0].id}":7,"unknown":3}}`;
  assert.deepEqual(parseProgress(odd).stars, {});
});
