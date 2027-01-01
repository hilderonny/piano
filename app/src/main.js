import { computed, createApp, ref, shallowRef } from './vendor/vue.esm-browser.prod.js';
import { isFinished, playNote, rightAtFirstTry, startRun } from './lesson-run.js';
import { LessonView } from './lesson-view.js';
import { LESSONS } from './lessons.js';
import { OverviewView } from './overview-view.js';
import { PostureView } from './posture-view.js';
import { isUnlocked, recordStars, starsFor } from './progress.js';
import { ResultView } from './result-view.js';
import { loadProgress, saveProgress } from './storage.js';
import { TestView } from './test-view.js';
import { useListening } from './use-listening.js';

const App = {
  components: { LessonView, OverviewView, PostureView, ResultView, TestView },
  setup() {
    const progress = shallowRef(loadProgress());
    const page = ref(progress.value.postureSeen ? 'overview' : 'posture'); // shown while the microphone is off
    const mode = ref('lesson'); // lesson | test: what the open microphone is used for
    const index = ref(0);
    const lesson = computed(() => LESSONS[index.value]);
    const run = shallowRef(startRun(lesson.value.notes));
    const unlocked = ref(false); // the last pass opened the next lesson

    const update = (next) => {
      progress.value = next;
      saveProgress(next);
    };
    const finish = () => {
      const wasOpen = isUnlocked(progress.value, index.value + 1);
      update(recordStars(progress.value, index.value, starsFor(rightAtFirstTry(run.value), run.value.notes.length)));
      unlocked.value = !wasOpen && isUnlocked(progress.value, index.value + 1);
    };
    const { state, start, stop } = useListening((midi) => {
      if (mode.value !== 'lesson' || isFinished(run.value)) return;
      run.value = playNote(run.value, midi);
      if (isFinished(run.value)) finish();
    });

    const view = computed(() => {
      if (state.status !== 'listening') return state.status === 'off' ? page.value : state.status;
      if (mode.value === 'test') return 'test';
      return isFinished(run.value) ? 'result' : 'lesson';
    });
    const openLesson = (next) => {
      mode.value = 'lesson';
      index.value = next;
      run.value = startRun(lesson.value.notes);
      start(); // keeps an already open microphone
    };
    const openTest = () => {
      mode.value = 'test';
      start();
    };
    const postureDone = () => {
      page.value = 'overview';
      if (!progress.value.postureSeen) update({ ...progress.value, postureSeen: true });
    };
    const nextOpen = computed(() => isUnlocked(progress.value, index.value + 1));
    return { progress, page, index, lesson, run, unlocked, nextOpen, state, view, start, stop, openLesson, openTest, postureDone, rightAtFirstTry };
  },
  template: `
    <main class="wide">
      <LessonView v-if="view === 'lesson'" :title="'Lektion ' + (index + 1)" :run="run" :show-key="lesson.showKey" @close="stop" />
      <ResultView v-else-if="view === 'result'" :index="index" :right="rightAtFirstTry(run)" :total="run.notes.length" :next-open="nextOpen" :unlocked="unlocked" @lesson="openLesson" @overview="stop" />
      <TestView v-else-if="view === 'test'" :state="state" @close="stop" />
      <PostureView v-else-if="view === 'posture'" @done="postureDone" />
      <OverviewView v-else-if="view === 'overview'" :progress="progress" @lesson="openLesson" @test="openTest" @posture="page = 'posture'" />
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
        <button type="button" @click="start">Noch einmal versuchen</button>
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
