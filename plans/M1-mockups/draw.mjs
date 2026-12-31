// Draws the M1 mockups. Run: node plans/M1-mockups/draw.mjs (needs Playwright and a font with U+1D11E).
import { createRequire } from 'node:module';
import { writeFileSync } from 'node:fs';
import { dirname } from 'node:path';
import { fileURLToPath } from 'node:url';

const { chromium } = createRequire(import.meta.url)('playwright');
const OUT = dirname(fileURLToPath(import.meta.url));

const css = `
[data-theme=light]{--bg:#EFF1EE;--surface:#FFFFFF;--text:#1A1D1B;--muted:#59615C;--line:#CDD3CE;--accent:#1B6B50;--on-accent:#FFFFFF;--felt:#A52A3C;--ivory:#FFFFFF;--ebony:#1A1D1B;--hit:#BFE3D3}
[data-theme=dark]{--bg:#121513;--surface:#1D211F;--text:#E9ECE9;--muted:#9DA7A1;--line:#39403C;--accent:#62C49F;--on-accent:#0E1512;--felt:#B83A4D;--ivory:#DDE1DD;--ebony:#0B0D0C;--hit:#62C49F}
*{box-sizing:border-box;margin:0}
body{display:flex;gap:28px;padding:28px;background:#8B928E;font:17px/1.45 system-ui,"Liberation Sans",sans-serif;width:max-content}
figure{width:390px}figcaption{color:#fff;font-size:16px;font-weight:600;margin-bottom:10px}
.phone{height:760px;border-radius:36px;overflow:hidden;background:var(--bg);color:var(--text);display:flex;flex-direction:column;padding:30px 0 0}
header{padding:0 24px;font-weight:700;font-size:19px}
.body{flex:1;padding:22px 24px;display:flex;flex-direction:column}
h2{font-size:30px;line-height:1.18;letter-spacing:-.01em;margin-bottom:14px;text-wrap:balance}
p{color:var(--muted)}p+p{margin-top:12px}
.btn{margin-top:auto;background:var(--accent);color:var(--on-accent);border-radius:14px;padding:16px;text-align:center;font-weight:700;font-size:18px}
.btn.plain{background:none;color:var(--text);border:1.5px solid var(--line)}
.status{display:flex;align-items:center;gap:10px;color:var(--muted);font-size:16px}
.dot{width:11px;height:11px;border-radius:50%;background:var(--accent)}
.level{flex:1;height:6px;border-radius:3px;background:var(--line);overflow:hidden}.level i{display:block;height:100%;background:var(--accent)}
.note{display:flex;align-items:center;margin-top:16px;min-height:190px}
.big{font-size:132px;line-height:1;font-weight:700;width:128px;text-align:center}
.wait{font-size:30px;font-weight:700;line-height:1.2}
.measure{text-align:center;font-size:16px;color:var(--muted);min-height:24px}
.heard{margin-top:auto;font-size:16px;color:var(--muted)}
.heard div{display:flex;gap:18px;font-size:23px;font-weight:700;color:var(--text);margin-top:4px;min-height:34px}
.keys{display:block;width:100%}
ol{padding-left:22px;color:var(--text)}li{margin:10px 0}
`;

/** Staff with treble clef; `step` counts white keys above middle C, null = no note. */
function staff(step) {
  const y = (s) => 118 - s * 7; // E4 (step 2) sits on the lowest line at y=104
  const lines = [2, 4, 6, 8, 10].map((s) => `<path d="M6 ${y(s)}H208" stroke="var(--muted)" stroke-width="1.4"/>`).join('');
  const note = step === null ? '' : `
    ${step === 0 ? `<path d="M124 ${y(0)}h36" stroke="var(--muted)" stroke-width="1.4"/>` : ''}
    <ellipse cx="142" cy="${y(step)}" rx="9.5" ry="7" transform="rotate(-18 142 ${y(step)})" fill="var(--accent)"/>
    <path d="M150.5 ${y(step) - 2}V${y(step) - 46}" stroke="var(--accent)" stroke-width="2.2"/>`;
  return `<svg viewBox="0 0 214 150" width="214">${lines}<text x="12" y="104" font-family="FreeSerif" font-size="76" fill="var(--text)">𝄞</text>${note}</svg>`;
}

/** One octave from middle C to the next C; `hit` = index of the pressed white key. */
function keys(hit) {
  const w = 390 / 8;
  const white = [...'CDEFGAHC'].map((n, i) => `
    <rect x="${i * w + 1}" y="8" width="${w - 2}" height="186" rx="4" fill="${i === hit ? 'var(--hit)' : 'var(--ivory)'}" stroke="var(--line)"/>
    <text x="${(i + 0.5) * w}" y="178" text-anchor="middle" font-size="17" font-weight="${i === hit ? 700 : 400}" fill="#1A1D1B">${n}</text>`).join('');
  const black = [1, 2, 4, 5, 6].map((i) => `<rect x="${i * w - 15}" y="8" width="30" height="112" rx="3" fill="var(--ebony)"/>`).join('');
  return `<svg class="keys" viewBox="0 0 390 206"><rect width="390" height="8" fill="var(--felt)"/>${white}${black}</svg>`;
}

const phone = (caption, theme, body, foot = '') =>
  `<figure><figcaption>${caption}</figcaption><div class="phone" data-theme="${theme}"><header>Piano</header><div class="body">${body}</div>${foot}</div></figure>`;

const listen = (level, note, measure, heard) => `
  <div class="status"><span class="dot"></span>Ich höre zu<span class="level"><i style="width:${level}%"></i></span></div>
  ${note}<div class="measure">${measure}</div>
  <div class="heard">Zuletzt gehört<div>${heard.map((n) => `<span>${n}</span>`).join('')}</div></div>`;

const start = `<h2>Hört dein Handy das Klavier?</h2>
  <p>Leg das Handy auf dein Keyboard. Stell den Klang „Piano“ ein und mach die Lautsprecher an.</p>
  <p>Der Ton wird nur auf deinem Handy ausgewertet. Nichts wird gespeichert oder verschickt.</p>
  <div class="btn">Mikrofon einschalten</div>`;
const waiting = listen(6, `<div class="note"><div class="wait">Spiel eine einzelne Taste.</div></div>`, '', ['–']);
const heardE = listen(62, `<div class="note"><div class="big">E</div>${staff(2)}</div>`, '330 Hz, sicher erkannt', ['C', 'D', 'E']);
const denied = `<h2>Das Mikrofon ist gesperrt</h2>
  <p>So erlaubst du es in Safari:</p>
  <ol><li>Tippe links in der Adressleiste auf das Seitenmenü.</li><li>Öffne die Website-Einstellungen.</li><li>Stell „Mikrofon“ auf „Erlauben“.</li></ol>
  <div class="btn">Noch einmal versuchen</div>`;

const page = (phones) => `<!doctype html><html lang="de"><meta charset="utf-8"><style>${css}</style><body>${phones.join('')}</body></html>`;
const sheets = {
  'light': [phone('1. Start', 'light', start), phone('2. Warten auf einen Ton', 'light', waiting, keys(-1)), phone('3. Ton erkannt', 'light', heardE, keys(2))],
  'dark-and-blocked': [phone('Dunkel: Ton erkannt', 'dark', heardE, keys(2)), phone('Mikrofon gesperrt', 'light', denied)],
};

const browser = await chromium.launch();
const tab = await browser.newPage({ deviceScaleFactor: 2 });
for (const [name, phones] of Object.entries(sheets)) {
  await tab.setContent(page(phones));
  writeFileSync(`${OUT}/${name}.png`, await tab.locator('body').screenshot());
}
await browser.close();
