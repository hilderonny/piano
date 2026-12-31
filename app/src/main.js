import { computed, createApp } from './vendor/vue.esm-browser.prod.js';
import { foldIntoRange, noteName } from './notes.js';
import { NoteStaff } from './note-staff.js';
import { PianoKeys } from './piano-keys.js';
import { useListening } from './use-listening.js';

const App = {
  components: { NoteStaff, PianoKeys },
  setup() {
    const { state, start } = useListening();
    const shown = computed(() => (state.note ? foldIntoRange(state.note.midi) : null));
    const measure = computed(() => (state.note ? `${state.note.frequency} Hz, ${state.note.sure ? 'sicher' : 'unsicher'} erkannt` : ''));
    const octaveHint = computed(() => {
      const octaves = shown.value?.octaves ?? 0;
      if (!octaves) return '';
      return `Klingt ${Math.abs(octaves)} ${Math.abs(octaves) === 1 ? 'Oktave' : 'Oktaven'} ${octaves < 0 ? 'tiefer' : 'höher'}`;
    });
    return { state, start, shown, measure, octaveHint, noteName };
  },
  template: `
    <main class="wide">
      <div v-if="state.view === 'listening'" class="listening">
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
      </div>
      <div v-else class="split">
        <div v-if="state.view === 'start'">
          <div class="brand">Piano</div>
          <h1>Hört dein Handy das Klavier?</h1>
          <p>Leg das Handy quer auf dein Keyboard. Stell den Klang „Piano“ ein und mach die Lautsprecher an.</p>
          <p>Der Ton wird nur auf deinem Handy ausgewertet. Nichts wird gespeichert oder verschickt.</p>
        </div>
        <div v-else-if="state.view === 'blocked'">
          <div class="brand">Piano</div>
          <h1>Das Mikrofon ist gesperrt</h1>
          <p>So erlaubst du es in Safari:</p>
          <ol>
            <li>Tippe in der Adressleiste auf das Seitenmenü.</li>
            <li>Öffne die Website-Einstellungen.</li>
            <li>Stell „Mikrofon“ auf „Erlauben“.</li>
          </ol>
        </div>
        <div v-else>
          <div class="brand">Piano</div>
          <h1>Das Mikrofon startet nicht</h1>
          <p>Schließ andere Apps, die das Mikrofon benutzen. Hilft das nicht, beende Safari ganz und öffne die Seite neu.</p>
        </div>
        <button type="button" @click="start">{{ state.view === 'start' ? 'Mikrofon einschalten' : 'Noch einmal versuchen' }}</button>
      </div>
    </main>
    <div class="turn">
      <svg width="150" height="100" viewBox="0 0 150 100" aria-hidden="true"><rect x="8" y="14" width="134" height="72" rx="12"/><path d="M20 40v20"/></svg>
      <h1>Dreh dein Handy quer</h1>
      <p>So passen Noten und Tasten auf den Bildschirm.</p>
    </div>`,
};

createApp(App).mount('#app');

if ('serviceWorker' in navigator) navigator.serviceWorker.register('./sw.js');
