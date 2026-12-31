# M1: Microphone test

## 0. Read first
1. `docs/status.md`, decisions 0015–0019, `docs/architecture/note-recognition.md`.
2. Mockups (binding for layout and texts): `plans/M1-mockups/screens.png`, `plans/M1-mockups/special-cases.png`.
3. Baseline: working tree clean, `npm run check` green.

## 1. Decisions (binding)
| Topic | Decision |
|---|---|
| Purpose | Find out whether the owner's iPhone recognises single piano tones (0015) |
| Look | Mockups approved by the owner on 2026-12-31; landscape and light only (0017) |
| Technology | ES modules and Vue, no build step, no TypeScript (0018) |
| Hosting | GitHub Pages through GitHub Actions; the owner switched the source |

## 2. Target state
The page opens the microphone after a tap and shows the played tone as name, on the staff and on the keys, with frequency, certainty and the last tones. Blocked microphone and upright phone have their own views.

## 3. Steps
1. Pure modules for notes, pitch and note starts.
2. Microphone and Vue views.
3. Manifest, icons, service worker.
4. Deploy job.

## 4. Tests
- Unit: note names, all tones A1–C8 at 44.1 and 48 kHz, speech filter, noise, melody without duplicates, repeated key, service worker file list.
- Browser: melody through the fake microphone, blocked microphone, upright phone, offline start.

## 5. Docs
Architecture index with two topic files, glossary, README, status.

## 6. Acceptance
- [x] `npm run check` green
- [x] Checked in the running app
- [x] Docs and `docs/status.md` updated in the same commit
- [ ] The owner has tried it on the iPhone at the keyboard
