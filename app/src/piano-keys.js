// Two octaves of keys from middle C. `pressed` (green) and `wrong` (red) are MIDI numbers or null;
// `finger` is the number shown on the pressed key.
import { HIGHEST, isSharp, LOWEST, noteName, staffStep } from './notes.js';

const ALL = Array.from({ length: HIGHEST - LOWEST + 1 }, (_, i) => LOWEST + i);
const WHITE = ALL.filter((midi) => !isSharp(midi));
const WIDTH = 100 / WHITE.length;
const BLACK = ALL.filter(isSharp).map((midi) => ({ midi, left: `${(staffStep(midi) + 1) * WIDTH}%` }));

export const PianoKeys = {
  props: { pressed: { type: Number, default: null }, wrong: { type: Number, default: null }, finger: { type: Number, default: null } },
  setup: () => ({ WHITE, BLACK, noteName }),
  template: `
    <div class="keys" aria-hidden="true">
      <div v-for="midi in WHITE" :key="midi" class="white" :class="{ pressed: midi === pressed, wrong: midi === wrong }"><em v-if="finger && midi === pressed">{{ finger }}</em>{{ noteName(midi) }}</div>
      <div v-for="key in BLACK" :key="key.midi" class="black" :class="{ pressed: key.midi === pressed, wrong: key.midi === wrong }" :style="{ left: key.left }"></div>
    </div>`,
};
