// Staff with treble clef and one note; `midi` lies in the displayed range (notes.js).
import { computed } from './vendor/vue.esm-browser.prod.js';
import { isSharp, staffStep } from './notes.js';

// Printed by scripts/draw-clef.mjs; origin is the G line.
export const CLEF = 'M1.5 7.4L0.6 7.1L-0.8 6.7L-2.4 6.2L-4 5.4L-5.3 4.3L-6.2 2.9L-6.9 1.2L-7.3 -0.6L-7.3 -2.5L-6.8 -4.3L-5.8 -6.1L-4.5 -7.7L-2.8 -9.2L-0.8 -10.4L1.6 -11.1L4 -10.8L6.3 -10.1L8.5 -8.9L10.5 -7.5L12.2 -5.9L13.3 -3.9L14 -1.8L14.3 0.4L14.3 2.5L14 4.6L13.2 6.6L12.1 8.4L10.7 10.1L9.2 11.6L7.7 12.8L6 13.7L4.2 14.3L2.4 14.7L0.4 14.8L-1.6 14.7L-3.7 14.3L-6 13.6L-8.3 12.6L-10.5 11.4L-12.5 9.9L-14.2 8.1L-15.7 6L-17 3.7L-17.9 1.1L-18.5 -1.5L-18.5 -4.2L-18.2 -6.9L-17.5 -9.5L-16.5 -12.1L-15.4 -14.6L-13.9 -17L-12.2 -19.2L-10.3 -21.3L-8.4 -23.3L-6.6 -25.3L-4.6 -27.3L-2.6 -29.3L-0.6 -31.1L1.2 -33L2.6 -34.7L3.7 -36.5L4.7 -38.4L5.5 -40.2L6 -42L6.5 -43.7L6.7 -45.5L6.8 -47.5L6.6 -49.4L6.5 -51.2L6.2 -52.8L5.9 -54.3L5.6 -55.7L5.2 -57L4.7 -57.8L4.5 -58.1L4 -57.9L3.3 -57.1L2.4 -55.9L1.7 -54.4L1.1 -52.9L0.6 -51.3L0.1 -49.5L-0.2 -47.6L-0.4 -45.5L-0.4 -43.4L-0.3 -41.2L0 -38.9L0.3 -36.4L0.8 -33.8L1.2 -31L1.7 -27.9L2.3 -24.6L2.9 -21.2L3.5 -17.7L4 -14.2L4.6 -10.5L5.2 -6.8L5.8 -3L6.3 0.7L6.8 4.1L7.3 7.2L7.8 10.1L8.2 12.9L8.6 15.6L8.8 18.1L9 20.6L9 22.9L9 25.1L8.7 27.2L8.2 29.2L7.3 31L6.1 32.7L4.8 34.1L3.3 35.3L1.8 36.1L0.1 36.3L-1.6 35.9L-3.1 35.3L-4.4 34.7L-5.2 34.4L-4.6 32.8L-3.7 33.1L-2.5 33.6L-1.1 34L0.1 34.1L1 33.9L2 33.3L3.1 32.4L4.2 31.1L5.1 29.7L5.8 28.2L6.3 26.7L6.7 24.9L6.8 22.8L6.9 20.6L6.9 18.3L6.7 15.8L6.3 13.2L5.9 10.4L5.4 7.5L4.9 4.3L4.4 1L3.9 -2.7L3.3 -6.5L2.7 -10.2L2.1 -13.8L1.5 -17.4L0.9 -20.9L0.4 -24.3L-0.2 -27.6L-0.7 -30.6L-1.2 -33.5L-1.6 -36.1L-2 -38.6L-2.3 -41L-2.4 -43.4L-2.3 -45.7L-2 -47.9L-1.6 -49.9L-1.1 -51.8L-0.5 -53.5L0.3 -55.1L1.2 -56.7L2.2 -58L3.3 -59L4.5 -59.5L5.8 -59.1L6.9 -58.2L7.9 -56.8L8.8 -55.3L9.5 -53.6L10 -51.8L10.3 -49.8L10.6 -47.6L10.6 -45.3L10.3 -43.1L9.8 -40.9L9.1 -38.8L8.2 -36.7L7.1 -34.6L5.8 -32.5L4.2 -30.4L2.3 -28.3L0.4 -26.3L-1.5 -24.3L-3.2 -22.3L-4.9 -20.2L-6.5 -18.1L-8 -16L-9.3 -14L-10.4 -12L-11.2 -10L-12 -7.8L-12.5 -5.7L-12.8 -3.7L-12.9 -1.9L-12.7 0L-12.3 2L-11.7 4L-10.9 5.8L-9.9 7.4L-8.6 8.8L-6.9 10.2L-5 11.3L-3 12.2L-1.2 12.8L0.4 13L2.1 12.9L3.7 12.5L5.1 11.8L6.3 11L7.4 9.9L8.3 8.4L9.1 6.8L9.6 5.2L9.8 3.8L9.8 2.5L9.6 1L9.2 -0.4L8.6 -1.6L8 -2.5L7.1 -3.5L5.7 -4.5L4.2 -5.5L2.7 -6.1L1.8 -6.3L1 -6.2L-0.2 -5.6L-1.5 -4.6L-2.6 -3.5L-3.3 -2.7L-3.6 -1.9L-3.7 -0.8L-3.6 0.5L-3.4 1.7L-3.1 2.7L-2.5 3.5L-1.4 4.5L-0.2 5.3L1 6.1L1.9 6.6ZM-8.7 29.1a4.8 4.8 0 1 1 9.5 0a4.8 4.8 0 1 1 -9.5 0Z';
const y = (step) => 118 - step * 7; // step 0 = middle C, step 2 = lowest line
const LINES = [2, 4, 6, 8, 10].map(y);

export const NoteStaff = {
  props: { midi: { type: Number, required: true } },
  setup(props) {
    const step = computed(() => staffStep(props.midi));
    const cy = computed(() => y(step.value));
    const ledgers = computed(() => [0, 12, 14].filter((s) => (s === 0 ? step.value <= 0 : step.value >= s)).map(y));
    const stem = computed(() => (step.value < 6 ? `M150.5 ${cy.value - 2}v-44` : `M133.5 ${cy.value + 2}v44`));
    return { CLEF, LINES, cy, ledgers, stem, sharp: computed(() => isSharp(props.midi)) };
  },
  template: `
    <svg class="staff" viewBox="0 0 214 136" aria-hidden="true">
      <g stroke="var(--muted)" stroke-width="1.4">
        <path v-for="line in LINES" :key="line" :d="'M6 ' + line + 'H208'" />
        <path v-for="line in ledgers" :key="'l' + line" :d="'M124 ' + line + 'h36'" />
      </g>
      <path :d="CLEF" transform="translate(36 90)" fill="var(--text)" />
      <g stroke="var(--accent)" fill="none">
        <path v-if="sharp" :d="'M113 ' + (cy - 12) + 'v26m6-28v26m-10-15l14-4m-14 12l14-4'" stroke-width="2" />
        <path :d="stem" stroke-width="2.2" />
        <ellipse cx="142" :cy="cy" rx="9.5" ry="7" :transform="'rotate(-18 142 ' + cy + ')'" fill="var(--accent)" stroke="none" />
      </g>
    </svg>`,
};
