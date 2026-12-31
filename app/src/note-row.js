// The part of a lesson's notes that is being played, eight at a time.
import { computed } from './vendor/vue.esm-browser.prod.js';
import { CLEF } from './note-staff.js';
import { staffStep } from './notes.js';

const PER_ROW = 8;
const y = (step) => 104 - step * 7; // step 0 = middle C, step 2 = lowest line
const LINES = [2, 4, 6, 8, 10].map(y);

export const NoteRow = {
  props: { notes: { type: Array, required: true }, index: { type: Number, required: true }, missed: { type: Array, required: true } },
  setup(props) {
    const shown = computed(() => {
      const first = Math.floor(Math.min(props.index, props.notes.length - 1) / PER_ROW) * PER_ROW;
      return props.notes.slice(first, first + PER_ROW).map((midi, i) => {
        const at = first + i;
        const step = staffStep(midi);
        const state = at < props.index ? 'done' : at === props.index ? 'current' : 'open';
        const color = { done: 'var(--line)', current: 'var(--accent)', open: 'var(--text)' }[state];
        return { at, state, color, x: 92 + i * 60, y: y(step), ledger: step === 0, missed: props.missed.includes(at) };
      });
    });
    return { CLEF, LINES, shown };
  },
  template: `
    <svg class="row" viewBox="0 0 566 134" aria-hidden="true">
      <path v-for="line in LINES" :key="line" :d="'M4 ' + line + 'H562'" stroke="var(--muted)" stroke-width="1.4" />
      <path :d="CLEF" transform="translate(32 76)" fill="var(--text)" />
      <g v-for="note in shown" :key="note.at" :class="note.state">
        <rect v-if="note.state === 'current'" :x="note.x - 25" y="14" width="50" height="104" rx="10" fill="var(--pressed)" opacity=".55" />
        <path v-if="note.ledger" :d="'M' + (note.x - 17) + ' ' + note.y + 'h34'" stroke="var(--muted)" stroke-width="1.4" />
        <ellipse :cx="note.x" :cy="note.y" rx="9.5" ry="7" :transform="'rotate(-18 ' + note.x + ' ' + note.y + ')'" :fill="note.color" />
        <path :d="'M' + (note.x + 8.5) + ' ' + (note.y - 2) + 'v-44'" :stroke="note.color" stroke-width="2.2" />
        <circle v-if="note.state === 'done' && note.missed" :cx="note.x" cy="124" r="2.5" fill="var(--felt)" />
        <path v-else-if="note.state === 'done'" :d="'M' + (note.x - 4.5) + ' 124l3 3.500l6-7'" fill="none" stroke="var(--accent)" stroke-width="2" />
      </g>
    </svg>`,
};
