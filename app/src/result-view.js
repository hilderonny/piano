// Result of a finished lesson pass.
import { computed } from './vendor/vue.esm-browser.prod.js';
import { LESSONS } from './lessons.js';
import { neededToPass, starsFor } from './progress.js';
import { StarRow } from './star-row.js';

export const ResultView = {
  components: { StarRow },
  props: {
    index: { type: Number, required: true },
    right: { type: Number, required: true },
    total: { type: Number, required: true },
    nextOpen: { type: Boolean, required: true },
    unlocked: { type: Boolean, required: true }, // this pass opened the next lesson
  },
  emits: ['lesson', 'overview'],
  setup(props) {
    const stars = computed(() => starsFor(props.right, props.total));
    const message = computed(() => {
      if (!stars.value) return `Mit ${neededToPass(props.total)} Tönen bekommst du einen Stern.`;
      if (props.unlocked) return `Lektion ${props.index + 2} ist jetzt frei.`;
      return props.index === LESSONS.length - 1 ? 'Das war die letzte Lektion.' : '';
    });
    return { stars, message };
  },
  template: `
    <div class="split">
      <div role="status">
        <div class="brand">Lektion {{ index + 1 }}</div>
        <h1>{{ stars ? 'Geschafft!' : 'Fast geschafft!' }}</h1>
        <StarRow class="large" :count="stars" />
        <p>{{ right }} von {{ total }} Tönen auf Anhieb richtig. {{ message }}</p>
      </div>
      <div class="buttons">
        <button v-if="stars && nextOpen" type="button" @click="$emit('lesson', index + 1)">Weiter zu Lektion {{ index + 2 }}</button>
        <button type="button" :class="{ plain: stars && nextOpen }" @click="$emit('lesson', index)">Noch einmal spielen</button>
        <button type="button" class="plain" @click="$emit('overview')">Zur Übersicht</button>
      </div>
    </div>`,
};
