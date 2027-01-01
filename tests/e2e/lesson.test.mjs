import { test } from 'node:test';
import assert from 'node:assert/strict';
import { LESSONS } from '../../app/src/lessons.js';
import { shot, withApp } from '../helpers/app-page.mjs';

test('from the first start through lesson 1 with one wrong note; the stars are saved', async () => {
  const [first, second, ...rest] = LESSONS[0].notes;
  await withApp({ progress: null, melody: [first, second, 65, ...rest], seconds: 0.5 }, async (page) => {
    await page.getByRole('heading', { name: 'So liegt deine Hand richtig' }).waitFor();
    await shot(page, 'posture');
    await page.getByRole('button', { name: 'Los geht’s' }).click();
    assert.equal(await page.locator('.tile:disabled').count(), 4);
    await page.getByRole('button', { name: 'Starten' }).click();
    await page.getByText('Spiel ein C.').waitFor();
    await page.getByText('1, Daumen').waitFor();
    await page.getByText('Das war F. Spiel ein E.').waitFor({ timeout: 10000 });
    assert.equal(await page.locator('.white.pressed').textContent(), '3E');
    assert.equal(await page.locator('.white.wrong').textContent(), 'F');
    await shot(page, 'lesson-wrong');
    await page.getByRole('heading', { name: 'Geschafft!' }).waitFor({ timeout: 20000 });
    await page.getByText('19 von 20 Tönen auf Anhieb richtig. Lektion 2 ist jetzt frei.').waitFor();
    await page.getByRole('img', { name: '2 von 3 Sternen' }).waitFor();
    await shot(page, 'result');
    await page.getByRole('button', { name: 'Weiter zu Lektion 2' }).click();
    await page.getByText('Lektion 2').waitFor();
    await page.reload();
    await page.getByRole('button', { name: /^2.*Starten$/ }).waitFor();
    assert.equal(await page.locator('.tile:disabled').count(), 3);
    await shot(page, 'overview');
  });
});

test('reading lesson: the key is marked only after a wrong try', async () => {
  const stars = Object.fromEntries(LESSONS.slice(0, 4).map(({ id }) => [id, 1]));
  await withApp({ progress: { version: 1, postureSeen: true, stars }, melody: [60] }, async (page) => {
    await page.getByRole('button', { name: 'Starten' }).click();
    await page.getByText('Spiel die grüne Note.').waitFor();
    assert.equal(await page.locator('.white.pressed').count(), 0);
    await page.getByText('Das war C. Spiel ein E.').waitFor({ timeout: 10000 });
    assert.equal(await page.locator('.white.pressed').textContent(), '3E');
  });
});
