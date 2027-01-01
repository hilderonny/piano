# M3: Five lessons, stars, posture

## 0. Read first
1. `docs/status.md`, decisions 0020–0022, `docs/architecture/overview.md`.
2. Mockups (binding for layout and texts): `plans/M3-mockups/screens.png`.
3. Baseline: working tree clean, `npm run check` green.

## 1. Decisions (binding)
| Topic | Decision |
|---|---|
| Look | Mockups approved by the owner on 2027-01-01 |
| Lessons, stars, fingers | 0021 |
| Scope | Export and import are M3b |

## 2. Target state
First start: posture page, then the overview with five lessons. A lesson shows the finger, the result shows stars and opens the next lesson. Progress survives a reload. Data shape: 0022.

## 3. Steps
1. `lessons.js`, `progress.js` (pure), `storage.js`.
2. Views: posture, overview, result; finger number on keys and in the lesson.
3. Styles, service worker list.

## 4. Tests
- Unit: star limits, unlocking, best result, damaged data, lesson contents, fingers.
- Browser: first start to saved stars after a reload; reading lesson reveals the key only after a wrong try.

## 5. Docs
Spec (finger numbers), architecture overview, glossary, README, status.

## 6. Acceptance
- [x] `npm run check` green
- [x] Checked in the running app
- [x] Docs and `docs/status.md` updated in the same commit
- [ ] The owner has played it on the iPhone
