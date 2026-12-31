// Turns a stream of pitch measurements into played notes. Pure: the time comes with each measurement.
import { frequencyToMidi } from './notes.js';

const MIN_LEVEL = 0.003; // quieter is background noise
const MIN_CLARITY = 0.85;
const STABLE_MS = 60; // a pitch must hold this long, which filters the noise of the key stroke
const REPEAT_RISE = 2; // the same key again: the level jumps to this multiple …
const RISE_MS = 120; // … of the quietest moment this short before; slower swelling is a held tone
const STROKE_RISE = 1.3; // back to the note before: without at least this rise it is a held key ringing on
const STROKE_MS = 250; // a stroke is recognised this long after its rise at the latest
const CONFIRM_MS = 110; // longer than the analysis window, which at first still holds the old tone

/** `push` returns the MIDI number when a new note starts, otherwise null. */
export function createNoteTracker() {
  let candidate = null;
  let candidateSince = 0;
  let current = null;
  let previous = null;
  let roseAt = -Infinity;
  let struckAt = null; // time of a level jump whose pitch is not confirmed yet
  let recent = []; // { level, time } of the last RISE_MS

  return {
    /** @param {{pitch: {frequency: number, clarity: number} | null, level: number, time: number}} measurement */
    push({ pitch, level, time }) {
      recent = [...recent.filter((r) => time - r.time <= RISE_MS), { level, time }];
      if (!pitch || level < MIN_LEVEL || pitch.clarity < MIN_CLARITY) {
        candidate = null;
        if (level < MIN_LEVEL) current = previous = struckAt = null;
        return null;
      }
      const rise = level / Math.min(...recent.map((r) => r.level));
      if (rise > STROKE_RISE) roseAt = time;
      if (current !== null && struckAt === null && rise > REPEAT_RISE) struckAt = time;
      const midi = frequencyToMidi(pitch.frequency);
      if (midi !== candidate) {
        candidate = midi;
        candidateSince = time;
      }
      if (time - candidateSince < STABLE_MS) return null;
      const repeated = struckAt !== null && time - struckAt >= CONFIRM_MS;
      if (midi === current && !repeated) return null;
      const ringing = midi === previous && midi !== current && time - roseAt > STROKE_MS;
      if (midi !== current) previous = current;
      current = midi;
      struckAt = null;
      return ringing ? null : midi;
    },
  };
}
