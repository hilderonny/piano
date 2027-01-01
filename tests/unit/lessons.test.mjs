import { test } from 'node:test';
import assert from 'node:assert/strict';
import { fingerFor, LESSONS } from '../../app/src/lessons.js';

test('every lesson has 20 notes in the five-finger position', () => {
  for (const { title, notes } of LESSONS) {
    assert.equal(notes.length, 20, title);
    for (const midi of notes) assert.ok(fingerFor(midi), `${title}: ${midi}`);
  }
});

test('lesson ids are unique, because progress is saved by id', () => {
  assert.equal(new Set(LESSONS.map(({ id }) => id)).size, LESSONS.length);
});

test('lesson 1 uses only C, D and E; lesson 2 adds F and G', () => {
  const used = (index) => [...new Set(LESSONS[index].notes)].sort();
  assert.deepEqual(used(0), [60, 62, 64]);
  assert.deepEqual(used(1), [60, 62, 64, 65, 67]);
});

test('thumb on C, little finger on G', () => {
  assert.deepEqual(fingerFor(60), { number: 1, name: 'Daumen' });
  assert.deepEqual(fingerFor(67), { number: 5, name: 'kleiner Finger' });
  assert.equal(fingerFor(69), null);
});
