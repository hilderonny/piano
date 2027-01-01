# M2: First lesson C to G

## 0. Read first
1. `docs/status.md`, decisions 0015–0020, `docs/architecture/overview.md`.
2. Mockups (binding for layout and texts): `plans/M2-mockups/screens.png`.
3. Baseline: working tree clean, `npm run check` green.

## 1. Decisions (binding)
| Topic | Decision |
|---|---|
| Look | Mockups approved by the owner on 2026-12-31 |
| Octave | The right note counts in any octave (proposed to the owner with the mockups) |
| Scope | One lesson with 16 notes; unlocking, stars and saving come in M3 |

## 2. Target state
Start page with „Lektion starten“ and „Mikrofon testen“. The lesson shows eight notes at a time, marks the next one on staff and keys, names a wrong note and ends with the number of notes right at the first try. Run state: `{ notes, index, missed, wrong }`.

## 3. Steps
1. `lesson-run.js` (pure rules) and `lessons.js` (content).
2. `use-listening.js` reports played notes; views move to `lesson-view.js` and `test-view.js`.
3. `note-row.js`, styles, service worker list.

## 4. Tests
- Unit: rules of a run, content of lesson 1.
- Browser: a whole lesson through the fake microphone with one wrong note.

## 5. Docs
Architecture overview, glossary, README, status.

## 6. Acceptance
- [x] `npm run check` green
- [x] Checked in the running app
- [x] Docs and `docs/status.md` updated in the same commit
- [x] The owner has played the lesson on the iPhone
