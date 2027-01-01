// Stars and unlocking. Pure: every function returns new data. Saved by storage.js.
import { LESSONS } from './lessons.js';

const SHARES = [0.9, 0.95, 1]; // share of notes right at the first try for 1, 2, 3 stars

export const emptyProgress = () => ({ version: 1, postureSeen: false, stars: {} });

export const starsFor = (right, total) => SHARES.filter((share) => right >= share * total).length;

/** Fewest notes right at the first try that earn a star and unlock the next lesson. */
export const neededToPass = (total) => Math.ceil(SHARES[0] * total);

export const starsOf = (progress, index) => progress.stars[LESSONS[index].id] ?? 0;

/** Keeps the best result; a worse pass takes nothing away. */
export const recordStars = (progress, index, stars) =>
  stars > starsOf(progress, index) ? { ...progress, stars: { ...progress.stars, [LESSONS[index].id]: stars } } : progress;

/** The first lesson is open; each other one opens with a star in the lesson before. Earned stars stay playable. */
export const isUnlocked = (progress, index) =>
  index < LESSONS.length && (index === 0 || starsOf(progress, index - 1) > 0 || starsOf(progress, index) > 0);

/** The first open lesson without a star, or -1. */
export const nextLesson = (progress) => LESSONS.findIndex((_, index) => isUnlocked(progress, index) && starsOf(progress, index) === 0);

/** Reads saved text; anything damaged or unknown is dropped. */
export function parseProgress(text) {
  let data;
  try {
    data = JSON.parse(text);
  } catch {
    return emptyProgress();
  }
  if (data?.version !== 1) return emptyProgress();
  const stars = Object.fromEntries(LESSONS.map(({ id }) => [id, data.stars?.[id]]).filter(([, n]) => [1, 2, 3].includes(n)));
  return { version: 1, postureSeen: data.postureSeen === true, stars };
}
