// The real app in Chromium; the fake microphone plays a WAV file with artificial piano tones.
import { after, before, test } from 'node:test';
import assert from 'node:assert/strict';
import { mkdtempSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { chromium } from 'playwright';
import { serve } from '../../scripts/serve.mjs';
import { concat, pianoTone, toWav } from '../helpers/piano-tone.mjs';

const LANDSCAPE = { width: 844, height: 340 };
let server;
let url;
let folder;

before(async () => {
  server = await serve(0);
  url = `http://localhost:${server.address().port}/piano/`;
  folder = mkdtempSync(join(tmpdir(), 'piano-'));
});
after(() => {
  server.close();
  rmSync(folder, { recursive: true });
});

async function withPage({ args = [], viewport = LANDSCAPE }, run) {
  const browser = await chromium.launch({ args });
  try {
    const page = await browser.newPage({ viewport });
    const errors = [];
    page.on('pageerror', (error) => errors.push(error.message));
    await page.goto(url);
    await run(page);
    assert.deepEqual(errors, []);
  } finally {
    await browser.close();
  }
}

test('played tones appear by name, on staff and keys', async () => {
  const file = join(folder, 'melody.wav');
  const melody = [60, 64, 67, 66, 59].map((midi) => pianoTone(midi, { seconds: 0.6 }));
  writeFileSync(file, toWav(concat([new Float32Array(48000), ...melody, new Float32Array(48000)])));
  const args = ['--use-fake-device-for-media-stream', '--use-fake-ui-for-media-stream', `--use-file-for-fake-audio-capture=${file}%noloop`];
  await withPage({ args }, async (page) => {
    await page.getByRole('button', { name: 'Mikrofon einschalten' }).click();
    await page.getByText('Klingt 1 Oktave tiefer').waitFor({ timeout: 15000 });
    assert.deepEqual(await page.locator('.heard span').allTextContents(), ['C', 'E', 'G', 'Fis', 'H']);
    assert.equal(await page.locator('.big').textContent(), 'H');
    assert.equal(await page.locator('.white.pressed').textContent(), 'H');
    assert.equal(await page.locator('.staff ellipse').count(), 1);
    if (process.env.SHOT) await page.screenshot({ path: `${process.env.SHOT}/heard.png` });
  });
});

test('a blocked microphone shows how to allow it', async () => {
  await withPage({}, async (page) => {
    if (process.env.SHOT) await page.screenshot({ path: `${process.env.SHOT}/start.png` });
    await page.evaluate(() => {
      navigator.mediaDevices.getUserMedia = async () => {
        throw new DOMException('denied', 'NotAllowedError');
      };
    });
    await page.getByRole('button', { name: 'Mikrofon einschalten' }).click();
    await page.getByRole('heading', { name: 'Das Mikrofon ist gesperrt' }).waitFor();
    assert.ok(await page.getByRole('button', { name: 'Noch einmal versuchen' }).isVisible());
  });
});

test('held upright, the app asks to turn the phone', async () => {
  await withPage({ viewport: { width: 390, height: 700 } }, async (page) => {
    assert.ok(await page.getByRole('heading', { name: 'Dreh dein Handy quer' }).isVisible());
    assert.ok(!(await page.locator('.wide').isVisible()));
  });
});

test('the app opens offline after the first visit', async () => {
  await withPage({}, async (page) => {
    await page.evaluate(() => navigator.serviceWorker.ready);
    await page.waitForFunction(() => navigator.serviceWorker.controller);
    await page.context().setOffline(true);
    await page.reload();
    await page.getByRole('button', { name: 'Mikrofon einschalten' }).waitFor();
  });
});
