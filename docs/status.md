# Status

_Read at the start of every session, updated at the end (`/close-session`). Current state only; finished detail moves to `docs/archive.md`._

## Milestones
| # | Milestone | Plan | State |
|---|---|---|---|
| M1 | Microphone test on the iPhone: show the played note (0015) | [M1-microphone-test](../plans/M1-microphone-test.md) | in progress |
| M2 | First playable lesson C to G with feedback per note | – | idea |
| M3 | Five lessons: unlocking, stars, saved progress | – | idea |
| M4 | First songs (public domain) | – | idea |
| M5 | Link the project from hilderonny.github.io (separate session, 0008) | – | idea |
| M6 | Later: rhythm, larger range, left hand, chords, statistics, weak-note practice | – | idea |
| LL | Lessons learned: compare with the template, carry improvements back (agenda: `docs/lessons-learned.md`) | – | idea |

Only work list, every idea a row, in order (0005); `LL` stays last (0006). States: idea · planned · in progress · done.

## Now
M1 is built and live at https://hilderonny.github.io/piano/ ; every green push to `main` deploys. Open: the owner tries it on the iPhone at the keyboard (last acceptance box). Only artificial tones in Chromium are tested so far; thresholds in `app/src/note-tracker.js` may need tuning. M2 is planned after that result.
- Playwright is pinned to the cloud container's browser (1.63.0).
