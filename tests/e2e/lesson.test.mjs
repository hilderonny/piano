import { test } from 'node:test';
import assert from 'node:assert/strict';
import { LESSONS } from '../../app/src/lessons.js';
import { shot, withApp } from '../helpers/app-page.mjs';

test('a lesson is played from start to result, with one wrong note', async () => {
  const [first, second, ...rest] = LESSONS[0].notes;
  await withApp({ melody: [first, second, 65, ...rest], seconds: 0.5 }, async (page) => {
    await page.getByRole('button', { name: 'Lektion starten' }).click();
    await page.getByText('Spiel ein C.').waitFor();
    await page.getByText('Das war F. Spiel ein E.').waitFor({ timeout: 10000 });
    assert.equal(await page.locator('.white.pressed').textContent(), 'E');
    assert.equal(await page.locator('.white.wrong').textContent(), 'F');
    assert.equal(await page.locator('.row .done').count(), 2);
    await shot(page, 'lesson-wrong');
    await page.getByRole('heading', { name: 'Geschafft!' }).waitFor({ timeout: 15000 });
    assert.equal(await page.locator('.score').textContent(), '15 von 16');
    await shot(page, 'result');
    await page.getByRole('button', { name: 'Noch einmal spielen' }).click();
    await page.getByText('Note 1 von 16').waitFor();
  });
});
