import { test } from 'node:test';
import assert from 'node:assert/strict';
import { foldIntoRange, frequencyToMidi, midiToFrequency, noteName, staffStep } from '../../app/src/notes.js';

test('German names: H instead of B, sharps as Cis, Fis', () => {
  assert.deepEqual([60, 61, 64, 66, 70, 71, 72].map(noteName), ['C', 'Cis', 'E', 'Fis', 'Ais', 'H', 'C']);
});

test('frequency maps to the nearest note, also slightly out of tune', () => {
  for (let midi = 33; midi <= 96; midi++) {
    for (const factor of [0.98, 1, 1.02]) assert.equal(frequencyToMidi(midiToFrequency(midi) * factor), midi);
  }
});

test('staff steps count white keys from middle C', () => {
  assert.deepEqual([60, 61, 64, 71, 72, 84].map(staffStep), [0, 0, 2, 6, 7, 14]);
});

test('notes outside the shown keys move by octaves', () => {
  assert.deepEqual(foldIntoRange(64), { midi: 64, octaves: 0 });
  assert.deepEqual(foldIntoRange(40), { midi: 64, octaves: -2 });
  assert.deepEqual(foldIntoRange(88), { midi: 76, octaves: 1 });
});
