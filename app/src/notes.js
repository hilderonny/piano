// Pure note arithmetic. MIDI number 60 = middle C.
export const LOWEST = 60;
export const HIGHEST = 84;

const NAMES = ['C', 'Cis', 'D', 'Dis', 'E', 'F', 'Fis', 'G', 'Gis', 'A', 'Ais', 'H'];
const STEPS = [0, 0, 1, 1, 2, 3, 3, 4, 4, 5, 5, 6];

export const midiToFrequency = (midi) => 440 * 2 ** ((midi - 69) / 12);
export const frequencyToMidi = (frequency) => Math.round(69 + 12 * Math.log2(frequency / 440));

/** German name without octave: 60 → "C", 66 → "Fis", 71 → "H". */
export const noteName = (midi) => NAMES[midi % 12];

export const isSharp = (midi) => NAMES[midi % 12].length > 1;

/** Number of white keys above middle C; a sharp shares the step of the white key below it. */
export const staffStep = (midi) => (Math.floor(midi / 12) - 5) * 7 + STEPS[midi % 12];

/** Moves a note by octaves into the displayed range; `octaves` says how far it really is away. */
export function foldIntoRange(midi) {
  let shown = midi;
  while (shown < LOWEST) shown += 12;
  while (shown > HIGHEST) shown -= 12;
  return { midi: shown, octaves: (midi - shown) / 12 };
}
