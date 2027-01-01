// Draws the M3 mockups with the app's real stylesheet. Run: node plans/M3-mockups/draw.mjs
import { readFileSync, writeFileSync } from 'node:fs';
import { chromium } from 'playwright';

const read = (path) => readFileSync(new URL(path, import.meta.url), 'utf8');
const CLEF = read('../../app/src/note-staff.js').match(/CLEF = '([^']+)'/)[1];

const css = `${read('../../app/styles.css').replaceAll('100dvh', '100%').replaceAll('47dvh', '160px')}
:root{--star:#C98A12}
body{display:flex;flex-direction:column;gap:24px;padding:28px;background:#8B928E;width:max-content}
figcaption{color:#fff;font-size:18px;font-weight:600;margin-bottom:8px}
.phone{width:844px;height:340px;border-radius:28px;overflow:hidden;background:var(--bg);position:relative}
.split{height:100%}
.posture{height:100%;display:grid;grid-template-columns:1fr 330px;gap:34px;padding:18px 56px 0;align-items:center}
.posture ul{padding-left:20px;margin-bottom:16px}.posture li{margin:4px 0}
.posture button{padding:13px 26px}
.posture svg{align-self:end;display:block}
.overview{height:100%;padding:24px 56px;display:flex;flex-direction:column}
.top{display:flex;justify-content:space-between;align-items:baseline}
.top h1{margin:0}.links{display:flex;gap:22px;font-size:16px;font-weight:700;color:var(--accent)}
.path{flex:1;display:grid;grid-template-columns:repeat(5,1fr);gap:12px;align-items:stretch;margin-top:20px}
.tile{border-radius:14px;background:#fff;border:1.5px solid var(--line);padding:16px 12px;display:flex;flex-direction:column}
.tile b{font-size:34px;line-height:1}.tile span{margin-top:10px;font-weight:700;line-height:1.25;font-size:16px}
.tile .foot{margin-top:auto;font-size:16px}
.tile.next{background:var(--accent);border-color:var(--accent);color:#fff}
.tile.locked{background:none;color:var(--muted)}.tile.locked span{font-weight:400}
.stars{letter-spacing:2px;font-size:22px;color:var(--star)}.stars i{font-style:normal;color:var(--line)}
.stars.large{font-size:58px;line-height:1;margin:2px 0 10px}
.say{margin-top:10px;min-height:0}
.finger-name{color:var(--muted);font-size:16px;margin-top:2px}
.white{position:relative}.white em{position:absolute;bottom:38px;width:32px;height:32px;border-radius:50%;background:var(--accent);color:#fff;font-style:normal;font-weight:700;display:grid;place-items:center}
.white.next{background:var(--pressed);font-weight:700}
button.plain{background:none;color:var(--text);border:1.5px solid var(--line)}
.buttons{display:grid;gap:12px}
`;

const y = (step) => 104 - step * 7;
function row(steps, current) {
  const x = (i) => 92 + i * 60;
  const lines = [2, 4, 6, 8, 10].map((s) => `<path d="M4 ${y(s)}H562" stroke="var(--muted)" stroke-width="1.4"/>`).join('');
  const notes = steps.map((s, i) => {
    const color = i === current ? 'var(--accent)' : i < current ? 'var(--line)' : 'var(--text)';
    return `${i === current ? `<rect x="${x(i) - 25}" y="14" width="50" height="104" rx="10" fill="var(--pressed)" opacity=".55"/>` : ''}
      ${s === 0 ? `<path d="M${x(i) - 17} ${y(0)}h34" stroke="var(--muted)" stroke-width="1.4"/>` : ''}
      <ellipse cx="${x(i)}" cy="${y(s)}" rx="9.5" ry="7" transform="rotate(-18 ${x(i)} ${y(s)})" fill="${color}"/><path d="M${x(i) + 8.5} ${y(s) - 2}v-44" stroke="${color}" stroke-width="2.2"/>
      ${i < current ? `<path d="M${x(i) - 4.5} 124l3 3.5l6-7" fill="none" stroke="var(--accent)" stroke-width="2"/>` : ''}`;
  }).join('');
  return `<svg class="row" viewBox="0 0 566 134">${lines}<path d="${CLEF}" transform="translate(32 76)" fill="var(--text)"/>${notes}</svg>`;
}

function keys(next) {
  const white = [...'CDEFGAHCDEFGAHC'].map((n, i) => `<div class="white ${i === next ? 'next' : ''}">${i === next ? `<em>${i + 1}</em>` : ''}${n}</div>`).join('');
  const black = [1, 2, 4, 5, 6, 8, 9, 11, 12, 13].map((i) => `<div class="black" style="left:${(i * 100) / 15}%"></div>`).join('');
  return `<div class="keys">${white}${black}</div>`;
}

/** Right hand seen from above, each finger on its key. */
function hand() {
  const tips = [[33, 168], [99, 104], [165, 88], [231, 102], [297, 136]];
  const white = [...'CDEFG'].map((n, i) => `<rect x="${i * 66 + 1}" y="7" width="64" height="176" fill="#fff" stroke="var(--line)"/>`).join('');
  const black = [1, 2, 4].map((i) => `<rect x="${i * 66 - 19}" y="7" width="38" height="66" rx="3" fill="var(--black-key)"/>`).join('');
  const base = [[92, 300], [122, 262], [166, 256], [210, 262], [250, 280]];
  const skin = (color, grow) => tips.map(([x, t], i) => `<path d="M${x} ${t}L${base[i][0]} ${base[i][1]}" stroke="${color}" stroke-width="${(i === 4 ? 36 : 42) + grow}" stroke-linecap="round"/>`).join('') +
    `<path d="M112 266h132l-6 60H108z" fill="${color}" stroke="${color}" stroke-width="${30 + grow}" stroke-linejoin="round"/>`;
  const numbers = tips.map(([x, t], i) => `<circle cx="${x}" cy="${t}" r="15" fill="var(--accent)"/><text x="${x}" y="${t + 6}" text-anchor="middle" font-size="17" font-weight="700" fill="#fff">${i + 1}</text>`).join('');
  return `<svg viewBox="0 0 330 300" width="330" height="300"><rect width="330" height="7" fill="var(--felt)"/>${white}${black}${skin('#8C938F', 3)}${skin('#E3E7E3', 0)}${numbers}</svg>`;
}

const stars = (n, large = '') => `<div class="stars ${large}">${'★'.repeat(n)}<i>${'★'.repeat(3 - n)}</i></div>`;
const tile = (no, title, kind, foot) => `<div class="tile ${kind}"><b>${no}</b><span>${title}</span><div class="foot">${foot}</div></div>`;

const screens = [
  ['1. Haltung (beim ersten Start, später jederzeit)', `<div class="posture"><div><h1>So liegt deine Hand richtig</h1><ul><li>Sitz aufrecht, die Schultern sind locker.</li><li>Runde die Finger, als würdest du einen Ball halten.</li><li>Jeder Finger bleibt auf seiner Taste. Der Daumen hat die Nummer 1 und liegt auf dem C.</li></ul><button>Los geht’s</button></div>${hand()}</div>`],
  ['2. Lektionen', `<div class="overview"><div class="top"><h1>Deine Lektionen</h1><div class="links"><span>Haltung</span><span>Mikrofon testen</span></div></div><div class="path">
    ${tile(1, 'C, D und E', '', stars(3))}${tile(2, 'F und G dazu', '', stars(1))}${tile(3, 'Alle fünf Töne', 'next', 'Starten')}${tile(4, 'Große Sprünge', 'locked', 'Gesperrt')}${tile(5, 'Nur nach Noten', 'locked', 'Gesperrt')}</div></div>`],
  ['3. Lektion mit Fingernummer', `<div class="listening"><div class="task"><div><b>Lektion 3</b><div class="small">Note 4 von 20</div><div class="say">Spiel ein D.</div><div class="finger-name">2, Zeigefinger</div></div>${row([0, 1, 2, 1, 0, 2, 3, 4], 3)}</div>${keys(1)}<button class="close">×</button></div>`],
  ['4. Ergebnis', `<div class="split"><div><div class="brand">Lektion 3</div><h1>Geschafft!</h1>${stars(2, 'large')}<p>19 von 20 Tönen auf Anhieb richtig. Lektion 4 ist jetzt frei.</p></div><div class="buttons"><button>Weiter zu Lektion 4</button><button class="plain">Noch einmal spielen</button><button class="plain">Zur Übersicht</button></div></div>`],
];

const html = `<!doctype html><html lang="de"><meta charset="utf-8"><style>${css}</style><body>${screens.map(([title, body]) => `<figure><figcaption>${title}</figcaption><div class="phone">${body}</div></figure>`).join('')}</body></html>`;
const browser = await chromium.launch();
const page = await browser.newPage({ viewport: { width: 1000, height: 1700 }, deviceScaleFactor: 2 });
await page.setContent(html);
writeFileSync(new URL('screens.png', import.meta.url), await page.locator('body').screenshot());
await browser.close();
