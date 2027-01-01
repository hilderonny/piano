// Opens the real app in Chromium; the fake microphone can play artificial tones.
import assert from 'node:assert/strict';
import { mkdtempSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { chromium } from 'playwright';
import { serve } from '../../scripts/serve.mjs';
import { concat, pianoTone, toWav } from './piano-tone.mjs';

/** @param {{progress?: object | null, melody?: number[], seconds?: number, viewport?: {width: number, height: number}}} options
 *   progress: saved data, null = first start; melody plays once after a second of silence */
export async function withApp({ progress = { version: 1, postureSeen: true, stars: {} }, melody, seconds = 0.6, viewport = { width: 844, height: 340 } }, run) {
  const folder = mkdtempSync(join(tmpdir(), 'piano-'));
  const args = [];
  if (melody) {
    const file = join(folder, 'melody.wav');
    const silence = new Float32Array(48000);
    writeFileSync(file, toWav(concat([silence, ...melody.map((midi) => pianoTone(midi, { seconds })), silence])));
    args.push('--use-fake-device-for-media-stream', '--use-fake-ui-for-media-stream', `--use-file-for-fake-audio-capture=${file}%noloop`);
  }
  const server = await serve(0);
  const browser = await chromium.launch({ args });
  try {
    const page = await browser.newPage({ viewport });
    const errors = [];
    page.on('pageerror', (error) => errors.push(error.message));
    // Only for the first load, so a reload shows what the app saved.
    if (progress) await page.addInitScript((text) => localStorage.getItem('piano.progress') ?? localStorage.setItem('piano.progress', text), JSON.stringify(progress));
    await page.goto(`http://localhost:${server.address().port}/piano/`);
    await run(page);
    assert.deepEqual(errors, []);
  } finally {
    await browser.close();
    server.close();
    rmSync(folder, { recursive: true });
  }
}

/** Saves a screenshot when SHOT names a folder. */
export const shot = (page, name) => (process.env.SHOT ? page.screenshot({ path: `${process.env.SHOT}/${name}.png` }) : undefined);
