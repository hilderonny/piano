// Draws the M1 mockups. Run: node plans/M1-mockups/draw.mjs (needs Playwright and a font with U+1D11E).
import { createRequire } from 'node:module';
import { writeFileSync } from 'node:fs';
import { dirname } from 'node:path';
import { fileURLToPath } from 'node:url';

const { chromium } = createRequire(import.meta.url)('playwright');
const OUT = dirname(fileURLToPath(import.meta.url));

const css = `
:root{--bg:#EFF1EE;--surface:#FFFFFF;--text:#1A1D1B;--muted:#59615C;--line:#CDD3CE;--accent:#1B6B50;--on-accent:#FFFFFF;--felt:#A52A3C;--ivory:#FFFFFF;--ebony:#1A1D1B;--hit:#BFE3D3}
*{box-sizing:border-box;margin:0}
body{display:flex;flex-direction:column;gap:24px;padding:28px;background:#8B928E;color:var(--text);font:17px/1.4 system-ui,"Liberation Sans",sans-serif;width:max-content}
figcaption{color:#fff;font-size:18px;font-weight:600;margin-bottom:8px}
/* iPhone in landscape, Safari's address bar already subtracted */
.phone{width:844px;height:340px;border-radius:28px;overflow:hidden;background:var(--bg);display:flex;flex-direction:column}
.phone.upright{width:340px;height:560px}
.body{flex:1;min-height:0;padding:18px 56px 14px}
.split{display:grid;grid-template-columns:1fr 270px;gap:44px;align-items:center;height:100%}
.brand{font-weight:700;font-size:17px;margin-bottom:12px}
h2{font-size:29px;line-height:1.15;letter-spacing:-.01em;margin-bottom:10px;text-wrap:balance}
p{color:var(--muted)}p+p{margin-top:8px}
.btn{background:var(--accent);color:var(--on-accent);border-radius:14px;padding:18px 12px;text-align:center;font-weight:700;font-size:18px}
.live{display:grid;grid-template-columns:190px 1fr 190px;gap:16px;align-items:center;height:100%}
.status{display:flex;align-items:center;gap:9px;font-weight:700}
.dot{width:11px;height:11px;border-radius:50%;background:var(--accent)}
.level{height:6px;border-radius:3px;background:var(--line);overflow:hidden;margin:10px 0}.level i{display:block;height:100%;background:var(--accent)}
.small{font-size:16px;color:var(--muted);min-height:23px}
.note{display:flex;align-items:center;justify-content:center;gap:22px}
.big{font-size:112px;line-height:1;font-weight:700}
.wait{font-size:29px;font-weight:700;line-height:1.2;text-align:center}
.heard b{display:flex;gap:14px;font-size:24px;margin-top:2px}
.keys{display:block;width:100%}
ol{padding-left:22px}li{margin:5px 0}
.turn{height:100%;display:flex;flex-direction:column;justify-content:center;align-items:center;text-align:center}
.turn svg{margin-bottom:26px}
`;

/** Staff with treble clef; `step` counts white keys above middle C, null = no note. */
function staff(step) {
  const y = (s) => 118 - s * 7; // E4 (step 2) sits on the lowest line at y=104
  const lines = [2, 4, 6, 8, 10].map((s) => `<path d="M6 ${y(s)}H208" stroke="var(--muted)" stroke-width="1.4"/>`).join('');
  const note = step === null ? '' : `
    ${step === 0 ? `<path d="M124 ${y(0)}h36" stroke="var(--muted)" stroke-width="1.4"/>` : ''}
    <ellipse cx="142" cy="${y(step)}" rx="9.5" ry="7" transform="rotate(-18 142 ${y(step)})" fill="var(--accent)"/>
    <path d="M150.5 ${y(step) - 2}V${y(step) - 46}" stroke="var(--accent)" stroke-width="2.2"/>`;
  return `<svg viewBox="0 0 214 136" width="200">${lines}<text x="12" y="104" font-family="FreeSerif" font-size="76" fill="var(--text)">𝄞</text>${note}</svg>`;
}

/** Two octaves from middle C; `hit` = index of the pressed white key. */
function keys(hit) {
  const w = 844 / 15;
  const white = [...'CDEFGAHCDEFGAHC'].map((n, i) => `
    <rect x="${i * w + 1}" y="7" width="${w - 2}" height="153" fill="${i === hit ? 'var(--hit)' : 'var(--ivory)'}" stroke="var(--line)"/>
    <text x="${(i + 0.5) * w}" y="144" text-anchor="middle" font-size="18" font-weight="${i === hit ? 700 : 400}" fill="var(--text)">${n}</text>`).join('');
  const black = [1, 2, 4, 5, 6, 8, 9, 11, 12, 13].map((i) => `<rect x="${i * w - 17}" y="7" width="34" height="92" rx="3" fill="var(--ebony)"/>`).join('');
  return `<svg class="keys" viewBox="0 0 844 160"><rect width="844" height="7" fill="var(--felt)"/>${white}${black}</svg>`;
}

const phone = (caption, body, foot = '', shape = '') =>
  `<figure><figcaption>${caption}</figcaption><div class="phone ${shape}"><div class="body">${body}</div>${foot}</div></figure>`;

const listen = (level, note, measure, heard) => `<div class="live">
  <div><div class="status"><span class="dot"></span>Ich höre zu</div><div class="level"><i style="width:${level}%"></i></div><div class="small">${measure}</div></div>
  <div class="note">${note}</div>
  <div class="heard"><span class="small">Zuletzt gehört</span><b>${heard.map((n) => `<span>${n}</span>`).join('')}</b></div></div>`;

const start = `<div class="split"><div><div class="brand">Piano</div><h2>Hört dein Handy das Klavier?</h2>
  <p>Leg das Handy quer auf dein Keyboard. Stell den Klang „Piano“ ein und mach die Lautsprecher an.</p>
  <p>Der Ton wird nur auf deinem Handy ausgewertet. Nichts wird gespeichert oder verschickt.</p></div>
  <div class="btn">Mikrofon einschalten</div></div>`;
const waiting = listen(6, '<div class="wait">Spiel eine einzelne Taste.</div>', '', ['–']);
const heardE = listen(62, `<div class="big">E</div>${staff(2)}`, '330 Hz, sicher erkannt', ['C', 'D', 'E']);
const denied = `<div class="split"><div><div class="brand">Piano</div><h2>Das Mikrofon ist gesperrt</h2>
  <p>So erlaubst du es in Safari:</p>
  <ol><li>Tippe in der Adressleiste auf das Seitenmenü.</li><li>Öffne die Website-Einstellungen.</li><li>Stell „Mikrofon“ auf „Erlauben“.</li></ol></div>
  <div class="btn">Noch einmal versuchen</div></div>`;
const upright = `<div class="turn"><svg width="150" height="100" viewBox="0 0 150 100" fill="none" stroke="var(--accent)" stroke-width="4"><rect x="8" y="14" width="134" height="72" rx="12"/><path d="M20 40v20" stroke-linecap="round"/></svg><h2>Dreh dein Handy quer</h2><p>So passen Noten und Tasten auf den Bildschirm.</p></div>`;

const page = (phones) => `<!doctype html><html lang="de"><meta charset="utf-8"><style>${css}</style><body>${phones.join('')}</body></html>`;
const sheets = {
  'screens': [phone('1. Start', start), phone('2. Warten auf einen Ton', waiting, keys(-1)), phone('3. Ton erkannt', heardE, keys(2))],
  'special-cases': [phone('Mikrofon gesperrt', denied), phone('Handy hochkant gehalten', upright, '', 'upright')],
};

const browser = await chromium.launch();
const tab = await browser.newPage({ deviceScaleFactor: 2 });
for (const [name, phones] of Object.entries(sheets)) {
  await tab.setContent(page(phones));
  writeFileSync(`${OUT}/${name}.png`, await tab.locator('body').screenshot());
}
await browser.close();
