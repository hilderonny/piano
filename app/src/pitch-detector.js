// Pitch of a single tone with the McLeod Pitch Method (normalised square difference). Pure.
const MIN_FREQUENCY = 55;
const MAX_FREQUENCY = 4500; // above C8; a lower limit would report higher keys an octave too low
const PEAK_RATIO = 0.9; // the first peak this close to the highest one wins, which avoids octave errors

/** Samples `detectPitch` needs: a comparison window plus the longest period. */
export const WINDOW_SIZE = 4096;

/** Root mean square of the newest `count` samples. */
export function levelOf(samples, count = 1024) {
  let sum = 0;
  for (let i = samples.length - count; i < samples.length; i++) sum += samples[i] * samples[i];
  return Math.sqrt(sum / count);
}

/**
 * @param {Float32Array} samples at least WINDOW_SIZE long; the newest WINDOW_SIZE samples are used
 * @param {number} sampleRate
 * @returns {{frequency: number, clarity: number} | null} clarity 0–1, null without a periodic signal
 */
export function detectPitch(samples, sampleRate) {
  const start = samples.length - WINDOW_SIZE;
  const maxLag = Math.ceil(sampleRate / MIN_FREQUENCY) + 1;
  const minLag = Math.floor(sampleRate / MAX_FREQUENCY);
  const length = WINDOW_SIZE - maxLag - 1;

  const nsdf = new Float32Array(maxLag + 1);
  let energyA = 0;
  for (let i = 0; i < length; i++) energyA += samples[start + i] ** 2;
  if (energyA === 0) return null;
  let energyB = energyA;
  for (let lag = 0; lag <= maxLag; lag++) {
    let product = 0;
    for (let i = 0; i < length; i++) product += samples[start + i] * samples[start + i + lag];
    nsdf[lag] = (2 * product) / (energyA + energyB || 1);
    energyB += samples[start + lag + length] ** 2 - samples[start + lag] ** 2;
  }

  // One candidate per positive hump, skipping the hump around lag 0.
  const peaks = [];
  let lag = 1;
  while (lag < maxLag && nsdf[lag] > 0) lag++;
  let best = 0;
  for (; lag < maxLag; lag++) {
    if (nsdf[lag] > 0) {
      if (lag >= minLag && nsdf[lag] > nsdf[lag - 1] && nsdf[lag] >= nsdf[lag + 1] && (!best || nsdf[lag] > nsdf[best])) best = lag;
    } else if (best) {
      peaks.push(best);
      best = 0;
    }
  }
  if (best) peaks.push(best);
  if (!peaks.length) return null;

  const highest = Math.max(...peaks.map((p) => nsdf[p]));
  const peak = peaks.find((p) => nsdf[p] >= PEAK_RATIO * highest);
  const [left, middle, right] = [nsdf[peak - 1], nsdf[peak], nsdf[peak + 1]];
  const curve = left - 2 * middle + right;
  const shift = curve ? (left - right) / (2 * curve) : 0;
  return { frequency: sampleRate / (peak + shift), clarity: Math.min(1, middle - ((left - right) * shift) / 4) };
}
