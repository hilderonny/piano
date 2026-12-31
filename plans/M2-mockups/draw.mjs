// Draws the M2 mockups with the app's real stylesheet. Run: node plans/M2-mockups/draw.mjs
import { readFileSync, writeFileSync } from 'node:fs';
import { chromium } from 'playwright';

const read = (path) => readFileSync(new URL(path, import.meta.url), 'utf8');
const CLEF = read('../../app/src/note-staff.js').match(/CLEF = '([^']+)'/)[1];

const css = `${read('../../app/styles.css').replaceAll('100dvh', '100%').replaceAll('47dvh', '160px')}
:root{--wrong:#F2C9CF}
body{display:flex;flex-direction:column;gap:24px;padding:28px;background:#8B928E;width:max-content}
figcaption{color:#fff;font-size:18px;font-weight:600;margin-bottom:8px}
.phone{width:844px;height:340px;border-radius:28px;overflow:hidden;background:var(--bg)}
.split{height:100%}
.lesson{height:100%;display:flex;flex-direction:column}
.task{flex:1;min-height:0;padding:14px 56px 8px;display:grid;grid-template-columns:150px 1fr;gap:26px;align-items:center}
.count{font-size:16px;color:var(--muted);margin-top:2px}
.say{font-size:22px;font-weight:700;line-height:1.2;margin-top:14px;min-height:54px}
.say.bad{color:var(--felt)}
.row{width:100%;display:block}
.white.next{background:var(--pressed);font-weight:700}
.white.bad{background:var(--wrong);color:var(--felt);font-weight:700}
button.plain{background:none;color:var(--text);border:1.5px solid var(--line)}
.buttons{display:grid;gap:12px}
.score{font-size:64px;font-weight:700;line-height:1;margin:4px 0 8px}
`;

const y = (step) => 104 - step * 7;
/** One staff row; notes before `current` are done, `missed` lists those not right at the first try. */
function row(steps, current, missed = []) {
  const x = (i) => 92 + i * 60;
  const lines = [2, 4, 6, 8, 10].map((s) => `<path d="M4 ${y(s)}H562" stroke="var(--muted)" stroke-width="1.4"/>`).join('');
  const notes = steps.map((s, i) => {
    const color = i === current ? 'var(--accent)' : i < current ? 'var(--line)' : 'var(--text)';
    const mark = i === current ? `<rect x="${x(i) - 25}" y="14" width="50" height="104" rx="10" fill="var(--pressed)" opacity=".55"/>` : '';
    const ledger = s === 0 ? `<path d="M${x(i) - 17} ${y(0)}h34" stroke="var(--muted)" stroke-width="1.4"/>` : '';
    const done = i < current ? `<text x="${x(i)}" y="128" text-anchor="middle" font-size="14" font-weight="700" fill="${missed.includes(i) ? 'var(--felt)' : 'var(--accent)'}">${missed.includes(i) ? '•' : '✓'}</text>` : '';
    return `${mark}${ledger}<ellipse cx="${x(i)}" cy="${y(s)}" rx="9.5" ry="7" transform="rotate(-18 ${x(i)} ${y(s)})" fill="${color}"/><path d="M${x(i) + 8.5} ${y(s) - 2}v-44" stroke="${color}" stroke-width="2.2"/>${done}`;
  }).join('');
  return `<svg class="row" viewBox="0 0 566 134">${lines}<path d="${CLEF}" transform="translate(32 76)" fill="var(--text)"/>${notes}</svg>`;
}

const WHITE = [...'CDEFGAHCDEFGAHC'];
function keys(next, bad = -1) {
  const width = 100 / 15;
  const white = WHITE.map((n, i) => `<div class="white ${i === next ? 'next' : ''} ${i === bad ? 'bad' : ''}">${n}</div>`).join('');
  const black = [1, 2, 4, 5, 6, 8, 9, 11, 12, 13].map((i) => `<div class="black" style="left:${i * width}%"></div>`).join('');
  return `<div class="keys">${white}${black}</div>`;
}

const lesson = (count, say, bad, staff, keyboard) => `<div class="lesson"><div class="task">
  <div><b>Lektion 1</b><div class="count">Note ${count} von 16</div><div class="say ${bad ? 'bad' : ''}">${say}</div></div>${staff}</div>${keyboard}</div>`;
const melody = [0, 1, 2, 1, 0, 2, 3, 4];

const screens = [
  ['1. Start', `<div class="split"><div><div class="brand">Piano</div><h1>Deine ersten fünf Töne</h1><p>Du spielst C, D, E, F und G mit der rechten Hand. Das Handy zeigt dir jeden Ton und wartet, bis du ihn spielst.</p></div>
    <div class="buttons"><button>Lektion starten</button><button class="plain">Mikrofon testen</button></div></div>`],
  ['2. Nächster Ton', lesson(4, 'Spiel ein D.', false, row(melody, 3), keys(1))],
  ['3. Falscher Ton', lesson(6, 'Das war F. Spiel ein E.', true, row(melody, 5, [3]), keys(2, 3))],
  ['4. Geschafft', `<div class="split"><div><div class="brand">Lektion 1</div><h1>Geschafft!</h1><div class="score">14 von 16</div><p>Töne hast du auf Anhieb richtig gespielt.</p></div>
    <div class="buttons"><button>Noch einmal spielen</button><button class="plain">Zum Start</button></div></div>`],
];

const html = `<!doctype html><html lang="de"><meta charset="utf-8"><style>${css}</style><body>${screens.map(([title, body]) => `<figure><figcaption>${title}</figcaption><div class="phone">${body}</div></figure>`).join('')}</body></html>`;
const browser = await chromium.launch();
const page = await browser.newPage({ viewport: { width: 1000, height: 1700 }, deviceScaleFactor: 2 });
await page.setContent(html);
writeFileSync(new URL('screens.png', import.meta.url), await page.locator('body').screenshot());
await browser.close();
