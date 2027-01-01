// Lesson contents. Notes are MIDI numbers, 60 = middle C; the right hand keeps its five-finger position.
const [C, D, E, F, G] = [60, 62, 64, 65, 67];

/** `showKey: false` = the learner reads the staff; the key is marked only after a wrong try. */
export const LESSONS = [
  { id: 'c-d-e', title: 'C, D und E', showKey: true, notes: [C, D, E, D, C, D, E, E, D, C, C, E, D, C, E, D, E, C, D, C] },
  { id: 'f-g', title: 'F und G dazu', showKey: true, notes: [E, F, G, F, E, F, G, G, F, E, D, E, F, G, E, F, D, E, D, C] },
  { id: 'five-notes', title: 'Alle fünf Töne', showKey: true, notes: [C, D, E, F, G, F, E, D, C, E, D, F, E, G, F, D, E, C, D, C] },
  { id: 'leaps', title: 'Große Sprünge', showKey: true, notes: [C, E, G, E, C, F, D, G, C, G, E, C, F, D, G, D, F, C, G, C] },
  { id: 'reading', title: 'Nur nach Noten', showKey: false, notes: [E, G, F, D, C, E, D, F, G, E, C, D, G, F, E, C, F, D, E, C] },
];

const FINGER_NAMES = ['Daumen', 'Zeigefinger', 'Mittelfinger', 'Ringfinger', 'kleiner Finger'];

/** Finger of the right hand with the thumb on C. */
export function fingerFor(midi) {
  const index = [C, D, E, F, G].indexOf(midi);
  return index < 0 ? null : { number: index + 1, name: FINGER_NAMES[index] };
}
