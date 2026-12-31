// Rules of one pass through a lesson. Pure: every function returns a new run.
const samePitchClass = (a, b) => a % 12 === b % 12;

/** @param {number[]} notes MIDI numbers in playing order */
export const startRun = (notes) => ({
  notes,
  index: 0, // the note to play next; notes.length when finished
  missed: [], // indexes of notes that were not right at the first try
  wrong: null, // the wrong note played last, until the right one follows
});

export const isFinished = (run) => run.index >= run.notes.length;

/** Any octave counts. The note just finished may sound on or be struck again without being an error. */
export function playNote(run, midi) {
  if (isFinished(run)) return run;
  const { notes, index, missed } = run;
  if (samePitchClass(midi, notes[index])) return { ...run, index: index + 1, wrong: null };
  if (index > 0 && samePitchClass(midi, notes[index - 1])) return run;
  return { ...run, missed: missed.includes(index) ? missed : [...missed, index], wrong: midi };
}

export const rightAtFirstTry = (run) => run.index - run.missed.filter((i) => i < run.index).length;
