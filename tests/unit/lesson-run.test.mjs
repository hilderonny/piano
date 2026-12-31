import { test } from 'node:test';
import assert from 'node:assert/strict';
import { isFinished, playNote, rightAtFirstTry, startRun } from '../../app/src/lesson-run.js';
import { LESSONS } from '../../app/src/lessons.js';

const [C, D, E, F] = [60, 62, 64, 65];
const play = (notes, played) => played.reduce(playNote, startRun(notes));

test('the right note moves on, in any octave', () => {
  assert.equal(play([C, D, E], [C, D + 12]).index, 2);
  assert.equal(play([C, D, E], [C - 24]).index, 1);
});

test('a wrong note waits and is remembered until the right one follows', () => {
  const waiting = play([C, D], [E]);
  assert.deepEqual([waiting.index, waiting.wrong, waiting.missed], [0, E, [0]]);
  const right = playNote(waiting, C);
  assert.deepEqual([right.index, right.wrong, right.missed], [1, null, [0]]);
});

test('several wrong tries count as one missed note', () => {
  const run = play([C, D, E], [C, F, E, F, D, E]);
  assert.ok(isFinished(run));
  assert.equal(rightAtFirstTry(run), 2);
});

test('the note just played may sound again without being wrong', () => {
  const run = play([C, D], [C, C]);
  assert.deepEqual([run.index, run.wrong, run.missed], [1, null, []]);
});

test('a repeated note must be played again', () => {
  assert.equal(play([C, C, D], [C]).index, 1);
  assert.equal(play([C, C, D], [C, C]).index, 2);
});

test('nothing changes after the end', () => {
  const run = play([C], [C]);
  assert.equal(playNote(run, D), run);
});

test('lesson 1 has 16 notes from C to G and uses all five', () => {
  assert.equal(LESSONS[0].notes.length, 16);
  assert.deepEqual([...new Set(LESSONS[0].notes)].sort(), [60, 62, 64, 65, 67]);
});
