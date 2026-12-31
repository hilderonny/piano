import { test } from 'node:test';
import assert from 'node:assert/strict';
import { shot, withApp } from '../helpers/app-page.mjs';

test('microphone test: played tones appear by name, on staff and keys', async () => {
  await withApp({ melody: [60, 64, 67, 66, 59] }, async (page) => {
    await page.getByRole('button', { name: 'Mikrofon testen' }).click();
    await page.getByText('Klingt 1 Oktave tiefer').waitFor({ timeout: 15000 });
    assert.deepEqual(await page.locator('.heard span').allTextContents(), ['C', 'E', 'G', 'Fis', 'H']);
    assert.equal(await page.locator('.big').textContent(), 'H');
    assert.equal(await page.locator('.white.pressed').textContent(), 'H');
    assert.equal(await page.locator('.staff ellipse').count(), 1);
    await shot(page, 'test');
    await page.getByRole('button', { name: 'Beenden' }).click();
    await page.getByRole('button', { name: 'Lektion starten' }).waitFor();
  });
});

test('a blocked microphone shows how to allow it', async () => {
  await withApp({}, async (page) => {
    await shot(page, 'start');
    await page.evaluate(() => {
      navigator.mediaDevices.getUserMedia = async () => {
        throw new DOMException('denied', 'NotAllowedError');
      };
    });
    await page.getByRole('button', { name: 'Lektion starten' }).click();
    await page.getByRole('heading', { name: 'Das Mikrofon ist gesperrt' }).waitFor();
    assert.ok(await page.getByRole('button', { name: 'Noch einmal versuchen' }).isVisible());
  });
});

test('held upright, the app asks to turn the phone', async () => {
  await withApp({ viewport: { width: 390, height: 700 } }, async (page) => {
    assert.ok(await page.getByRole('heading', { name: 'Dreh dein Handy quer' }).isVisible());
    assert.ok(!(await page.locator('.wide').isVisible()));
  });
});

test('the app opens offline after the first visit', async () => {
  await withApp({}, async (page) => {
    await page.evaluate(() => navigator.serviceWorker.ready);
    await page.waitForFunction(() => navigator.serviceWorker.controller);
    await page.context().setOffline(true);
    await page.reload();
    await page.getByRole('button', { name: 'Lektion starten' }).waitFor();
  });
});
