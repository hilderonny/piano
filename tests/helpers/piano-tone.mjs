// Artificial piano tones and WAV files for tests.
import { midiToFrequency } from '../../app/src/notes.js';

/** Repeatable noise in -1…1. */
export function createNoise(seed = 1) {
  let state = seed;
  return () => {
    state = (state * 1664525 + 1013904223) % 4294967296;
    return state / 2147483648 - 1;
  };
}

/**
 * Struck string: decaying, slightly inharmonic partials plus a short knock.
 * `lowCut` weakens everything below that frequency, like a phone microphone tuned for speech.
 */
export function pianoTone(midi, { seconds = 0.5, sampleRate = 48000, gain = 0.2, noise = 0.002, lowCut = 0 } = {}) {
  const f0 = midiToFrequency(midi);
  const random = createNoise(midi + 1);
  const partials = [];
  for (let n = 1; n <= 12; n++) {
    const frequency = n * f0 * Math.sqrt(1 + 0.0003 * n * n);
    if (frequency > sampleRate * 0.45) break;
    const cut = lowCut ? 1 / Math.sqrt(1 + (lowCut / frequency) ** 4) : 1;
    partials.push({ frequency, amplitude: (gain * cut) / n ** 1.2, decay: 1.5 + n * 0.6, phase: n * 1.3 });
  }
  return Float32Array.from({ length: Math.round(seconds * sampleRate) }, (_, i) => {
    const t = i / sampleRate;
    let value = random() * (noise + gain * 0.3 * Math.exp(-t * 150));
    for (const p of partials) value += p.amplitude * Math.exp(-t * p.decay) * Math.sin(2 * Math.PI * p.frequency * t + p.phase);
    return value * Math.min(1, t / 0.003);
  });
}

export function concat(parts) {
  const result = new Float32Array(parts.reduce((sum, part) => sum + part.length, 0));
  let offset = 0;
  for (const part of parts) {
    result.set(part, offset);
    offset += part.length;
  }
  return result;
}

/** 16-bit mono WAV. */
export function toWav(samples, sampleRate = 48000) {
  const buffer = Buffer.alloc(44 + samples.length * 2);
  buffer.write('RIFF', 0);
  buffer.writeUInt32LE(36 + samples.length * 2, 4);
  buffer.write('WAVEfmt ', 8);
  buffer.writeUInt32LE(16, 16);
  buffer.writeUInt16LE(1, 20);
  buffer.writeUInt16LE(1, 22);
  buffer.writeUInt32LE(sampleRate, 24);
  buffer.writeUInt32LE(sampleRate * 2, 28);
  buffer.writeUInt16LE(2, 32);
  buffer.writeUInt16LE(16, 34);
  buffer.write('data', 36);
  buffer.writeUInt32LE(samples.length * 2, 40);
  samples.forEach((s, i) => buffer.writeInt16LE(Math.round(Math.max(-1, Math.min(1, s)) * 32767), 44 + i * 2));
  return buffer;
}
