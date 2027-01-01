# 0022 – Hint in the reading lesson, storage details

- **Status:** assumption
- **Date:** 2027-01-01

## Context
0021 leaves open what happens when a learner is stuck in lesson 5 and how progress is stored.

## Decision
- In lesson 5 a wrong try reveals name, key and finger of the note; it already counts as missed.
- Without a star the result page says „Fast geschafft!“ and names the 18 notes needed.
- Progress is one JSON value in `localStorage` under `piano.progress`: `{ version, postureSeen, stars: { lessonId: 1–3 } }`. Lessons are saved by id, so their order may change.
- The app asks the browser to keep the data (`navigator.storage.persist`). Safari may still delete data of pages not used for some time; M3b (export) is the safeguard.

## Rationale
Nobody gets stuck, and the stars stay honest.

## Alternatives
- Reveal nothing: beginners could only guess.
