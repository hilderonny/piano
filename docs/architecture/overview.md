# Overview

`app/` is published as it is (0014, 0018); no file is generated during deploy.

| Path | Role |
|---|---|
| `app/src/main.js` | root Vue component with all M1 views, registers the service worker |
| `app/src/use-listening.js` | reactive state and measuring loop |
| `app/src/piano-keys.js`, `note-staff.js` | display components, take a MIDI number |
| `app/src/notes.js`, `pitch-detector.js`, `note-tracker.js` | pure logic, no browser API |
| `app/src/microphone.js` | the only module that touches microphone and Web Audio |
| `app/src/vendor/` | Vue browser build and licence; update by copying `dist/vue.esm-browser.prod.js` from the npm package |
| `scripts/` | dev server, icon rendering, drawing of the clef path |

- `app/sw.js` is network first with a cache fallback, so no version number needs a bump. A new file in `app/` must be added to its `ASSETS` (tested).
- `tests/unit/` runs in Node. `tests/e2e/` drives Chromium, whose fake microphone plays a generated WAV file. `SHOT=<folder> npm run test:e2e` saves screenshots.
- `.github/workflows/check.yml` deploys after a green check on `main`.
