import { test } from 'node:test';
import assert from 'node:assert/strict';
import { createNoteTracker } from '../../app/src/note-tracker.js';
import { detectPitch, levelOf, WINDOW_SIZE } from '../../app/src/pitch-detector.js';
import { concat, pianoTone } from '../helpers/piano-tone.mjs';

/** Runs audio through detector and tracker like use-listening.js does. */
function play(parts, offset = 0, sampleRate = 48000) {
  const audio = concat([new Float32Array(WINDOW_SIZE), ...parts]);
  const tracker = createNoteTracker();
  const notes = [];
  for (let end = WINDOW_SIZE + offset; end <= audio.length; end += 1600) {
    const samples = audio.subarray(end - WINDOW_SIZE, end);
    const midi = tracker.push({ pitch: detectPitch(samples, sampleRate), level: levelOf(samples), time: (end / sampleRate) * 1000 });
    if (midi !== null) notes.push(midi);
  }
  return notes;
}
const silence = new Float32Array(24000);

test('each key of a melody is reported once', () => {
  const melody = [60, 62, 64, 65, 67, 66];
  // The analysis may start at any moment relative to the key strokes.
  for (let offset = 0; offset < 1600; offset += 200) {
    assert.deepEqual(play(melody.map((midi) => pianoTone(midi, { seconds: 0.6 })), offset), melody, `offset ${offset}`);
  }
});

test('a long held key is one note', () => {
  assert.deepEqual(play([pianoTone(64, { seconds: 3 })]), [64]);
});

test('a held key whose loudness swells slowly is still one note', () => {
  const beating = pianoTone(60, { seconds: 4 }).map((s, i) => s * (0.6 + 0.4 * Math.cos((2 * Math.PI * 0.7 * i) / 48000)));
  assert.deepEqual(play([beating]), [60]);
});

test('the same key played again counts again, with and without a pause', () => {
  assert.deepEqual(play([pianoTone(64), silence, pianoTone(64)]), [64, 64]);
  for (let offset = 0; offset < 1600; offset += 200) assert.deepEqual(play([pianoTone(64), pianoTone(64)], offset), [64, 64]);
});

test('a held key that rings on after the next one is not played again', () => {
  const held = pianoTone(60, { seconds: 2.5 });
  const next = pianoTone(64, { seconds: 0.7, gain: 0.4 });
  const fade = (i) => Math.min(1, (next.length - i) / 2400); // the damper stops it within 50 ms
  const mixed = held.map((s, i) => s + (i >= 38400 && i < 38400 + next.length ? next[i - 38400] * fade(i - 38400) : 0));
  for (let offset = 0; offset < 1600; offset += 200) assert.deepEqual(play([mixed], offset), [60, 64], `offset ${offset}`);
});

test('going back to the note before counts when it is struck', () => {
  for (let offset = 0; offset < 1600; offset += 200) assert.deepEqual(play([62, 64, 62].map((midi) => pianoTone(midi)), offset), [62, 64, 62]);
});

test('quiet background noise is not a note', () => {
  assert.deepEqual(play([silence.map((_, i) => 0.001 * Math.sin(i / 20))]), []);
});

test('a pitch shorter than 60 ms is ignored', () => {
  const tracker = createNoteTracker();
  const pitch = { frequency: 440, clarity: 1 };
  assert.equal(tracker.push({ pitch, level: 0.1, time: 0 }), null);
  assert.equal(tracker.push({ pitch, level: 0.1, time: 30 }), null);
  assert.equal(tracker.push({ pitch: null, level: 0.1, time: 60 }), null);
  assert.equal(tracker.push({ pitch, level: 0.1, time: 90 }), null);
  assert.equal(tracker.push({ pitch, level: 0.1, time: 150 }), 69);
});
