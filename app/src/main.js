import { computed, createApp, ref, shallowRef } from './vendor/vue.esm-browser.prod.js';
import { isFinished, playNote, rightAtFirstTry, startRun } from './lesson-run.js';
import { LessonView } from './lesson-view.js';
import { LESSONS } from './lessons.js';
import { TestView } from './test-view.js';
import { useListening } from './use-listening.js';

const App = {
  components: { LessonView, TestView },
  setup() {
    const lesson = LESSONS[0];
    const mode = ref('lesson'); // lesson | test: what the open microphone is used for
    const run = shallowRef(startRun(lesson.notes));
    const { state, start, stop } = useListening((midi) => {
      if (mode.value === 'lesson') run.value = playNote(run.value, midi);
    });
    const view = computed(() => {
      if (state.status !== 'listening') return state.status === 'off' ? 'start' : state.status;
      if (mode.value === 'test') return 'test';
      return isFinished(run.value) ? 'result' : 'lesson';
    });
    const open = (next) => {
      mode.value = next;
      run.value = startRun(lesson.notes);
      start(); // keeps an already open microphone
    };
    return { lesson, mode, run, state, view, open, stop, rightAtFirstTry };
  },
  template: `
    <main class="wide">
      <LessonView v-if="view === 'lesson'" :title="lesson.title" :run="run" @close="stop" />
      <TestView v-else-if="view === 'test'" :state="state" @close="stop" />
      <div v-else-if="view === 'start'" class="split">
        <div>
          <div class="brand">Piano</div>
          <h1>Deine ersten fünf Töne</h1>
          <p>Du spielst C, D, E, F und G mit der rechten Hand. Das Handy zeigt dir jeden Ton und wartet, bis du ihn spielst.</p>
        </div>
        <div class="buttons">
          <button type="button" @click="open('lesson')">Lektion starten</button>
          <button type="button" class="plain" @click="open('test')">Mikrofon testen</button>
        </div>
      </div>
      <div v-else-if="view === 'result'" class="split">
        <div role="status">
          <div class="brand">{{ lesson.title }}</div>
          <h1>Geschafft!</h1>
          <div class="score">{{ rightAtFirstTry(run) }} von {{ run.notes.length }}</div>
          <p>Töne hast du auf Anhieb richtig gespielt.</p>
        </div>
        <div class="buttons">
          <button type="button" @click="open('lesson')">Noch einmal spielen</button>
          <button type="button" class="plain" @click="stop">Zum Start</button>
        </div>
      </div>
      <div v-else class="split">
        <div v-if="view === 'blocked'">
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
        <button type="button" @click="open(mode)">Noch einmal versuchen</button>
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
