import { test } from 'node:test';
import assert from 'node:assert/strict';
import { frequencyToMidi } from '../../app/src/notes.js';
import { detectPitch, levelOf, WINDOW_SIZE } from '../../app/src/pitch-detector.js';
import { createNoise, pianoTone } from '../helpers/piano-tone.mjs';

function wrongNotes(from, to, options) {
  const wrong = [];
  for (let midi = from; midi <= to; midi++) {
    const samples = pianoTone(midi, options).slice(0, 12000);
    const pitch = detectPitch(samples, options.sampleRate);
    if (!pitch || pitch.clarity < 0.85 || frequencyToMidi(pitch.frequency) !== midi) wrong.push([midi, pitch]);
  }
  return wrong;
}

for (const sampleRate of [44100, 48000]) {
  test(`every piano tone from A1 to C8 is recognised at ${sampleRate} Hz`, () => {
    assert.deepEqual(wrongNotes(33, 108, { sampleRate }), []);
  });
}

test('tones from C3 survive a speech filter that removes low frequencies', () => {
  assert.deepEqual(wrongNotes(48, 108, { sampleRate: 48000, lowCut: 300 }), []);
});

test('silence and noise give no clear pitch', () => {
  assert.equal(detectPitch(new Float32Array(WINDOW_SIZE), 48000), null);
  const noise = createNoise();
  const pitch = detectPitch(Float32Array.from({ length: WINDOW_SIZE }, noise), 48000);
  assert.ok(!pitch || pitch.clarity < 0.5);
});

test('level is the root mean square of the newest samples', () => {
  const samples = new Float32Array(WINDOW_SIZE).fill(0.5, WINDOW_SIZE - 1024);
  assert.equal(levelOf(samples), 0.5);
});
