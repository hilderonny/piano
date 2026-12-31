# Overview

`app/` is published as it is (0014, 0018); no file is generated during deploy.

| Path | Role |
|---|---|
| `app/src/main.js` | root Vue component: chooses the view, start, result and error pages, registers the service worker |
| `app/src/lesson-view.js`, `test-view.js` | running lesson, microphone test |
| `app/src/lesson-run.js`, `lessons.js` | pure rules of a lesson pass (0020), lesson contents |
| `app/src/use-listening.js` | reactive microphone state, measuring loop, reports played notes |
| `app/src/piano-keys.js`, `note-staff.js`, `note-row.js` | display components, take MIDI numbers |
| `app/src/notes.js`, `pitch-detector.js`, `note-tracker.js` | pure logic, no browser API |
| `app/src/microphone.js` | the only module that touches microphone and Web Audio |
| `app/src/vendor/` | Vue browser build and licence; update by copying `dist/vue.esm-browser.prod.js` from the npm package |
| `scripts/` | dev server, icon rendering, drawing of the clef path |

- `app/sw.js` is network first with a cache fallback, so no version number needs a bump. A new file in `app/` must be added to its `ASSETS` (tested).
- `tests/unit/` runs in Node. `tests/e2e/` drives Chromium, whose fake microphone plays a generated WAV file. `SHOT=<folder> npm run test:e2e` saves screenshots.
- `.github/workflows/check.yml` deploys after a green check on `main`.
