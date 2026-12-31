// Vue state of the microphone test: which view is shown and what was heard.
import { onBeforeUnmount, reactive } from './vendor/vue.esm-browser.prod.js';
import { isBlocked, openMicrophone } from './microphone.js';
import { frequencyToMidi } from './notes.js';
import { createNoteTracker } from './note-tracker.js';
import { detectPitch, levelOf } from './pitch-detector.js';

const INTERVAL_MS = 30;
const HEARD_COUNT = 5;
const SURE_CLARITY = 0.95;

/** Level bar: -60 dB → 0 %, -10 dB → 100 %. */
const levelPercent = (level) => Math.max(0, Math.min(100, (20 * Math.log10(level || 1e-6) + 60) * 2));

export function useListening() {
  const state = reactive({
    view: 'start', // start | listening | blocked | unavailable
    level: 0,
    note: null, // { midi, frequency, clarity, sure }
    heard: [], // [{ id, midi }], newest last
  });
  let microphone = null;
  let wakeLock = null;
  let frame = 0;
  let opening = false;

  function listen() {
    const tracker = createNoteTracker();
    let last = -Infinity;
    let id = 0;
    const step = (time) => {
      frame = requestAnimationFrame(step);
      if (time - last < INTERVAL_MS) return;
      last = time;
      const samples = microphone.read();
      const level = levelOf(samples);
      const pitch = detectPitch(samples, microphone.sampleRate);
      state.level = levelPercent(level);
      const midi = tracker.push({ pitch, level, time });
      // Right after the key stroke the pitch is still blurred: keep the clearest measurement of the note.
      const clearer = pitch && state.note && pitch.clarity > state.note.clarity && frequencyToMidi(pitch.frequency) === state.note.midi;
      if (midi === null && !clearer) return;
      const { frequency, clarity } = pitch;
      state.note = { midi: midi ?? state.note.midi, frequency: Math.round(frequency), clarity, sure: clarity >= SURE_CLARITY };
      if (midi === null) return;
      state.heard = [...state.heard, { id: id++, midi }].slice(-HEARD_COUNT);
    };
    frame = requestAnimationFrame(step);
  }

  function stop(view) {
    cancelAnimationFrame(frame);
    microphone?.close();
    microphone = null;
    wakeLock?.release().catch(() => {});
    wakeLock = null;
    state.view = view;
  }

  /** The phone lies untouched while playing, so keep the screen on. */
  async function keepAwake() {
    wakeLock = (await navigator.wakeLock?.request('screen').catch(() => null)) ?? null;
  }

  async function start() {
    if (opening || microphone) return;
    opening = true;
    try {
      microphone = await openMicrophone(() => stop('start'));
      Object.assign(state, { view: 'listening', level: 0, note: null, heard: [] });
      keepAwake();
      listen();
    } catch (error) {
      state.view = isBlocked(error) ? 'blocked' : 'unavailable';
    } finally {
      opening = false;
    }
  }

  // Locking the phone or switching apps suspends audio and drops the wake lock.
  const onVisible = () => {
    if (document.visibilityState !== 'visible' || !microphone) return;
    microphone.resume();
    keepAwake();
  };
  document.addEventListener('visibilitychange', onVisible);
  onBeforeUnmount(() => {
    document.removeEventListener('visibilitychange', onVisible);
    stop('start');
  });

  return { state, start };
}
