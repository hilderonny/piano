// The only module that touches localStorage. Without storage (private mode) the app works for one visit.
import { emptyProgress, parseProgress } from './progress.js';

const KEY = 'piano.progress';

export function loadProgress() {
  try {
    return parseProgress(localStorage.getItem(KEY));
  } catch {
    return emptyProgress();
  }
}

export function saveProgress(progress) {
  try {
    localStorage.setItem(KEY, JSON.stringify(progress));
    // Safari deletes data of sites not used for a while unless it grants persistence (home screen apps).
    navigator.storage?.persist?.().catch(() => {});
  } catch {
    // Storage full or blocked: keep playing.
  }
}
