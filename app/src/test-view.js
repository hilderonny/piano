// Microphone test: shows whatever is played.
import { computed } from './vendor/vue.esm-browser.prod.js';
import { NoteStaff } from './note-staff.js';
import { foldIntoRange, noteName } from './notes.js';
import { PianoKeys } from './piano-keys.js';

export const TestView = {
  components: { NoteStaff, PianoKeys },
  props: { state: { type: Object, required: true } }, // from use-listening.js
  emits: ['close'],
  setup(props) {
    const shown = computed(() => (props.state.note ? foldIntoRange(props.state.note.midi) : null));
    const measure = computed(() => {
      const { note } = props.state;
      return note ? `${note.frequency} Hz, ${note.sure ? 'sicher' : 'unsicher'} erkannt` : '';
    });
    const octaveHint = computed(() => {
      const octaves = shown.value?.octaves ?? 0;
      if (!octaves) return '';
      return `Klingt ${Math.abs(octaves)} ${Math.abs(octaves) === 1 ? 'Oktave' : 'Oktaven'} ${octaves < 0 ? 'tiefer' : 'höher'}`;
    });
    return { shown, measure, octaveHint, noteName };
  },
  template: `
    <div class="listening">
      <div class="live">
        <div>
          <div class="status"><span class="dot"></span>Ich höre zu</div>
          <div class="level"><i :style="{ transform: 'scaleX(' + state.level / 100 + ')' }"></i></div>
          <div class="small">{{ measure }}</div>
          <div v-if="octaveHint" class="small">{{ octaveHint }}</div>
        </div>
        <div v-if="shown" class="note">
          <div class="big" :class="{ long: noteName(shown.midi).length > 1 }" role="status">{{ noteName(shown.midi) }}</div>
          <NoteStaff :midi="shown.midi" />
        </div>
        <div v-else class="wait">Spiel eine einzelne Taste.</div>
        <div>
          <div class="small">Zuletzt gehört</div>
          <div class="heard"><span v-if="!state.heard.length">–</span><span v-for="note in state.heard" :key="note.id">{{ noteName(note.midi) }}</span></div>
        </div>
      </div>
      <PianoKeys :pressed="shown?.midi" />
      <button type="button" class="close" aria-label="Beenden" @click="$emit('close')">×</button>
    </div>`,
};
