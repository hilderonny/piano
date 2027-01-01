// The running lesson: the next note on staff and keys, its finger, and what went wrong.
import { computed } from './vendor/vue.esm-browser.prod.js';
import { fingerFor } from './lessons.js';
import { NoteRow } from './note-row.js';
import { LOWEST, noteName } from './notes.js';
import { PianoKeys } from './piano-keys.js';

export const LessonView = {
  components: { NoteRow, PianoKeys },
  props: { title: { type: String, required: true }, run: { type: Object, required: true }, showKey: { type: Boolean, required: true } },
  emits: ['close'],
  setup(props) {
    const next = computed(() => props.run.notes[props.run.index]);
    // Any octave counts, so a wrong key is shown in the octave of the lesson.
    const wrong = computed(() => (props.run.wrong === null ? null : LOWEST + (props.run.wrong % 12)));
    const revealed = computed(() => props.showKey || wrong.value !== null);
    const finger = computed(() => (revealed.value ? fingerFor(next.value) : null));
    return { next, wrong, revealed, finger, noteName };
  },
  template: `
    <div class="listening">
      <div class="task">
        <div>
          <b>{{ title }}</b>
          <div class="small">Note {{ run.index + 1 }} von {{ run.notes.length }}</div>
          <div class="say" :class="{ bad: wrong !== null }" role="status">
            <template v-if="wrong !== null">Das war {{ noteName(wrong) }}. </template>{{ revealed ? 'Spiel ein ' + noteName(next) + '.' : 'Spiel die grüne Note.' }}
          </div>
          <div v-if="finger" class="small">{{ finger.number }}, {{ finger.name }}</div>
        </div>
        <NoteRow :notes="run.notes" :index="run.index" :missed="run.missed" />
      </div>
      <PianoKeys :pressed="revealed ? next : null" :wrong="wrong" :finger="finger?.number" />
      <button type="button" class="close" aria-label="Beenden" @click="$emit('close')">×</button>
    </div>`,
};
